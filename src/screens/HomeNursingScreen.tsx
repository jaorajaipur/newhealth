import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import { CAREGIVERS, IMAGES, formatINR } from '../data/catalog';

const CONDITIONS = ['Post-Surgery', 'Elderly Care', 'Bedridden'];
const START_DATES = ['20 Dec, 10:00 AM', '21 Dec, 09:00 AM', '22 Dec, 11:00 AM'];
const DURATIONS = ['Single Visit', '5 Days Plan', '15 Days Plan', '30 Days Plan'];

export function HomeNursingScreen() {
  const { goBack, location, addBooking, navigate, showToast } = useApp();

  const [mode, setMode] = useState<'quick' | 'shift'>('quick');
  const [condition, setCondition] = useState('Post-Surgery');
  const [genderPref, setGenderPref] = useState<'Female' | 'Any'>('Female');
  const [startDate, setStartDate] = useState(START_DATES[0]);
  const [duration, setDuration] = useState('5 Days Plan');

  const cityLabel = location.split(' - ')[0] ?? 'Jaipur';

  const caregiver =
    genderPref === 'Female'
      ? CAREGIVERS.find((c) => c.gender === 'Female') ?? CAREGIVERS[0]
      : CAREGIVERS.find((c) => c.specialties.includes(condition)) ?? CAREGIVERS[0];

  const rate = mode === 'quick' ? caregiver.visitRate : caregiver.shift12Rate;
  const rateSuffix = mode === 'quick' ? '/visit' : '/12h shift';

  const handleRequest = () => {
    addBooking({
      type: 'Home Nursing',
      title: `${caregiver.name} — ${mode === 'quick' ? 'Quick Visit' : 'Shift Care (12/24h)'}`,
      subtitle: `${condition} • ${startDate} • ${duration}`,
      amount: rate,
      status: 'Caregiver Assigned',
    });
    showToast(`Caregiver ${caregiver.name} requested for ${startDate}`, 'green');
    navigate('profile');
  };

  return (
    <AppShell showBottomNav={false}>
      <div className="flex flex-col pb-32 lg:pb-12">
        {/* Contextual Header */}
        <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md px-gutter-md lg:px-8 py-3.5 border-b border-outline flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={goBack}
              aria-label="Back to Home"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container border border-outline text-on-surface hover:border-primary shrink-0"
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
              Home Nursing &amp; Care
            </h1>
          </div>
          <span className="font-label text-label-sm text-secondary shrink-0">{cityLabel}</span>
        </header>

        <main className="px-gutter-md lg:px-8 pt-gutter-md lg:pt-6 flex flex-col gap-gutter-md lg:grid lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-gutter-md lg:col-span-7">
            {/* Top Segmented Toggle: Quick Visits vs Shift Care */}
            <div className="grid grid-cols-2 gap-1.5 bg-surface-container border border-outline rounded-full p-1">
              <button
                type="button"
                onClick={() => setMode('quick')}
                className={`py-2 px-3 rounded-full font-label text-label-lg text-center transition-colors ${
                  mode === 'quick'
                    ? 'bg-primary text-on-primary shadow-[0_0_12px_rgba(0,245,212,0.25)]'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Quick Visits
              </button>
              <button
                type="button"
                onClick={() => setMode('shift')}
                className={`py-2 px-3 rounded-full font-label text-label-lg text-center transition-colors ${
                  mode === 'shift'
                    ? 'bg-primary text-on-primary shadow-[0_0_12px_rgba(0,245,212,0.25)]'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Shift Care (12/24h)
              </button>
            </div>
            <p className="font-body text-body-md text-on-surface-variant -mt-2">
              {mode === 'quick'
                ? 'IV cannulation, wound dressing, injections & vitals check at home.'
                : 'Dedicated 12-hour or 24-hour bedside nursing, medication tracking & mobility support.'}
            </p>

            {/* Caregiver Card */}
            <article className="bg-surface-container border border-primary/60 rounded-lg p-gutter-md flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <SafeImage
                  src={caregiver.image}
                  alt={caregiver.imageAlt}
                  fallbackIcon="medical_services"
                  className="w-16 h-16 lg:w-20 lg:h-20 rounded-lg object-cover border border-primary shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-headline text-title-lg text-on-surface truncate">
                      {caregiver.name}
                    </h2>
                    <span className="font-label text-label-lg text-primary tabular-nums whitespace-nowrap">
                      {formatINR(rate)}
                      {rateSuffix}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {caregiver.role} • {caregiver.experience}
                  </p>
                  <div className="mt-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container border border-secondary text-on-secondary-container font-label text-label-sm">
                      <Icon name="verified_user" className="text-secondary text-[14px]" />
                      <span>Background Verified</span>
                    </span>
                  </div>
                </div>
              </div>
            </article>

            {/* Condition Selector Chips */}
            <section className="flex flex-col gap-2.5">
              <h3 className="font-title text-title-md text-on-surface">Patient Condition</h3>
              <div className="flex flex-wrap gap-2">
                {CONDITIONS.map((item) => {
                  const active = item === condition;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCondition(item)}
                      className={`px-3.5 py-2 rounded-full font-label text-label-lg transition-colors ${
                        active
                          ? 'bg-primary text-on-primary shadow-[0_0_12px_rgba(0,245,212,0.22)]'
                          : 'bg-surface-container border border-outline-variant text-on-surface hover:border-primary'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Column: Schedule & Preference */}
          <div className="flex flex-col gap-gutter-md lg:col-span-5 lg:sticky lg:top-20">
            <section className="bg-surface-container border border-outline rounded-lg p-gutter-md flex flex-col gap-3">
              <h3 className="font-title text-title-md text-on-surface">Schedule &amp; Preference</h3>
              <div className="grid grid-cols-2 gap-3">
                <label className="bg-surface-container-low border border-outline rounded-md p-3 flex flex-col gap-1">
                  <span className="block font-label text-label-sm text-on-surface-variant">
                    Start Date
                  </span>
                  <select
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="bg-transparent text-title-md font-title text-on-surface focus:outline-none cursor-pointer"
                  >
                    {START_DATES.map((d) => (
                      <option key={d} value={d} className="bg-surface-container text-on-surface">
                        {d}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="bg-surface-container-low border border-outline rounded-md p-3 flex flex-col gap-1">
                  <span className="block font-label text-label-sm text-on-surface-variant">
                    Duration
                  </span>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="bg-transparent text-title-md font-title text-on-surface focus:outline-none cursor-pointer"
                  >
                    {DURATIONS.map((d) => (
                      <option key={d} value={d} className="bg-surface-container text-on-surface">
                        {d}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Preferred Gender Toggle */}
              <div className="flex items-center justify-between pt-2 border-t border-outline gap-3">
                <span className="font-body text-body-md text-on-surface">
                  Preferred Caregiver Gender
                </span>
                <div className="inline-flex rounded-full bg-surface-container-low border border-outline p-0.5 shrink-0">
                  {(['Female', 'Any'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGenderPref(g)}
                      className={`px-3 py-1 rounded-full font-label text-label-sm transition-colors ${
                        genderPref === g
                          ? 'bg-primary text-on-primary'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Desktop CTA Footer */}
              <div className="hidden lg:flex flex-col gap-3 pt-3 mt-1 border-t border-outline">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-on-surface-variant">
                    {mode === 'quick' ? 'Visit Rate' : '12-hr Shift Rate'}
                  </span>
                  <span className="font-headline text-headline-md text-primary tabular-nums">
                    {formatINR(rate)}
                    <span className="text-body-md text-on-surface-variant">{rateSuffix}</span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleRequest}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_18px_rgba(0,245,212,0.32)] hover:brightness-105 transition"
                >
                  Request Caregiver
                </button>
              </div>
            </section>
          </div>
        </main>

        {/* Mobile Sticky Bottom Bar */}
        <div className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-surface-container/95 backdrop-blur-md border-t border-outline-variant px-gutter-md py-3.5 flex items-center justify-between gap-4">
          <div>
            <span className="block font-label text-label-sm text-on-surface-variant">
              {mode === 'quick' ? 'Visit Rate' : 'Shift Rate'}
            </span>
            <span className="font-headline text-headline-md text-primary tabular-nums">
              {formatINR(rate)}
              <span className="text-body-md text-on-surface-variant">{rateSuffix}</span>
            </span>
          </div>
          <button
            type="button"
            onClick={handleRequest}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_18px_rgba(0,245,212,0.32)] whitespace-nowrap"
          >
            Request Caregiver
          </button>
        </div>
      </div>
    </AppShell>
  );
}
