import type { ReadingPath } from "../types.ts"

const SEP = "Stanford Encyclopedia of Philosophy"
const IEP = "Internet Encyclopedia of Philosophy"

export const ancientReading: Record<string, ReadingPath> = {
  thales: {
    overview: {
      title: "Thales of Miletus",
      by: IEP,
      why: "A clear, free survey of what the ancient reports actually say, and how much is legend.",
      links: [
        { label: "IEP entry", url: "https://iep.utm.edu/thales/" },
        { label: "SEP: Presocratic Philosophy", url: "https://plato.stanford.edu/entries/presocratics/" },
      ],
    },
    introduction: {
      title: "Presocratic Philosophy: A Very Short Introduction",
      by: "Catherine Osborne. Oxford, 2004",
      isbn: "0192840940",
      why: "Shows how we reconstruct thinkers like Thales from second-hand quotations, which is the real skill here.",
    },
    companion: {
      title: "The Presocratic Philosophers",
      by: "G. S. Kirk, J. E. Raven and M. Schofield. Cambridge, 2nd ed. 1983",
      isbn: "0521274559",
      why: "The standard sourcebook: each ancient report on Thales with a translation and careful commentary.",
    },
    primary: {
      title: "The ancient reports: Aristotle's Metaphysics, Book I, and Diogenes Laertius, Book I",
      by: "Robin Waterfield (trans.), The First Philosophers. Oxford World's Classics, 2000",
      isbn: "0192824546",
      why: "Thales left no writings, so start with the sources that preserve him; Waterfield collects them in readable English.",
      links: [
        {
          label: "Diogenes Laertius, Book I (free, Hicks trans.)",
          url: "https://en.wikisource.org/wiki/Lives_of_the_Eminent_Philosophers/Book_I",
        },
      ],
    },
  },
  pythagoras: {
    overview: {
      title: "Pythagoras",
      by: `Carl Huffman, ${SEP}`,
      why: "Separates what can be said about the historical Pythagoras from the later legend.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/pythagoras/" },
        { label: "IEP entry", url: "https://iep.utm.edu/pythagoras/" },
      ],
    },
    introduction: {
      title: "Pythagoras and the Pythagoreans: A Brief History",
      by: "Charles H. Kahn. Hackett, 2001",
      isbn: "0872205754",
      why: "A short, readable account of the man, his school and his long afterlife through Plato.",
    },
    companion: {
      title: "Pythagoras: His Life, Teaching, and Influence",
      by: "Christoph Riedweg. Cornell, 2005",
      isbn: "0801442400",
      why: "Walks through the ancient biographies and explains how far each can be trusted.",
    },
    primary: {
      title: "Diogenes Laertius, Lives of the Eminent Philosophers, Book VIII",
      by: "R. D. Hicks (trans.), 1925",
      why: "Pythagoras wrote nothing that survives; this is the most readable ancient Life, written centuries later, so read it critically.",
      links: [
        {
          label: "Book VIII (free, Wikisource)",
          url: "https://en.wikisource.org/wiki/Lives_of_the_Eminent_Philosophers/Book_VIII",
        },
      ],
    },
  },
  heraclitus: {
    overview: {
      title: "Heraclitus",
      by: `Daniel W. Graham, ${SEP}`,
      why: "Sets out what the fragments say about flux, opposites and the logos, and where interpreters disagree.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/heraclitus/" },
        { label: "IEP entry", url: "https://iep.utm.edu/heraclit/" },
      ],
    },
    introduction: {
      title: "Presocratic Philosophy: A Very Short Introduction",
      by: "Catherine Osborne. Oxford, 2004",
      isbn: "0192840940",
      why: "Explains how Heraclitus's sayings reach us through later quotations, and how to read them with care.",
    },
    companion: {
      title: "The Art and Thought of Heraclitus",
      by: "Charles H. Kahn. Cambridge, 1979",
      isbn: "0521218837",
      why: "Each fragment in translation with a patient commentary; the standard guide for reading him closely.",
    },
    primary: {
      title: "The Heraclitus fragments, in The First Philosophers",
      by: "Robin Waterfield (trans.). Oxford World's Classics, 2000",
      isbn: "0192824546",
      why: "His book survives only as short quoted sayings; Waterfield gives them in clear English with brief notes.",
      links: [
        {
          label: "Burnet, Early Greek Philosophy, Heraclitus chapter (free)",
          url: "https://en.wikisource.org/wiki/Early_Greek_Philosophy/Herakleitos_of_Ephesos",
        },
      ],
    },
  },
  parmenides: {
    overview: {
      title: "Parmenides",
      by: `John Palmer, ${SEP}`,
      why: "Lays out the poem's argument about what is, and the main ways it has been read.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/parmenides/" },
        { label: "IEP entry", url: "https://iep.utm.edu/parmenid/" },
      ],
    },
    introduction: {
      title: "Presocratic Philosophy: A Very Short Introduction",
      by: "Catherine Osborne. Oxford, 2004",
      isbn: "0192840940",
      why: "A short way to see where Parmenides sits among the early Greek thinkers and why he mattered.",
    },
    companion: {
      title: "The Presocratic Philosophers",
      by: "G. S. Kirk, J. E. Raven and M. Schofield. Cambridge, 2nd ed. 1983",
      isbn: "0521274559",
      why: "Its Parmenides chapter translates each fragment and follows the argument step by step.",
    },
    primary: {
      title: "Parmenides of Elea: Fragments (the surviving poem, On Nature)",
      by: "David Gallop (trans.). Toronto, 1984",
      isbn: "0802069088",
      why: "The whole surviving poem is only a few pages; Gallop adds a clear introduction to the argument.",
      links: [
        {
          label: "Burnet, Early Greek Philosophy, Parmenides chapter (free)",
          url: "https://en.wikisource.org/wiki/Early_Greek_Philosophy/Parmenides_of_Elea",
        },
      ],
    },
  },
  empedocles: {
    overview: {
      title: "Empedocles",
      by: `K. Scarlett Kingsley and Richard Parry, ${SEP}`,
      why: "Covers the four roots, Love and Strife, and the debate over whether he wrote one poem or two.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/empedocles/" },
        { label: "IEP entry", url: "https://iep.utm.edu/empedocles/" },
      ],
    },
    introduction: {
      title: "Presocratic Philosophy: A Very Short Introduction",
      by: "Catherine Osborne. Oxford, 2004",
      isbn: "0192840940",
      why: "Osborne works on Empedocles herself, and the book uses him to show how fragments are pieced together.",
    },
    companion: {
      title: "The Presocratic Philosophers",
      by: "G. S. Kirk, J. E. Raven and M. Schofield. Cambridge, 2nd ed. 1983",
      isbn: "0521274559",
      why: "Its Empedocles chapter sets the key fragments beside a careful explanation of his cosmic cycle.",
    },
    primary: {
      title: "On Nature and Purifications (the fragments)",
      by: "Brad Inwood (trans.), The Poem of Empedocles. Toronto, rev. ed. 2001",
      isbn: "0802083536",
      why: "All the fragments in one translation, including the papyrus finds, with an introduction for non-specialists.",
      links: [
        {
          label: "Burnet, Early Greek Philosophy, Empedocles chapter (free)",
          url: "https://en.wikisource.org/wiki/Early_Greek_Philosophy/Empedokles_of_Akragas",
        },
      ],
    },
  },
  protagoras: {
    overview: {
      title: "Protagoras",
      by: `Mauro Bonazzi, ${SEP}`,
      why: "Separates what Protagoras said from what Plato made of it, on relativism, the gods and teaching virtue.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/protagoras/" }],
    },
    introduction: {
      title: "The Sophists",
      by: "W. K. C. Guthrie. Cambridge, 1971",
      isbn: "0521096669",
      why: "A clear, long-standard account of the Sophists' ideas and why Athens found them unsettling.",
    },
    companion: {
      title: "The Greek Sophists",
      by: "John Dillon and Tania Gergel (trans.). Penguin, 2003",
      isbn: "0140436898",
      why: "Collects the surviving fragments and reports on Protagoras, so you can compare them with Plato's portrait.",
    },
    primary: {
      title: "Plato's Protagoras",
      by: "Stanley Lombardo and Karen Bell (trans.). Hackett, 1992",
      isbn: "0872200949",
      why: "His own books are lost; this lively dialogue shows him debating Socrates on whether virtue can be taught.",
      links: [{ label: "Protagoras (free, Jowett trans.)", url: "https://www.gutenberg.org/ebooks/1591" }],
    },
  },
  socrates: {
    overview: {
      title: "Socrates",
      by: `Debra Nails and S. Sara Monoson, ${SEP}`,
      why: "Explains the 'Socratic problem': how we know Socrates only through Plato, Xenophon and Aristophanes.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/socrates/" },
        { label: "Yale lectures on the Apology and Crito", url: "https://oyc.yale.edu/political-science/plsc-114" },
      ],
    },
    introduction: {
      title: "Socrates: A Very Short Introduction",
      by: "C. C. W. Taylor. Oxford, 2000",
      isbn: "0192854127",
      why: "A compact guide to his life, trial and method, and to how later thinkers reinvented him.",
    },
    companion: {
      title: "The Cambridge Companion to Socrates",
      by: "Donald R. Morrison (ed.). Cambridge, 2010",
      isbn: "0521541034",
      why: "Essays on each source and on the Socratic method, useful once you start reading the dialogues.",
    },
    primary: {
      title: "Plato's Apology, then Crito and the death scene of Phaedo",
      by: "G. M. A. Grube (trans.), Five Dialogues. Hackett, 2nd ed. 2002",
      isbn: "0872206335",
      why: "Short and dramatic: Socrates on trial, refusing to escape, and dying. The closest we get to him in his own voice.",
      links: [{ label: "Apology (free, Jowett trans.)", url: "https://www.gutenberg.org/ebooks/1656" }],
    },
  },
  democritus: {
    overview: {
      title: "Democritus",
      by: `Sylvia Berryman, ${SEP}`,
      why: "Explains the atomist theory, his view of the senses, and the ethical fragments, with what is uncertain.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/democritus/" }],
    },
    introduction: {
      title: "Presocratic Philosophy: A Very Short Introduction",
      by: "Catherine Osborne. Oxford, 2004",
      isbn: "0192840940",
      why: "Places atomism as one answer to Parmenides, and explains how we know about lost authors.",
    },
    companion: {
      title: "The Presocratic Philosophers",
      by: "G. S. Kirk, J. E. Raven and M. Schofield. Cambridge, 2nd ed. 1983",
      isbn: "0521274559",
      why: "Its chapter on the atomists sets the main reports side by side with careful commentary.",
    },
    primary: {
      title: "The Atomists: Leucippus and Democritus, Fragments",
      by: "C. C. W. Taylor (trans.). Toronto, 1999",
      isbn: "0802043909",
      why: "Gathers the physical and ethical fragments in translation, with an essay explaining the theory.",
      links: [
        {
          label: "Diogenes Laertius, Book IX (free, Hicks trans.)",
          url: "https://en.wikisource.org/wiki/Lives_of_the_Eminent_Philosophers/Book_IX",
        },
      ],
    },
  },
  plato: {
    overview: {
      title: "Plato",
      by: `Richard Kraut, ${SEP}`,
      why: "A free overview of the dialogues and why Plato wrote philosophy as conversation.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/plato/" },
        { label: "Yale lectures on the Republic", url: "https://oyc.yale.edu/political-science/plsc-114" },
      ],
    },
    introduction: {
      title: "Plato: A Very Short Introduction",
      by: "Julia Annas. Oxford, 2003",
      isbn: "019280216X",
      why: "By a leading Plato scholar; good on how to read a dialogue without assuming a fixed doctrine.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Plato and the Republic",
      by: "Nickolas Pappas. Routledge, 1995",
      isbn: "0415095328",
      why: "Follows the Republic book by book, so you can read the two side by side.",
    },
    primary: {
      title: "Euthyphro, Apology and Crito, then the Republic",
      by: "G. M. A. Grube (trans.), rev. C. D. C. Reeve, Republic. Hackett, 1992",
      isbn: "0872201368",
      why: "The short early dialogues teach you how Plato argues before the long, central Republic.",
      links: [
        { label: "Euthyphro (free, Jowett trans.)", url: "https://www.gutenberg.org/ebooks/1642" },
        { label: "Republic (free, Jowett trans.)", url: "https://www.gutenberg.org/ebooks/1497" },
      ],
    },
  },
  diogenes: {
    overview: {
      title: "Diogenes of Sinope",
      by: `Julie Piering, ${IEP}`,
      why: "Sorts the famous anecdotes into a coherent view of Cynic life, and says how far they can be trusted.",
      links: [
        { label: "IEP entry", url: "https://iep.utm.edu/diogenes-of-sinope/" },
        { label: "IEP: Cynics", url: "https://iep.utm.edu/cynics/" },
      ],
    },
    introduction: {
      title: "Cynics",
      by: "William Desmond. University of California Press, 2008",
      isbn: "9780520258358",
      why: "A readable account of the Cynic movement for general readers, with Diogenes at its centre.",
    },
    companion: {
      title: "The Cynics: The Cynic Movement in Antiquity and Its Legacy",
      by: "R. Bracht Branham and Marie-Odile Goulet-Cazé (eds.). University of California Press, 1996",
      isbn: "0520204492",
      why: "Essays on how the Diogenes stories were built and what later writers did with them.",
    },
    primary: {
      title: "Diogenes the Cynic: Sayings and Anecdotes",
      by: "Robin Hard (trans.). Oxford World's Classics, 2012",
      isbn: "0199589240",
      why: "Nothing he wrote survives; this collects the ancient stories and sayings, mostly from Diogenes Laertius, Book VI.",
      links: [
        {
          label: "Diogenes Laertius, Book VI (free, Hicks trans.)",
          url: "https://en.wikisource.org/wiki/Lives_of_the_Eminent_Philosophers/Book_VI",
        },
      ],
    },
  },
  aristotle: {
    overview: {
      title: "Aristotle's Ethics",
      by: `Richard Kraut, ${SEP}`,
      why: "The ethics is the easiest way into Aristotle, and this free entry maps its main arguments.",
      links: [
        { label: "SEP: Aristotle's Ethics", url: "https://plato.stanford.edu/entries/aristotle-ethics/" },
        { label: "SEP: Aristotle", url: "https://plato.stanford.edu/entries/aristotle/" },
        { label: "Yale lectures on the Politics", url: "https://oyc.yale.edu/political-science/plsc-114" },
      ],
    },
    introduction: {
      title: "Aristotle: A Very Short Introduction",
      by: "Jonathan Barnes. Oxford, 2000",
      isbn: "0192854089",
      why: "A lively tour of everything he studied, from logic and biology to ethics.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Aristotle on Ethics",
      by: "Gerard J. Hughes. Routledge, 2001",
      isbn: "0415221870",
      why: "Written for first-time readers of the Nicomachean Ethics, and explains its technical terms.",
    },
    primary: {
      title: "Nicomachean Ethics, Books I and II",
      by: "Roger Crisp (trans.). Cambridge, 2000",
      isbn: "0521635462",
      why: "Happiness, virtue and the mean: the books that reward a first read most. Crisp's translation is plain and readable.",
      links: [{ label: "Free W. D. Ross trans. (MIT Classics)", url: "http://classics.mit.edu/Aristotle/nicomachaen.html" }],
    },
  },
  pyrrho: {
    overview: {
      title: "Pyrrho",
      by: `Richard Bett, ${SEP}`,
      why: "Explains what little is known of Pyrrho himself and how it differs from later Pyrrhonism.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/pyrrho/" }],
    },
    introduction: {
      title: "Ancient Scepticism",
      by: "Harald Thorsrud. Acumen, 2009",
      isbn: "9781844651306",
      why: "A clear introduction to the ancient sceptics, starting from Pyrrho and ending with Sextus Empiricus.",
    },
    companion: {
      title: "The Modes of Scepticism: Ancient Texts and Modern Interpretations",
      by: "Julia Annas and Jonathan Barnes. Cambridge, 1985",
      isbn: "0521256828",
      why: "Works through the sceptics' stock arguments for suspending judgment, which are the heart of Sextus's Outlines.",
    },
    primary: {
      title: "Sextus Empiricus, Outlines of Scepticism, Book I",
      by: "Julia Annas and Jonathan Barnes (trans.). Cambridge, 2000",
      isbn: "0521778093",
      why: "Pyrrho wrote nothing; this later Pyrrhonist handbook is the fullest account of the way of life he inspired.",
      links: [
        {
          label: "Diogenes Laertius, Book IX, Life of Pyrrho (free, Hicks trans.)",
          url: "https://en.wikisource.org/wiki/Lives_of_the_Eminent_Philosophers/Book_IX",
        },
      ],
    },
  },
  epicurus: {
    overview: {
      title: "Epicurus",
      by: `David Konstan, ${SEP}`,
      why: "Covers his atomism, his account of pleasure and his arguments that death is nothing to fear.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/epicurus/" },
        { label: "IEP entry", url: "https://iep.utm.edu/epicur/" },
      ],
    },
    introduction: {
      title: "Epicureanism: A Very Short Introduction",
      by: "Catherine Wilson. Oxford, 2015",
      isbn: "9780199688326",
      why: "Explains the ethics and physics together, and why Epicurean ideas returned in early modern science.",
    },
    companion: {
      title: "The Cambridge Companion to Epicureanism",
      by: "James Warren (ed.). Cambridge, 2009",
      isbn: "0521695309",
      why: "Chapters on pleasure, death, the gods and atoms that help when the letters feel compressed.",
    },
    primary: {
      title: "Letter to Menoeceus and Principal Doctrines",
      by: "Brad Inwood and L. P. Gerson (trans.), The Epicurus Reader. Hackett, 1994",
      isbn: "0872202410",
      why: "A few pages that state his whole ethics; the Reader also has the other letters for later.",
      links: [
        {
          label: "Diogenes Laertius, Book X, with the letters (free, Hicks trans.)",
          url: "https://en.wikisource.org/wiki/Lives_of_the_Eminent_Philosophers/Book_X",
        },
      ],
    },
  },
  zeno: {
    overview: {
      title: "Stoicism",
      by: `Marion Durand, Simon Shogry and Dirk Baltzly, ${SEP}`,
      why: "SEP has no entry on Zeno alone; this one covers the school he founded and his place in it.",
      links: [
        { label: "SEP: Stoicism", url: "https://plato.stanford.edu/entries/stoicism/" },
        { label: "IEP: Stoicism", url: "https://iep.utm.edu/stoicism/" },
      ],
    },
    introduction: {
      title: "Stoicism: A Very Short Introduction",
      by: "Brad Inwood. Oxford, 2018",
      isbn: "0198786662",
      why: "A compact guide to Stoic ideas from Zeno onwards, by a leading scholar of the early Stoa.",
    },
    companion: {
      title: "The Cambridge Companion to the Stoics",
      by: "Brad Inwood (ed.). Cambridge, 2003",
      isbn: "0521779855",
      why: "Opens with a chapter on the school's history from Zeno, then takes logic, physics and ethics in turn.",
    },
    primary: {
      title: "Diogenes Laertius, Lives, Book VII (Zeno and the early Stoics)",
      by: "Brad Inwood and Lloyd P. Gerson (trans.), The Stoics Reader. Hackett, 2008",
      isbn: "9780872209527",
      why: "Zeno's books are lost; this ancient summary of his teaching is the best starting point, and the Reader translates it.",
      links: [
        {
          label: "Diogenes Laertius, Book VII (free, Hicks trans.)",
          url: "https://en.wikisource.org/wiki/Lives_of_the_Eminent_Philosophers/Book_VII",
        },
      ],
    },
  },
  philo: {
    overview: {
      title: "Philo of Alexandria",
      by: `Carlos Lévy, ${SEP}`,
      why: "Explains how he joined Jewish scripture to Greek philosophy, and his ideas of God and the Logos.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/philo/" },
        { label: "IEP entry", url: "https://iep.utm.edu/philo/" },
      ],
    },
    introduction: {
      title: "A Brief Guide to Philo",
      by: "Kenneth Schenck. Westminster John Knox, 2005",
      isbn: "066422735X",
      why: "A short, plain introduction to his life, writings and main ideas, written for students.",
    },
    companion: {
      title: "The Cambridge Companion to Philo",
      by: "Adam Kamesar (ed.). Cambridge, 2009",
      isbn: "9780521678025",
      why: "Chapters on his works, his allegorical method and his philosophy, useful once you start reading him.",
    },
    primary: {
      title: "On the Creation of the World, then On the Contemplative Life",
      by: "David Winston (trans.), Philo of Alexandria: The Contemplative Life, The Giants, and Selections. Paulist, 1981",
      isbn: "0809123339",
      why: "His reading of Genesis shows his method at work; Winston's selection adds the key passages on God and the Logos.",
      links: [
        {
          label: "The Works of Philo, vol. 1 (free, Yonge trans.)",
          url: "https://en.wikisource.org/wiki/The_Works_of_Philo_Judaeus/Volume_1",
        },
      ],
    },
  },
  seneca: {
    overview: {
      title: "Seneca",
      by: `Katja Vogt, ${SEP}`,
      why: "Surveys his ethics, his views on emotion and his place in Stoicism, not just his famous sayings.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/seneca/" },
        { label: "IEP entry", url: "https://iep.utm.edu/seneca/" },
      ],
    },
    introduction: {
      title: "The Greatest Empire: A Life of Seneca",
      by: "Emily Wilson. Oxford, 2014",
      isbn: "0199926646",
      why: "A short, readable life that sets his Stoic writing against his career at Nero's court.",
    },
    companion: {
      title: "The Cambridge Companion to Seneca",
      by: "Shadi Bartsch and Alessandro Schiesaro (eds.). Cambridge, 2015",
      isbn: "1107694213",
      why: "Chapters on the letters, the essays and his philosophy, for when you want more context.",
    },
    primary: {
      title: "Letters to Lucilius (a selection), then On the Shortness of Life",
      by: "Robin Campbell (trans.), Letters from a Stoic. Penguin, 1969",
      isbn: "0140442103",
      why: "Short letters of practical advice, the easiest way into Stoicism as a way of living.",
      links: [
        { label: "Moral Letters (free, Gummere trans.)", url: "https://en.wikisource.org/wiki/Moral_letters_to_Lucilius" },
        { label: "On the Shortness of Life (free, Basore trans.)", url: "https://en.wikisource.org/wiki/On_the_shortness_of_life" },
      ],
    },
  },
  plutarch: {
    overview: {
      title: "Plutarch",
      by: `George Karamanolis, ${SEP}`,
      why: "Explains his Platonism and ethics, which sit behind both the essays and the Lives.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/plutarch/" }],
    },
    introduction: {
      title: "Plutarch",
      by: "Robert Lamberton. Yale, 2001",
      isbn: "0300088116",
      why: "A short introduction to the man, the Moralia and the Lives, written for general readers.",
    },
    primary: {
      title: "Essays, starting with How to Distinguish a Flatterer from a Friend",
      by: "Robin Waterfield (trans.). Penguin, 1992",
      isbn: "0140445641",
      why: "Practical moral essays that read easily today; this selection includes the flatterer essay and On Contentment.",
      links: [{ label: "Plutarch's Morals (free, Shilleto trans.)", url: "https://www.gutenberg.org/ebooks/23639" }],
    },
  },
  epictetus: {
    overview: {
      title: "Epictetus",
      by: `Margaret Graver, ${SEP}`,
      why: "Explains his central distinction between what is up to us and what is not, and its Stoic basis.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/epictetus/" }],
    },
    introduction: {
      title: "Stoicism: A Very Short Introduction",
      by: "Brad Inwood. Oxford, 2018",
      isbn: "0198786662",
      why: "Gives the Stoic background that Epictetus takes for granted, in a short and clear form.",
    },
    companion: {
      title: "Epictetus: A Stoic and Socratic Guide to Life",
      by: "A. A. Long. Oxford, 2004",
      isbn: "0199268851",
      why: "A readable study of the Discourses and Handbook by a leading scholar, with his own translations.",
    },
    primary: {
      title: "The Handbook (Enchiridion), then Discourses, Book I",
      by: "Robin Hard (trans.), Discourses, Fragments, Handbook. Oxford World's Classics, 2014",
      isbn: "0199595186",
      why: "The Handbook is short and direct; the Discourses show him teaching in his own lively voice.",
      links: [
        { label: "Enchiridion (free, Higginson trans.)", url: "https://www.gutenberg.org/ebooks/45109" },
        { label: "Discourses, selection (free, Long trans.)", url: "https://www.gutenberg.org/ebooks/10661" },
      ],
    },
  },
  marcusaurelius: {
    overview: {
      title: "Marcus Aurelius",
      by: `Rachana Kamtekar, ${SEP}`,
      why: "Explains the Stoic ideas behind the Meditations and what kind of writing the notebooks are.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/marcus-aurelius/" },
        { label: "IEP entry", url: "https://iep.utm.edu/marcus-aurelius/" },
      ],
    },
    introduction: {
      title: "Marcus Aurelius",
      by: "John Sellars. Routledge, 2020",
      isbn: "9780367146078",
      why: "A short introduction to his philosophy that reads the Meditations as Stoic thought, not just advice.",
    },
    companion: {
      title: "The Inner Citadel: The Meditations of Marcus Aurelius",
      by: "Pierre Hadot. Harvard, 1998",
      isbn: "0674461711",
      why: "The classic guide to the Meditations as spiritual exercises; it explains their repeated themes.",
    },
    primary: {
      title: "Meditations, Books II and IV first",
      by: "Robin Hard (trans.). Oxford World's Classics, 2011",
      isbn: "0199573204",
      why: "Short entries you can read a few at a time; Books II and IV state his main themes most directly.",
      links: [{ label: "Meditations (free, Long trans.)", url: "https://www.gutenberg.org/ebooks/15877" }],
    },
  },
  plotinus: {
    overview: {
      title: "Plotinus",
      by: `Paul Kalligas, ${SEP}`,
      why: "Maps the One, Intellect and Soul, and how Plotinus read Plato, before you face the Enneads.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/plotinus/" },
        { label: "IEP entry", url: "https://iep.utm.edu/plotinus/" },
      ],
    },
    introduction: {
      title: "Plotinus: An Introduction to the Enneads",
      by: "Dominic J. O'Meara. Oxford, 1995",
      isbn: "0198751478",
      why: "A short book that takes his main themes in turn, written to help first-time readers of the Enneads.",
    },
    companion: {
      title: "The Cambridge Companion to Plotinus",
      by: "Lloyd P. Gerson (ed.). Cambridge, 1996",
      isbn: "0521476763",
      why: "Chapters on each main theme of the Enneads, for when you want to go deeper.",
    },
    primary: {
      title: "Enneads I.6 (On Beauty), then V.1",
      by: "Stephen MacKenna (trans.), abridged by John Dillon. Penguin, 1991",
      isbn: "014044520X",
      why: "On Beauty is his most approachable treatise; V.1 sets out the One, Intellect and Soul.",
      links: [{ label: "The Enneads (free, MacKenna trans.)", url: "https://en.wikisource.org/wiki/Plotinus_(MacKenna)" }],
    },
  },
}
