import type { ReadingPath } from "../types.ts"

const SEP = "Stanford Encyclopedia of Philosophy"
const IEP = "Internet Encyclopedia of Philosophy"

export const continentalReading: Record<string, ReadingPath> = {
  hegel: {
    overview: {
      title: "Georg Wilhelm Friedrich Hegel",
      by: `Paul Redding, ${SEP}`,
      why: "A free map of Hegel's system and of the rival ways scholars read him today.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/hegel/" }],
    },
    introduction: {
      title: "Hegel: A Very Short Introduction",
      by: "Peter Singer. Oxford, 2001",
      isbn: "019280197X",
      why: "Starts from Hegel's ideas about history and freedom, which are easier to grasp than his logic.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Hegel and the Phenomenology of Spirit",
      by: "Robert Stern. Routledge, 2001",
      isbn: "0415217881",
      why: "Follows the Phenomenology section by section and explains what each stage of the argument is doing.",
    },
    primary: {
      title: "Phenomenology of Spirit: the Preface, then 'Lordship and Bondage'",
      by: "A. V. Miller (trans.). Oxford, 1977",
      isbn: "0198245300",
      why: "The master and slave passage is short, famous and shaped Marx and Sartre; the Preface states Hegel's aims.",
    },
  },
  schelling: {
    overview: {
      title: "Friedrich Wilhelm Joseph von Schelling",
      by: `Andrew Bowie, ${SEP}`,
      why: "Traces how Schelling's thought changed across his career, from philosophy of nature to freedom and myth.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/schelling/" }],
    },
    introduction: {
      title: "Schelling and Modern European Philosophy: An Introduction",
      by: "Andrew Bowie. Routledge, 1993",
      isbn: "0415103460",
      why: "The standard English introduction, by the author of the SEP entry; shows why later thinkers return to Schelling.",
    },
    primary: {
      title: "Philosophical Investigations into the Essence of Human Freedom",
      by: "Jeff Love and Johannes Schmidt (trans.). SUNY Press, 2006",
      isbn: "0791468739",
      why: "His most read work: a short, intense essay on freedom and the origin of evil.",
    },
  },
  schopenhauer: {
    overview: {
      title: "Arthur Schopenhauer",
      by: `Robert Wicks, ${SEP}`,
      why: "A clear free account of the will, pessimism and the escape routes Schopenhauer saw in art and compassion.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/schopenhauer/" }],
    },
    introduction: {
      title: "Schopenhauer: A Very Short Introduction",
      by: "Christopher Janaway. Oxford, 2002",
      isbn: "0192802593",
      why: "A leading Schopenhauer scholar explains his whole system briefly and without jargon.",
    },
    companion: {
      title: "Schopenhauer's The World as Will and Representation: A Reader's Guide",
      by: "Robert Wicks. Continuum, 2011",
      isbn: "9781441137852",
      why: "Walks through the four books of his main work in order, so you can read alongside it.",
    },
    primary: {
      title: "The World as Will and Representation, Volume 1",
      by: "Arthur Schopenhauer; E. F. J. Payne (trans.). Dover, 1969",
      isbn: "0486217612",
      why: "Unusually well written for a system; Books II and IV, on the will and on ethics, are the heart of it.",
      links: [
        { label: "Volume 1 (free, Haldane and Kemp trans.)", url: "https://www.gutenberg.org/ebooks/38427" },
      ],
    },
  },
  feuerbach: {
    overview: {
      title: "Ludwig Andreas Feuerbach",
      by: `Todd Gooch, ${SEP}`,
      why: "Explains his claim that God is humanity's own nature projected outward, and his influence on Marx.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/ludwig-feuerbach/" }],
    },
    primary: {
      title: "The Essence of Christianity: Introduction and Part I",
      by: "Ludwig Feuerbach; George Eliot (trans.). Prometheus, 1989",
      isbn: "0879755598",
      why: "The book that made his name, in the novelist George Eliot's translation; the opening chapters carry the main argument.",
      links: [{ label: "The Essence of Christianity (free, Eliot trans.)", url: "https://www.gutenberg.org/ebooks/47025" }],
    },
  },
  marx: {
    overview: {
      title: "Karl Marx",
      by: `Jonathan Wolff and David Leopold, ${SEP}`,
      why: "Covers alienation, historical materialism and the theory of value, and weighs the main objections.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/marx/" }],
    },
    introduction: {
      title: "Marx: A Very Short Introduction",
      by: "Peter Singer. Oxford, 2000",
      isbn: "0192854054",
      why: "A brisk, fair summary of what Marx argued, written for readers new to him.",
    },
    companion: {
      title: "A Companion to Marx's Capital",
      by: "David Harvey. Verso, 2010",
      isbn: "1844673596",
      why: "Based on Harvey's popular lectures; guides you chapter by chapter through Capital, Volume I.",
    },
    primary: {
      title: "The Communist Manifesto, then Capital, Volume I, Part One",
      by: "Gareth Stedman Jones (intro.), The Communist Manifesto. Penguin Classics, 2002",
      isbn: "0140447571",
      why: "The Manifesto is short and vivid; once it clicks, try the opening of Capital with Harvey beside you.",
      links: [{ label: "The Communist Manifesto (free)", url: "https://www.gutenberg.org/ebooks/61" }],
    },
  },
  nietzsche: {
    overview: {
      title: "Friedrich Nietzsche",
      by: `R. Lanier Anderson, ${SEP}`,
      why: "A careful free survey of his critique of morality, perspectivism and the will to power.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/nietzsche/" }],
    },
    introduction: {
      title: "Nietzsche: A Very Short Introduction",
      by: "Michael Tanner. Oxford, 2000",
      isbn: "0192854143",
      why: "Goes through the books in order and corrects common misreadings of Nietzsche.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Nietzsche on Morality",
      by: "Brian Leiter. Routledge, 2002",
      isbn: "0415152844",
      why: "Centred on the Genealogy, and lays out its arguments plainly.",
    },
    primary: {
      title: "On the Genealogy of Morality",
      by: "Maudemarie Clark and Alan J. Swensen (trans.). Hackett, 1998",
      isbn: "0872202836",
      why: "His most continuous argument: three essays on where our ideas of good, guilt and asceticism came from.",
      links: [{ label: "The Genealogy of Morals (free, Samuel trans.)", url: "https://www.gutenberg.org/ebooks/52319" }],
    },
  },
  freud: {
    overview: {
      title: "Sigmund Freud (1856–1939)",
      by: `Stephen P. Thornton, ${IEP}`,
      why: "SEP has no Freud entry; this one covers his theory of the mind and the debate over whether it is science.",
      links: [{ label: "IEP entry", url: "https://iep.utm.edu/freud/" }],
    },
    introduction: {
      title: "Freud: A Very Short Introduction",
      by: "Anthony Storr. Oxford, 2001",
      isbn: "0192854550",
      why: "A psychiatrist's short, balanced account of what Freud got right and wrong.",
    },
    companion: {
      title: "The Cambridge Companion to Freud",
      by: "Jerome Neu (ed.). Cambridge, 1991",
      isbn: "0521374243",
      why: "Essays by philosophers on the unconscious, dreams, sexuality and Freud's view of civilization.",
    },
    primary: {
      title: "Civilization and Its Discontents",
      by: "James Strachey (trans.). Norton, 2010",
      isbn: "0393304515",
      why: "Short and readable: Freud applies his theory to society and asks why civilized life makes us unhappy.",
    },
  },
  husserl: {
    overview: {
      title: "Edmund Husserl",
      by: `Dan Zahavi, ${SEP}`,
      why: "Explains intentionality, the phenomenological reduction and the lifeworld in a compact free survey.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/husserl/" }],
    },
    introduction: {
      title: "Husserl's Phenomenology",
      by: "Dan Zahavi. Stanford, 2002",
      isbn: "0804745463",
      why: "A short, clear introduction to Husserl's method by a leading phenomenologist.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Husserl and the Cartesian Meditations",
      by: "A. D. Smith. Routledge, 2003",
      isbn: "0415287588",
      why: "Reads the Cartesian Meditations closely, one meditation at a time.",
    },
    primary: {
      title: "Cartesian Meditations",
      by: "Dorion Cairns (trans.). Nijhoff, 1982",
      isbn: "902470068X",
      why: "Husserl's own short introduction to phenomenology, written as lectures; still demanding, so go slowly.",
    },
  },
  bergson: {
    overview: {
      title: "Henri Bergson",
      by: `Leonard Lawlor and Valentine Moulard-Leonard, ${SEP}`,
      why: "Explains duration, intuition and memory, and why Bergson was so famous in his day.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/bergson/" }],
    },
    introduction: {
      title: "Bergson",
      by: "Leszek Kolakowski. Oxford, 1985",
      isbn: "0192876457",
      why: "A short Oxford Past Masters book by a major philosopher; lucid on what Bergson meant by time.",
    },
    primary: {
      title: "Time and Free Will: An Essay on the Immediate Data of Consciousness",
      by: "F. L. Pogson (trans.). Dover, 2001",
      isbn: "0486417670",
      why: "His first book introduces duration, the idea behind everything else he wrote.",
      links: [{ label: "Time and Free Will (free, Pogson trans.)", url: "https://www.gutenberg.org/ebooks/56852" }],
    },
  },
  weber: {
    overview: {
      title: "Max Weber",
      by: `Sung Ho Kim, ${SEP}`,
      why: "Covers rationalization, disenchantment and his ethics of politics, with the philosophical side foregrounded.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/weber/" }],
    },
    introduction: {
      title: "Max Weber",
      by: "Frank Parkin. Routledge, 2003",
      isbn: "0415285283",
      why: "A short, readable introduction to Weber's main ideas from Routledge's Key Sociologists series.",
    },
    primary: {
      title: "Science as a Vocation and Politics as a Vocation",
      by: "Rodney Livingstone (trans.), The Vocation Lectures. Hackett, 2004",
      isbn: "0872206653",
      why: "Two short lectures on disenchantment and political responsibility; the most direct way into Weber.",
    },
  },
  ortega: {
    overview: {
      title: "José Ortega y Gasset",
      by: `Oliver Holmes, ${SEP}`,
      why: "Explains his 'I am I and my circumstance' and the philosophy of life behind his social criticism.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/gasset/" }],
    },
    introduction: {
      title: "An Introduction to the Politics and Philosophy of José Ortega y Gasset",
      by: "Andrew Dobson. Cambridge, 2009",
      isbn: "0521123313",
      why: "One of few English introductions; connects his philosophy to the politics of The Revolt of the Masses.",
    },
    primary: {
      title: "The Revolt of the Masses",
      by: "José Ortega y Gasset. Norton, 1993",
      isbn: "0393310957",
      why: "His most famous book, written for a general audience, on mass society and its dangers.",
    },
  },
  schmitt: {
    overview: {
      title: "Carl Schmitt",
      by: `Lars Vinx, ${SEP}`,
      why: "Sets out his ideas on sovereignty and the political, and his Nazi involvement, without softening either.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/schmitt/" }],
    },
    primary: {
      title: "The Concept of the Political",
      by: "Carl Schmitt; George Schwab (trans.). Chicago, expanded ed. 2007",
      isbn: "0226738922",
      why: "A short book built around his friend–enemy distinction, the idea most people mean by 'Schmitt'.",
    },
  },
  heidegger: {
    overview: {
      title: "Martin Heidegger",
      by: `Mark Wrathall, ${SEP}`,
      why: "Explains being-in-the-world, the turn in his later thought and his Nazism in one free survey.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/heidegger/" }],
    },
    introduction: {
      title: "Heidegger: A Very Short Introduction",
      by: "Michael Inwood. Oxford, 2000",
      isbn: "0192854100",
      why: "Decodes Heidegger's vocabulary, which is the main obstacle for newcomers.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Heidegger and Being and Time",
      by: "Stephen Mulhall. Routledge, 2nd ed. 2005",
      isbn: "0415357195",
      why: "A clear guide through Being and Time, for when you move on from the shorter essays.",
    },
    primary: {
      title: "Basic Writings: 'What Is Metaphysics?' and 'The Question Concerning Technology'",
      by: "Martin Heidegger; David Farrell Krell (ed.). Routledge, 1993",
      isbn: "0415101611",
      why: "Short essays, plus the Introduction to Being and Time, give a taste of his thought before the big book.",
    },
  },
  bataille: {
    overview: {
      title: "Georges Bataille: An Epitome",
      by: "Lynn Hughey Engelbert. Kısmet Press, 2017",
      why: "Neither SEP nor IEP has a Bataille entry; this short introduction is free to read online under a Creative Commons licence.",
      links: [{ label: "Free from Kısmet Press", url: "https://kismet.press/portfolio/georges-bataille/" }],
    },
    introduction: {
      title: "Georges Bataille: A Critical Introduction",
      by: "Benjamin Noys. Pluto, 2000",
      isbn: "0745315879",
      why: "A compact introduction that takes Bataille's main themes one at a time.",
    },
    primary: {
      title: "The Accursed Share, Volume 1",
      by: "Robert Hurley (trans.). Zone, 1988",
      isbn: "0942299116",
      why: "His theory of excess and waste, built from vivid historical examples like Aztec sacrifice and potlatch.",
    },
  },
  strauss: {
    overview: {
      title: "Leo Strauss",
      by: `Leora Batnitzky, ${SEP}`,
      why: "Covers his reading of esoteric writing, ancients versus moderns, and reason versus revelation.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/strauss-leo/" }],
    },
    introduction: {
      title: "Leo Strauss: An Introduction to His Thought and Intellectual Legacy",
      by: "Thomas L. Pangle. Johns Hopkins, 2006",
      isbn: "080188439X",
      why: "A short overview by a former student; sympathetic, so read it alongside the SEP entry.",
    },
    primary: {
      title: "Natural Right and History: Introduction and Chapter 1",
      by: "Leo Strauss. Chicago, 1953",
      isbn: "0226776921",
      why: "His most widely read book; the opening chapters state his case against modern relativism.",
    },
  },
  arendt: {
    overview: {
      title: "Hannah Arendt",
      by: `Tatjana Tömmel and Maurizio Passerin d'Entreves, ${SEP}`,
      why: "Covers action, totalitarianism, judgment and the banality of evil in one free survey.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/arendt/" }],
    },
    introduction: {
      title: "Hannah Arendt: A Very Short Introduction",
      by: "Dana Villa. Oxford, 2023",
      isbn: "0198806981",
      why: "A recent, compact introduction by a leading Arendt scholar.",
    },
    companion: {
      title: "The Cambridge Companion to Hannah Arendt",
      by: "Dana Villa (ed.). Cambridge, 2000",
      isbn: "0521645719",
      why: "Essays on each major book, including Eichmann in Jerusalem and The Human Condition.",
    },
    primary: {
      title: "Eichmann in Jerusalem: A Report on the Banality of Evil",
      by: "Hannah Arendt. Penguin Classics, 2006",
      isbn: "0143039881",
      why: "Written as reportage, so it reads easily, and it raises her most debated idea.",
    },
  },
  weil: {
    overview: {
      title: "Simone Weil",
      by: `A. Rebecca Rozelle-Stone and Benjamin P. Davis, ${SEP}`,
      why: "Explains attention, affliction and rootedness, and links her life to her thought.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/simone-weil/" }],
    },
    introduction: {
      title: "Simone Weil",
      by: "Palle Yourgrau. Reaktion, 2011",
      isbn: "1861897987",
      why: "A short book in Reaktion's Critical Lives series that ties her ideas to her life.",
    },
    primary: {
      title: "Simone Weil: An Anthology, starting with 'The Iliad, or the Poem of Force'",
      by: "Siân Miles (ed.). Grove, 2000",
      isbn: "0802137296",
      why: "Her best-known essay plus a wide selection, a better start than her fragmentary notebooks.",
    },
  },
  mcluhan: {
    overview: {
      title: "Who was Marshall McLuhan? and Commonly Asked Questions",
      by: "The Estate of Marshall McLuhan",
      why: "Neither SEP nor IEP has a McLuhan entry; his estate's short pages explain 'the medium is the message' and the 'global village'.",
      links: [
        { label: "Who was McLuhan?", url: "https://www.marshallmcluhan.com/biography/" },
        { label: "Common questions", url: "https://www.marshallmcluhan.com/common-questions/" },
      ],
    },
    introduction: {
      title: "McLuhan: A Guide for the Perplexed",
      by: "W. Terrence Gordon. Continuum, 2010",
      isbn: "1441143807",
      why: "By McLuhan's biographer; unpacks his slogans into arguments you can assess.",
    },
    primary: {
      title: "Understanding Media: The Extensions of Man, Part I",
      by: "Marshall McLuhan. MIT Press, 1994",
      isbn: "0262631598",
      why: "Part I sets out 'the medium is the message' and hot and cool media; Part II applies them.",
    },
  },
  sontag: {
    overview: {
      title: "Susan Sontag, The Art of Fiction No. 143",
      by: "Interview by Edward Hirsch, The Paris Review, 1995",
      why: "Neither SEP nor IEP has a Sontag entry; in this long free interview she explains her essays, novels and way of working.",
      links: [
        {
          label: "The Paris Review",
          url: "https://www.theparisreview.org/interviews/1505/the-art-of-fiction-no-143-susan-sontag",
        },
      ],
    },
    primary: {
      title: "Against Interpretation and Other Essays: 'Against Interpretation' and 'Notes on \"Camp\"'",
      by: "Susan Sontag. Picador, 2001",
      isbn: "0312280866",
      why: "Two short, famous essays that show her style and her case for experiencing art before explaining it.",
    },
  },
  latour: {
    overview: {
      title: "The Social Dimensions of Scientific Knowledge",
      by: `Helen Longino, ${SEP}`,
      why: "Neither SEP nor IEP has a Latour entry; this one discusses his laboratory studies and the debates they started.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/scientific-knowledge-social/" }],
    },
    introduction: {
      title: "Bruno Latour: Hybrid Thoughts in a Hybrid World",
      by: "Anders Blok and Torben Elgaard Jensen. Routledge, 2011",
      isbn: "0415602785",
      why: "A short introduction covering his work from laboratory studies to politics and ecology.",
    },
    primary: {
      title: "We Have Never Been Modern",
      by: "Catherine Porter (trans.). Harvard, 1993",
      isbn: "0674948394",
      why: "A short book that sets out his central claim that nature and society were never really separate.",
    },
  },
  zizek: {
    overview: {
      title: "Slavoj Žižek (1949–)",
      by: `Matthew Sharpe, ${IEP}`,
      why: "SEP has no Žižek entry; this one explains his mix of Hegel, Lacan and ideology critique.",
      links: [{ label: "IEP entry", url: "https://iep.utm.edu/zizek/" }],
    },
    introduction: {
      title: "Slavoj Žižek",
      by: "Tony Myers. Routledge, 2003",
      isbn: "0415262658",
      why: "Routledge Critical Thinkers volume that explains his borrowed vocabulary from Lacan step by step.",
    },
    primary: {
      title: "Looking Awry: An Introduction to Jacques Lacan through Popular Culture",
      by: "Slavoj Žižek. MIT Press, 1992",
      isbn: "026274015X",
      why: "Uses Hitchcock and detective fiction to explain his ideas, so it is his most approachable book.",
    },
  },
}
