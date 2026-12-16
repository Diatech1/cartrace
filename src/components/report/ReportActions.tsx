import { useEffect, useRef, useState } from 'react';
import { Copy, MessageCircle, Printer } from '../Icons';

interface ReportActionsProps {
  title: string;
  vin: string;
}

export function ReportActions({ title, vin }: ReportActionsProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    },
    [],
  );

  async function copyLink() {
    const url = window.location.href;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        throw new Error('Clipboard indisponible');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopied(false), 2200);
  }

  const shareText = `Rapport CarTrace — ${title} (VIN ${vin}) : ${window.location.href}`;
  const buttonClass =
    'inline-flex items-center gap-2 rounded-[4px] border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-paper';

  return (
    <div className="no-print flex flex-wrap gap-2">
      <button type="button" onClick={() => window.print()} className={buttonClass}>
        <Printer className="h-4 w-4" />
        Imprimer / PDF
      </button>
      <button type="button" onClick={copyLink} className={buttonClass}>
        <Copy className="h-4 w-4" />
        <span aria-live="polite">{copied ? 'Lien copié' : 'Copier le lien'}</span>
      </button>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass}
      >
        <MessageCircle className="h-4 w-4" />
        WhatsApp
      </a>
    </div>
  );
}
