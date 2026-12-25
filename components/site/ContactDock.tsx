'use client';

import { usePathname } from 'next/navigation';
import { telHref, waHref } from '@/lib/contact';
import { useSettings } from './SettingsContext';

// Floating call / WhatsApp / email buttons on the right edge of every public page.
export default function ContactDock() {
  const { phone, whatsapp, email } = useSettings();
  if (usePathname().startsWith('/admin')) return null;
  return (
    <div className="dock">
      <a href={telHref(phone)} aria-label={'Call ' + phone} title={'Call ' + phone}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z" /></svg>
      </a>
      {whatsapp && (
        <a className="wa" href={waHref(whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 21l1.7-4.9A9 9 0 1 1 8 19.3z" />
            <path fill="currentColor" stroke="none" d="M9 7.6c.3-.1.7-.2.9.3l.8 1.8c.1.3-.4.9-.7 1.2.8 1.6 2 2.7 3.7 3.500.3-.3.8-1.1 1.1-1.100l1.800.9c.3.2.2 1.1-.4 1.700-.7.7-1.900 1-3.200.6-3.100-.9-5.200-3.400-5.800-5-.5-1.500.4-3.200 1.800-3.900z" />
          </svg>
        </a>
      )}
      {email && (
        <a href={'mailto:' + email} aria-label={'Email ' + email} title={'Email ' + email}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
        </a>
      )}
    </div>
  );
}
