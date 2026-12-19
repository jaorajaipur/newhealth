import { AppShell } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import { IMAGES, formatINR } from '../data/catalog';

export function ProfileScreen() {
  const { location, bookings, records, claims, abhaId, navigate } = useApp();

  return (
    <AppShell>
      <div className="flex flex-col pb-28 lg:pb-12">
        <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md px-gutter-md lg:px-8 py-3.5 border-b border-outline flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <SafeImage
              src={IMAGES.logo}
              alt="ArogyaPulse Logo"
              fallbackIcon="stethoscope"
              className="w-8 h-8 rounded-full object-cover border border-primary shrink-0 lg:hidden"
            />
            <h1 className="font-headline text-headline-md text-on-surface truncate">
              Patient Profile
            </h1>
          </div>
          <span className="font-label text-label-sm text-secondary shrink-0">Verified Member</span>
        </header>

        <main className="px-gutter-md lg:px-8 pt-gutter-md lg:pt-6 flex flex-col gap-gutter-md">
          {/* Member Identity Card */}
          <section className="bg-surface-container border border-primary/60 rounded-lg p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-full bg-primary-container border-2 border-primary flex items-center justify-center shrink-0">
                <Icon name="person" className="text-primary text-[28px]" />
              </div>
              <div>
                <h2 className="font-headline text-title-lg text-on-surface">Aarav Sharma</h2>
                <p className="font-body text-body-md text-on-surface-variant">{location}</p>
                <p className="font-mono text-mono-md text-primary tabular-nums mt-0.5">
                  {abhaId ? `ABHA: ${abhaId}` : 'ABHA Not Linked'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('insurance')}
              className="px-4 py-2 rounded-full border border-primary text-primary font-label text-label-lg hover:bg-primary-container transition whitespace-nowrap self-start sm:self-center"
            >
              {abhaId ? 'Manage Policy' : 'Link ABHA'}
            </button>
          </section>

          {/* Compact Counts */}
          <section className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => navigate('records')}
              className="bg-surface-container border border-outline hover:border-primary rounded-lg p-3.5 text-center transition-colors"
            >
              <span className="block font-headline text-headline-lg text-primary tabular-nums">
                {records.length}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant">Vault Files</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('insurance')}
              className="bg-surface-container border border-outline hover:border-secondary rounded-lg p-3.5 text-center transition-colors"
            >
              <span className="block font-headline text-headline-lg text-secondary tabular-nums">
                {claims.length}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant">Claims</span>
            </button>
            <div className="bg-surface-container border border-outline rounded-lg p-3.5 text-center">
              <span className="block font-headline text-headline-lg text-tertiary tabular-nums">
                {bookings.length}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant">Bookings</span>
            </div>
          </section>

          {/* Recent Care Activity / Bookings */}
          <section className="flex flex-col gap-3">
            <h2 className="font-headline text-headline-md text-on-surface">
              My Care Bookings &amp; Orders
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {bookings.map((bk) => (
                <article
                  key={bk.id}
                  className="bg-surface-container border border-outline rounded-lg p-gutter-md flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-primary">{bk.type}</span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-secondary-container border border-secondary text-on-secondary-container font-label text-label-sm">
                      {bk.status}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-on-surface">{bk.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">{bk.subtitle}</p>
                  <div className="pt-2 border-t border-outline flex items-center justify-between">
                    <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                      #{bk.id} • {bk.date}
                    </span>
                    <span className="font-headline text-title-md text-primary tabular-nums">
                      {formatINR(bk.amount)}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Emergency Contact Strip */}
          <section className="bg-error-container/60 border border-error/50 rounded-lg p-gutter-md flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Icon name="emergency" className="text-error text-[24px] shrink-0" />
              <div>
                <h3 className="font-title text-title-md text-on-error-container">
                  24/7 Emergency Ambulance
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  National Emergency Helpline • Call 108 / 112
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </AppShell>
  );
}
