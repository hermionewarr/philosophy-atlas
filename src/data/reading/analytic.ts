import type { ReadingPath } from "../types.ts"

const SEP = "Stanford Encyclopedia of Philosophy"
const IEP = "Internet Encyclopedia of Philosophy"

export const analyticReading: Record<string, ReadingPath> = {
  frege: {
    overview: {
      title: "Gottlob Frege",
      by: `Edward N. Zalta, ${SEP}`,
      why: "A free map of his logic, his logicism about arithmetic and the sense–reference distinction.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/frege/" },
        { label: "IEP entry", url: "https://iep.utm.edu/frege/" },
      ],
    },
    introduction: {
      title: "Frege: An Introduction to the Founder of Modern Analytic Philosophy",
      by: "Anthony Kenny. Penguin, 1995",
      isbn: "0140125507",
      why: "A short, clear walk through Frege's main writings in order, assuming no logic beyond the basics.",
    },
    companion: {
      title: "The Cambridge Companion to Frege",
      by: "Tom Ricketts and Michael Potter (eds.). Cambridge, 2010",
      isbn: "0521624282",
      why: "Essays on each part of his work, useful once you have read a few of his papers.",
    },
    primary: {
      title: "\"On Sense and Reference\" and \"The Thought\", then the Foundations of Arithmetic",
      by: "Michael Beaney (ed.), The Frege Reader. Blackwell, 1997",
      isbn: "0631194452",
      why: "The two essays are short and need no formal logic; the Reader collects them with helpful introductions.",
    },
  },
  whitehead: {
    overview: {
      title: "Alfred North Whitehead",
      by: `Ronald Desmet and Andrew David Irvine, ${SEP}`,
      why: "Covers both careers, the logician of Principia and the later process metaphysician.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/whitehead/" },
        { label: "IEP entry", url: "https://iep.utm.edu/whitehead/" },
      ],
    },
    introduction: {
      title: "Process-Relational Philosophy: An Introduction to Alfred North Whitehead",
      by: "C. Robert Mesle. Templeton, 2008",
      isbn: "1599471329",
      why: "A short, plain-language account of process thought, written for readers new to Whitehead.",
    },
    companion: {
      title: "A Key to Whitehead's Process and Reality",
      by: "Donald W. Sherburne (ed.). Chicago, 1981",
      isbn: "0226752933",
      why: "Rearranges Process and Reality's key passages into a readable order, for when you move on to it.",
    },
    primary: {
      title: "Science and the Modern World",
      by: "Alfred North Whitehead. Free Press, 1997",
      isbn: "0684836394",
      why: "Lectures for a general audience, and the most approachable route into his later philosophy.",
      links: [{ label: "Science and the Modern World (free)", url: "https://www.gutenberg.org/ebooks/68611" }],
    },
  },
  moore: {
    overview: {
      title: "George Edward Moore",
      by: `Tom Baldwin, ${SEP}`,
      why: "Explains both his ethics and his defence of common sense, and why they mattered.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/moore/" },
        { label: "IEP entry", url: "https://iep.utm.edu/moore/" },
      ],
    },
    primary: {
      title: "Principia Ethica, chapter 1, then \"A Defence of Common Sense\"",
      by: "G. E. Moore, ed. Thomas Baldwin. Cambridge, rev. ed. 1993",
      isbn: "0521448484",
      why: "Chapter 1 sets out the open-question argument directly; Moore writes plainly and is easy to follow.",
      links: [{ label: "Principia Ethica (free)", url: "https://www.gutenberg.org/ebooks/53430" }],
    },
  },
  russell: {
    overview: {
      title: "Bertrand Russell",
      by: `Andrew David Irvine, ${SEP}`,
      why: "A free overview of his logic, his theory of descriptions and his public life.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/russell/" }],
    },
    introduction: {
      title: "Russell: A Very Short Introduction",
      by: "A. C. Grayling. Oxford, 2002",
      isbn: "0192802585",
      why: "Covers his philosophy and his politics in one compact book.",
    },
    companion: {
      title: "The Cambridge Companion to Bertrand Russell",
      by: "Nicholas Griffin (ed.). Cambridge, 2003",
      isbn: "0521636345",
      why: "Essays on each area of his work, including the theory of knowledge behind The Problems of Philosophy.",
    },
    primary: {
      title: "The Problems of Philosophy",
      by: "Bertrand Russell. Oxford, 2001",
      isbn: "0192854232",
      why: "Russell's own short introduction for general readers; still one of the best first books in philosophy.",
      links: [{ label: "The Problems of Philosophy (free)", url: "https://www.gutenberg.org/ebooks/5827" }],
    },
  },
  wittgenstein: {
    overview: {
      title: "Ludwig Wittgenstein",
      by: `Anat Biletzki and Anat Matar, ${SEP}`,
      why: "Explains the early and later philosophies and how the second rejects the first.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/wittgenstein/" },
        { label: "IEP entry", url: "https://iep.utm.edu/wittgens/" },
      ],
    },
    introduction: {
      title: "Wittgenstein: A Very Short Introduction",
      by: "A. C. Grayling. Oxford, 2001",
      isbn: "0192854119",
      why: "A brief, clear account of both the Tractatus and the Investigations.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Wittgenstein and the Philosophical Investigations",
      by: "Marie McGinn. Routledge, 1997",
      isbn: "0415111919",
      why: "Reads the Investigations' opening sections closely, which is where most first readers get stuck.",
    },
    primary: {
      title: "Philosophical Investigations, §§1–133; the Tractatus for comparison",
      by: "G. E. M. Anscombe, P. M. S. Hacker and Joachim Schulte (trans.). Wiley-Blackwell, 4th ed. 2009",
      isbn: "1405159294",
      why: "The opening sections introduce language-games and meaning as use; this edition has the standard translation, revised.",
      links: [{ label: "Tractatus (free, Ogden trans.)", url: "https://en.wikisource.org/wiki/Tractatus_Logico-Philosophicus" }],
    },
  },
  carnap: {
    overview: {
      title: "Rudolf Carnap",
      by: `Hannes Leitgeb and André Carus, ${SEP}`,
      why: "A free survey of his logical empiricism and his view of philosophy as the choice of languages.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/carnap/" },
        { label: "IEP entry", url: "https://iep.utm.edu/rudolf-carnap/" },
      ],
    },
    companion: {
      title: "The Cambridge Companion to Carnap",
      by: "Michael Friedman and Richard Creath (eds.). Cambridge, 2007",
      isbn: "0521549450",
      why: "Essays placing each of his major works, including his later semantics, in context.",
    },
    primary: {
      title: "\"Empiricism, Semantics, and Ontology\" (Supplement A of Meaning and Necessity)",
      by: "Rudolf Carnap. Chicago, 1988",
      isbn: "0226093476",
      why: "A short essay that states his idea of linguistic frameworks more plainly than his technical books.",
    },
  },
  hayek: {
    overview: {
      title: "Friedrich Hayek",
      by: `David Schmidtz and Peter Boettke, ${SEP}`,
      why: "Covers his argument about dispersed knowledge and his political philosophy of liberty.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/friedrich-hayek/" }],
    },
    introduction: {
      title: "Friedrich Hayek: The Ideas and Influence of the Libertarian Economist",
      by: "Eamonn Butler. Harriman House, 2012",
      isbn: "0857191756",
      why: "A short, non-technical summary of his main ideas; the author is a sympathetic free-market writer.",
    },
    companion: {
      title: "The Cambridge Companion to Hayek",
      by: "Edward Feser (ed.). Cambridge, 2006",
      isbn: "0521615011",
      why: "Scholarly essays on his economics, law and politics, including critical ones.",
    },
    primary: {
      title: "The Road to Serfdom",
      by: "F. A. Hayek, ed. Bruce Caldwell, The Definitive Edition. Chicago, 2007",
      isbn: "0226320553",
      why: "Written for a general audience; this edition explains the wartime context it answered.",
    },
  },
  popper: {
    overview: {
      title: "Karl Popper",
      by: `Stephen Thornton, ${SEP}`,
      why: "A free overview of falsifiability and of his political defence of the open society.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/popper/" },
        { label: "IEP entry", url: "https://iep.utm.edu/karl-popper-critical-ratiotionalism/" },
      ],
    },
    introduction: {
      title: "Popper",
      by: "Bryan Magee. Fontana, 1997",
      isbn: "0006860087",
      why: "A short, lively introduction for general readers, covering both his science and his politics.",
    },
    companion: {
      title: "The Cambridge Companion to Popper",
      by: "Jeremy Shearmur and Geoffrey Stokes (eds.). Cambridge, 2016",
      isbn: "0521672422",
      why: "Essays on each part of his work, including its critics.",
    },
    primary: {
      title: "Conjectures and Refutations, chapter 1 (\"Science: Conjectures and Refutations\")",
      by: "Karl Popper. Routledge, 2002",
      isbn: "0415285941",
      why: "A lecture in which Popper explains, in his own words and plainly, how he arrived at falsifiability.",
    },
  },
  quine: {
    overview: {
      title: "Willard Van Orman Quine",
      by: `Peter Hylton and Gary Kemp, ${SEP}`,
      why: "Explains his holism, his attack on the analytic–synthetic split and his naturalism.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/quine/" }],
    },
    introduction: {
      title: "W. V. Quine",
      by: "Alex Orenstein. Princeton, 2002",
      isbn: "0691096058",
      why: "A clear introduction to his main themes, written for students meeting Quine for the first time.",
    },
    companion: {
      title: "The Cambridge Companion to Quine",
      by: "Roger F. Gibson (ed.). Cambridge, 2004",
      isbn: "0521639492",
      why: "Essays on ontology, meaning and translation that help with the dense essays.",
    },
    primary: {
      title: "\"On What There Is\" and \"Two Dogmas of Empiricism\" in From a Logical Point of View",
      by: "W. V. Quine. Harvard, 2nd ed. 1980",
      isbn: "0674323513",
      why: "Two short, famous essays that open the collection; read them slowly.",
    },
  },
  berlin: {
    overview: {
      title: "Isaiah Berlin",
      by: `Joshua L. Cherniss and Henry Hardy, ${SEP}`,
      why: "Covers his two concepts of liberty, his value pluralism and his history of ideas.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/berlin/" }],
    },
    introduction: {
      title: "Isaiah Berlin",
      by: "John Gray. Princeton, 1996",
      isbn: "0691026351",
      why: "A short book that reads all his work through the idea of value pluralism.",
    },
    companion: {
      title: "The Cambridge Companion to Isaiah Berlin",
      by: "Joshua L. Cherniss and Steven B. Smith (eds.). Cambridge, 2018",
      isbn: "1316503054",
      why: "Essays on liberty, pluralism and his historical writing, including recent assessments.",
    },
    primary: {
      title: "\"Two Concepts of Liberty\" in Liberty",
      by: "Isaiah Berlin, ed. Henry Hardy. Oxford, 2002",
      isbn: "019924989X",
      why: "His most famous essay, written as a lecture and readable in one sitting.",
    },
  },
  rawls: {
    overview: {
      title: "John Rawls",
      by: `Leif Wenar, ${SEP}`,
      why: "A free overview of justice as fairness, the original position and his later political liberalism.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/rawls/" },
        { label: "IEP entry", url: "https://iep.utm.edu/rawls/" },
      ],
    },
    introduction: {
      title: "John Rawls",
      by: "Catherine Audard. Acumen, 2006",
      isbn: "1844650510",
      why: "An accessible survey of his whole project, from A Theory of Justice to The Law of Peoples.",
    },
    companion: {
      title: "Rawls's A Theory of Justice: A Reader's Guide",
      by: "Frank Lovett. Continuum, 2010",
      isbn: "9780826424815",
      why: "Written for first-time readers and follows the book's structure.",
    },
    primary: {
      title: "A Theory of Justice, chapters 1–3",
      by: "John Rawls. Harvard, rev. ed. 1999",
      isbn: "0674000781",
      why: "The opening chapters set out the original position and the two principles; the rest elaborates them.",
    },
  },
  kuhn: {
    overview: {
      title: "Thomas Kuhn",
      by: `Alexander Bird, ${SEP}`,
      why: "Explains paradigms, normal science, revolutions and the debate about incommensurability.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/thomas-kuhn/" },
        { label: "IEP entry", url: "https://iep.utm.edu/kuhn-ts/" },
      ],
    },
    introduction: {
      title: "Thomas Kuhn",
      by: "Alexander Bird. Acumen, 2000",
      isbn: "1902683110",
      why: "A short introduction by the author of the SEP entry, clear on what Kuhn did and did not claim.",
    },
    companion: {
      title: "Kuhn's The Structure of Scientific Revolutions: A Reader's Guide",
      by: "John Preston. Continuum, 2008",
      isbn: "0826493769",
      why: "Takes you through Structure chapter by chapter.",
    },
    primary: {
      title: "The Structure of Scientific Revolutions",
      by: "Thomas S. Kuhn. Chicago, 4th ed. 2012",
      isbn: "0226458121",
      why: "Short and readable, with historical examples; this edition adds Ian Hacking's helpful introductory essay.",
    },
  },
  macintyre: {
    overview: {
      title: "Alasdair MacIntyre",
      by: `Christopher Stephen Lutz, ${IEP}`,
      why: "A free overview of his critique of modern morality and his return to the virtues.",
      links: [{ label: "IEP entry", url: "https://iep.utm.edu/mac-over/" }],
    },
    companion: {
      title: "Reading Alasdair MacIntyre's After Virtue",
      by: "Christopher Stephen Lutz. Bloomsbury, 2012",
      isbn: "9781441145079",
      why: "A guide to After Virtue's argument, chapter by chapter, by the author of the IEP entry.",
    },
    primary: {
      title: "After Virtue, chapters 1–2 and 14–15",
      by: "Alasdair MacIntyre. Notre Dame, 3rd ed. 2007",
      isbn: "0268035040",
      why: "The opening diagnoses modern moral disagreement; chapters 14–15 give his positive account of virtues and practices.",
    },
  },
  searle: {
    overview: {
      title: "The Chinese Room Argument",
      by: `David Cole, ${SEP}`,
      why: "SEP has no entry on Searle himself; this one covers his best-known argument and its many replies.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/chinese-room/" },
        { label: "IEP: Chinese Room Argument", url: "https://iep.utm.edu/chinese-room-argument/" },
      ],
    },
    introduction: {
      title: "John Searle",
      by: "Nick Fotion. Acumen, 2000",
      isbn: "1902683099",
      why: "Surveys his speech-act theory, philosophy of mind and social ontology in one book.",
    },
    primary: {
      title: "Minds, Brains and Science",
      by: "John R. Searle. Harvard, 1984",
      isbn: "0674576330",
      why: "His Reith Lectures for a general audience, including the Chinese Room, in about a hundred pages.",
    },
  },
  nagel: {
    overview: {
      title: "Consciousness",
      by: `Robert Van Gulick, ${SEP}`,
      why: "SEP has no entry on Nagel; this one explains the \"what it is like\" idea his bat essay made famous.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/consciousness/" }],
    },
    introduction: {
      title: "Thomas Nagel",
      by: "Alan Thomas. Acumen, 2009",
      isbn: "1844650359",
      why: "The one book-length introduction to his work, linking his views on mind, ethics and objectivity.",
    },
    primary: {
      title: "\"What Is It Like to Be a Bat?\", \"Death\" and \"The Absurd\" in Mortal Questions",
      by: "Thomas Nagel. Cambridge, 2012",
      isbn: "9781107604711",
      why: "Short, clearly written essays; together they show his recurring contrast of inner and outer views.",
    },
  },
  nozick: {
    overview: {
      title: "Robert Nozick's Political Philosophy",
      by: `Eric Mack, ${SEP}`,
      why: "Explains his rights-based case for a minimal state and his reply to Rawls.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/nozick-political/" },
        { label: "IEP entry", url: "https://iep.utm.edu/nozick/" },
      ],
    },
    introduction: {
      title: "Robert Nozick",
      by: "A. R. Lacey. Princeton, 2001",
      isbn: "0691090459",
      why: "Covers his whole range, from political philosophy to knowledge and personal identity.",
    },
    companion: {
      title: "The Cambridge Companion to Nozick's Anarchy, State, and Utopia",
      by: "Ralf M. Bader and John Meadowcroft (eds.). Cambridge, 2011",
      isbn: "0521120020",
      why: "Essays tied to the book's main arguments, read alongside it.",
    },
    primary: {
      title: "Anarchy, State, and Utopia, chapter 7 (\"Distributive Justice\")",
      by: "Robert Nozick. Basic Books, 2013",
      isbn: "9780465063741",
      why: "Contains the Wilt Chamberlain argument and his direct reply to Rawls; lively and readable.",
    },
  },
  kripke: {
    overview: {
      title: "Rigid Designators",
      by: `Joseph LaPorte, ${SEP}`,
      why: "SEP has no entry on Kripke; this one explains his central idea from Naming and Necessity.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/rigid-designators/" },
        { label: "IEP: Kripke's Wittgenstein", url: "https://iep.utm.edu/kripkes-wittgenstein/" },
      ],
    },
    introduction: {
      title: "Saul Kripke",
      by: "G. W. Fitch. Acumen, 2004",
      isbn: "1902683889",
      why: "An introduction to his work on names, necessity, truth and rule-following.",
    },
    companion: {
      title: "Routledge Philosophy GuideBook to Kripke and Naming and Necessity",
      by: "Harold Noonan. Routledge, 2013",
      isbn: "0415436214",
      why: "Follows the three lectures in order and explains the background they assume.",
    },
    primary: {
      title: "Naming and Necessity",
      by: "Saul A. Kripke. Harvard, 1980",
      isbn: "0674598466",
      why: "Transcribed lectures, so the style is conversational even where the ideas are hard.",
    },
  },
  dennett: {
    overview: {
      title: "Consciousness",
      by: `Robert Van Gulick, ${SEP}`,
      why: "SEP has no entry on Dennett; this one sets his multiple-drafts theory among rival views.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/consciousness/" }],
    },
    introduction: {
      title: "Dennett",
      by: "Tadeusz Zawidzki. Oneworld, 2007",
      isbn: "1851684840",
      why: "A short guide tying together his views on intentionality, consciousness, free will and evolution.",
    },
    companion: {
      title: "Daniel Dennett",
      by: "Andrew Brook and Don Ross (eds.). Cambridge, 2002",
      isbn: "0521008646",
      why: "Essays by other philosophers on each part of his work, for when you want the objections.",
    },
    primary: {
      title: "Consciousness Explained",
      by: "Daniel C. Dennett. Penguin, 1993",
      isbn: "0140128670",
      why: "Written for general readers, it sets out his rejection of the inner theatre in full.",
    },
  },
}
