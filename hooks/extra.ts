// Laufend wachsender Zusatz-Stoff. Die wöchentliche Routine „fokus-pause-nachschub“
// ergänzt NUR diese Datei: neue Einträge unten an die passende Liste anhängen,
// neue Übungen an EXTRA_EXERCISES (mit addedAt = Datum, dann kommen sie eine
// Woche lang öfter dran). Bestehende Einträge nicht ändern oder löschen.

import { pick, pickNew } from './pools'
import type { Quiz } from './pools'
import type { Fact } from './pools2'
import type { Exercise } from './content'
import type { Write } from './pools2'

export type TrueFalse = { q: string; a: 'Wahr' | 'Falsch'; why: string }
export type OddSet = { words: string[]; odd: string; why: string }

export const EXTRA = {
  // Knobeln (Quiz: q, accept = akzeptierte Antworten klein & ohne Umlaute/Leerzeichen, show, hint)
  riddles: [
    { q: 'Was hat einen Kopf und einen Fuß, aber keinen Körper?', accept: ['bett', 'seite', 'buchseite'], show: 'Ein Bett (Kopfende und Fußende)', hint: 'Du liegst nachts darin.' },
    { q: 'Ich habe Blätter, bin aber kein Baum. Was bin ich?', accept: ['buch', 'heft', 'block', 'notizbuch', 'zeitung', 'notizblock'], show: 'Ein Buch (oder ein Heft)', hint: 'Man liest oder schreibt darin.' },
    { q: 'Je mehr davon da ist, desto weniger siehst du. Was ist es?', accept: ['dunkelheit', 'finsternis', 'dunkel', 'nebel'], show: 'Die Dunkelheit (auch Nebel passt)', hint: 'Nachts gibt es viel davon.' },
    { q: 'Ich antworte dir in jeder Sprache, habe aber nie eine gelernt. Am liebsten wohne ich in Bergen. Was bin ich?', accept: ['echo', 'dasecho', 'widerhall'], show: 'Das Echo', hint: 'Ruf mal laut in ein Tal.' },
  ] as Quiz[],
  remote: [
    { q: 'Kopf · Sitz · Feder', accept: ['kissen'], show: 'Kissen (Kopfkissen, Sitzkissen, Federkissen)', hint: 'Weich und gemütlich.' },
    { q: 'Ohr · Finger · Nasen', accept: ['ring'], show: 'Ring (Ohrring, Fingerring, Nasenring)', hint: 'Ein Schmuckstück.' },
    { q: 'Tinten · Gold · Wal', accept: ['fisch'], show: 'Fisch (Tintenfisch, Goldfisch, Walfisch)', hint: 'Schwimmt, auch wenn nur einer der drei biologisch wirklich einer ist.' },
    { q: 'Lese · Taucher · Schutz', accept: ['brille'], show: 'Brille (Lesebrille, Taucherbrille, Schutzbrille)', hint: 'Sitzt auf der Nase.' },
  ] as Quiz[],
  teekessel: [
    { q: 'Man isst es vom Teller – und dort spricht eine Richterin ihr Urteil.', accept: ['gericht'], show: 'Gericht', hint: 'Fängt mit G an.' },
    { q: 'Er schnurrt auf dem Sofa – und er brummt dir nach einer langen Feier im Kopf.', accept: ['kater'], show: 'Kater (männliche Katze und der Brummschädel danach)', hint: 'Fünf Buchstaben, beginnt mit K.' },
  ] as Quiz[],
  series: [
    { q: '1 · 2 · 6 · 24 · 120 · ?', accept: ['720'], show: '720 (×2, ×3, ×4, ×5, ×6)', hint: 'Der Faktor wächst jedes Mal um 1.' },
    { q: '1 · 8 · 27 · 64 · ?', accept: ['125'], show: '125 (Kubikzahlen: 1³, 2³, 3³, 4³, 5³)', hint: 'Nicht mal zwei, sondern hoch …' },
  ] as Quiz[],
  // Wissen (Fact: text, source)
  aiFacts: [
    { text: 'Den Begriff „Machine Learning“ prägte Arthur Samuel um 1959 – mit einem Dame-Programm, das durch Spielen gegen sich selbst besser wurde.', source: 'KI-Geschichte' },
    { text: 'Frank Rosenblatts Perzeptron von 1958 gilt als eines der ersten künstlichen neuronalen Netze, die aus Beispielen lernen konnten.', source: 'KI-Geschichte' },
    { text: 'Das Wort „Roboter“ stammt aus Karel Čapeks Theaterstück „R.U.R.“ von 1920. Das tschechische „robota“ bedeutet etwa Fronarbeit.', source: 'KI-Geschichte' },
  ] as Fact[],
  /** KI-News, in eigenen Worten erklärt; source z. B. „KI-News · The Decoder, 2026-11-23“. */
  aiNews: [] as Fact[],
  aiTips: [
    { text: 'Bevor die KI einen langen Bericht zusammenfasst: Sag ihr, welche Entscheidung du danach treffen willst. Dann filtert sie gezielt, was dafür zählt.', source: 'KI-Tipp' },
    { text: 'Zum Lernen: „Stell mir fünf Fragen, um zu prüfen, ob ich das Thema wirklich verstanden habe – eine nach der anderen.“', source: 'Claude-Tipp' },
    { text: 'Langer Chat, neuer Anlauf? „Fass zusammen, was wir entschieden haben und was offen ist.“ Das nimmst du in den neuen Chat mit.', source: 'Claude-Tipp' },
    { text: 'Claude Code: Mit /init sieht sich Claude dein Projekt an und schreibt einen ersten Entwurf der CLAUDE.md.', source: 'Claude-Code-Tipp' },
  ] as Fact[],
  funFacts: [
    { text: 'Schnecken können je nach Art Tausende winzige Zähne haben. Sie sitzen auf einer Raspelzunge, der Radula.', source: 'Natur' },
    { text: 'Herbstlaub wird gelb, weil der Baum das grüne Chlorophyll abbaut – die gelben Farbstoffe steckten schon den ganzen Sommer im Blatt.', source: 'Natur' },
    { text: 'Koalas haben Fingerabdrücke, die denen von Menschen zum Verwechseln ähnlich sind.', source: 'Natur' },
    { text: 'Bei Seepferdchen tragen die Männchen den Nachwuchs aus: Die Weibchen legen die Eier in ihre Bruttasche.', source: 'Natur' },
  ] as Fact[],
  words: [
    { text: 'Augenweide – etwas, das so schön ist, dass die Augen sich daran satt sehen möchten.', source: 'Schönes Wort' },
    { text: 'Wolkenkuckucksheim – ein Fantasieort für weltfremde Träume. Das Wort geht auf eine Komödie von Aristophanes zurück.', source: 'Schönes Wort' },
    { text: 'Kleinod – ein kleiner, kostbarer Schatz. Auch ein Ort oder Ding, das man besonders hütet.', source: 'Schönes Wort' },
    { text: 'Firlefanz – überflüssiger Kram oder albernes Getue. „Ohne viel Firlefanz“ heißt: schlicht und schön.', source: 'Schönes Wort' },
  ] as Fact[],
  trueFalse: [
    { q: 'Strauße stecken bei Gefahr den Kopf in den Sand.', a: 'Falsch', why: 'Ein Mythos – bei Gefahr laufen sie weg oder legen sich flach auf den Boden.' },
    { q: 'Eine Motte im Rechner hat das Wort „Bug“ für Computerfehler berühmt gemacht.', a: 'Wahr', why: '1947 fand ein Team um Grace Hopper eine Motte im Mark II. Das Wort „Bug“ gab es aber schon vorher.' },
    { q: 'Kamele speichern Wasser in ihrem Höcker.', a: 'Falsch', why: 'Im Höcker steckt vor allem Fett als Energiereserve.' },
    { q: 'Der Mount Everest wird durch die Bewegung der Erdplatten jedes Jahr ein paar Millimeter höher.', a: 'Wahr', why: 'Die Indische Platte schiebt sich unter die Eurasische und hebt den Himalaya langsam an.' },
  ] as TrueFalse[],
  // Spiele
  odd: [
    { words: ['Bleistift', 'Kugelschreiber', 'Radiergummi', 'Füller'], odd: 'Radiergummi', why: 'schreibt nicht, sondern löscht' },
    { words: ['Lakonisch', 'Knapp', 'Wortkarg', 'Weitschweifig'], odd: 'Weitschweifig', why: 'bedeutet das Gegenteil: ausführlich und ausschweifend' },
  ] as OddSet[],
  blitz: [
    'Dinge, die gut riechen',
    'Dinge, die man hören, aber nicht sehen kann',
  ] as string[],
  anagrams: [
    'HERBST',
    'KASTANIE',
    'LAVENDEL',
    'SPIEGEL',
  ] as string[],
  // Kreativität, Verbindung, Ordnung
  whatIf: [
    'Was wäre, wenn du deinem Ich von vor fünf Jahren einen einzigen Satz schicken könntest?',
    'Was wäre, wenn jede Wohnung einen Raum nur zum Staunen hätte – wie sähe deiner aus?',
    'Was wäre, wenn du jede Woche eine Stunde in einer beliebigen Epoche verbringen dürftest – wohin ginge es zuerst?',
    'Was wäre, wenn Gegenstände Erinnerungen speichern könnten – welcher bei dir wüsste am meisten?',
  ] as string[],
  metaphors: [
    'Wenn dein heutiger Tag ein Musikstück wäre – welches Tempo hätte er?',
    'Wenn dein Gedanke gerade ein Gewürz wäre – welches, und wie viel davon?',
  ] as string[],
  connect: [
    'Wer bringt dich zuverlässig zum Lachen – und wann habt ihr zuletzt miteinander gesprochen?',
    'Wen könntest du diese Woche um Rat fragen, einfach weil du die Sicht dieser Person schätzt?',
    'Welche Gewohnheit hast du von einem älteren Menschen übernommen, ohne es lange zu merken?',
  ] as string[],
  tidy: [
    'Richte die Dinge auf deinem Tisch gerade aus – Kanten parallel, ganz in Ruhe.',
    'Steh kurz auf und schüttel ein Kissen in deiner Nähe auf – Sofa, Stuhl oder Bett.',
  ] as string[],
}

/** Zusätzliche Übungen; `addedAt` (JJJJ-MM-TT) macht sie eine Woche lang „neu“. */
export const EXTRA_EXERCISES: (Exercise & { addedAt: string })[] = [
  {
    id: 'count-breath', cat: 'mind', kind: 'steps', title: 'Atemzüge zählen', look: 'mind', addedAt: '2026-11-23',
    steps: (level: number) => [
      { text: 'Setz dich bequem hin. Der Blick darf weich werden und sinken – die Augen bleiben offen, damit du mitlesen kannst.', sec: 7 },
      { text: 'Zähl beim nächsten Ausatmen still: eins.', sec: 8 },
      {
        text: pick([
          'Weiter bis fünf – bei jedem Ausatmen eine Zahl.',
          'Zähl weiter bis fünf. Die Zahl landet sanft auf dem Ausatmen.',
          'Bis fünf weiterzählen – und den Atem dabei einfach kommen lassen.',
        ]),
        sec: level >= 3 ? 20 : 16,
      },
      { text: 'Abgeschweift? Ganz normal. Freundlich wieder bei eins beginnen.', sec: 10 },
      ...(level >= 2 ? [{ text: 'Noch eine Runde von eins bis fünf, ganz ohne Eile.', sec: 18 }] : []),
      { text: 'Lass das Zählen los. Der Atem geht von allein weiter.', sec: 8 },
    ],
  },
  {
    id: 'word-bridge', cat: 'puzzle', kind: 'quiz', title: 'Wortbrücke', look: 'puzzle', addedAt: '2026-11-26',
    quiz: () => {
      const [left, mid, right, first, second, accept] = pickNew(BRIDGES, b => b[1])
      return {
        q: `${left}? · ?${right.toLowerCase()}: Welches Wort fehlt beide Male?`,
        accept,
        show: `${mid} (${first}, ${second})`,
        hint: `Beginnt mit „${mid[0]}“, ${mid.length} Buchstaben.`,
      }
    },
  },
  {
    id: 'other-eyes', cat: 'create', kind: 'write', title: 'Andere Augen', look: 'create', addedAt: '2026-11-26',
    write: (): Write => ({
      q: pickNew(OTHER_EYES, q => q),
      reply: pick(['Schön, so ein Perspektivwechsel lockert den Kopf.', 'Herrlich. Manchmal sieht man von außen mehr.', 'Danke fürs Mitspielen. Neue Blickwinkel bleiben hängen.']),
      check: '',
      word: '',
    }),
  },
]

// Damit der Import von `pick` immer genutzt ist, auch solange die Listen leer sind.
export const pickExtra = <T,>(list: readonly T[]): T | undefined => (list.length > 0 ? pick(list) : undefined)

// --- Daten für die Übungen vom 2026-11-26 -----------------------------------------

/** Wortbrücke: [links, Brückenwort, rechts, erstes Kompositum, zweites Kompositum, akzeptiert]. */
const BRIDGES: [string, string, string, string, string, string[]][] = [
  ['Kinder', 'Garten', 'Stuhl', 'Kindergarten', 'Gartenstuhl', ['garten']],
  ['Fuß', 'Ball', 'Saal', 'Fußball', 'Ballsaal', ['ball']],
  ['Haus', 'Tür', 'Schlüssel', 'Haustür', 'Türschlüssel', ['tuer']],
  ['Apfel', 'Baum', 'Kuchen', 'Apfelbaum', 'Baumkuchen', ['baum']],
  ['Regen', 'Bogen', 'Schießen', 'Regenbogen', 'Bogenschießen', ['bogen']],
  ['Zahn', 'Rad', 'Weg', 'Zahnrad', 'Radweg', ['rad']],
  ['Wasser', 'Fall', 'Schirm', 'Wasserfall', 'Fallschirm', ['fall']],
  ['Hand', 'Schuh', 'Schrank', 'Handschuh', 'Schuhschrank', ['schuh']],
  ['Mond', 'Schein', 'Werfer', 'Mondschein', 'Scheinwerfer', ['schein']],
  ['Feuer', 'Werk', 'Zeug', 'Feuerwerk', 'Werkzeug', ['werk']],
  ['Post', 'Karte', 'Spiel', 'Postkarte', 'Kartenspiel', ['karte', 'karten']],
  ['Nacht', 'Tisch', 'Tennis', 'Nachttisch', 'Tischtennis', ['tisch']],
  ['Herbst', 'Laub', 'Haufen', 'Herbstlaub', 'Laubhaufen', ['laub']],
  ['Blumen', 'Topf', 'Erde', 'Blumentopf', 'Topferde', ['topf']],
  ['Abend', 'Sonne', 'Brille', 'Abendsonne', 'Sonnenbrille', ['sonne', 'sonnen']],
]

/** Andere Augen: den Moment aus einer fremden Perspektive beschreiben. */
const OTHER_EYES = [
  'Beschreib deinen Schreibtisch so, wie ihn jemand in 500 Jahren im Museum erklären würde.',
  'Wie würde ein Gegenstand neben dir deinen Arbeitstag beschreiben? Ein, zwei Sätze.',
  'Erklär deine aktuelle Aufgabe so, wie du sie einem neugierigen Kind erklären würdest.',
  'Beschreib den Blick aus dem Fenster wie jemand, der zum ersten Mal in deiner Stadt ist.',
  'Wie würde eine Katze auf deinem Tisch dein Tippen kommentieren?',
  'Was würde dein Ich in zehn Jahren über das sagen, was dich heute am meisten beschäftigt?',
  'Beschreib ein Geräusch hier im Raum für jemanden, der es noch nie gehört hat.',
  'Erzähl, was gerade passiert, als wäre es ein Naturfilm: „Hier sehen wir …“',
  'Was würde ein Mensch aus dem Jahr 1900 denken, wenn er dir jetzt über die Schulter schaut?',
  'Wie würde deine Lieblingstasse ihren Vormittag mit dir zusammenfassen?',
]
