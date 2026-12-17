/**
 * ============================================================================
 *  SUIKERKIST: CENTRALE CONFIGURATIE
 * ============================================================================
 *  Alle externe links, contactgegevens en de reserveringskoppeling staan hier.
 *  Pas dit bestand aan; de rest van de site leest hieruit.
 *
 *  Regel: een leeg veld ('' of []) wordt NIET getoond op de site.
 *  Zo verschijnen er nooit lege of kapotte links. In `npm run dev` krijg je
 *  op die plekken wel een gestippelde hint, zodat je ziet wat nog ontbreekt.
 *
 *  Zie README.md, "Links en reserveringstool aanpassen", voor uitleg.
 * ============================================================================
 */

export type ReservationMode = 'none' | 'link' | 'embed';

export const site = {
  name: 'Suikerkist',
  /** Wordt gebruikt voor canonical URL en Open Graph. Zonder slash aan het eind. */
  url: 'https://www.suikerkist.nl', // TODO: controleer het definitieve domein
  locale: 'nl_NL',
  title: 'Suikerkist | Urban Grand Café op de Havermarkt in Breda',
  description:
    'Geen stijf gedoe, maar échte Brabantse gastvrijheid. Suikerkist is hét Urban Grand Café op de Havermarkt in Breda. Lunch, borrel en diner.',
  themeColor: '#1e1e1c',
};

/* ---------------------------------------------------------------------------
 *  RESERVEREN
 * ---------------------------------------------------------------------------
 *  mode: 'none'  → nog geen koppeling; er verschijnt geen reserveringsknop
 *                  die nergens heen gaat. Er staat een nette fallback
 *                  (telefoon/e-mail als die hieronder zijn ingevuld).
 *  mode: 'link'  → alle "Reserveer"-knoppen openen `url` (bijv. de
 *                  Zenchef-boekingspagina) in een nieuw tabblad.
 *  mode: 'embed' → de reserveringsmodule wordt in de sectie #reserveren
 *                  geladen als iframe met `url`. Knoppen scrollen ernaartoe.
 *
 *  Officiële widget-snippet van Zenchef (of een andere aanbieder)?
 *  Plak die in src/components/ReservationEmbed.astro en zet mode op 'embed'.
 * ------------------------------------------------------------------------ */
export const reservation: {
  mode: ReservationMode;
  url: string;
  provider: string;
  embedHeight: number;
} = {
  mode: 'link',
  url: 'https://www.sevenrooms.com/explore/suikerkist/reservations/create/search/',
  provider: 'SevenRooms',
  embedHeight: 720,
};

/* ---------------------------------------------------------------------------
 *  MENUKAARTEN (PDF's in /public/menukaart/)
 *  Vervang een PDF door hem met dezelfde bestandsnaam te overschrijven,
 *  of pas hier het pad aan.
 * ------------------------------------------------------------------------ */
export const menus = [
  { key: 'lunch', label: 'Lunch', file: '/menukaart/suikerkist-lunch.pdf' },
  { key: 'diner', label: 'Diner', file: '/menukaart/suikerkist-diner.pdf' },
  { key: 'drinks', label: 'Drinks', file: '/menukaart/suikerkist-drinks.pdf' },
] as const;

/** Menukaart die de knop "Bekijk de menukaart" in de hero opent. */
export const primaryMenu = '#menukaart';

/* ---------------------------------------------------------------------------
 *  WERKEN BIJ
 * ------------------------------------------------------------------------ */
export const careers = {
  url: 'https://werkenbijvanaschhoreca.nl/vacatures/?brx_tvnkkc%5B%5D=suikerkist',
};

/* ---------------------------------------------------------------------------
 *  CONTACT & ADRES
 *  Alleen ingevulde velden worden getoond.
 * ------------------------------------------------------------------------ */
export const contact = {
  street: 'Havermarkt 2',
  area: 'Havermarkt',
  postalCode: '4811 WG',
  city: 'Breda',
  phone: '076 303 1141',
  phoneHref: '+31763031141',
  email: '',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Suikerkist%2C+Havermarkt+2%2C+4811+WG+Breda'
};

/* ---------------------------------------------------------------------------
 *  OPENINGSTIJDEN
 *  `schema` is de notatie voor Google (schema.org), bv. 'Mo-We 12:00-23:00'.
 * ------------------------------------------------------------------------ */
export const openingHours: { days: string; hours: string; schema: string }[] = [
  { days: 'Ma t/m wo', hours: '12:00 – 23:00', schema: 'Mo-We 12:00-23:00' },
  { days: 'Donderdag', hours: '12:00 – 00:00', schema: 'Th 12:00-24:00' },
  { days: 'Vr & za', hours: '12:00 – 01:00', schema: 'Fr-Sa 12:00-01:00' },
  { days: 'Zondag', hours: '12:00 – 23:00', schema: 'Su 12:00-23:00' },
];

/* ---------------------------------------------------------------------------
 *  SOCIAL MEDIA
 *  Voorbeeld: { label: 'Instagram', url: 'https://www.instagram.com/…' }
 * ------------------------------------------------------------------------ */
export const socials: { label: string; url: string }[] = [
  { label: 'Instagram', url: 'https://www.instagram.com/suikerkist/' },
  { label: 'Facebook', url: 'https://www.facebook.com/suikerkist' },
  { label: 'TikTok', url: 'https://www.tiktok.com/@suikerkist' },
];

/* ---------------------------------------------------------------------------
 *  Afgeleide helpers (niet aanpassen)
 * ------------------------------------------------------------------------ */
export const hasReservation = reservation.mode !== 'none' && reservation.url !== '';

/** Waar een "Reserveer"-knop naartoe gaat. */
export const reserveHref =
  reservation.mode === 'link' && reservation.url ? reservation.url : '#reserveren';
export const reserveIsExternal = reservation.mode === 'link' && reservation.url !== '';
