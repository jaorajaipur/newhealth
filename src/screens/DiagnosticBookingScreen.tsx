import { useState, type FormEvent } from 'react';
import { AppShell } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import {
  COLLECTION_DATES,
  COLLECTION_SLOTS,
  DIAGNOSTIC_PACKAGES,
  IMAGES,
  formatINR,
} from '../data/catalog';

export function DiagnosticBookingScreen() {
  const {
    goBack,
    selectedPackageId,
    setSelectedPackageId,
    addBooking,
    navigate,
    showToast,
  } = useApp();

  const pkg =
    DIAGNOSTIC_PACKAGES.find((item) => item.id === selectedPackageId) ?? DIAGNOSTIC_PACKAGES[0];

  const [selectedDate, setSelectedDate] = useState(COLLECTION_DATES[0].id);
  const [selectedSlot, setSelectedSlot] = useState(COLLECTION_SLOTS[0]);
  const [showPatientModal, setShowPatientModal] = useState(false);
  const [patientName, setPatientName] = useState('Aarav Sharma');
  const [patientAge, setPatientAge] = useState('32');
  const [patientPhone, setPatientPhone] = useState('+91 98290 44120');

  const dateObj = COLLECTION_DATES.find((d) => d.id === selectedDate) ?? COLLECTION_DATES[0];

  const handleConfirm = (e: FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;
    addBooking({
      type: 'Lab Test',
      title: pkg.title,
      subtitle: `${patientName} • ${dateObj.date}, ${selectedSlot}`,
      amount: pkg.price,
      status: 'Sample Scheduled',
    });
    setShowPatientModal(false);
    showToast(`Home sample booked for ${dateObj.date} (${selectedSlot})`, 'green');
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
              Test Package Details
            </h1>
          </div>
          <span className="font-label text-label-sm text-secondary shrink-0">NABL Lab</span>
        </header>

        <main className="px-gutter-md lg:px-8 pt-gutter-md lg:pt-6 flex flex-col gap-gutter-md lg:grid lg:grid-cols-12 lg:items-start">
          {/* Package Selector Strip */}
          <div className="lg:col-span-12 flex gap-2 overflow-x-auto no-scrollbar">
            {DIAGNOSTIC_PACKAGES.map((item) => {
              const active = item.id === pkg.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedPackageId(item.id)}
                  className={`px-4 py-2 rounded-full font-label text-label-lg whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-primary text-on-primary shadow-[0_0_12px_rgba(0,245,212,0.25)]'
                      : 'bg-surface-container border border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  {item.shortTitle} ({formatINR(item.price)})
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-gutter-md lg:col-span-7">
            {/* Package Summary Card */}
            <section className="bg-surface-container border border-outline rounded-lg p-gutter-md flex flex-col gap-3">
              <div className="relative rounded-md overflow-hidden border border-outline bg-surface">
                <SafeImage
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  fallbackIcon="biotech"
                  className="w-full h-36 lg:h-52 object-cover"
                />
                <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container border border-secondary text-on-secondary-container font-label text-label-sm">
                  NABL Certified Lab
                </span>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-headline text-headline-md text-on-surface">{pkg.title}</h2>
                  <p className="font-body text-body-md text-on-surface-variant mt-1">
                    Sample Type: <strong className="text-on-surface">{pkg.sampleType}</strong> •{' '}
                    {pkg.reportTime}
                  </p>
                </div>
                <span className="w-10 h-10 rounded-md bg-secondary-container border border-secondary/40 flex items-center justify-center shrink-0">
                  <Icon name="biotech" className="text-secondary text-[22px]" />
                </span>
              </div>

              {/* Glowing Amber/Coral Instruction Strip */}
              <div className="bg-warning-container/70 border border-warning rounded-md px-3.5 py-2.5 flex items-center gap-2.5">
                <Icon name="schedule" className="text-warning text-[20px] shrink-0" />
                <span className="font-body text-body-md text-on-warning-container">
                  {pkg.fastingNote}
                </span>
              </div>
            </section>

            {/* Expandable Dark Accordions */}
            <section className="flex flex-col gap-2.5">
              <h3 className="font-title text-title-md text-on-surface">Included Test Panels</h3>
              {pkg.panels.map((panel, index) => (
                <details
                  key={panel.name}
                  open={index === 0}
                  className="bg-surface-container border border-outline rounded-lg p-3.5 group"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <div className="flex items-center gap-2.5">
                      <Icon name={panel.icon} className={`${panel.colorClass} text-[20px]`} />
                      <span className="font-title text-title-md text-on-surface">{panel.name}</span>
                    </div>
                    <Icon
                      name="expand_more"
                      className="text-on-surface-variant text-[20px] transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <p className="font-body text-body-md text-on-surface-variant mt-2.5 pt-2.5 border-t border-outline">
                    {panel.details}
                  </p>
                </details>
              ))}
            </section>
          </div>

          {/* Right Column: Home Sample Collection */}
          <div className="flex flex-col gap-gutter-md lg:col-span-5 lg:sticky lg:top-20">
            <section className="bg-surface-container border border-outline rounded-lg p-gutter-md flex flex-col gap-3">
              <h3 className="font-title text-title-md text-on-surface">Home Sample Collection</h3>

              {/* Date Chips */}
              <div className="grid grid-cols-3 gap-2">
                {COLLECTION_DATES.map((d) => {
                  const active = d.id === selectedDate;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDate(d.id)}
                      className={`py-2.5 px-3 rounded-lg font-label text-label-lg text-center transition-colors ${
                        active
                          ? 'bg-primary text-on-primary shadow-[0_0_12px_rgba(0,245,212,0.25)]'
                          : 'bg-surface-container-low border border-outline-variant text-on-surface hover:border-primary'
                      }`}
                    >
                      <span className="block">{d.label}</span>
                      <span
                        className={`block text-label-sm ${active ? 'text-on-primary/80' : 'text-on-surface-variant'}`}
                      >
                        {d.date}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Morning Time Slots */}
              <div className="flex flex-wrap gap-2">
                {COLLECTION_SLOTS.map((slot) => {
                  const active = slot === selectedSlot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedSlot(slot)}
                      className={`px-3.5 py-2 rounded-full font-label text-label-lg tabular-nums transition-colors ${
                        active
                          ? 'bg-primary text-on-primary shadow-[0_0_12px_rgba(0,245,212,0.25)]'
                          : 'bg-surface-container-low border border-outline-variant text-on-surface hover:border-primary'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>

              {/* Desktop Summary Footer */}
              <div className="hidden lg:flex flex-col gap-3 pt-3 mt-1 border-t border-outline">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-on-surface-variant">
                    Package Total
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-headline text-headline-md text-primary tabular-nums">
                      {formatINR(pkg.price)}
                    </span>
                    <span className="font-body text-body-md text-on-surface-variant line-through tabular-nums">
                      {formatINR(pkg.mrp)}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPatientModal(true)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_18px_rgba(0,245,212,0.32)] hover:brightness-105 transition"
                >
                  Proceed to Patient Details
                </button>
              </div>
            </section>
          </div>
        </main>

        {/* Mobile Sticky Bottom Bar */}
        <div className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-surface-container/95 backdrop-blur-md border-t border-outline-variant px-gutter-md py-3.5 flex items-center justify-between gap-4">
          <div>
            <span className="block font-label text-label-sm text-on-surface-variant">
              Package Total
            </span>
            <span className="font-headline text-headline-md text-primary tabular-nums">
              {formatINR(pkg.price)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowPatientModal(true)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_18px_rgba(0,245,212,0.32)] whitespace-nowrap"
          >
            Proceed to Patient Details
          </button>
        </div>
      </div>

      {/* Patient Details Confirmation Sheet */}
      {showPatientModal && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end lg:items-center justify-center p-0 lg:p-4"
          onClick={() => setShowPatientModal(false)}
        >
          <form
            onSubmit={handleConfirm}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[430px] bg-surface-container border border-outline-variant rounded-t-3xl lg:rounded-2xl p-5 flex flex-col gap-3.5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-title-lg text-on-surface">Patient Details</h3>
              <button
                type="button"
                onClick={() => setShowPatientModal(false)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-surface-container-low border border-outline flex items-center justify-center text-on-surface-variant"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              {pkg.shortTitle} • {dateObj.date} • {selectedSlot}
            </p>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">Full Name</span>
              <input
                type="text"
                required
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="rounded-lg bg-surface-container-low border border-outline px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">Age</span>
                <input
                  type="number"
                  min={1}
                  max={120}
                  required
                  value={patientAge}
                  onChange={(e) => setPatientAge(e.target.value)}
                  className="rounded-lg bg-surface-container-low border border-outline px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">Mobile</span>
                <input
                  type="tel"
                  required
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  className="rounded-lg bg-surface-container-low border border-outline px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none tabular-nums"
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-1 w-full py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_18px_rgba(0,245,212,0.32)]"
            >
              Confirm Booking • {formatINR(pkg.price)}
            </button>
          </form>
        </div>
      )}
    </AppShell>
  );
}
