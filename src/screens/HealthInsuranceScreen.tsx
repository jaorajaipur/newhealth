import { useState, type FormEvent } from 'react';
import { AppShell } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import { COMPARE_PLANS, IMAGES, NETWORK_HOSPITALS, formatINR } from '../data/catalog';

type ModalType = 'claim' | 'wallet' | 'hospitals' | 'compare' | 'abha' | null;

export function HealthInsuranceScreen() {
  const { claims, fileClaim, abhaId, linkAbhaId, opdWalletBalance, showToast } = useApp();

  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [claimTitle, setClaimTitle] = useState('');
  const [claimAmount, setClaimAmount] = useState('');
  const [abhaInput, setAbhaInput] = useState(abhaId ?? '91-4428-7731-6024');

  const handleDownloadECard = () => {
    const ecardText = [
      '========================================',
      '  AROGYAPULSE CASHLESS HEALTH E-CARD',
      '========================================',
      'Plan: Star Health Optima Restore',
      'Policy No: POL-IND-884920-26',
      'Type: Family Floater (Cashless)',
      'Sum Insured Available: ₹8,40,000 / ₹10L',
      'Renewal Date: 14 Mar 2027',
      `ABHA ID: ${abhaId ?? 'Not Linked'}`,
      '24x7 TPA Desk: 1800-425-2255',
    ].join('\n');
    const blob = new Blob([ecardText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ArogyaPulse_Policy_POL-IND-884920-26.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('Health Insurance E-Card downloaded', 'green');
  };

  const handleClaimSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numeric = Number(claimAmount);
    if (!claimTitle.trim() || !numeric || numeric <= 0) return;
    fileClaim(claimTitle.trim(), numeric);
    setClaimTitle('');
    setClaimAmount('');
    setActiveModal(null);
  };

  const handleAbhaSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!abhaInput.trim()) return;
    linkAbhaId(abhaInput.trim());
    setActiveModal(null);
  };

  const activeClaim = claims[0];

  return (
    <AppShell>
      <div className="flex flex-col pb-28 lg:pb-12">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md px-gutter-md lg:px-8 py-3.5 border-b border-outline flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <SafeImage
              src={IMAGES.logo}
              alt="ArogyaPulse Logo"
              fallbackIcon="stethoscope"
              className="w-8 h-8 rounded-full object-cover border border-primary shrink-0 lg:hidden"
            />
            <div className="min-w-0">
              <h1 className="font-headline text-headline-md text-on-surface truncate">
                Insurance &amp; Cashless
              </h1>
              <span className="font-label text-label-sm text-primary">
                Family Floater • Active
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveModal('abha')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container border border-primary text-primary font-label text-label-sm shrink-0 hover:bg-primary-container transition whitespace-nowrap"
          >
            <Icon name="link" className="text-[16px]" />
            <span>{abhaId ? 'ABHA Linked' : 'Link ABHA'}</span>
          </button>
        </header>

        <main className="px-gutter-md lg:px-8 pt-gutter-md lg:pt-6 flex flex-col gap-gutter-md lg:grid lg:grid-cols-12 lg:items-start">
          {/* Left Column: Digital Wallet Card + Quick Actions */}
          <div className="flex flex-col gap-gutter-md lg:col-span-7">
            {/* Futuristic Digital Wallet "My Active Policy" Card */}
            <section className="rounded-lg p-1 bg-gradient-to-br from-primary via-tertiary to-primary shadow-[0_0_20px_rgba(0,245,212,0.18)]">
              <div className="bg-surface-container rounded-lg p-gutter-md flex flex-col gap-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-label text-label-sm text-primary">My Active Policy</span>
                    <h2 className="font-headline text-title-lg text-on-surface mt-0.5">
                      Star Health Optima Restore
                    </h2>
                    <p className="font-mono text-mono-md text-on-surface-variant tabular-nums mt-0.5">
                      POL-IND-884920-26
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container border border-secondary text-on-secondary-container font-label text-label-sm">
                    Cashless
                  </span>
                </div>

                {/* Glowing Sum Insured Balance Bar */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-body text-body-md text-on-surface-variant">
                      Sum Insured Available
                    </span>
                    <span className="font-headline text-title-md text-primary tabular-nums">
                      ₹8,40,000{' '}
                      <span className="text-body-md text-on-surface-variant">/ ₹10L</span>
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden border border-outline">
                    <div className="h-full w-[84%] rounded-full bg-primary shadow-[0_0_10px_rgba(0,245,212,0.5)]" />
                  </div>
                </div>

                <div className="pt-2.5 border-t border-outline flex items-center justify-between gap-3">
                  <div>
                    <span className="block font-label text-label-sm text-on-surface-variant">
                      Renewal Date
                    </span>
                    <span className="font-body text-body-md text-on-surface tabular-nums">
                      14 Mar 2027
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleDownloadECard}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_12px_rgba(0,245,212,0.25)] hover:brightness-105 transition whitespace-nowrap"
                  >
                    <Icon name="download" className="text-[18px]" />
                    <span>Download E-Card</span>
                  </button>
                </div>
              </div>
            </section>

            {/* 2x2 Quick Action Grid */}
            <section className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setActiveModal('claim')}
                className="bg-surface-container border border-outline hover:border-primary rounded-lg p-3.5 flex items-center gap-3 text-left transition-colors"
              >
                <span className="w-9 h-9 rounded-md bg-primary-container flex items-center justify-center shrink-0">
                  <Icon name="receipt_long" className="text-primary text-[20px]" />
                </span>
                <span className="font-title text-title-md text-on-surface">File a Claim</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveModal('wallet')}
                className="bg-surface-container border border-outline hover:border-secondary rounded-lg p-3.5 flex items-center gap-3 text-left transition-colors"
              >
                <span className="w-9 h-9 rounded-md bg-secondary-container flex items-center justify-center shrink-0">
                  <Icon name="account_balance_wallet" className="text-secondary text-[20px]" />
                </span>
                <span className="font-title text-title-md text-on-surface">OPD Wallet</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveModal('hospitals')}
                className="bg-surface-container border border-outline hover:border-primary rounded-lg p-3.5 flex items-center gap-3 text-left transition-colors"
              >
                <span className="w-9 h-9 rounded-md bg-primary-container flex items-center justify-center shrink-0">
                  <Icon name="local_hospital" className="text-primary text-[20px]" />
                </span>
                <span className="font-title text-title-md text-on-surface">Network Hospitals</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveModal('compare')}
                className="bg-surface-container border border-outline hover:border-tertiary rounded-lg p-3.5 flex items-center gap-3 text-left transition-colors"
              >
                <span className="w-9 h-9 rounded-md bg-tertiary-container flex items-center justify-center shrink-0">
                  <Icon name="compare_arrows" className="text-tertiary text-[20px]" />
                </span>
                <span className="font-title text-title-md text-on-surface">Compare Plans</span>
              </button>
            </section>
          </div>

          {/* Right Column: Network Hospitals Visual Card + Active Claims + Link ABHA */}
          <div className="flex flex-col gap-gutter-md lg:col-span-5">
            {/* Cashless Network Hospitals Visual Card */}
            <button
              type="button"
              onClick={() => setActiveModal('hospitals')}
              className="text-left bg-surface-container border border-outline hover:border-primary rounded-lg p-gutter-md flex flex-col gap-3 transition-colors"
            >
              <div className="relative rounded-md overflow-hidden border border-outline bg-surface w-full">
                <SafeImage
                  src={IMAGES.hospitalBuilding}
                  alt="Cashless Multi-Specialty Network Hospital"
                  fallbackIcon="local_hospital"
                  className="w-full h-32 lg:h-40 object-cover"
                />
                <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary-container border border-primary text-on-primary-container font-label text-label-sm">
                  Zero-Wait Pre-Auth
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 w-full">
                <div className="min-w-0">
                  <h3 className="font-title text-title-md text-on-surface">
                    42 Cashless Hospitals Nearby
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Fortis, Apollo &amp; Manipal within 10 km
                  </p>
                </div>
                <Icon name="arrow_forward" className="text-primary text-[22px] shrink-0" />
              </div>
            </button>

            {/* Active Claim Glowing Step Progress Bar */}
            {activeClaim && (
              <section className="bg-surface-container border border-outline rounded-lg p-gutter-md flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">
                      Active Claim #{activeClaim.id}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {activeClaim.title} • {formatINR(activeClaim.amount)}
                    </p>
                  </div>
                  <span className="font-label text-label-sm text-primary whitespace-nowrap">
                    {activeClaim.statusLabel}
                  </span>
                </div>

                {/* Stepper */}
                <div className="grid grid-cols-3 gap-2 pt-1">
                  <div className="flex flex-col gap-1.5">
                    <div
                      className={`h-1.5 rounded-full ${
                        activeClaim.step >= 1
                          ? 'bg-secondary shadow-[0_0_8px_rgba(57,255,20,0.5)]'
                          : 'bg-surface-container-high'
                      }`}
                    />
                    <span
                      className={`font-label text-label-sm ${
                        activeClaim.step >= 1 ? 'text-secondary' : 'text-on-surface-variant'
                      }`}
                    >
                      Submitted
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <div
                      className={`h-1.5 rounded-full ${
                        activeClaim.step >= 2
                          ? 'bg-primary shadow-[0_0_8px_rgba(0,245,212,0.5)]'
                          : 'bg-surface-container-high'
                      }`}
                    />
                    <span
                      className={`font-label text-label-sm ${
                        activeClaim.step >= 2 ? 'text-primary' : 'text-on-surface-variant'
                      }`}
                    >
                      Under Review
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <div
                      className={`h-1.5 rounded-full ${
                        activeClaim.step >= 3
                          ? 'bg-secondary shadow-[0_0_8px_rgba(57,255,20,0.5)]'
                          : 'bg-surface-container-high'
                      }`}
                    />
                    <span
                      className={`font-label text-label-sm ${
                        activeClaim.step >= 3 ? 'text-secondary' : 'text-on-surface-variant'
                      }`}
                    >
                      Approved
                    </span>
                  </div>
                </div>
              </section>
            )}

            {/* Link ABHA / Family Policy Button */}
            <button
              type="button"
              onClick={() => setActiveModal('abha')}
              className="w-full py-3 px-4 rounded-full bg-surface-container border border-primary text-primary font-label text-label-lg flex items-center justify-center gap-2 hover:bg-primary-container transition-colors"
            >
              <Icon name="family_restroom" className="text-[20px]" />
              <span>
                {abhaId ? `ABHA Linked: ${abhaId}` : 'Link ABHA / Family Policy'}
              </span>
            </button>
          </div>
        </main>
      </div>

      {/* Contextual Action Modals */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end lg:items-center justify-center p-0 lg:p-4"
          onClick={() => setActiveModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] bg-surface-container border border-outline-variant rounded-t-3xl lg:rounded-2xl p-5 flex flex-col gap-4 max-h-[82vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-title-lg text-on-surface">
                {activeModal === 'claim' && 'File a Cashless Claim'}
                {activeModal === 'wallet' && 'OPD Wellness Wallet'}
                {activeModal === 'hospitals' && 'Cashless Network Hospitals'}
                {activeModal === 'compare' && 'Compare Family Plans'}
                {activeModal === 'abha' && 'Link ABHA Health ID'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-surface-container-low border border-outline flex items-center justify-center text-on-surface-variant"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            {activeModal === 'claim' && (
              <form onSubmit={handleClaimSubmit} className="flex flex-col gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Treatment / Claim Reason
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Cardiology OPD Consultation"
                    value={claimTitle}
                    onChange={(e) => setClaimTitle(e.target.value)}
                    className="rounded-lg bg-surface-container-low border border-outline px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Claim Amount (₹)
                  </span>
                  <input
                    type="number"
                    min={100}
                    required
                    placeholder="3500"
                    value={claimAmount}
                    onChange={(e) => setClaimAmount(e.target.value)}
                    className="rounded-lg bg-surface-container-low border border-outline px-3.5 py-2.5 text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  className="mt-1 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_16px_rgba(0,245,212,0.3)]"
                >
                  Submit Claim Request
                </button>
              </form>
            )}

            {activeModal === 'wallet' && (
              <div className="flex flex-col gap-3">
                <div className="rounded-xl bg-surface-container-low border border-secondary p-4 text-center">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Available OPD Balance
                  </span>
                  <p className="font-headline text-display-lg text-secondary tabular-nums mt-1">
                    {formatINR(opdWalletBalance)}
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant mt-1">
                    Valid for doctor consults, pharmacy orders &amp; annual diagnostics
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  {claims.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-surface-container-low border border-outline"
                    >
                      <div>
                        <span className="block font-title text-body-md font-semibold text-on-surface">
                          {c.title}
                        </span>
                        <span className="block font-label text-label-sm text-on-surface-variant">
                          #{c.id} • {c.date}
                        </span>
                      </div>
                      <span className="font-label text-label-lg text-primary tabular-nums">
                        {formatINR(c.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeModal === 'hospitals' && (
              <div className="flex flex-col gap-2.5">
                {NETWORK_HOSPITALS.map((h) => (
                  <div
                    key={h.id}
                    className="rounded-xl bg-surface-container-low border border-outline p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <h4 className="font-title text-title-md text-on-surface truncate">
                        {h.name}
                      </h4>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {h.area} • {h.distance}
                      </p>
                      <span className="inline-block mt-1 font-label text-label-sm text-primary">
                        {h.preAuth}
                      </span>
                    </div>
                    <Icon name="verified" className="text-secondary text-[22px] shrink-0" />
                  </div>
                ))}
              </div>
            )}

            {activeModal === 'compare' && (
              <div className="flex flex-col gap-2.5">
                {COMPARE_PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    className={`rounded-xl p-3.5 border flex flex-col gap-1 ${
                      plan.active
                        ? 'bg-primary-container/40 border-primary'
                        : 'bg-surface-container-low border-outline'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-title text-title-md text-on-surface">{plan.name}</h4>
                      {plan.active && (
                        <span className="font-label text-label-sm text-primary">Current</span>
                      )}
                    </div>
                    <p className="font-label text-label-lg text-secondary tabular-nums">
                      {plan.cover} • {plan.premium}
                    </p>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {plan.highlights}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activeModal === 'abha' && (
              <form onSubmit={handleAbhaSubmit} className="flex flex-col gap-3">
                <p className="font-body text-body-md text-on-surface-variant">
                  Enter your 14-digit Ayushman Bharat Health Account (ABHA) number to sync policies
                  and encrypted records automatically.
                </p>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    ABHA Number
                  </span>
                  <input
                    type="text"
                    required
                    value={abhaInput}
                    onChange={(e) => setAbhaInput(e.target.value)}
                    className="rounded-lg bg-surface-container-low border border-outline px-3.5 py-2.5 font-mono text-mono-md text-on-surface focus:border-primary focus:outline-none tabular-nums"
                  />
                </label>
                <button
                  type="submit"
                  className="py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_16px_rgba(0,245,212,0.3)]"
                >
                  Link ABHA Account
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </AppShell>
  );
}
