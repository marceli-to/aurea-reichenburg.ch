import { contact } from './site';

// Texts that appear on more than one page or in llms.txt. Page copy that only appears once lives in the page.

export const apartments = [
  { count: 21, rooms: '2.5' },
  { count: 18, rooms: '3.5' },
  { count: 15, rooms: '4.5' },
  { count: 6, rooms: '5.5' },
];

export const highlights = [
  { icon: 'schwimmteich', label: 'Schwimmteich' },
  { icon: 'schrebergaerten', label: 'Schrebergärten mit Gemüsebeet' },
  { icon: 'spielflaeche', label: 'Spielfläche' },
  { icon: 'sauna', label: 'Sauna mit Ruheraum' },
  { icon: 'emobility', label: 'E-Mobility' },
] as const;

/** Expected move-in dates, in the order the buildings are completed */
export const moveIn = [
  { building: 'Auhof 11', date: '01.02.2028' },
  { building: 'Auhof 18', date: '01.04.2028' },
  { building: 'Auhof 9', date: '01.06.2028' },
];

/** Footnote to the move-in dates (home page and FAQ) */
export const moveInNote =
  'Änderungen von +1 Monat bleiben vorbehalten. Der definitive Bezugstermin wird den zukünftigen Mieterinnen und Mietern mind. 5 Monate vor Mietbeginn bestätigt.';

export const applicationsFrom = '03.03.2027';

// Accordion answers are HTML: paragraphs, lists and links
const p = (...paragraphs: string[]) => paragraphs.map((text) => `<p>${text}</p>`).join('');
const ul = (...items: string[]) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
const a = (href: string, text: string) => `<a href="${href}" class="underline">${text}</a>`;
const siteLink = a('/', 'www.aurea-reichenburg.ch');
const sanjoLink = a(contact.url, 'www.sanjo.ch');

export const faq = [
  {
    question: 'Wann ist der Bezugstermin der Wohnungen?',
    answer:
      p('Die Gebäude werden etappenweise erstellt und vermietet. Die voraussichtlichen Bezugstermine sind wie folgt:') +
      ul(...moveIn.map(({ building, date }) => `${building}: ${date}`)) +
      p(moveInNote),
  },
  {
    question: 'Ab wann kann ich meine Bewerbung einsenden?',
    answer: p(
      `Die drei Gebäude werden etappenweise fertiggestellt. Entsprechend erfolgt auch die Vermietung gestaffelt. Ab dem ${applicationsFrom} können Bewerbungen für die Wohneinheiten in Haus 11 eingereicht werden.`,
      `Wählen Sie Ihre Wunschwohnung direkt im ${a('/angebot/', 'Navigator')} aus und reichen Sie Ihre Bewerbung über den bereitgestellten Link digital ein.`,
      `Für die Wohnungen in Haus 9 und 18 können Sie sich zu einem späteren Zeitpunkt bewerben. Das Startdatum wird auf den Webseiten ${siteLink} sowie auf ${sanjoLink} publiziert.`,
    ),
  },
  {
    question: 'Welche Unterlagen sind für die Bewerbung erforderlich?',
    answer: p(
      'Für die Prüfung der Bewerbung ist ein aktueller Betreibungsregisterauszug (nicht älter als drei Monate) pro Person, welche im Mietvertrag aufgeführt ist, erforderlich. Zudem benötigen wir die Kontaktangaben, um Referenzen bei Ihrem Arbeitgeber sowie bei Ihrem aktuellen Vermieter einholen zu können.',
      'Sollten Sie derzeit in keinem aktiven Arbeitsverhältnis stehen, bitten wir Sie, stattdessen Angaben zu Ihrem aktuellen Einkommen zu machen. Falls im Rahmen der Bewerberauswahl weitere Unterlagen erforderlich sind, wird sich die Verwaltung direkt bei Ihnen melden.',
    ),
  },
  {
    question: 'Gibt es eine Sicherheitsleistung und wie hoch ist sie?',
    answer: p(
      'Ja. Das Mietzinsdepot für diese Wohnung beträgt max. 3 Monatsmietzinse und ist vor der Wohnungsübergabe auf ein Mietzinskautionskonto der Schwyzer Kantonalbank einzubezahlen. Versicherungslösungen (wie z.B. Swisscaution) werden nicht akzeptiert.',
    ),
  },
  {
    question: 'Sind Haustiere erlaubt?',
    answer: p('Katzen sind erlaubt, Hunde und alle weiteren Tierarten gegen Anfrage.'),
  },
  {
    question: 'Welche Parkplätze stehen zur Verfügung und wie viel beträgt der Mietzins?',
    answer:
      p('Folgende Möglichkeiten stehen zur Verfügung:') +
      ul(
        'Einstellplätze: Der monatliche Mietzins beträgt CHF 140.00.',
        'Abstellplätze vor der Liegenschaft Auhof 11: Der monatliche Mietzins beträgt CHF 80.00.',
      ) +
      p('Pro Parkplatz wird ein separater Mietvertrag abgeschlossen.'),
  },
  {
    question: 'Kann die Wohnung vor der Bewerbung vor Ort besichtigt werden?',
    answer: p(
      `Da sich die Wohnungen zum Zeitpunkt der Vermietung noch im Bau befinden, sind Besichtigungen vor Ort nicht möglich. Damit Sie sich dennoch ein möglichst gutes Bild von Ihrem zukünftigen Zuhause machen können, stehen Ihnen auf unserer Webseite ${siteLink} detaillierte Grundrisspläne sowie attraktive 3D-Visualisierungen zur Verfügung.`,
    ),
  },
  {
    question: 'Wie erhalte ich einen Grundrissplan mit den jeweiligen Massen der Wohnung?',
    answer: p(
      `Die Grundrisspläne inkl. Massstab zur Vermessung sind im ${a('/angebot/', 'Navigator')} bei den verfügbaren Objekten hinterlegt.`,
    ),
  },
  {
    question: 'Besteht die Möglichkeit, mein Elektroauto in der Tiefgarage zu laden?',
    answer: p(
      'Ja, die Garagenplätze sind für E-Mobility vorbereitet. Über die genauen Konditionen und Bestellmöglichkeiten fragen Sie bitte bei der Verwaltung an.',
    ),
  },
  {
    question: 'Wo befindet sich die Sauna und wie kann sie benützt werden?',
    answer: p(
      'Die Sauna inklusive Ruhebereich befindet sich im Erdgeschoss der Liegenschaft Auhof 11. Alle Mieterinnen und Mieter haben die Möglichkeit, über die Sanjo-App einen Zeit-Slot im Voraus zu reservieren und die Sauna während den Betriebszeiten zu benützen.',
      'Während des gebuchten Zeitfensters steht die Sauna inklusive Ruheraum ausschliesslich der jeweiligen Mietpartei zur privaten Nutzung zur Verfügung. Die Mitnahme von externen Personen ist nicht gestattet.',
    ),
  },
  {
    question: 'Was ist zum Schwimmteich zu wissen?',
    answer: p(
      'Nördlich der Häuser 9 und 11 lädt ein naturnah gestalteter Schwimmteich zum Verweilen und Entspannen ein. Dieser steht allen Mieterinnen und Mietern zur gemeinschaftlichen Nutzung zur Verfügung. Die entsprechenden Nutzungsregeln werden zu gegebener Zeit von der Verwaltung kommuniziert.',
      'Der Schwimmteich ist gleichzeitig als Retentionsbecken konzipiert und bietet ein natürliches Badeerlebnis in einer Umgebung ohne Fische.',
    ),
  },
  {
    question: 'Was ist zu den Schrebergärten zu wissen?',
    answer: p(
      'Die Schrebergärten inkl. dem dazugehörigen Beet können separat dazugemietet werden und dürfen von der Mietpartei während der jährlichen Nutzungsperiode hinweg frei verfügt und unterhalten werden.',
    ),
  },
  {
    question: 'Wo kann ich mich über den aktuellen Baufortschritt informieren?',
    answer: p(`Aktuelle Informationen zum Baufortschritt sowie regelmässige Updates finden Sie auf unserer Webseite ${sanjoLink}.`),
  },
];

/** Baubeschrieb (as in the PDF, public/aurea-baubeschrieb.pdf) */
export const construction = {
  date: '11.2026',
  items: Object.entries({
    Fassade: ['Schindel in Lärche'],
    Fenster: ['Holz-Metallfenster mit 3-fach Isolierverglasung'],
    Sonnenschutz: [
      'Rollladen, elektronisch bedienbar',
      'Loggia: Vorhang',
      'Attikaterrasse/Gartensitzplatz: Gelenkarmmarkise (1 Stk. pro Wohnung)',
    ],
    Aussenfläche: ['Boden: Feinsteinzeugplatten', 'Stromanschluss', 'Lampe'],
    Wohnbereich: [
      'Boden: Parkett, Eiche natur geölt, rustikal',
      'Wände: Abrieb, cremeweiss gestrichen',
      'Decke: Weissputz, weiss gestrichen',
      'Eingelassene Vorhangschienen',
      'Glasfaseranschluss',
    ],
    Küche: [
      'Induktionskochfeld',
      'Geschirrspülmaschine',
      'Kühlschrank: Einbau Kühl-Gefrierkombi, 2-türig',
      'Backofen: Multi-Dampfgarer mit Heissluft + Steam inkl. Steuerung über Electrolux-App',
      'Abzug: Integrierter Kochfeldabzug bei Kücheninsel oder Umluft-Dunsthaube bei Küchenzeile',
      'Abdeckung: Keramik Pietra di Osso Neolith',
      'Küchenfronten: Strukturfront spezial, VC Buffalo Moncha',
      'LED-Deckenspots',
      'Alle Küchengeräte sind von E-Electrolux',
    ],
    Nasszellen: [
      'Boden: Feinsteinzeugplatten, beige',
      'Wände: Abrieb, cremeweiss gestrichen und Feinsteinzeugplatten in beige',
      'Decke: Weissputz, weiss gestrichen',
      'Spiegelschrank mit integrierter Beleuchtung',
      'Unterbauschrank mit Front aus Holz-Optik',
      'Armaturen: Edelstahl gebürstet',
      'Duschtrennwand aus Glas',
    ],
    Wärme: [
      'Raumwärme und Warmwasser wird über Wärmepumpe gedeckt',
      'Niedertemperatur Fussbodenheizung mit Free-Cooling',
    ],
    'Allgemeine Schreinerarbeiten': ['Garderobe: Einbauschrank mit Garderobe und Tablaren'],
    Beleuchtung: [
      'Deckenspots im Eingangsbereich, Küche und Nasszellen',
      'Lampenstellen im Wohn- und Essbereich und Zimmer',
      'Spiegelschrankbeleuchtung',
      'Indirekte Beleuchtung bei Küchenzeile',
    ],
    Keller: [
      'Jede Wohnung hat ein eigenes Kellerabteil mit Steckdose',
      'Kellerabteiltrennwände mit Holzlattenrost',
      'Boden: Hartbetonbelag',
    ],
    Parkierung: ['90 Einstellplätze in der Tiefgarage', '8 Abstellplätze aussen', 'E-Ladestation kostenpflichtig verfügbar'],
    Allgemein: ['Personenlift, rollstuhlgängig'],
  }).map(([question, items]) => ({ question, answer: ul(...items) })),
};
