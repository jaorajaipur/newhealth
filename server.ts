import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

const triageSchema = {
  type: 'object',
  properties: {
    urgencyLevel: {
      type: 'string',
      enum: ['low', 'moderate', 'high'],
      description: 'Clinical triage urgency level.',
    },
    urgencyLabel: {
      type: 'string',
      description: 'Short badge label such as Self-Care & Monitor, Consult Doctor Today, or Seek Emergency Care.',
    },
    urgencyMeta: {
      type: 'string',
      description: 'Short secondary label such as Low Urgency, Moderate Urgency, or High Urgency.',
    },
    headline: {
      type: 'string',
      description: 'Concise summary title of the reported symptom presentation.',
    },
    summary: {
      type: 'string',
      description: 'Clear, empathetic 2-3 sentence clinical guidance. Not a definitive diagnosis.',
    },
    nextSteps: {
      type: 'array',
      items: { type: 'string' },
      description: '2 to 3 brief practical home-care or monitoring steps.',
    },
    recommendedDoctorName: {
      type: 'string',
      description: 'Suggested Indian physician name suited to the specialty, e.g. Dr. Arjun Mehta, MD.',
    },
    recommendedSpecialty: {
      type: 'string',
      description: 'Specialty and availability summary, e.g. General Physician • Available in 8 mins.',
    },
    otcSuggestion: {
      type: 'string',
      description: 'Optional gentle category suggestion like Hydration & Fever Care, or Consult before meds.',
    },
    followUpQuestion: {
      type: 'string',
      description: 'One concise clarifying follow-up question for the patient.',
    },
  },
  required: [
    'urgencyLevel',
    'urgencyLabel',
    'urgencyMeta',
    'headline',
    'summary',
    'nextSteps',
    'recommendedDoctorName',
    'recommendedSpecialty',
    'otcSuggestion',
    'followUpQuestion',
  ],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/symptom-triage', async (req, res) => {
    try {
      const { symptoms, duration, freeText, history } = req.body ?? {};

      const symptomList = Array.isArray(symptoms)
        ? symptoms.filter((s) => typeof s === 'string' && s.trim().length > 0)
        : [];
      const durationText = typeof duration === 'string' ? duration.trim() : '';
      const extraText = typeof freeText === 'string' ? freeText.trim() : '';

      if (symptomList.length === 0 && !extraText) {
        return res.status(400).json({
          error: 'Please select at least one symptom or describe how you are feeling.',
        });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            'Symptom triage AI is not configured. Please check that GEMINI_API_KEY is set in Settings > Secrets.',
        });
      }

      const conversationContext = Array.isArray(history) && history.length > 0
        ? `\nPrior conversation context:\n${history
            .slice(-6)
            .map((m) => `${m.role === 'user' ? 'Patient' : 'Triage'}: ${String(m.text || '').slice(0, 300)}`)
            .join('\n')}`
        : '';

      const prompt = [
        `Selected symptoms: ${symptomList.length > 0 ? symptomList.join(', ') : 'None specified'}`,
        `Duration: ${durationText || 'Not specified'}`,
        extraText ? `Additional patient notes: ${extraText}` : '',
        conversationContext,
      ]
        .filter(Boolean)
        .join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction:
          'You are ArogyaPulse Clinical Triage AI for patients in India. Provide calm, safe, structured symptom triage guidance—never a definitive medical diagnosis. Always flag emergency red flags (chest pain, severe breathlessness, stroke signs, fainting, heavy bleeding) as high urgency and advise calling 108 / 112 immediately. Keep responses crisp, compassionate, and easy to scan on a mobile screen. Match the doctor specialty to the symptoms (e.g., Dr. Arjun Mehta, MD for General Physician, Dr. Kavita Rao, MD for Pulmonology/Respiratory, Dr. Rohan Verma, MS for Orthopedics/Post-Op, Dr. Sneha Iyer, MD for Neurology/Dizziness).',
        input: prompt,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: triageSchema,
        },
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        return res.status(502).json({
          error: 'No triage guidance was returned by the model. Please try again.',
        });
      }

      const parsed = JSON.parse(rawText);
      return res.json(parsed);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unexpected server error.';
      console.error('Symptom triage error:', message);
      const status =
        message.includes('API_KEY_INVALID') || message.includes('400')
          ? 400
          : message.includes('PERMISSION_DENIED') || message.includes('403')
            ? 403
            : message.includes('RESOURCE_EXHAUSTED') || message.includes('429')
              ? 429
              : 500;
      return res.status(status).json({ error: message });
    }
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ArogyaPulse server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
