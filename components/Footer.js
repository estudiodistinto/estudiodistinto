'use client';
import { useLang } from '@/lib/lang';
import { contacto } from '@/lib/i18n';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {t.footer.rights}</span>
      <span>
        <a href={`mailto:${contacto.email}`}>{contacto.email}</a> ·{' '}
        <a href={contacto.instagramUrl} target="_blank" rel="noopener noreferrer">{contacto.instagram}</a>
      </span>
    </footer>
  );
}
