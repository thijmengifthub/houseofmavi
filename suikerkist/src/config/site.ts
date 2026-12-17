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
  mode: 'none',
  url: '', // bv. de boekingslink die Zenchef aanlevert
  provider: 'Zenchef',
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
  url: '', // externe werken-bij-website, bv. 'https://werkenbij…'
};

/* ---------------------------------------------------------------------------
 *  CONTACT & ADRES
 *  Alleen ingevulde velden worden getoond.
 * ------------------------------------------------------------------------ */
export const contact = {
  street: '', // straat + huisnummer, bv. 'Havermarkt 00'
  area: 'Havermarkt',
  postalCode: '',
  city: 'Breda',
  phone: '', // weergave, bv. '076 000 00 00'
  phoneHref: '', // bv. '+31760000000'
  email: '',
  mapsUrl: '', // link naar Google Maps
};

/* ---------------------------------------------------------------------------
 *  OPENINGSTIJDEN
 *  Voorbeeld: { days: 'Ma t/m do', hours: '10:00 – 00:00' }
 * ------------------------------------------------------------------------ */
export const openingHours: { days: string; hours: string }[] = [];

/* ---------------------------------------------------------------------------
 *  SOCIAL MEDIA
 *  Voorbeeld: { label: 'Instagram', url: 'https://www.instagram.com/…' }
 * ------------------------------------------------------------------------ */
export const socials: { label: string; url: string }[] = [];

/* ---------------------------------------------------------------------------
 *  Afgeleide helpers (niet aanpassen)
 * ------------------------------------------------------------------------ */
export const hasReservation = reservation.mode !== 'none' && reservation.url !== '';

/** Waar een "Reserveer"-knop naartoe gaat. */
export const reserveHref =
  reservation.mode === 'link' && reservation.url ? reservation.url : '#reserveren';
export const reserveIsExternal = reservation.mode === 'link' && reservation.url !== '';
