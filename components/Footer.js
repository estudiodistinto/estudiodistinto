'use client';
import { useLang } from '@/lib/lang';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {t.footer.rights}</span>
    </footer>
  );
}
