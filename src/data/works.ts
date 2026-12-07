import type { KeyWorks } from "./types.ts"

export const keyWorks: Record<string, KeyWorks> = {
  thales: {
    works: [],
    note: "No writings survive, and he may have written none. His views come to us through Aristotle and later reports.",
  },
  pythagoras: {
    works: [],
    note: "He wrote nothing that survives. His teaching is known through his followers and much later biographies.",
  },
  heraclitus: {
    works: [{ title: "On Nature", date: "c. 500 BCE", note: "A single book, surviving only in quoted fragments" }],
  },
  parmenides: {
    works: [{ title: "On Nature", date: "c. 475 BCE", note: "A poem in hexameter verse, surviving in fragments" }],
  },
  socrates: {
    works: [],
    note: "He wrote nothing. We know him through Plato's dialogues, Xenophon's memoirs and Aristophanes' comedy The Clouds (423 BCE).",
  },
  plato: {
    note: "The order and dates of the dialogues are scholarly estimates.",
    works: [
      { title: "Apology", date: "c. 399–390 BCE" },
      { title: "Symposium", date: "c. 385–370 BCE" },
      { title: "Republic", date: "c. 375 BCE" },
      { title: "Timaeus", date: "c. 360 BCE" },
      { title: "Laws", date: "c. 348 BCE", note: "Unfinished at his death" },
    ],
  },
  aristotle: {
    note: "Most surviving works are lecture texts revised over many years, so their dates are approximate.",
    works: [
      { title: "Categories", date: "c. 350 BCE" },
      { title: "Physics", date: "c. 350 BCE" },
      { title: "Nicomachean Ethics", date: "c. 340 BCE" },
      { title: "Metaphysics", date: "c. 350–323 BCE" },
      { title: "Politics", date: "c. 335–323 BCE" },
      { title: "Poetics", date: "c. 335 BCE" },
    ],
  },
  epicurus: {
    note: "Of some 300 works, only three letters and collections of sayings survive, mostly through Diogenes Laertius.",
    works: [
      { title: "On Nature", date: "c. 300 BCE", note: "37 books, now in fragments" },
      { title: "Letter to Herodotus", date: "c. 300 BCE" },
      { title: "Letter to Menoeceus", date: "c. 300 BCE" },
      { title: "Principal Doctrines", date: "c. 300 BCE" },
    ],
  },
  zeno: {
    note: "His writings are lost and survive only as reports and short quotations.",
    works: [
      { title: "Republic", date: "c. 300 BCE" },
      { title: "On Life According to Nature", date: "c. 300 BCE" },
    ],
  },
  plotinus: {
    works: [
      {
        title: "Enneads",
        date: "written 253–270 CE",
        note: "Arranged and published by his student Porphyry c. 301 CE",
      },
    ],
  },
  augustine: {
    works: [
      { title: "On Free Choice of the Will", date: "388–395" },
      { title: "Confessions", date: "397–400" },
      { title: "On the Trinity", date: "c. 400–420" },
      { title: "The City of God", date: "413–426" },
    ],
  },
  boethius: {
    works: [
      { title: "Commentaries and translations of Aristotle's logic", date: "c. 510–522" },
      { title: "Theological Tractates", date: "c. 512–522" },
      { title: "The Consolation of Philosophy", date: "c. 524", note: "Written in prison awaiting execution" },
    ],
  },
  anselm: {
    works: [
      { title: "Monologion", date: "1076" },
      { title: "Proslogion", date: "1077–78" },
      { title: "On Truth", date: "c. 1080–85" },
      { title: "Why God Became Man", date: "1095–98" },
    ],
  },
  averroes: {
    works: [
      { title: "Commentaries on Aristotle", date: "c. 1168–1195" },
      { title: "The Decisive Treatise", date: "c. 1179" },
      { title: "The Incoherence of the Incoherence", date: "c. 1180" },
    ],
  },
  maimonides: {
    works: [
      { title: "Commentary on the Mishnah", date: "1168" },
      { title: "Mishneh Torah", date: "c. 1170–1180" },
      { title: "The Guide for the Perplexed", date: "c. 1190" },
    ],
  },
  aquinas: {
    works: [
      { title: "On Being and Essence", date: "c. 1252–56" },
      { title: "Commentary on the Sentences", date: "1252–56" },
      { title: "Summa contra Gentiles", date: "c. 1259–65" },
      { title: "Summa Theologiae", date: "1265–74", note: "Left unfinished" },
    ],
  },
  scotus: {
    note: "His works were revised over many years and some attributions are disputed, so dates are approximate.",
    works: [
      { title: "Lectura", date: "c. 1298–99" },
      { title: "Ordinatio", date: "c. 1300–1308" },
      { title: "Treatise on the First Principle", date: "c. 1305" },
      { title: "Quodlibetal Questions", date: "c. 1306–07" },
    ],
  },
  ockham: {
    works: [
      { title: "Commentary on the Sentences", date: "c. 1317–19" },
      { title: "Quodlibetal Questions", date: "c. 1322–24" },
      { title: "Summa Logicae", date: "c. 1323" },
      { title: "Dialogus", date: "c. 1334–46" },
    ],
  },
  descartes: {
    works: [
      { title: "Discourse on the Method", date: "1637" },
      { title: "Meditations on First Philosophy", date: "1641" },
      { title: "Principles of Philosophy", date: "1644" },
      { title: "The Passions of the Soul", date: "1649" },
    ],
  },
  spinoza: {
    works: [
      { title: "Principles of Cartesian Philosophy", date: "1663" },
      { title: "Theological-Political Treatise", date: "1670", note: "Published anonymously" },
      { title: "Ethics", date: "1677", note: "Published after his death" },
    ],
  },
  malebranche: {
    works: [
      { title: "The Search After Truth", date: "1674–75" },
      { title: "Treatise on Nature and Grace", date: "1680" },
      { title: "Dialogues on Metaphysics and on Religion", date: "1688" },
    ],
  },
  leibniz: {
    works: [
      { title: "Discourse on Metaphysics", date: "1686", note: "Not published until 1846" },
      { title: "New Essays on Human Understanding", date: "1704", note: "Published 1765" },
      { title: "Theodicy", date: "1710" },
      { title: "Monadology", date: "1714", note: "Published 1720" },
    ],
  },
  bacon: {
    works: [
      { title: "Essays", date: "1597" },
      { title: "The Advancement of Learning", date: "1605" },
      { title: "Novum Organum", date: "1620" },
      { title: "New Atlantis", date: "1627", note: "Published after his death" },
    ],
  },
  locke: {
    works: [
      { title: "A Letter Concerning Toleration", date: "1689" },
      { title: "Two Treatises of Government", date: "1689", note: "Title page dated 1690" },
      { title: "An Essay Concerning Human Understanding", date: "1689", note: "Title page dated 1690" },
      { title: "Some Thoughts Concerning Education", date: "1693" },
    ],
  },
  berkeley: {
    works: [
      { title: "An Essay towards a New Theory of Vision", date: "1709" },
      { title: "A Treatise Concerning the Principles of Human Knowledge", date: "1710" },
      { title: "Three Dialogues between Hylas and Philonous", date: "1713" },
      { title: "Alciphron", date: "1732" },
    ],
  },
  hume: {
    works: [
      { title: "A Treatise of Human Nature", date: "1739–40" },
      { title: "An Enquiry Concerning Human Understanding", date: "1748" },
      { title: "An Enquiry Concerning the Principles of Morals", date: "1751" },
      { title: "The History of England", date: "1754–62" },
      { title: "Dialogues Concerning Natural Religion", date: "1779", note: "Published after his death" },
    ],
  },
  mill: {
    works: [
      { title: "A System of Logic", date: "1843" },
      { title: "Principles of Political Economy", date: "1848" },
      { title: "On Liberty", date: "1859" },
      { title: "Utilitarianism", date: "1861", note: "As magazine essays; as a book in 1863" },
      { title: "The Subjection of Women", date: "1869" },
    ],
  },
  montesquieu: {
    works: [
      { title: "Persian Letters", date: "1721" },
      { title: "Considerations on the Causes of the Greatness of the Romans and Their Decline", date: "1734" },
      { title: "The Spirit of the Laws", date: "1748" },
    ],
  },
  voltaire: {
    works: [
      { title: "Letters Concerning the English Nation", date: "1733", note: "French edition 1734" },
      { title: "Candide", date: "1759" },
      { title: "Treatise on Tolerance", date: "1763" },
      { title: "Philosophical Dictionary", date: "1764" },
    ],
  },
  diderot: {
    works: [
      { title: "Philosophical Thoughts", date: "1746" },
      { title: "Letter on the Blind", date: "1749" },
      { title: "Encyclopédie", date: "1751–72", note: "As chief editor, with d'Alembert in the early volumes" },
      { title: "D'Alembert's Dream", date: "written 1769", note: "Published 1830" },
      { title: "Rameau's Nephew", date: "written c. 1761–74", note: "Published 1805" },
    ],
  },
  rousseau: {
    works: [
      { title: "Discourse on the Sciences and Arts", date: "1750" },
      { title: "Discourse on Inequality", date: "1755" },
      { title: "The Social Contract", date: "1762" },
      { title: "Emile, or On Education", date: "1762" },
      { title: "Confessions", date: "1782–89", note: "Published after his death" },
    ],
  },
  smith: {
    works: [
      { title: "The Theory of Moral Sentiments", date: "1759" },
      { title: "The Wealth of Nations", date: "1776" },
    ],
  },
  kant: {
    works: [
      { title: "Critique of Pure Reason", date: "1781", note: "Revised second edition 1787" },
      { title: "Prolegomena to Any Future Metaphysics", date: "1783" },
      { title: "Groundwork of the Metaphysics of Morals", date: "1785" },
      { title: "Critique of Practical Reason", date: "1788" },
      { title: "Critique of Judgment", date: "1790" },
      { title: "Perpetual Peace", date: "1795" },
    ],
  },
  wollstonecraft: {
    works: [
      { title: "Thoughts on the Education of Daughters", date: "1787" },
      { title: "A Vindication of the Rights of Men", date: "1790" },
      { title: "A Vindication of the Rights of Woman", date: "1792" },
    ],
  },
  hegel: {
    works: [
      { title: "Phenomenology of Spirit", date: "1807" },
      { title: "Science of Logic", date: "1812–16" },
      { title: "Encyclopaedia of the Philosophical Sciences", date: "1817" },
      { title: "Elements of the Philosophy of Right", date: "1820", note: "Title page dated 1821" },
    ],
  },
  schopenhauer: {
    works: [
      { title: "On the Fourfold Root of the Principle of Sufficient Reason", date: "1813" },
      { title: "The World as Will and Representation", date: "1818", note: "Title page dated 1819; expanded 1844" },
      { title: "Parerga and Paralipomena", date: "1851" },
    ],
  },
  kierkegaard: {
    works: [
      { title: "Either/Or", date: "1843" },
      { title: "Fear and Trembling", date: "1843" },
      { title: "The Concept of Anxiety", date: "1844" },
      { title: "Concluding Unscientific Postscript", date: "1846" },
      { title: "The Sickness unto Death", date: "1849" },
    ],
  },
  marx: {
    works: [
      { title: "Economic and Philosophic Manuscripts", date: "written 1844", note: "Published 1932" },
      { title: "The German Ideology", date: "written 1845–46", note: "With Engels; published 1932" },
      { title: "The Communist Manifesto", date: "1848", note: "With Engels" },
      { title: "Capital, Volume I", date: "1867" },
    ],
  },
  nietzsche: {
    works: [
      { title: "The Birth of Tragedy", date: "1872" },
      { title: "The Gay Science", date: "1882" },
      { title: "Thus Spoke Zarathustra", date: "1883–85" },
      { title: "Beyond Good and Evil", date: "1886" },
      { title: "On the Genealogy of Morality", date: "1887" },
    ],
  },
  husserl: {
    works: [
      { title: "Logical Investigations", date: "1900–01" },
      { title: "Ideas I", date: "1913" },
      { title: "Cartesian Meditations", date: "1931", note: "French edition; from lectures given in 1929" },
      { title: "The Crisis of European Sciences", date: "1936", note: "Only partly published in his lifetime" },
    ],
  },
  heidegger: {
    works: [
      { title: "Being and Time", date: "1927" },
      { title: "What Is Metaphysics?", date: "1929" },
      { title: "The Origin of the Work of Art", date: "1935–36", note: "Lectures; published 1950" },
      { title: "The Question Concerning Technology", date: "1954" },
    ],
  },
  lacan: {
    note: "He taught mainly through a seminar held from 1953 until 1980. Most seminars were published after the fact, edited by Jacques-Alain Miller.",
    works: [
      {
        title: "The Mirror Stage as Formative of the Function of the I",
        date: "1949",
        note: "First presented in 1936",
      },
      { title: "The Function and Field of Speech and Language in Psychoanalysis", date: "1953", note: "The \"Rome Discourse\"" },
      { title: "The Ethics of Psychoanalysis (Seminar VII)", date: "1959–60", note: "Published 1986" },
      { title: "The Four Fundamental Concepts of Psychoanalysis (Seminar XI)", date: "1964", note: "Published 1973" },
      { title: "Écrits", date: "1966" },
    ],
  },
  sartre: {
    works: [
      { title: "Nausea", date: "1938" },
      { title: "Being and Nothingness", date: "1943" },
      { title: "No Exit", date: "1944" },
      { title: "Existentialism Is a Humanism", date: "1946", note: "Lecture given in 1945" },
      { title: "Critique of Dialectical Reason", date: "1960" },
    ],
  },
  beauvoir: {
    works: [
      { title: "Pyrrhus and Cineas", date: "1944" },
      { title: "The Ethics of Ambiguity", date: "1947" },
      { title: "The Second Sex", date: "1949" },
      { title: "The Mandarins", date: "1954" },
      { title: "The Coming of Age", date: "1970" },
    ],
  },
  foucault: {
    works: [
      { title: "History of Madness", date: "1961" },
      { title: "The Birth of the Clinic", date: "1963" },
      { title: "The Order of Things", date: "1966" },
      { title: "The Archaeology of Knowledge", date: "1969" },
      { title: "Discipline and Punish", date: "1975" },
      { title: "The History of Sexuality, Volume 1", date: "1976" },
    ],
  },
  sontag: {
    works: [
      { title: "Against Interpretation and Other Essays", date: "1966", note: "Includes \"Notes on 'Camp'\" (1964)" },
      { title: "Styles of Radical Will", date: "1969" },
      { title: "On Photography", date: "1977" },
      { title: "Illness as Metaphor", date: "1978" },
      { title: "AIDS and Its Metaphors", date: "1989" },
      { title: "Regarding the Pain of Others", date: "2003" },
    ],
  },
  zizek: {
    works: [
      { title: "The Sublime Object of Ideology", date: "1989" },
      { title: "Looking Awry", date: "1991" },
      { title: "The Ticklish Subject", date: "1999" },
      { title: "The Parallax View", date: "2006" },
      { title: "Less Than Nothing", date: "2012" },
    ],
  },
  frege: {
    works: [
      { title: "Begriffsschrift", date: "1879" },
      { title: "The Foundations of Arithmetic", date: "1884" },
      { title: "On Sense and Reference", date: "1892" },
      { title: "Basic Laws of Arithmetic", date: "1893–1903" },
      { title: "The Thought", date: "1918" },
    ],
  },
  moore: {
    works: [
      { title: "Principia Ethica", date: "1903" },
      { title: "The Refutation of Idealism", date: "1903" },
      { title: "A Defence of Common Sense", date: "1925" },
      { title: "Proof of an External World", date: "1939" },
    ],
  },
  russell: {
    works: [
      { title: "The Principles of Mathematics", date: "1903" },
      { title: "On Denoting", date: "1905" },
      { title: "Principia Mathematica", date: "1910–13", note: "With Alfred North Whitehead" },
      { title: "The Problems of Philosophy", date: "1912" },
      { title: "A History of Western Philosophy", date: "1945" },
    ],
  },
  wittgenstein: {
    works: [
      { title: "Tractatus Logico-Philosophicus", date: "1921", note: "English edition 1922" },
      { title: "The Blue and Brown Books", date: "dictated 1933–35", note: "Published 1958" },
      { title: "Philosophical Investigations", date: "1953", note: "Published after his death" },
      { title: "On Certainty", date: "written 1949–51", note: "Published 1969" },
    ],
  },
  carnap: {
    works: [
      { title: "The Logical Structure of the World", date: "1928" },
      { title: "The Logical Syntax of Language", date: "1934" },
      { title: "Meaning and Necessity", date: "1947" },
      { title: "Empiricism, Semantics, and Ontology", date: "1950" },
    ],
  },
  quine: {
    works: [
      { title: "On What There Is", date: "1948" },
      { title: "Two Dogmas of Empiricism", date: "1951" },
      { title: "Word and Object", date: "1960" },
      { title: "Ontological Relativity and Other Essays", date: "1969" },
    ],
  },
  rawls: {
    works: [
      { title: "Justice as Fairness", date: "1958" },
      { title: "A Theory of Justice", date: "1971" },
      { title: "Political Liberalism", date: "1993" },
      { title: "The Law of Peoples", date: "1999" },
    ],
  },
  nagel: {
    works: [
      { title: "The Possibility of Altruism", date: "1970" },
      { title: "What Is It Like to Be a Bat?", date: "1974" },
      { title: "Mortal Questions", date: "1979", note: "Collected essays, including \"Moral Luck\"" },
      { title: "The View from Nowhere", date: "1986" },
      { title: "Mind and Cosmos", date: "2012" },
    ],
  },
  kripke: {
    works: [
      { title: "Semantical Considerations on Modal Logic", date: "1963" },
      { title: "Naming and Necessity", date: "1972", note: "Lectures given in 1970; book edition 1980" },
      { title: "Outline of a Theory of Truth", date: "1975" },
      { title: "Wittgenstein on Rules and Private Language", date: "1982" },
    ],
  },
  peirce: {
    works: [
      { title: "The Fixation of Belief", date: "1877" },
      { title: "How to Make Our Ideas Clear", date: "1878" },
      { title: "What Pragmatism Is", date: "1905" },
    ],
  },
  james: {
    works: [
      { title: "The Principles of Psychology", date: "1890" },
      { title: "The Will to Believe", date: "1896" },
      { title: "The Varieties of Religious Experience", date: "1902" },
      { title: "Pragmatism", date: "1907" },
      { title: "Essays in Radical Empiricism", date: "1912", note: "Published after his death" },
    ],
  },
  dewey: {
    works: [
      { title: "The School and Society", date: "1899" },
      { title: "Democracy and Education", date: "1916" },
      { title: "Experience and Nature", date: "1925" },
      { title: "Art as Experience", date: "1934" },
      { title: "Logic: The Theory of Inquiry", date: "1938" },
    ],
  },
  rorty: {
    works: [
      { title: "Philosophy and the Mirror of Nature", date: "1979" },
      { title: "Consequences of Pragmatism", date: "1982" },
      { title: "Contingency, Irony, and Solidarity", date: "1989" },
    ],
  },
  buddha: {
    note: "He taught orally. His discourses were memorised by followers and first written down in Sri Lanka around the 1st century BCE.",
    works: [
      { title: "Discourse on Turning the Wheel of the Dharma (first sermon)", date: "traditional, c. 5th century BCE" },
      { title: "Sutta Piṭaka (discourses of the Pali Canon)", date: "written down c. 1st century BCE" },
      { title: "Dhammapada", date: "compiled c. 3rd century BCE", note: "Date of compilation is uncertain" },
    ],
  },
  nagarjuna: {
    note: "Dates are approximate, and several works traditionally attributed to him are disputed.",
    works: [
      { title: "Fundamental Verses on the Middle Way (Mūlamadhyamakakārikā)", date: "c. 2nd century CE" },
      { title: "Dispeller of Disputes (Vigrahavyāvartanī)", date: "c. 2nd century CE" },
      { title: "Precious Garland (Ratnāvalī)", date: "c. 2nd century CE" },
    ],
  },
  vasubandhu: {
    note: "Dates are approximate, following his own uncertain dates.",
    works: [
      { title: "Treasury of Abhidharma (Abhidharmakośa)", date: "c. 4th–5th century CE" },
      { title: "Twenty Verses (Viṃśatikā)", date: "c. 4th–5th century CE" },
      { title: "Thirty Verses (Triṃśikā)", date: "c. 4th–5th century CE" },
    ],
  },
  huineng: {
    works: [
      {
        title: "Platform Sutra",
        date: "compiled c. 8th century",
        note: "Attributed to him and compiled by followers; the earliest manuscript dates from c. 780",
      },
    ],
  },
  dogen: {
    works: [
      { title: "Universal Recommendation for Zazen (Fukan zazengi)", date: "1227" },
      { title: "Instructions for the Cook (Tenzo kyōkun)", date: "1237" },
      { title: "Treasury of the True Dharma Eye (Shōbōgenzō)", date: "1231–53" },
    ],
  },
  confucius: {
    works: [
      {
        title: "Analects (Lunyu)",
        date: "compiled c. 5th–3rd century BCE",
        note: "Sayings recorded and compiled by his disciples and their students",
      },
    ],
  },
  mencius: {
    works: [
      { title: "Mencius (Mengzi)", date: "c. 4th century BCE", note: "Compiled by him and his disciples" },
    ],
  },
  xunzi: {
    works: [
      {
        title: "Xunzi",
        date: "c. 3rd century BCE",
        note: "Includes the essays \"Human Nature Is Bad\" and \"Discourse on Heaven\"; edited into its present form c. 1st century BCE",
      },
    ],
  },
  zhuxi: {
    works: [
      { title: "Reflections on Things at Hand (Jinsilu)", date: "1175", note: "With Lü Zuqian" },
      { title: "Collected Commentaries on the Four Books", date: "1190" },
      { title: "Classified Conversations of Master Zhu (Zhuzi yulei)", date: "1270", note: "Compiled from his students' notes" },
    ],
  },
  wangyangming: {
    works: [
      { title: "Instructions for Practical Living (Chuanxi lu)", date: "1518", note: "First part; expanded by his students" },
      { title: "Inquiry on the Great Learning (Daxue wen)", date: "1527" },
    ],
  },
  laozi: {
    works: [
      {
        title: "Daodejing",
        date: "c. 4th century BCE",
        note: "Traditionally dated to the 6th century BCE; the earliest manuscripts, from Guodian, date to c. 300 BCE",
      },
    ],
  },
  zhuangzi: {
    works: [
      {
        title: "Zhuangzi (Inner Chapters)",
        date: "c. 4th–3rd century BCE",
        note: "The Inner Chapters are usually credited to him; the rest is by later followers, edited by Guo Xiang c. 300 CE",
      },
    ],
  },
  wangbi: {
    works: [
      { title: "Commentary on the Daodejing", date: "c. 240s" },
      { title: "Commentary on the Yijing (Book of Changes)", date: "c. 240s" },
      { title: "Outline Introduction to the Laozi", date: "c. 240s" },
    ],
  },
  patanjali: {
    works: [
      {
        title: "Yoga Sutras",
        date: "c. 4th century CE",
        note: "Dating is disputed; estimates range from the 2nd century BCE to the 5th century CE",
      },
    ],
  },
  shankara: {
    note: "Dates follow his traditional chronology. Many works carry his name, but only some are accepted as genuinely his.",
    works: [
      { title: "Commentary on the Brahma Sutras (Brahmasūtrabhāṣya)", date: "c. 8th century CE" },
      { title: "Commentaries on the principal Upanishads", date: "c. 8th century CE" },
      { title: "Commentary on the Bhagavad Gita", date: "c. 8th century CE" },
      { title: "A Thousand Teachings (Upadeśasāhasrī)", date: "c. 8th century CE" },
    ],
  },
  ramanuja: {
    works: [
      { title: "Summary of the Meaning of the Vedas (Vedārthasaṅgraha)", date: "c. late 11th century" },
      { title: "Śrī Bhāṣya (commentary on the Brahma Sutras)", date: "c. early 12th century" },
      { title: "Commentary on the Bhagavad Gita", date: "c. early 12th century" },
    ],
  },
}
