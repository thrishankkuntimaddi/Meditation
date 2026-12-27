import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useSettings } from '../../hooks/useStore';
import { isDark } from '../../lib/theme';
import { platform } from '../../native';
import BrandMark from '../BrandMark';
import { Icon, IconButton, Row, RowGroup, SectionLabel } from '../ui';

export const SUPPORT_EMAIL = 'poelysproducts@gmail.com';

type Doc = 'privacy' | 'terms';
const DOCS: Record<Doc, { file: string; title: string }> = {
  privacy: { file: 'privacy.html', title: 'Privacy Policy' },
  terms: { file: 'terms.html', title: 'Terms of Service' },
};

/** Full-screen reader for the bundled legal pages: works offline on every platform. */
const LegalSheet: React.FC<{ doc: Doc; onClose: () => void }> = ({ doc, onClose }) => {
  const { theme } = useSettings();
  const src = `${import.meta.env.BASE_URL}${DOCS[doc].file}?embedded&theme=${isDark(theme) ? 'dark' : 'light'}`;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[300] bg-bg flex flex-col animate-fade-in" role="dialog" aria-modal="true" aria-label={DOCS[doc].title}>
      <div className="flex items-center gap-2 px-3 border-b border-line/10" style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 8px)', paddingBottom: 8 }}>
        <IconButton icon="chevronLeft" label="Close" onClick={onClose} />
        <h2 className="text-base font-normal text-ink2">{DOCS[doc].title}</h2>
      </div>
      <iframe title={DOCS[doc].title} src={src} className="flex-1 w-full border-0 bg-bg" />
    </div>,
    document.body,
  );
};

const AboutSection: React.FC = () => {
  const [open, setOpen] = useState<Doc | null>(null);
  const [copied, setCopied] = useState(false);

  const contact = () => {
    // The desktop shell can't hand mailto: links to a mail app, so copy instead
    if (platform === 'desktop') {
      navigator.clipboard?.writeText(SUPPORT_EMAIL).then(() => setCopied(true)).catch(() => {});
    } else {
      window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('Meditation app')}`;
    }
  };

  const chevron = <Icon name="chevronRight" size={16} className="text-faint" />;

  return (
    <section>
      <SectionLabel>About</SectionLabel>
      <RowGroup>
        <Row icon="lock" title="Privacy Policy" subtitle="No ads, no tracking. Your data stays yours." onClick={() => setOpen('privacy')} right={chevron} />
        <Row icon="info" title="Terms of Service" onClick={() => setOpen('terms')} right={chevron} />
        <Row icon="mail" title="Contact support" subtitle={copied ? `Copied ${SUPPORT_EMAIL}` : SUPPORT_EMAIL} onClick={contact} right={chevron} />
      </RowGroup>
      <BrandMark variant="stacked" className="mt-8 opacity-90" />
      <p className="mt-3 text-center text-xs text-faint">
        Version {__APP_VERSION__} · {platform === 'web' ? 'Web' : platform === 'desktop' ? 'Desktop' : 'Android'}
      </p>
      {open && <LegalSheet doc={open} onClose={() => setOpen(null)} />}
    </section>
  );
};

export default AboutSection;
