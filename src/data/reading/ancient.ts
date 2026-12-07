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
}
