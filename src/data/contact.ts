export interface ContactProfile {
  fullName: string;
  firstName: string;
  lastName: string;
  prefix: string;
  initials: string;
  organization: string;
  role: string;
  cityShort: string;
  phoneDisplay: string;
  phoneE164: string;
  email: string;
  websiteUrl: string;
  websiteLabel: string;
  addressStreet: string;
  addressCity: string;
  addressCountry: string;
  addressFull: string;
  whatsappUrl: string;
  mapsUrl: string;
  vcardFileName: string;
}

export const CONTACT_PROFILE: ContactProfile = {
  fullName: 'Dra. Sofía Morales',
  firstName: 'Sofía',
  lastName: 'Morales',
  prefix: 'Dra.',
  initials: 'SM',
  organization: 'Clínica Vida Activa',
  role: 'Fisioterapeuta y Rehabilitación',
  cityShort: 'Zona 10, Ciudad de Guatemala',
  phoneDisplay: '+502 5000 0000',
  phoneE164: '+50250000000',
  email: 'sofia@clinicavidaactiva.gt',
  websiteUrl: 'https://workers.dev',
  websiteLabel: 'workers.dev',
  addressStreet: '6a avenida 11-40, zona 10',
  addressCity: 'Ciudad de Guatemala',
  addressCountry: 'Guatemala',
  addressFull: '6a avenida 11-40, zona 10, Ciudad de Guatemala',
  whatsappUrl:
    'https://wa.me/50250000000?text=Hola%20Dra.%20Sof%C3%ADa%20Morales%2C%20me%20gustar%C3%ADa%20informaci%C3%B3n%20sobre%20citas%20en%20Cl%C3%ADnica%20Vida%20Activa.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=6a+avenida+11-40,+zona+10,+Ciudad+de+Guatemala',
  vcardFileName: 'Dra-Sofia-Morales.vcf',
};
