import type { ReadingPath } from "../types.ts"

const SEP = "Stanford Encyclopedia of Philosophy"

export const earlyModernReading: Record<string, ReadingPath> = {
  descartes: {
    overview: {
      title: "René Descartes",
      by: `Gary Hatfield, ${SEP}`,
      why: "A free map of his method, the cogito, his proofs of God and his physics.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/descartes/" }],
    },
    introduction: {
      title: "Descartes: A Very Short Introduction",
      by: "Tom Sorell. Oxford, 2000",
      isbn: "0192854097",
      why: "A brief, clear account of what Descartes was trying to rebuild, and why doubt came first.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Descartes and the Meditations",
      by: "Gary Hatfield. Routledge, 2002",
      isbn: "0415111927",
      why: "Goes through the Meditations one by one, so you can read the two together.",
    },
    primary: {
      title: "Meditations on First Philosophy",
      by: "John Cottingham (trans.), Descartes: Meditations on First Philosophy. Cambridge, 1996",
      isbn: "0521558182",
      why: "Six short meditations, meant to be read in six sittings; the core of his philosophy in his own voice.",
      links: [
        { label: "Meditations (free, Veitch trans.)", url: "https://en.wikisource.org/wiki/Meditations_on_First_Philosophy" },
        { label: "Discourse on the Method (free, Veitch trans.)", url: "https://www.gutenberg.org/ebooks/59" },
      ],
    },
  },
  pascal: {
    overview: {
      title: "Blaise Pascal",
      by: `Desmond Clarke and William Wood, ${SEP}`,
      why: "Covers his science as well as his religious thought, including the wager.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/pascal/" }],
    },
    introduction: {
      title: "Pascal",
      by: "A. J. Krailsheimer. Oxford, 1980",
      isbn: "0192875124",
      why: "A short Past Masters introduction by the translator of the Penguin Pensées.",
    },
    companion: {
      title: "The Cambridge Companion to Pascal",
      by: "Nicholas Hammond (ed.). Cambridge, 2003",
      isbn: "052180924X",
      why: "Essays on the Pensées, the wager and his science, for when you want more context.",
    },
    primary: {
      title: "Pensées",
      by: "A. J. Krailsheimer (trans.). Penguin, 1995",
      isbn: "0140446451",
      why: "Short fragments you can dip into; the wager and the passages on the human condition are the place to start.",
      links: [{ label: "Pensées (free, 1958 Dutton ed., intro. T. S. Eliot)", url: "https://www.gutenberg.org/ebooks/18269" }],
    },
  },
  spinoza: {
    overview: {
      title: "Baruch Spinoza",
      by: `Steven Nadler, ${SEP}`,
      why: "By his leading biographer; explains God or nature, the mind and freedom in plain terms.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/spinoza/" }],
    },
    introduction: {
      title: "Spinoza: A Very Short Introduction",
      by: "Roger Scruton. Oxford, 2002",
      isbn: "0192803166",
      why: "A compact way into a system that looks forbidding on the page.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Spinoza and the Ethics",
      by: "Genevieve Lloyd. Routledge, 1996",
      isbn: "0415107814",
      why: "Walks through the Ethics part by part and explains its geometric method.",
    },
    primary: {
      title: "Ethics, Part I and its Appendix, then Part V",
      by: "Edwin Curley (trans.), Spinoza, Ethics. Penguin Classics, 2005",
      isbn: "0140435719",
      why: "Part I sets out God or nature; its Appendix and Part V show what follows for human freedom.",
      links: [{ label: "Ethics (free, Elwes trans.)", url: "https://www.gutenberg.org/ebooks/3800" }],
    },
  },
  malebranche: {
    overview: {
      title: "Nicolas Malebranche",
      by: `Tad Schmaltz, ${SEP}`,
      why: "Explains vision in God and occasionalism, the two ideas his philosophy turns on.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/malebranche/" }],
    },
    companion: {
      title: "The Cambridge Companion to Malebranche",
      by: "Steven Nadler (ed.). Cambridge, 2000",
      isbn: "0521622123",
      why: "Essays on his account of ideas, causation and grace; the most approachable book-length guide.",
    },
    primary: {
      title: "Dialogues on Metaphysics and on Religion",
      by: "David Scott (trans.), ed. Nicholas Jolley. Cambridge, 1997",
      isbn: "0521574358",
      why: "His own short, conversational summary of his system, easier than the long Search After Truth.",
    },
  },
  leibniz: {
    overview: {
      title: "Gottfried Wilhelm Leibniz",
      by: `Brandon C. Look, ${SEP}`,
      why: "A free overview of monads, sufficient reason and the best of possible worlds.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/leibniz/" }],
    },
    introduction: {
      title: "Leibniz: A Very Short Introduction",
      by: "Maria Rosa Antognazza. Oxford, 2016",
      isbn: "0198718640",
      why: "By his recent biographer; shows how his metaphysics fits with his many other projects.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Leibniz and the Monadology",
      by: "Anthony Savile. Routledge, 2000",
      isbn: "041516575X",
      why: "Reads the Monadology closely, which helps with its very compressed paragraphs.",
    },
    primary: {
      title: "Discourse on Metaphysics, then the Monadology",
      by: "Roger Ariew and Daniel Garber (trans.), Philosophical Essays. Hackett, 1989",
      isbn: "0872200639",
      why: "Two short works that each set out his whole system; the Discourse is the gentler start.",
      links: [{ label: "Monadology (free, Latta trans.)", url: "https://en.wikisource.org/wiki/Monadology_(Leibniz,_tr._Latta)" }],
    },
  },
  bacon: {
    overview: {
      title: "Francis Bacon",
      by: `Markku Peltonen, ${SEP}`,
      why: "Explains his reform of natural philosophy and the idols that mislead the mind.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/francis-bacon/" }],
    },
    introduction: {
      title: "Francis Bacon",
      by: "Anthony Quinton. Oxford, 1980",
      isbn: "0192875256",
      why: "A short Past Masters introduction to his life, method and influence.",
    },
    companion: {
      title: "The Cambridge Companion to Bacon",
      by: "Markku Peltonen (ed.). Cambridge, 1996",
      isbn: "052143534X",
      why: "Essays on his method, science and politics, edited by the author of the SEP entry.",
    },
    primary: {
      title: "The New Organon, Book I",
      by: "Lisa Jardine and Michael Silverthorne (eds.). Cambridge, 2000",
      isbn: "0521564832",
      why: "Short aphorisms, including the four idols of the mind; the clearest statement of his programme.",
      links: [
        { label: "Novum Organum (free, Devey ed.)", url: "https://www.gutenberg.org/ebooks/45988" },
        { label: "Essays (free)", url: "https://www.gutenberg.org/ebooks/575" },
      ],
    },
  },
  hobbes: {
    overview: {
      title: "Thomas Hobbes",
      by: `Stewart Duncan, ${SEP}`,
      why: "Covers his materialism as well as his politics, so you see how they connect.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/hobbes/" }],
    },
    introduction: {
      title: "Hobbes: A Very Short Introduction",
      by: "Richard Tuck. Oxford, 2002",
      isbn: "0192802550",
      why: "A short account by a leading historian of political thought.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Hobbes and Leviathan",
      by: "Glen Newey. Routledge, 2008",
      isbn: "0415224357",
      why: "A guide written to be read alongside Leviathan.",
    },
    primary: {
      title: "Leviathan, chapters 13–21",
      by: "Edwin Curley (ed.). Hackett, 1994",
      isbn: "0872201775",
      why: "The state of nature, the social contract and the sovereign; Curley modernises spelling and adds helpful notes.",
      links: [{ label: "Leviathan (free)", url: "https://www.gutenberg.org/ebooks/3207" }],
    },
  },
  locke: {
    overview: {
      title: "John Locke",
      by: `William Uzgalis, ${SEP}`,
      why: "Covers both the Essay on knowledge and his political writings.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/locke/" }],
    },
    introduction: {
      title: "Locke: A Very Short Introduction",
      by: "John Dunn. Oxford, 2003",
      isbn: "0192803948",
      why: "A brief, balanced introduction by a historian of his political thought.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Locke on Government",
      by: "D. A. Lloyd Thomas. Routledge, 1995",
      isbn: "0415095336",
      why: "Follows the argument of the Second Treatise on consent, property and resistance.",
    },
    primary: {
      title: "Second Treatise of Government",
      by: "C. B. Macpherson (ed.). Hackett, 1980",
      isbn: "0915144867",
      why: "Short and readable; his case for government by consent, before tackling the long Essay.",
      links: [{ label: "Second Treatise (free)", url: "https://www.gutenberg.org/ebooks/7370" }],
    },
  },
  berkeley: {
    overview: {
      title: "George Berkeley",
      by: `Lisa Downing and David Hilbert, ${SEP}`,
      why: "Explains 'to be is to be perceived' and the arguments behind it.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/berkeley/" }],
    },
    introduction: {
      title: "Berkeley",
      by: "J. O. Urmson. Oxford, 1982",
      isbn: "0192875469",
      why: "A short Past Masters introduction that takes his immaterialism seriously.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Berkeley and the Principles of Human Knowledge",
      by: "Robert J. Fogelin. Routledge, 2001",
      isbn: "0415250102",
      why: "Works through the Principles, which states the case the Dialogues then defend.",
    },
    primary: {
      title: "Three Dialogues between Hylas and Philonous, then the Principles",
      by: "Howard Robinson (ed.), Principles of Human Knowledge and Three Dialogues. Oxford, 2009",
      isbn: "0199555176",
      why: "The Dialogues are lively and argue against a sceptical friend; one volume holds both works.",
      links: [
        { label: "Three Dialogues (free)", url: "https://www.gutenberg.org/ebooks/4724" },
        { label: "Principles (free)", url: "https://www.gutenberg.org/ebooks/4723" },
      ],
    },
  },
  hume: {
    overview: {
      title: "David Hume",
      by: `Hsueh Qu and Elizabeth S. Radcliffe, ${SEP}`,
      why: "A free overview of his empiricism, causation, the self, morals and religion.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/hume/" }],
    },
    introduction: {
      title: "Hume: A Very Short Introduction",
      by: "A. J. Ayer. Oxford, 2000",
      isbn: "0192854062",
      why: "A brisk account by a philosopher who built on Hume's empiricism.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Hume on Knowledge",
      by: "Harold Noonan. Routledge, 1999",
      isbn: "0415150477",
      why: "Explains his theory of ideas, causation and scepticism, the core of the first Enquiry.",
    },
    primary: {
      title: "An Enquiry Concerning Human Understanding",
      by: "Peter Millican (ed.). Oxford, 2008",
      isbn: "0199549907",
      why: "Hume's own shorter, clearer rewrite of the Treatise; sections 2–7 carry the argument about cause and effect.",
      links: [{ label: "Enquiry (free)", url: "https://www.gutenberg.org/ebooks/9662" }],
    },
  },
  bentham: {
    overview: {
      title: "Jeremy Bentham",
      by: `James E. Crimmins, ${SEP}`,
      why: "Covers his utilitarianism, legal reform and the Panopticon.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/bentham/" }],
    },
    introduction: {
      title: "Bentham",
      by: "John Dinwiddy. Oxford, 1989",
      isbn: "0192876228",
      why: "A short Past Masters introduction to his ethics, law and politics.",
    },
    primary: {
      title: "An Introduction to the Principles of Morals and Legislation (chapters I–V)",
      by: "Jeremy Bentham. Dover, 2007",
      isbn: "0486454525",
      why: "The opening chapters state the principle of utility and how to weigh pleasures and pains.",
      links: [
        {
          label: "Principles of Morals and Legislation (free, Wikisource)",
          url: "https://en.wikisource.org/wiki/An_Introduction_to_the_Principles_of_Morals_and_Legislation",
        },
      ],
    },
  },
  mill: {
    overview: {
      title: "John Stuart Mill",
      by: `Christopher Macleod, ${SEP}`,
      why: "Connects his logic, utilitarianism and politics, including the harm principle.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/mill/" }],
    },
    introduction: {
      title: "John Stuart Mill: A Very Short Introduction",
      by: "Gregory Claeys. Oxford, 2022",
      isbn: "0198749996",
      why: "A short, recent account of his life and ideas, including his feminism.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Mill on Liberty",
      by: "Jonathan Riley. Routledge, 1998",
      isbn: "0415141885",
      why: "Works through On Liberty and the objections to the harm principle.",
    },
    primary: {
      title: "On Liberty, then Utilitarianism",
      by: "Gertrude Himmelfarb (ed.). Penguin, 1982",
      isbn: "0140432078",
      why: "Both are short and plainly argued; On Liberty states the harm principle, Utilitarianism the higher pleasures.",
      links: [
        { label: "On Liberty (free)", url: "https://www.gutenberg.org/ebooks/34901" },
        { label: "Utilitarianism (free)", url: "https://www.gutenberg.org/ebooks/11224" },
      ],
    },
  },
  montesquieu: {
    overview: {
      title: "Baron de Montesquieu, Charles-Louis de Secondat",
      by: `Hilary Bok, ${SEP}`,
      why: "Explains his comparative study of governments and the separation of powers.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/montesquieu/" }],
    },
    introduction: {
      title: "Montesquieu",
      by: "Judith N. Shklar. Oxford, 1987",
      isbn: "0192876481",
      why: "A short Past Masters introduction by a noted political theorist, covering the Persian Letters too.",
    },
    primary: {
      title: "The Spirit of the Laws, Books I–III and XI",
      by: "Anne M. Cohler, Basia C. Miller and Harold S. Stone (trans.). Cambridge, 1989",
      isbn: "0521369746",
      why: "The early books set out his types of government; Book XI is the classic case for separating powers.",
      links: [{ label: "The Spirit of Laws (free, Nugent trans.)", url: "https://en.wikisource.org/wiki/The_Spirit_of_Laws_(1758)" }],
    },
  },
  voltaire: {
    overview: {
      title: "Voltaire",
      by: `J.B. Shank, ${SEP}`,
      why: "Explains why a satirist and campaigner counts as a philosopher.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/voltaire/" }],
    },
    introduction: {
      title: "Voltaire: A Very Short Introduction",
      by: "Nicholas Cronk. Oxford, 2017",
      isbn: "0199688354",
      why: "A short tour of his writing and campaigns by a leading Voltaire scholar.",
    },
    companion: {
      title: "The Cambridge Companion to Voltaire",
      by: "Nicholas Cronk (ed.). Cambridge, 2008",
      isbn: "0521614953",
      why: "Essays on his tales, his campaigns for toleration and his reception.",
    },
    primary: {
      title: "Candide",
      by: "Theo Cuffe (trans.). Penguin, 2005",
      isbn: "0140455108",
      why: "A short, funny novel that attacks the optimism of Leibniz; his best-known work and an easy read.",
      links: [{ label: "Candide (free)", url: "https://www.gutenberg.org/ebooks/19942" }],
    },
  },
  diderot: {
    overview: {
      title: "Denis Diderot",
      by: `Charles T. Wolfe and J.B. Shank, ${SEP}`,
      why: "Covers the Encyclopédie, his materialism and his dialogues.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/diderot/" }],
    },
    introduction: {
      title: "Diderot and the Art of Thinking Freely",
      by: "Andrew S. Curran. Other Press, 2019",
      isbn: "1590516702",
      why: "A readable recent biography that explains his ideas as it tells his life.",
    },
    primary: {
      title: "Rameau's Nephew and D'Alembert's Dream",
      by: "Leonard Tancock (trans.). Penguin, 1976",
      isbn: "0140441735",
      why: "Two lively dialogues: one on morality and genius, one on a living, changing material nature.",
    },
  },
  rousseau: {
    overview: {
      title: "Jean Jacques Rousseau",
      by: `Christopher Bertram, ${SEP}`,
      why: "Explains his account of corruption by society and of the general will.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/rousseau/" }],
    },
    introduction: {
      title: "Rousseau: A Very Short Introduction",
      by: "Robert Wokler. Oxford, 2001",
      isbn: "0192801988",
      why: "A compact account of his politics, education and autobiography.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Rousseau and the Social Contract",
      by: "Christopher Bertram. Routledge, 2003",
      isbn: "0415201993",
      why: "By the author of the SEP entry; follows the Social Contract's argument closely.",
    },
    primary: {
      title: "The Social Contract, Books I and II",
      by: "Victor Gourevitch (trans.), The Social Contract and Other Later Political Writings. Cambridge, 1997",
      isbn: "0521424461",
      why: "Short, quotable books on freedom, the social pact and the general will.",
      links: [{ label: "Social Contract & Discourses (free, Cole trans.)", url: "https://www.gutenberg.org/ebooks/46333" }],
    },
  },
  smith: {
    overview: {
      title: "Adam Smith’s Moral and Political Philosophy",
      by: `Samuel Fleischacker, ${SEP}`,
      why: "Treats Smith as a philosopher, linking sympathy and the impartial spectator to his economics.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/smith-moral-political/" }],
    },
    introduction: {
      title: "Adam Smith: A Very Short Introduction",
      by: "Christopher J. Berry. Oxford, 2019",
      isbn: "0198784457",
      why: "A brief account that reads his ethics and economics as one project.",
    },
    companion: {
      title: "The Cambridge Companion to Adam Smith",
      by: "Knud Haakonssen (ed.). Cambridge, 2005",
      isbn: "0521779243",
      why: "Essays on both of his books, useful when moving between them.",
    },
    primary: {
      title: "The Theory of Moral Sentiments, Part I, then The Wealth of Nations, Book I",
      by: "Ryan Patrick Hanley (ed.). Penguin, 2009",
      isbn: "0143105922",
      why: "Start with sympathy and the spectator, then the division of labour; the Penguin has Amartya Sen's introduction.",
      links: [
        { label: "Theory of Moral Sentiments (free)", url: "https://www.gutenberg.org/ebooks/67363" },
        { label: "Wealth of Nations (free)", url: "https://www.gutenberg.org/ebooks/3300" },
      ],
    },
  },
  kant: {
    overview: {
      title: "Immanuel Kant",
      by: `Michael Rohlf, ${SEP}`,
      why: "A free map of his theoretical and moral philosophy and how they connect.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/kant/" }],
    },
    introduction: {
      title: "Kant: A Very Short Introduction",
      by: "Roger Scruton. Oxford, 2001",
      isbn: "0192801996",
      why: "A compact overview of all three Critiques without the technical vocabulary.",
    },
    companion: {
      title: "Kant's Groundwork of the Metaphysics of Morals: An Introduction",
      by: "Sally Sedgwick. Cambridge, 2008",
      isbn: "0521843456",
      why: "Follows the Groundwork section by section and explains the categorical imperative.",
    },
    primary: {
      title: "Groundwork of the Metaphysics of Morals",
      by: "Mary Gregor (trans.). Cambridge, 1998",
      isbn: "0521626951",
      why: "His shortest major work and the usual way in, before the much harder Critique of Pure Reason.",
      links: [{ label: "Groundwork (free, Abbott trans.)", url: "https://www.gutenberg.org/ebooks/5682" }],
    },
  },
  burke: {
    overview: {
      title: "Edmund Burke",
      by: `Ian Harris, ${SEP}`,
      why: "Covers his aesthetics and his politics, including the case against the French Revolution.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/burke/" }],
    },
    introduction: {
      title: "Burke",
      by: "C. B. Macpherson. Oxford, 1980",
      isbn: "0192875191",
      why: "A short Past Masters introduction by a political theorist who reads him critically.",
    },
    companion: {
      title: "The Cambridge Companion to Edmund Burke",
      by: "David Dwan and Christopher Insole (eds.). Cambridge, 2012",
      isbn: "0521183316",
      why: "Essays on the Reflections, the sublime and his other political causes.",
    },
    primary: {
      title: "Reflections on the Revolution in France",
      by: "Edmund Burke, ed. L. G. Mitchell. Oxford, 1993",
      isbn: "0192818449",
      why: "His founding statement of conservatism; long, but written as a letter and easy to read in parts.",
      links: [{ label: "Reflections (free, in Works vol. 3)", url: "https://www.gutenberg.org/ebooks/15679" }],
    },
  },
  paine: {
    overview: {
      title: "Thomas Paine",
      by: `Mark Philp, ${SEP}`,
      why: "Explains his arguments for independence, natural rights and deism.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/paine/" }],
    },
    introduction: {
      title: "Paine",
      by: "Mark Philp. Oxford, 1989",
      isbn: "019287666X",
      why: "A short Past Masters introduction by the author of the SEP entry.",
    },
    primary: {
      title: "Common Sense, then Rights of Man, Part I",
      by: "Thomas Paine, ed. Mark Philp, Rights of Man, Common Sense, and Other Political Writings. Oxford World's Classics, 1998",
      isbn: "0192835572",
      why: "Plain, forceful pamphlets; Rights of Man is his direct reply to Burke.",
      links: [
        { label: "Common Sense (free)", url: "https://www.gutenberg.org/ebooks/147" },
        { label: "Rights of Man (free)", url: "https://www.gutenberg.org/ebooks/3742" },
      ],
    },
  },
  wollstonecraft: {
    overview: {
      title: "Mary Wollstonecraft",
      by: `Sylvana Tomaselli, ${SEP}`,
      why: "Places her argument about women's education in her wider moral and political thought.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/wollstonecraft/" }],
    },
    introduction: {
      title: "Mary Wollstonecraft: A Very Short Introduction",
      by: "E. J. Clery. Oxford, 2025",
      isbn: "0192862561",
      why: "A short, recent introduction to her life, writing and arguments.",
    },
    companion: {
      title: "The Cambridge Companion to Mary Wollstonecraft",
      by: "Claudia L. Johnson (ed.). Cambridge, 2002",
      isbn: "0521783437",
      why: "Essays on the Vindications and her other writing, for when you want more context.",
    },
    primary: {
      title: "A Vindication of the Rights of Woman",
      by: "Janet Todd (ed.), A Vindication of the Rights of Men; A Vindication of the Rights of Woman. Oxford, 2008",
      isbn: "019955546X",
      why: "Her main argument in her own words; the early chapters and her reply to Rousseau are the core.",
      links: [{ label: "Vindication (free)", url: "https://www.gutenberg.org/ebooks/3420" }],
    },
  },
}
