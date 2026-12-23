import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronRight,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  UserPlus,
} from 'lucide-react';
import { CONTACT_PROFILE } from './data/contact';
import { downloadVCard } from './utils/vcard';

interface SecondaryAction {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  external: boolean;
  icon: typeof MessageCircle;
}

const SECONDARY_ACTIONS: SecondaryAction[] = [
  {
    id: 'whatsapp',
    label: 'Escribir por WhatsApp',
    sublabel: CONTACT_PROFILE.phoneDisplay,
    href: CONTACT_PROFILE.whatsappUrl,
    external: true,
    icon: MessageCircle,
  },
  {
    id: 'call',
    label: 'Llamar ahora',
    sublabel: CONTACT_PROFILE.phoneDisplay,
    href: `tel:${CONTACT_PROFILE.phoneE164}`,
    external: false,
    icon: Phone,
  },
  {
    id: 'website',
    label: 'Ver sitio web y servicios',
    sublabel: CONTACT_PROFILE.websiteLabel,
    href: CONTACT_PROFILE.websiteUrl,
    external: true,
    icon: Globe,
  },
  {
    id: 'maps',
    label: 'Cómo llegar (Waze / Google Maps)',
    sublabel: CONTACT_PROFILE.cityShort,
    href: CONTACT_PROFILE.mapsUrl,
    external: true,
    icon: MapPin,
  },
];

export default function App() {
  const [saved, setSaved] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleSaveContact = () => {
    downloadVCard(CONTACT_PROFILE);
    setSaved(true);

    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setSaved(false);
    }, 3200);
  };

  return (
    <div className="clinical-canvas min-h-[100svh] w-full flex flex-col items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
      <main className="w-full max-w-[420px]">
        <article
          aria-label={`Tarjeta digital de ${CONTACT_PROFILE.fullName}`}
          className="bg-white rounded-[28px] shadow-[0_24px_60px_-16px_rgba(4,20,34,0.48),0_2px_10px_rgba(4,20,34,0.12)] overflow-hidden"
        >
          {/* Top accent band keeping focus clean inside the white card */}
          <div className="px-6 pt-9 pb-7 text-center sm:px-8 sm:pt-10">
            <div
              aria-hidden="true"
              className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-[#138A8A] text-white shadow-[0_12px_28px_-10px_rgba(19,138,138,0.65)] ring-4 ring-[#138A8A]/12"
            >
              <span className="font-display text-[32px] font-bold tracking-tight leading-none select-none">
                {CONTACT_PROFILE.initials}
              </span>
            </div>

            <h1 className="font-display text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#0F2537] text-balance">
              {CONTACT_PROFILE.fullName}
            </h1>

            <p className="mt-2 text-[15px] font-semibold text-[#138A8A]">
              {CONTACT_PROFILE.role}
            </p>

            <p className="mt-1.5 text-[14px] text-[#486581]">
              {CONTACT_PROFILE.organization}
              <span aria-hidden="true" className="mx-1.5 text-[#9FB3C8]">
                ·
              </span>
              Zona 10, Guatemala
            </p>

            {/* Primary Action: Download real vCard 3.0 */}
            <button
              type="button"
              onClick={handleSaveContact}
              className="mt-7 w-full min-h-[54px] px-5 py-3.5 rounded-2xl bg-[#138A8A] hover:bg-[#0F7373] active:bg-[#0B5C5C] active:scale-[0.985] text-white font-semibold text-[15.5px] leading-snug tracking-[0.005em] flex items-center justify-center gap-2.5 shadow-[0_10px_22px_-8px_rgba(19,138,138,0.6)] transition-[background-color,transform,box-shadow] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D5E] focus-visible:ring-offset-2"
            >
              {saved ? (
                <>
                  <Check className="h-5 w-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                  <span>Contacto guardado</span>
                </>
              ) : (
                <>
                  <UserPlus className="h-5 w-5 shrink-0" strokeWidth={2.1} aria-hidden="true" />
                  <span>Guardar contacto en mi teléfono</span>
                </>
              )}
            </button>
          </div>

          {/* Stacked secondary contact actions */}
          <nav
            aria-label="Opciones de contacto"
            className="px-6 pb-6 sm:px-8 sm:pb-7"
          >
            <div className="flex flex-col gap-3">
              {SECONDARY_ACTIONS.map((action) => {
                const Icon = action.icon;
                return (
                  <a
                    key={action.id}
                    href={action.href}
                    target={action.external ? '_blank' : undefined}
                    rel={action.external ? 'noopener noreferrer' : undefined}
                    className="group w-full min-h-[56px] px-4 py-3 rounded-2xl bg-[#F4F8FA] hover:bg-[#E9F2F5] active:scale-[0.99] border border-[#E1EBF0] text-[#0F2537] flex items-center gap-3.5 transition-[background-color,border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#138A8A] focus-visible:ring-offset-2"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0F3D5E] border border-[#DCE7ED] group-hover:text-[#138A8A] group-hover:border-[#138A8A]/25 transition-colors duration-150"
                    >
                      <Icon className="h-[19px] w-[19px]" strokeWidth={2} />
                    </span>

                    <span className="min-w-0 flex-1 text-left">
                      <span className="block text-[14.5px] font-semibold leading-tight text-[#0F2537] truncate">
                        {action.label}
                      </span>
                      <span className="mt-0.5 block text-[12.5px] font-medium leading-tight text-[#567189] tabular-nums truncate">
                        {action.sublabel}
                      </span>
                    </span>

                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-[#8FA5B8] group-hover:text-[#138A8A] group-hover:translate-x-0.5 transition-[color,transform] duration-150"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </nav>

          {/* Subtle clinic address and email footer inside the card */}
          <div className="border-t border-[#E6EEF2] bg-[#FAFDFE] px-6 py-4 sm:px-8">
            <div className="flex flex-col gap-2 text-[13px] text-[#486581]">
              <a
                href={`mailto:${CONTACT_PROFILE.email}`}
                className="inline-flex items-center gap-2 hover:text-[#0F3D5E] transition-colors w-fit focus-visible:outline-none focus-visible:underline"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#138A8A]" strokeWidth={2} aria-hidden="true" />
                <span className="truncate">{CONTACT_PROFILE.email}</span>
              </a>
              <p className="leading-snug text-[#567189]">
                {CONTACT_PROFILE.addressFull}
              </p>
            </div>
          </div>
        </article>

        <footer className="mt-6 text-center">
          <p className="text-[12.5px] font-medium tracking-[0.01em] text-white/75">
            Tarjeta Digital por Anvora
          </p>
        </footer>
      </main>
    </div>
  );
}
