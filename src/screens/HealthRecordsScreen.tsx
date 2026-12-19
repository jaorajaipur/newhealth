import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { AppShell } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/catalog';
import type { HealthRecord, RecordCategory, RecordMember } from '../types';

const CATEGORIES: RecordCategory[] = ['Prescriptions', 'Lab Reports', 'Invoices'];
const MEMBERS: ('All' | RecordMember)[] = ['All', 'Self', 'Parents'];

export function HealthRecordsScreen() {
  const { records, addRecord, showToast } = useApp();

  const [category, setCategory] = useState<RecordCategory>('Prescriptions');
  const [memberFilter, setMemberFilter] = useState<'All' | RecordMember>('All');
  const [showUpload, setShowUpload] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<RecordCategory>('Prescriptions');
  const [newMember, setNewMember] = useState<RecordMember>('Self');
  const [newFileName, setNewFileName] = useState<string | undefined>(undefined);
  const [newFileSize, setNewFileSize] = useState<string>('640 KB');
  const fileRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(
    () =>
      records.filter((r) => {
        if (r.category !== category) return false;
        if (memberFilter !== 'All' && r.member !== memberFilter) return false;
        return true;
      }),
    [category, memberFilter, records]
  );

  const accentClasses: Record<HealthRecord['accent'], { box: string; icon: string }> = {
    primary: { box: 'bg-primary-container border-primary/40', icon: 'text-primary' },
    secondary: { box: 'bg-secondary-container border-secondary/40', icon: 'text-secondary' },
    tertiary: { box: 'bg-tertiary-container border-tertiary/40', icon: 'text-tertiary' },
  };

  const handleFilePick = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setNewFileName(file.name);
    if (!newTitle) {
      setNewTitle(file.name.replace(/\.[^.]+$/, ''));
    }
    const kb = Math.max(12, Math.round(file.size / 1024));
    setNewFileSize(kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`);
  };

  const handleUploadSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addRecord({
      title: newTitle.trim(),
      category: newCategory,
      member: newMember,
      fileName: newFileName,
      size: newFileSize,
    });
    setCategory(newCategory);
    setMemberFilter('All');
    setNewTitle('');
    setNewFileName(undefined);
    setShowUpload(false);
  };

  const handleDownload = (record: HealthRecord) => {
    const content = [
      'ArogyaPulse ABDM Encrypted Health Record',
      '----------------------------------------',
      `Document: ${record.title}`,
      `Category: ${record.category}`,
      `Patient: ${record.member}`,
      `Issued by: ${record.issuer}`,
      `Date: ${record.date}`,
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${record.title.replace(/[^a-zA-Z0-9_-]+/g, '_')}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast(`Downloaded "${record.title}"`, 'cyan');
  };

  const handleShare = async (record: HealthRecord) => {
    const text = `ArogyaPulse Record: ${record.title} (${record.date}) — Issued by ${record.issuer}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Record summary copied to clipboard', 'green');
    } catch {
      showToast('Share link ready for encrypted ABDM transfer', 'cyan');
    }
  };

  return (
    <AppShell>
      <div className="flex flex-col pb-36 lg:pb-12">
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
                Health Records Vault
              </h1>
              <span className="font-label text-label-sm text-secondary">
                ABDM Encrypted • {records.length} Files
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowUpload(true)}
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_16px_rgba(0,245,212,0.3)]"
            >
              <Icon name="add" className="text-[18px]" />
              <span>Upload Record</span>
            </button>
            <span className="w-9 h-9 rounded-full bg-surface-container border border-secondary/60 flex items-center justify-center shrink-0">
              <Icon name="lock" className="text-secondary text-[20px]" />
            </span>
          </div>
        </header>

        <main className="px-gutter-md lg:px-8 pt-gutter-md lg:pt-6 flex flex-col gap-gutter-md">
          {/* ABDM Encrypted Vault Banner */}
          <div className="relative rounded-lg overflow-hidden border border-outline bg-surface-container">
            <SafeImage
              src={IMAGES.healthVaultBanner}
              alt="ABDM Encrypted Digital Health Vault"
              fallbackIcon="verified_user"
              className="w-full h-28 lg:h-40 object-cover"
            />
            <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container border border-secondary text-on-secondary-container font-label text-label-sm">
              256-Bit ABDM Vault
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            {/* Segmented Tabs */}
            <div className="grid grid-cols-3 gap-1 bg-surface-container border border-outline rounded-full p-1 sm:w-[380px]">
              {CATEGORIES.map((tab) => {
                const active = tab === category;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setCategory(tab)}
                    className={`py-2 px-2 rounded-full font-label text-label-sm text-center whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-primary text-on-primary shadow-[0_0_12px_rgba(0,245,212,0.25)]'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Family Member Filter Pills */}
            <div className="flex items-center gap-2">
              {MEMBERS.map((m) => {
                const active = m === memberFilter;
                return (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setMemberFilter(m)}
                    className={`px-3.5 py-1.5 rounded-full font-label text-label-lg transition-colors ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container border border-outline-variant text-on-surface hover:border-primary'
                    }`}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chronological Dark PDF Document Cards */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {filtered.length === 0 ? (
              <div className="lg:col-span-2 bg-surface-container border border-outline rounded-lg p-8 text-center flex flex-col items-center gap-2">
                <Icon name="folder_open" className="text-primary text-[32px]" />
                <p className="font-title text-title-md text-on-surface">
                  No {category.toLowerCase()} for {memberFilter}
                </p>
                <p className="font-body text-body-md text-on-surface-variant">
                  Upload a document to keep it safely encrypted in your ABDM vault.
                </p>
              </div>
            ) : (
              filtered.map((record) => {
                const style = accentClasses[record.accent];
                return (
                  <article
                    key={record.id}
                    className="bg-surface-container border border-outline hover:border-primary/60 rounded-lg p-gutter-md flex items-center justify-between gap-3 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-11 h-11 rounded-md border flex items-center justify-center shrink-0 ${style.box}`}
                      >
                        <Icon name="picture_as_pdf" className={`${style.icon} text-[22px]`} />
                      </span>
                      <div className="min-w-0">
                        <h2 className="font-title text-title-md text-on-surface truncate">
                          {record.title}
                        </h2>
                        <p className="font-body text-body-md text-on-surface-variant truncate">
                          {record.member} • {record.date} • {record.size}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => void handleShare(record)}
                        aria-label={`Share ${record.title}`}
                        className="w-9 h-9 rounded-full bg-surface-container-low border border-outline text-primary flex items-center justify-center hover:border-primary"
                      >
                        <Icon name="share" className="text-[18px]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownload(record)}
                        aria-label={`Download ${record.title}`}
                        className="w-9 h-9 rounded-full bg-surface-container-low border border-outline text-primary flex items-center justify-center hover:border-primary"
                      >
                        <Icon name="download" className="text-[18px]" />
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </section>
        </main>

        {/* Glowing Electric Cyan Floating Action Button (Mobile) */}
        <div className="lg:hidden fixed bottom-20 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[398px] z-30 flex justify-end pointer-events-none">
          <button
            type="button"
            onClick={() => setShowUpload(true)}
            className="pointer-events-auto inline-flex items-center gap-2 px-4 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_20px_rgba(0,245,212,0.4)]"
          >
            <Icon name="add" className="text-[20px]" />
            <span>Upload Record</span>
          </button>
        </div>
      </div>

      {/* Upload Record Modal */}
      {showUpload && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end lg:items-center justify-center p-0 lg:p-4"
          onClick={() => setShowUpload(false)}
        >
          <form
            onSubmit={handleUploadSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[430px] bg-surface-container border border-outline-variant rounded-t-3xl lg:rounded-2xl p-5 flex flex-col gap-3.5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-title-lg text-on-surface">
                Upload to Health Vault
              </h3>
              <button
                type="button"
                onClick={() => setShowUpload(false)}
                aria-label="Close upload modal"
                className="w-9 h-9 rounded-full bg-surface-container-low border border-outline flex items-center justify-center text-on-surface-variant"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            <input
              ref={fileRef}
              type="file"
              accept=".pdf,image/*"
              onChange={handleFilePick}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="rounded-xl border border-dashed border-primary bg-surface-container-low p-4 flex items-center justify-center gap-2 text-primary font-label text-label-lg hover:bg-primary-container/40 transition"
            >
              <Icon name="upload_file" className="text-[20px]" />
              <span className="truncate">{newFileName ?? 'Choose PDF or Photo'}</span>
            </button>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">
                Document Title
              </span>
              <input
                type="text"
                required
                placeholder="e.g. Blood Sugar Report — Dr. Verma"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="rounded-lg bg-surface-container-low border border-outline px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">Category</span>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as RecordCategory)}
                  className="rounded-lg bg-surface-container-low border border-outline px-3 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c} className="bg-surface-container text-on-surface">
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">Member</span>
                <select
                  value={newMember}
                  onChange={(e) => setNewMember(e.target.value as RecordMember)}
                  className="rounded-lg bg-surface-container-low border border-outline px-3 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
                >
                  <option value="Self" className="bg-surface-container text-on-surface">
                    Self
                  </option>
                  <option value="Parents" className="bg-surface-container text-on-surface">
                    Parents
                  </option>
                </select>
              </label>
            </div>

            <button
              type="submit"
              className="mt-1 w-full py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_18px_rgba(0,245,212,0.32)]"
            >
              Encrypt &amp; Save Record
            </button>
          </form>
        </div>
      )}
    </AppShell>
  );
}
