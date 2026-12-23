import type { ContactProfile } from '../data/contact';

function escapeVCardValue(value: string): string {
  return value
    .replaceAll('\\', '\\\\')
    .replaceAll(';', '\\;')
    .replaceAll(',', '\\,')
    .replaceAll('\n', '\\n');
}

export function buildVCardContent(profile: ContactProfile): string {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escapeVCardValue(profile.lastName)};${escapeVCardValue(profile.firstName)};;${escapeVCardValue(profile.prefix)};`,
    `FN:${escapeVCardValue(profile.fullName)}`,
    `ORG:${escapeVCardValue(profile.organization)}`,
    `TITLE:${escapeVCardValue(profile.role)}`,
    `TEL;TYPE=CELL,VOICE:${profile.phoneDisplay}`,
    `EMAIL;TYPE=INTERNET,WORK:${profile.email}`,
    `URL:${profile.websiteUrl}`,
    `ADR;TYPE=WORK:;;${escapeVCardValue(profile.addressStreet)};${escapeVCardValue(profile.addressCity)};;;${escapeVCardValue(profile.addressCountry)}`,
    `NOTE:${escapeVCardValue(`${profile.role} — ${profile.organization}, ${profile.addressFull}`)}`,
    'END:VCARD',
  ];

  return `${lines.join('\r\n')}\r\n`;
}

export function downloadVCard(profile: ContactProfile): void {
  const vcard = buildVCardContent(profile);
  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = profile.vcardFileName;
  link.rel = 'noopener';
  link.style.display = 'none';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Delay revocation slightly so mobile browsers finish initiating the file download.
  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 1500);
}
