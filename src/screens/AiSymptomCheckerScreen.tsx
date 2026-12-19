import { useState, type FormEvent } from 'react';
import { AppShell } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import { DEFAULT_TRIAGE_RESULT, IMAGES } from '../data/catalog';
import type { ChatMessage, TriageResult } from '../types';

const SYMPTOM_OPTIONS = ['Fever', 'Cough', 'Joint Pain', 'Post-Op Swelling', 'Dizziness'];
const DURATION_OPTIONS = ['< 24 hrs', '2–3 Days', '4+ Days'];

export function AiSymptomCheckerScreen() {
  const { goBack, navigate, addBooking, showToast } = useApp();

  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(['Fever', 'Cough']);
  const [duration, setDuration] = useState('2–3 Days');
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [triage, setTriage] = useState<TriageResult>(DEFAULT_TRIAGE_RESULT);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]
    );
  };

  const runTriage = async (freeTextOverride?: string) => {
    const note = (freeTextOverride ?? inputText).trim();
    if (selectedSymptoms.length === 0 && !note) {
      setError('Select at least one symptom or describe how you are feeling.');
      return;
    }

    setLoading(true);
    setError(null);

    const userSummary = note || `${selectedSymptoms.join(', ')} (${duration})`;
    const nextHistory: ChatMessage[] = [
      ...messages,
      {
        id: `u-${Date.now()}`,
        role: 'user',
        text: userSummary,
        timestamp: 'Just now',
      },
    ];
    setMessages(nextHistory);
    setInputText('');

    try {
      const response = await fetch('/api/symptom-triage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptoms: selectedSymptoms,
          duration,
          freeText: note,
          history: nextHistory,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Could not reach symptom triage service.');
      }

      const result = data as TriageResult;
      setTriage(result);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: `${result.summary} ${result.followUpQuestion}`,
          timestamp: 'Just now',
        },
      ]);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to analyze symptoms right now.';
      setError(msg);
      showToast(msg, 'amber');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runTriage();
  };

  const handleBookConsult = () => {
    addBooking({
      type: 'Video Consult',
      title: `${triage.recommendedDoctorName}`,
      subtitle: `${triage.headline} • Instant Video Slot`,
      amount: 399,
      status: 'Joining Queue',
    });
    showToast(`Video consult booked with ${triage.recommendedDoctorName}`, 'green');
    navigate('profile');
  };

  const urgencyStyles = {
    low: {
      cardBorder: 'border-secondary shadow-[0_0_16px_rgba(57,255,20,0.14)]',
      badge: 'bg-secondary-container border-secondary text-on-secondary-container',
      icon: 'check_circle',
      iconColor: 'text-secondary',
    },
    moderate: {
      cardBorder: 'border-warning shadow-[0_0_16px_rgba(245,158,11,0.16)]',
      badge: 'bg-warning-container border-warning text-on-warning-container',
      icon: 'stethoscope',
      iconColor: 'text-warning',
    },
    high: {
      cardBorder: 'border-error shadow-[0_0_18px_rgba(255,77,109,0.22)]',
      badge: 'bg-error-container border-error text-on-error-container',
      icon: 'emergency',
      iconColor: 'text-error',
    },
  }[triage.urgencyLevel];

  return (
    <AppShell showBottomNav={false}>
      <div className="flex flex-col pb-24 lg:pb-10">
        {/* Contextual Header */}
        <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md px-gutter-md lg:px-8 py-3.5 border-b border-outline flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={goBack}
              aria-label="Back to Home"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container border border-outline text-on-surface hover:border-tertiary shrink-0"
            >
              <Icon name="arrow_back" className="text-[20px]" />
            </button>
            <SafeImage
              src={IMAGES.logo}
              alt="ArogyaPulse Logo"
              fallbackIcon="stethoscope"
              className="w-8 h-8 rounded-full object-cover border border-primary shrink-0 lg:hidden"
            />
            <h1 className="font-headline text-headline-md text-on-surface truncate">
              AI Symptom Triage
            </h1>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-tertiary-container border border-tertiary font-label text-label-sm text-on-tertiary-container shrink-0">
            Clinical AI
          </span>
        </header>

        {/* Top Disclaimer Strip */}
        <div className="bg-error-container/60 border-b border-error/50 px-gutter-md lg:px-8 py-2 flex items-center gap-2">
          <Icon name="emergency" className="text-error text-[16px] shrink-0" />
          <p className="font-label text-label-sm text-on-error-container">
            Not a medical diagnosis. In an emergency, call 108 / 112.
          </p>
        </div>

        <main className="px-gutter-md lg:px-8 pt-gutter-md lg:pt-6 flex flex-col gap-gutter-md lg:grid lg:grid-cols-12 lg:items-start">
          {/* Left Column: Symptom Selector & Conversation */}
          <div className="flex flex-col gap-gutter-md lg:col-span-6">
            {/* AI Prompt Bubble */}
            <div className="bg-surface-container border border-tertiary/60 rounded-lg p-gutter-md flex flex-col gap-3 shadow-[0_0_16px_rgba(168,85,247,0.14)]">
              <p className="font-body text-body-md text-on-surface">
                Select the primary symptoms you are experiencing and how long they have lasted:
              </p>

              {/* Quick-Tap Glowing Outline Symptom Chips */}
              <div className="flex flex-wrap gap-2">
                {SYMPTOM_OPTIONS.map((symptom) => {
                  const selected = selectedSymptoms.includes(symptom);
                  return (
                    <button
                      key={symptom}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleSymptom(symptom)}
                      className={`px-3.5 py-1.5 rounded-full font-label text-label-lg transition-colors ${
                        selected
                          ? 'bg-tertiary text-on-tertiary shadow-[0_0_12px_rgba(168,85,247,0.3)]'
                          : 'bg-surface-container-low border border-outline-variant text-on-surface hover:border-tertiary'
                      }`}
                    >
                      {symptom}
                    </button>
                  );
                })}
              </div>

              {/* Duration Chips */}
              <div className="pt-2 border-t border-outline flex items-center gap-2 flex-wrap">
                <span className="font-label text-label-sm text-on-surface-variant">Duration:</span>
                {DURATION_OPTIONS.map((opt) => {
                  const selected = opt === duration;
                  return (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setDuration(opt)}
                      className={`px-3 py-1 rounded-full font-label text-label-sm transition-colors ${
                        selected
                          ? 'bg-tertiary text-on-tertiary'
                          : 'bg-surface-container-low border border-outline-variant text-on-surface hover:border-tertiary'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={() => void runTriage()}
                className="w-full py-2.5 px-4 rounded-full bg-tertiary text-on-tertiary font-label text-label-lg flex items-center justify-center gap-2 shadow-[0_0_14px_rgba(168,85,247,0.3)] disabled:opacity-60 hover:brightness-105 transition"
              >
                <Icon name="auto_awesome" className="text-[18px]" />
                <span>{loading ? 'Analyzing Symptoms...' : 'Run AI Triage Check'}</span>
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-lg bg-error-container/70 border border-error p-3.5 flex items-start gap-2.5"
              >
                <Icon name="error" className="text-error text-[18px] shrink-0 mt-0.5" />
                <p className="font-body text-body-md text-on-error-container">{error}</p>
              </div>
            )}

            {/* Follow-up Thread */}
            {messages.length > 0 && (
              <div className="flex flex-col gap-2.5">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`rounded-xl px-4 py-3 text-body-md font-body max-w-[92%] ${
                      m.role === 'user'
                        ? 'self-end bg-surface-container-high border border-primary/40 text-on-surface'
                        : 'self-start bg-surface-container border border-tertiary/50 text-on-surface-variant'
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
              </div>
            )}

            {/* Desktop Chat Input */}
            <form
              onSubmit={handleSubmit}
              className="hidden lg:flex items-center gap-2.5 bg-surface-container border border-outline-variant rounded-xl p-2.5"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Describe additional symptoms..."
                aria-label="Describe additional symptoms"
                className="flex-1 bg-surface-container-low border border-tertiary/50 rounded-full px-4 py-2.5 text-body-md font-body text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-tertiary"
              />
              <button
                type="submit"
                disabled={loading}
                aria-label="Send message"
                className="w-10 h-10 rounded-full bg-tertiary text-on-tertiary flex items-center justify-center shrink-0 disabled:opacity-60"
              >
                <Icon name="send" className="text-[20px]" />
              </button>
            </form>
          </div>

          {/* Right Column: Structured Triage Result Card */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <article
              className={`bg-surface-container border rounded-lg p-gutter-md flex flex-col gap-3 ${urgencyStyles.cardBorder}`}
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-label text-label-sm ${urgencyStyles.badge}`}
                >
                  <Icon
                    name={urgencyStyles.icon}
                    className={`text-[16px] ${urgencyStyles.iconColor}`}
                  />
                  <span>{triage.urgencyLabel}</span>
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  {triage.urgencyMeta}
                </span>
              </div>

              <div>
                <h2 className="font-headline text-title-lg text-on-surface">{triage.headline}</h2>
                <p className="font-body text-body-md text-on-surface-variant mt-1">
                  {triage.summary}
                </p>
              </div>

              {triage.nextSteps.length > 0 && (
                <ul className="flex flex-col gap-1.5 pt-2 border-t border-outline">
                  {triage.nextSteps.map((step, idx) => (
                    <li
                      key={`${step}-${idx}`}
                      className="flex items-start gap-2 font-body text-body-md text-on-surface-variant"
                    >
                      <Icon name="check" className="text-primary text-[16px] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Recommended Doctor Strip */}
              <div className="bg-surface-container-low border border-outline rounded-md p-2.5 flex items-center gap-3">
                <SafeImage
                  src={IMAGES.doctorArjun}
                  alt={triage.recommendedDoctorName}
                  fallbackIcon="person"
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-title text-title-md text-on-surface truncate">
                    {triage.recommendedDoctorName}
                  </h3>
                  <p className="font-label text-label-sm text-secondary">
                    {triage.recommendedSpecialty}
                  </p>
                </div>
                <Icon name="videocam" className="text-primary text-[20px] shrink-0" />
              </div>

              {/* One-Tap CTAs */}
              <footer className="pt-2.5 border-t border-outline grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleBookConsult}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_12px_rgba(0,245,212,0.25)] hover:brightness-105 transition whitespace-nowrap"
                >
                  Book Video Consult
                </button>
                <button
                  type="button"
                  onClick={() => navigate('pharmacy')}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full bg-surface-container-low border border-primary text-primary font-label text-label-lg hover:bg-primary-container transition whitespace-nowrap"
                >
                  Order OTC
                </button>
              </footer>
            </article>
          </div>
        </main>

        {/* Mobile Chat Input Dock */}
        <form
          onSubmit={handleSubmit}
          className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-surface-container/95 backdrop-blur-md border-t border-outline-variant px-gutter-md py-3 flex items-center gap-2.5"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Describe additional symptoms..."
            aria-label="Describe additional symptoms"
            className="flex-1 bg-surface-container-low border border-tertiary/50 rounded-full px-4 py-2.5 text-body-md font-body text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-tertiary"
          />
          <button
            type="submit"
            disabled={loading}
            aria-label="Send message"
            className="w-10 h-10 rounded-full bg-tertiary text-on-tertiary flex items-center justify-center shrink-0 disabled:opacity-60"
          >
            <Icon name="send" className="text-[20px]" />
          </button>
        </form>
      </div>
    </AppShell>
  );
}
