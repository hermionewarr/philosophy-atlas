import type { ReadingPath } from "../types.ts"

const SEP = "Stanford Encyclopedia of Philosophy"

export const medievalReading: Record<string, ReadingPath> = {
  augustine: {
    overview: {
      title: "Augustine of Hippo",
      by: `Christian Tornau, ${SEP}`,
      why: "A free map of his life and main ideas, from the will and memory to time and the two cities.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/augustine/" }],
    },
    introduction: {
      title: "Augustine: A Very Short Introduction",
      by: "Henry Chadwick. Oxford, 2001",
      isbn: "0192854526",
      why: "A short, lucid account by the translator of the Confessions, placing Augustine in his Roman world.",
    },
    companion: {
      title: "Augustine's Confessions: A Biography",
      by: "Garry Wills. Princeton, 2011",
      isbn: "0691143579",
      why: "A brief, readable guide to what the Confessions is, how it is built and how readers have used it.",
    },
    primary: {
      title: "Confessions, Books I–IX",
      by: "Henry Chadwick (trans.). Oxford World's Classics, 2008",
      isbn: "0199537828",
      why: "The autobiographical books, from childhood to conversion, are the most gripping way into his thought.",
      links: [{ label: "Confessions (free, Pusey trans.)", url: "https://www.gutenberg.org/ebooks/3296" }],
    },
  },
  boethius: {
    overview: {
      title: "Anicius Manlius Severinus Boethius",
      by: `John Marenbon, ${SEP}`,
      why: "Covers both the Consolation and his less familiar work on logic and theology.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/boethius/" }],
    },
    introduction: {
      title: "Boethius",
      by: "John Marenbon. Oxford, 2003",
      isbn: "0195134060",
      why: "A compact study of his whole output by the author of the SEP entry, including the Consolation.",
    },
    companion: {
      title: "The Cambridge Companion to Boethius",
      by: "John Marenbon (ed.). Cambridge, 2009",
      isbn: "0521694256",
      why: "Essays on his logic, theology and the Consolation, useful once you want more depth.",
    },
    primary: {
      title: "The Consolation of Philosophy",
      by: "Victor Watts (trans.). Penguin, rev. ed. 1999",
      isbn: "0140447806",
      why: "Short, moving and self-contained: Lady Philosophy talks a condemned prisoner through fortune, happiness and freedom.",
      links: [{ label: "Consolation (free, James trans.)", url: "https://www.gutenberg.org/ebooks/14328" }],
    },
  },
  alkindi: {
    overview: {
      title: "al-Kindi",
      by: `Peter Adamson, ${SEP}`,
      why: "A free overview of the first philosopher to write in Arabic and of his surviving works.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/al-kindi/" }],
    },
    introduction: {
      title: "Philosophy in the Islamic World: A Very Short Introduction",
      by: "Peter Adamson. Oxford, 2016",
      isbn: "9780199683673",
      why: "Sets al-Kindi in the long story of philosophy in Arabic, from the translation movement onward.",
    },
    companion: {
      title: "Al-Kindi",
      by: "Peter Adamson. Oxford, 2007",
      isbn: "0195181425",
      why: "The standard English book on al-Kindi, organised by topic and quoting his treatises throughout.",
    },
    primary: {
      title: "On the Intellect and On the Means of Dispelling Sorrows",
      by: "Jon McGinnis and David C. Reisman (trans.), Classical Arabic Philosophy: An Anthology of Sources. Hackett, 2007",
      isbn: "0872208710",
      why: "Two short treatises: one on how the mind comes to know, one practical guide to grief and loss.",
    },
  },
  alfarabi: {
    overview: {
      title: "al-Farabi",
      by: `Therese-Anne Druart, ${SEP}`,
      why: "A free survey of his logic, metaphysics and political philosophy and how they fit together.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/al-farabi/" }],
    },
    introduction: {
      title: "Al-Farabi, Founder of Islamic Neoplatonism: His Life, Works and Influence",
      by: "Majid Fakhry. Oneworld, 2002",
      isbn: "185168302X",
      why: "A short, general-reader introduction to his life, writings and later influence.",
    },
    primary: {
      title: "Philosophy of Plato and Aristotle: Part I, The Attainment of Happiness",
      by: "Muhsin Mahdi (trans.), Alfarabi. Cornell, rev. ed. 2002",
      isbn: "0801487161",
      why: "A short work showing how he ties knowledge, virtue and the philosopher-ruler into one path to happiness.",
    },
  },
  avicenna: {
    overview: {
      title: "Ibn Sina [Avicenna]",
      by: `Dimitri Gutas, ${SEP}`,
      why: "A free overview of his system by a leading specialist, including the essence–existence distinction.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/ibn-sina/" }],
    },
    introduction: {
      title: "Avicenna",
      by: "Lenn E. Goodman. Cornell, updated ed. 2006",
      isbn: "0801472547",
      why: "A single-volume introduction to his life and philosophical system.",
    },
    companion: {
      title: "Avicenna",
      by: "Jon McGinnis. Oxford, 2010",
      isbn: "9780195331479",
      why: "Works through his logic, physics, psychology and metaphysics in turn, by one of the anthology's translators.",
    },
    primary: {
      title: "Selections from The Cure (The Soul) and The Salvation (Metaphysics)",
      by: "Jon McGinnis and David C. Reisman (trans.), Classical Arabic Philosophy: An Anthology of Sources. Hackett, 2007",
      isbn: "0872208710",
      why: "Manageable excerpts from his huge encyclopedias, covering the soul and the Necessary Existent.",
    },
  },
  anselm: {
    overview: {
      title: "Anselm of Canterbury",
      by: `Thomas Williams, ${SEP}`,
      why: "A free overview of his method of faith seeking understanding and of the Proslogion argument.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/anselm/" }],
    },
    introduction: {
      title: "Anselm",
      by: "Sandra Visser and Thomas Williams. Oxford, 2009",
      isbn: "0195309391",
      why: "A clear survey of his arguments, by his translator, that takes them seriously as philosophy.",
    },
    companion: {
      title: "The Cambridge Companion to Anselm",
      by: "Brian Davies and Brian Leftow (eds.). Cambridge, 2004",
      isbn: "0521002052",
      why: "Essays on each part of his thought, including the ontological argument and its critics.",
    },
    primary: {
      title: "Proslogion, with Gaunilo's reply and Anselm's response",
      by: "Thomas Williams (trans.), Anselm of Canterbury: Basic Writings. Hackett, 2007",
      isbn: "0872208958",
      why: "A short book, and the first published objection to it: the ontological argument as it was first debated.",
      links: [
        {
          label: "Proslogium and Gaunilo (free, Deane trans.)",
          url: "https://sourcebooks.fordham.edu/basis/anselm-proslogium.asp",
        },
      ],
    },
  },
  alghazali: {
    overview: {
      title: "al-Ghazali",
      by: `Frank Griffel, ${SEP}`,
      why: "A free overview of his critique of the philosophers, his view of causation and his turn to Sufism.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/al-ghazali/" }],
    },
    introduction: {
      title: "Ghazali: The Revival of Islam",
      by: "Eric Ormsby. Oneworld, 2008",
      isbn: "185168414X",
      why: "A short, well-written introduction to his life, crisis of doubt and main works.",
    },
    primary: {
      title: "Deliverance from Error",
      by: "R. J. McCarthy (trans.). Fons Vitae, 2004",
      isbn: "1887752277",
      why: "His short intellectual autobiography: doubt, the philosophers, and why he turned to mysticism.",
      links: [{ label: "Deliverance from Error (free, Field trans.)", url: "https://www.gutenberg.org/ebooks/58977" }],
    },
  },
  averroes: {
    overview: {
      title: "Ibn Rushd [Averroes]",
      by: `Fouad Ben Ahmed and Robert Pasnau, ${SEP}`,
      why: "A free overview of his commentaries, his defence of philosophy and his controversial theory of the intellect.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/ibn-rushd/" }],
    },
    introduction: {
      title: "Averroes: His Life, Works and Influence",
      by: "Majid Fakhry. Oneworld, 2001",
      isbn: "1851682694",
      why: "A short general introduction to his life, his reply to al-Ghazali and his reception in Europe.",
    },
    primary: {
      title: "The Decisive Treatise",
      by: "Charles E. Butterworth (trans.). Brigham Young, 2001",
      isbn: "0842524797",
      why: "A short legal-philosophical argument that Islamic law requires those able to do philosophy to do it.",
    },
  },
  maimonides: {
    overview: {
      title: "Maimonides",
      by: `Kenneth Seeskin, ${SEP}`,
      why: "A free overview of the Guide, negative theology, and his handling of creation and prophecy.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/maimonides/" }],
    },
    introduction: {
      title: "Maimonides: A Guide for Today's Perplexed",
      by: "Kenneth Seeskin. Behrman House, 1991",
      isbn: "0874415098",
      why: "A short book by the author of the SEP entry, introducing the questions the Guide raises.",
    },
    companion: {
      title: "The Cambridge Companion to Maimonides",
      by: "Kenneth Seeskin (ed.). Cambridge, 2005",
      isbn: "0521525780",
      why: "Essays on the Guide's main topics, from God's attributes to ethics and law.",
    },
    primary: {
      title: "The Guide of the Perplexed (abridged)",
      by: "Chaim Rabin (trans.), ed. Julius Guttmann. Hackett, 1995",
      isbn: "0872203255",
      why: "The full Guide is long and deliberately difficult; this abridgement with commentary keeps the central chapters.",
      links: [{ label: "Guide (free, Friedländer trans.)", url: "https://www.gutenberg.org/ebooks/73584" }],
    },
  },
  aquinas: {
    overview: {
      title: "Thomas Aquinas",
      by: `Robert Pasnau, ${SEP}`,
      why: "A free overview of how he joins Aristotle and Christian doctrine, with a guide to his main works.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/aquinas/" }],
    },
    introduction: {
      title: "Thomas Aquinas: A Very Short Introduction",
      by: "Fergus Kerr. Oxford, 2009",
      isbn: "0199556644",
      why: "A brief, readable account of his life, the Summa and his later reputation.",
    },
    companion: {
      title: "The Cambridge Companion to the Summa Theologiae",
      by: "Philip McCosker and Denys Turner (eds.). Cambridge, 2016",
      isbn: "0521705444",
      why: "Tied to the Summa itself: explains how it is organised and what each part is doing.",
    },
    primary: {
      title: "Summa Theologiae, First Part, Question 2 (the 'Five Ways')",
      by: "Timothy McDermott (ed.), Summa Theologiae: A Concise Translation. Christian Classics, 1991",
      isbn: "0870612107",
      why: "Short and famous: his arguments that God exists, in the Summa's question-objection-reply format.",
      links: [
        { label: "Prima Pars, Q. 2 (free, Dominican trans.)", url: "https://www.newadvent.org/summa/1002.htm" },
        { label: "Summa, Part I (free, Dominican trans.)", url: "https://www.gutenberg.org/ebooks/17611" },
      ],
    },
  },
  scotus: {
    overview: {
      title: "John Duns Scotus",
      by: `Thomas Williams, ${SEP}`,
      why: "A free, clear guide to a notoriously difficult thinker: univocity, haecceity and the will.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/duns-scotus/" }],
    },
    introduction: {
      title: "Scotus for Dunces: An Introduction to the Subtle Doctor",
      by: "Mary Beth Ingham. Franciscan Institute, 2003",
      isbn: "1576591875",
      why: "Written for non-specialists, explaining his key ideas without assuming training in scholastic Latin.",
    },
    companion: {
      title: "The Cambridge Companion to Duns Scotus",
      by: "Thomas Williams (ed.). Cambridge, 2003",
      isbn: "0521635632",
      why: "Essays on each area of his thought, useful alongside the selections in the primary step.",
    },
    primary: {
      title: "Philosophical Writings: A Selection",
      by: "Allan Wolter (trans.). Hackett, 1987",
      isbn: "0872200183",
      why: "His works are long and technical; these facing-page selections are the standard way in.",
    },
  },
  ockham: {
    overview: {
      title: "William of Ockham",
      by: `Paul Vincent Spade, Claude Panaccio and Jenny Pelletier, ${SEP}`,
      why: "A free overview of his nominalism, the razor, and his logic and politics.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/ockham/" }],
    },
    introduction: {
      title: "Ockham Explained",
      by: "Rondo Keele. Open Court, 2010",
      isbn: "0812696506",
      why: "Written for beginners, covering his razor, his nominalism and his quarrel with the papacy.",
    },
    companion: {
      title: "The Cambridge Companion to Ockham",
      by: "Paul Vincent Spade (ed.). Cambridge, 1999",
      isbn: "0521587905",
      why: "Essays on his logic, metaphysics, theology and politics, edited by the SEP entry's lead author.",
    },
    primary: {
      title: "Philosophical Writings: A Selection",
      by: "Philotheus Boehner (trans.), rev. Stephen F. Brown. Hackett, 1990",
      isbn: "0872200795",
      why: "Short facing-page selections on knowledge, logic and God, the standard first reader.",
    },
  },
  erasmus: {
    overview: {
      title: "Desiderius Erasmus",
      by: `Erika Rummel and Eric MacPhail, ${SEP}`,
      why: "A free overview of his humanism, his satire and his dispute with Luther over free will.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/erasmus/" }],
    },
    introduction: {
      title: "Erasmus",
      by: "James McConica. Oxford, 1991",
      isbn: "019287599X",
      why: "A short 'Past Masters' introduction to his life, scholarship and ideal of reform.",
    },
    primary: {
      title: "The Praise of Folly",
      by: "Betty Radice (trans.). Penguin, 1993",
      isbn: "0140446087",
      why: "His best-known book and still funny: Folly herself mocks scholars, monks and princes.",
      links: [{ label: "Praise of Folly (free, Wilson trans.)", url: "https://www.gutenberg.org/ebooks/9371" }],
    },
  },
  machiavelli: {
    overview: {
      title: "Niccolò Machiavelli",
      by: `Cary Nederman, ${SEP}`,
      why: "A free overview of The Prince and the Discourses, and of debates over what he really meant.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/machiavelli/" }],
    },
    introduction: {
      title: "Machiavelli: A Very Short Introduction",
      by: "Quentin Skinner. Oxford, 2000",
      isbn: "0192854070",
      why: "A classic short book that reads him in the context of Florentine politics and humanism.",
    },
    companion: {
      title: "Machiavelli's The Prince: A Reader's Guide",
      by: "Miguel Vatter. Bloomsbury, 2013",
      isbn: "1441164979",
      why: "Written to be read alongside The Prince, explaining its context and arguments.",
    },
    primary: {
      title: "The Prince",
      by: "Quentin Skinner and Russell Price (eds.). Cambridge, 1988",
      isbn: "0521349931",
      why: "Short and direct; this edition adds notes on the people and events he refers to.",
      links: [{ label: "The Prince (free, Marriott trans.)", url: "https://www.gutenberg.org/ebooks/1232" }],
    },
  },
  montaigne: {
    overview: {
      title: "Michel de Montaigne",
      by: `Marc Foglia and Emiliano Ferrari, ${SEP}`,
      why: "A free overview of the Essays, his scepticism and his place in the history of philosophy.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/montaigne/" }],
    },
    introduction: {
      title: "Montaigne: A Very Short Introduction",
      by: "William M. Hamlin. Oxford, 2020",
      isbn: "0190848774",
      why: "A brief, up-to-date guide to his life, the Essays and their themes.",
    },
    companion: {
      title: "The Cambridge Companion to Montaigne",
      by: "Ullrich Langer (ed.). Cambridge, 2005",
      isbn: "052152556X",
      why: "Essays on his scepticism, ethics, politics and style, for when you want more context.",
    },
    primary: {
      title: "The Essays: A Selection",
      by: "M. A. Screech (trans.). Penguin, 1993",
      isbn: "0140446028",
      why: "A manageable selection from a huge book; dip in anywhere, since each essay stands alone.",
      links: [{ label: "Essays (free, Cotton trans.)", url: "https://www.gutenberg.org/ebooks/3600" }],
    },
  },
}
