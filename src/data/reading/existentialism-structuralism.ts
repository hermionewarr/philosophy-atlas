import type { ReadingPath } from "../types.ts"

const SEP = "Stanford Encyclopedia of Philosophy"
const IEP = "Internet Encyclopedia of Philosophy"

export const existentialismStructuralismReading: Record<string, ReadingPath> = {
  kierkegaard: {
    overview: {
      title: "Søren Kierkegaard",
      by: `John Lippitt and C. Stephen Evans, ${SEP}`,
      why: "Explains the pseudonyms and how his stages of existence fit together before you meet them in the books.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/kierkegaard/" },
        { label: "IEP entry", url: "https://iep.utm.edu/kierkega/" },
      ],
    },
    introduction: {
      title: "Kierkegaard: A Very Short Introduction",
      by: "Patrick Gardiner. Oxford, 2002",
      isbn: "0192802569",
      why: "A compact account of his life, his quarrel with Hegel, and his ideas of choice and faith.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Kierkegaard and Fear and Trembling",
      by: "John Lippitt. Routledge, 2003",
      isbn: "0415180465",
      why: "Works through Fear and Trembling section by section, including the puzzle of who its pseudonymous author is.",
    },
    primary: {
      title: "Fear and Trembling",
      by: "Alastair Hannay (trans.). Penguin Classics, 1985",
      isbn: "0140444491",
      why: "Short and dramatic: his retelling of Abraham and Isaac is the clearest way into faith as a passion.",
      links: [
        {
          label: "Selections incl. Fear and Trembling (free, Hollander trans.)",
          url: "https://www.gutenberg.org/ebooks/60333",
        },
      ],
    },
  },
  sartre: {
    overview: {
      title: "Jean-Paul Sartre",
      by: `Jack Reynolds and Pierre-Jean Renaudie, ${SEP}`,
      why: "Maps his whole career, from the early phenomenology through Being and Nothingness to his later Marxism.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/sartre/" },
        { label: "IEP: Sartre's Existentialism", url: "https://iep.utm.edu/sartre-ex/" },
      ],
    },
    introduction: {
      title: "Existentialism: A Very Short Introduction",
      by: "Thomas R. Flynn. Oxford, 2006",
      isbn: "0192804286",
      why: "Written by a Sartre scholar, it sets his ideas of freedom and bad faith among those of his fellow existentialists.",
    },
    companion: {
      title: "Sartre's Being and Nothingness: A Reader's Guide",
      by: "Sebastian Gardner. Continuum, 2008",
      isbn: "0826474683",
      why: "For when you move on to Being and Nothingness: a patient guide to its structure and hardest arguments.",
    },
    primary: {
      title: "Existentialism Is a Humanism",
      by: "Carol Macomber (trans.), with Sartre's commentary on The Stranger. Yale, 2007",
      isbn: "9780300115468",
      why: "A short public lecture where he explains 'existence precedes essence' in plain terms, and answers critics.",
    },
  },
  beauvoir: {
    overview: {
      title: "Simone de Beauvoir",
      by: `Debra Bergoffen and Megan Burke, ${SEP}`,
      why: "Covers her ethics of freedom and The Second Sex, and her standing as a philosopher in her own right.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/beauvoir/" },
        { label: "IEP entry", url: "https://iep.utm.edu/simone-de-beauvoir/" },
      ],
    },
    introduction: {
      title: "Simone de Beauvoir",
      by: "Ursula Tidd. Routledge, 2004",
      isbn: "0415263646",
      why: "A clear Routledge Critical Thinkers introduction to her key ideas, with advice on what to read next.",
    },
    companion: {
      title: "The Cambridge Companion to Simone de Beauvoir",
      by: "Claudia Card (ed.). Cambridge, 2003",
      isbn: "0521794293",
      why: "Essays by specialists on The Second Sex, her ethics and her relation to Sartre, to dip into as questions arise.",
    },
    primary: {
      title: "The Second Sex: the Introduction and the opening of Volume II ('Childhood')",
      by: "Constance Borde and Sheila Malovany-Chevallier (trans.). Vintage, 2011",
      isbn: "030727778X",
      why: "The Introduction sets out woman as 'Other'; 'Childhood' opens with her famous line that one becomes a woman.",
    },
  },
  cioran: {
    overview: {
      title: "Learning to be a loser: a philosopher's case for doing nothing",
      by: "Costica Bradatan, Psyche",
      why: "Neither encyclopedia has a Cioran entry; this free essay by a Cioran scholar introduces his life and his cult of failure.",
      links: [
        {
          label: "Psyche essay",
          url: "https://psyche.co/ideas/learning-to-be-a-loser-a-philosophers-case-for-doing-nothing",
        },
      ],
    },
    primary: {
      title: "A Short History of Decay",
      by: "Richard Howard (trans.). Arcade, 1998",
      isbn: "1559704640",
      why: "His first book in French and his best known; short aphoristic chapters you can read in any order.",
    },
  },
  camus: {
    overview: {
      title: "Albert Camus",
      by: `Ronald Aronson, ${SEP}`,
      why: "Explains the absurd, revolt and his break with Sartre, and how the novels and essays fit together.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/camus/" },
        { label: "IEP entry", url: "https://iep.utm.edu/albert-camus/" },
      ],
    },
    introduction: {
      title: "Albert Camus: A Very Short Introduction",
      by: "Oliver Gloag. Oxford, 2020",
      isbn: "9780198792970",
      why: "A short, up-to-date account that reads his work alongside his Algerian background and politics.",
    },
    companion: {
      title: "The Cambridge Companion to Camus",
      by: "Edward J. Hughes (ed.). Cambridge, 2007",
      isbn: "0521549787",
      why: "Chapters on each major work, including The Myth of Sisyphus and The Rebel, to read alongside them.",
    },
    primary: {
      title: "The Myth of Sisyphus",
      by: "Justin O'Brien (trans.). Vintage, 1991",
      isbn: "0679733736",
      why: "A short essay that states the absurd and ends with Sisyphus happy; pair it with The Stranger if you like novels.",
    },
  },
  saussure: {
    overview: {
      title: "Literary Theory (section 5: Structuralism and Poststructuralism)",
      by: `Vince Brewton, ${IEP}`,
      why: "Neither encyclopedia has a Saussure entry; this section sums up his signifier, signified and langue in a paragraph.",
      links: [{ label: "IEP entry", url: "https://iep.utm.edu/literary/" }],
    },
    introduction: {
      title: "Ferdinand de Saussure",
      by: "Jonathan Culler. Cornell, revised ed. 1986",
      isbn: "0801419174",
      why: "The classic short introduction: explains his theory of the sign and why it mattered to structuralism.",
    },
    companion: {
      title: "The Cambridge Companion to Saussure",
      by: "Carol Sanders (ed.). Cambridge, 2004",
      isbn: "052180051X",
      why: "Explains how the Course was assembled from students' notes and how its key ideas should be read.",
    },
    primary: {
      title: "Course in General Linguistics: the Introduction and Part One",
      by: "Wade Baskin (trans.), ed. Perry Meisel and Haun Saussy. Columbia, 2011",
      isbn: "0231157266",
      why: "These chapters contain the arbitrary sign and meaning-through-difference; the rest is more technical linguistics.",
    },
  },
  lacan: {
    overview: {
      title: "Jacques Lacan",
      by: `Adrian Johnston, ${SEP}`,
      why: "A careful map of the mirror stage, the unconscious as language, and how his ideas shifted over decades.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/lacan/" },
        { label: "IEP entry", url: "https://iep.utm.edu/lacweb/" },
      ],
    },
    introduction: {
      title: "Jacques Lacan",
      by: "Sean Homer. Routledge, 2004",
      isbn: "041525616X",
      why: "A Routledge Critical Thinkers introduction that explains his difficult vocabulary step by step.",
    },
    companion: {
      title: "The Cambridge Companion to Lacan",
      by: "Jean-Michel Rabaté (ed.). Cambridge, 2003",
      isbn: "0521807441",
      why: "Specialist chapters on his main concepts and seminars, useful once you start reading the Écrits.",
    },
    primary: {
      title: "Écrits: start with 'The Mirror Stage as Formative of the I Function'",
      by: "Bruce Fink (trans.), Écrits: A Selection. Norton, 2002",
      isbn: "0393050580",
      why: "The mirror stage essay is short and the usual way in; Fink's translation is the most readable.",
    },
  },
  levistrauss: {
    overview: {
      title: "Claude Lévi-Strauss, 1908–2009",
      by: "James J. Fox, Biographical Memoirs of Fellows of the British Academy, 2019",
      why: "Neither SEP nor IEP has a Lévi-Strauss entry; this free memoir by an anthropologist covers his life, kinship and myth work.",
      links: [
        {
          label: "British Academy memoir (PDF)",
          url: "https://www.thebritishacademy.ac.uk/documents/920/Memoirs_18-14-Levi-Strauss.pdf",
        },
        { label: "IEP: Literary Theory, section 5", url: "https://iep.utm.edu/literary/" },
      ],
    },
    introduction: {
      title: "Claude Lévi-Strauss",
      by: "Edmund Leach. Chicago, 1989",
      isbn: "0226469689",
      why: "A short, lively introduction by a leading anthropologist, explaining his method for kinship and myth.",
    },
    companion: {
      title: "The Cambridge Companion to Lévi-Strauss",
      by: "Boris Wiseman (ed.). Cambridge, 2009",
      isbn: "9780521846301",
      why: "Chapters on myth, kinship and his influence, to consult once you move on to the bigger books.",
    },
    primary: {
      title: "Myth and Meaning",
      by: "Claude Lévi-Strauss. Routledge Classics, 2001",
      isbn: "0415255481",
      why: "Five short radio talks: the gentlest statement of his ideas about myth and 'primitive' thought.",
    },
  },
  barthes: {
    overview: {
      title: "Literary Theory (section 5: Structuralism and Poststructuralism)",
      by: `Vince Brewton, ${IEP}`,
      why: "Neither encyclopedia has a Barthes entry; this section places him between structuralism and poststructuralism.",
      links: [{ label: "IEP entry", url: "https://iep.utm.edu/literary/" }],
    },
    introduction: {
      title: "Barthes: A Very Short Introduction",
      by: "Jonathan Culler. Oxford, 2002",
      isbn: "0192801597",
      why: "A clear tour of his many phases, from Mythologies to the death of the author and Camera Lucida.",
    },
    primary: {
      title: "Mythologies",
      by: "Richard Howard and Annette Lavers (trans.). Hill and Wang, 2012",
      isbn: "9780374532345",
      why: "Short, witty essays on wrestling, wine and adverts, then 'Myth Today', which explains the method behind them.",
    },
  },
  deleuze: {
    overview: {
      title: "Gilles Deleuze",
      by: `Daniel Smith, John Protevi and Daniela Voss, ${SEP}`,
      why: "Gives an overview of his philosophy of difference and his work with Guattari, and how his books connect.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/deleuze/" },
        { label: "IEP entry", url: "https://iep.utm.edu/gilles-deleuze/" },
      ],
    },
    introduction: {
      title: "Gilles Deleuze",
      by: "Claire Colebrook. Routledge, 2001",
      isbn: "0415246342",
      why: "A Routledge Critical Thinkers introduction that makes his unusual vocabulary approachable.",
    },
    companion: {
      title: "Gilles Deleuze: Key Concepts",
      by: "Charles J. Stivale (ed.). Acumen, 2005",
      isbn: "1844650286",
      why: "Short chapters each explaining one concept, such as difference, desire or the rhizome, to look up as you read.",
    },
    primary: {
      title: "Nietzsche and Philosophy",
      by: "Hugh Tomlinson (trans.). Columbia, 2006",
      isbn: "0231138768",
      why: "His most readable book, and it shows where his ideas of difference and affirmation come from.",
    },
  },
  foucault: {
    overview: {
      title: "Michel Foucault",
      by: `Gary Gutting and Johanna Oksala, ${SEP}`,
      why: "Explains his histories of madness, prisons and sexuality, and his idea that power produces as well as forbids.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/foucault/" },
        { label: "IEP entry", url: "https://iep.utm.edu/foucault/" },
      ],
    },
    introduction: {
      title: "Foucault: A Very Short Introduction",
      by: "Gary Gutting. Oxford, 2005",
      isbn: "0192805576",
      why: "A short, clear account by a leading Foucault scholar, organised around his main books.",
    },
    companion: {
      title: "The Cambridge Companion to Foucault",
      by: "Gary Gutting (ed.). Cambridge, 2nd ed. 2006",
      isbn: "0521840821",
      why: "Chapters by specialists on each phase of his work, including the power and discipline of Discipline and Punish.",
    },
    primary: {
      title: "Discipline and Punish: Part One and the chapter 'Panopticism'",
      by: "Alan Sheridan (trans.). Vintage, 1995",
      isbn: "0679752552",
      why: "His most vivid book; these parts show how punishment moved from public torture to surveillance.",
    },
  },
  baudrillard: {
    overview: {
      title: "Jean Baudrillard",
      by: `Douglas Kellner, ${SEP}`,
      why: "Traces his move from the sociology of consumption to simulacra and hyperreality.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/baudrillard/" }],
    },
    introduction: {
      title: "Jean Baudrillard",
      by: "Richard J. Lane. Routledge, 2nd ed. 2008",
      isbn: "9780415474474",
      why: "A Routledge Critical Thinkers introduction that explains his key terms and how they developed.",
    },
    primary: {
      title: "Simulacra and Simulation: start with 'The Precession of Simulacra'",
      by: "Sheila Faria Glaser (trans.). Michigan, 1994",
      isbn: "0472095218",
      why: "The opening essay sets out simulacra and hyperreality; the later essays apply them to film, malls and media.",
    },
  },
  derrida: {
    overview: {
      title: "Jacques Derrida",
      by: `Leonard Lawlor, ${SEP}`,
      why: "Explains deconstruction and différance carefully, without assuming you have read him.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/derrida/" },
        { label: "IEP entry", url: "https://iep.utm.edu/jacques-derrida/" },
      ],
    },
    introduction: {
      title: "Derrida: A Very Short Introduction",
      by: "Simon Glendinning. Oxford, 2011",
      isbn: "9780192803450",
      why: "A short, patient case for reading Derrida seriously, explaining deconstruction without the jargon.",
    },
    companion: {
      title: "Derrida's Of Grammatology",
      by: "Arthur Bradley. Edinburgh, 2008",
      isbn: "9780748626137",
      why: "An Edinburgh Philosophical Guide that reads Of Grammatology alongside you, section by section.",
    },
    primary: {
      title: "Of Grammatology, Part I",
      by: "Gayatri Chakravorty Spivak (trans.). Johns Hopkins, 2016",
      isbn: "1421419955",
      why: "Part I is where he argues that Western thought privileges speech over writing; take it slowly with the guide.",
    },
  },
}
