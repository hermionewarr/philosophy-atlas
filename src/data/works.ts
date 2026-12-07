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
  empedocles: {
    works: [
      { title: "On Nature", date: "c. 450 BCE", note: "A poem in hexameter verse, surviving in fragments" },
      {
        title: "Purifications",
        date: "c. 450 BCE",
        note: "Fragments on the soul's wanderings; possibly part of the same poem",
      },
    ],
  },
  protagoras: {
    note: "His books are lost. A few sentences survive through Plato, Sextus Empiricus and Diogenes Laertius.",
    works: [
      { title: "Truth (also called Refutations)", date: "c. 440s BCE", note: "Lost except for its opening line" },
      { title: "On the Gods", date: "c. 440s BCE", note: "Lost except for its opening sentence" },
    ],
  },
  socrates: {
    works: [],
    note: "He wrote nothing. We know him through Plato's dialogues, Xenophon's memoirs and Aristophanes' comedy The Clouds (423 BCE).",
  },
  democritus: {
    note: "Ancient lists name some seventy works on physics, ethics, mathematics and music. Only fragments survive, most of them ethical sayings.",
    works: [],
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
  diogenes: {
    note: "Ancient lists credit him with dialogues and tragedies, but nothing survives and some doubted he wrote at all. He is known through anecdotes collected by Diogenes Laertius.",
    works: [],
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
  pyrrho: {
    note: "He wrote nothing. His views come through the poems of his pupil Timon and, much later, the Pyrrhonist Sextus Empiricus.",
    works: [],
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
  philo: {
    note: "The order and dates of his many treatises are uncertain.",
    works: [
      { title: "On the Creation of the World", date: "early 1st century CE" },
      { title: "Allegorical Interpretation", date: "early 1st century CE" },
      { title: "On the Contemplative Life", date: "early 1st century CE" },
      { title: "Embassy to Gaius", date: "c. 40 CE", note: "His account of a mission to the emperor Caligula" },
    ],
  },
  seneca: {
    works: [
      { title: "On Anger", date: "c. 41–49 CE" },
      { title: "On the Shortness of Life", date: "c. 49 CE" },
      { title: "On Clemency", date: "55–56 CE", note: "Addressed to the young Nero" },
      { title: "Moral Letters to Lucilius", date: "c. 63–65 CE" },
    ],
  },
  plutarch: {
    works: [
      { title: "Moralia", date: "c. 1st–2nd century CE", note: "A collection of some 78 essays and dialogues" },
      { title: "How to Tell a Flatterer from a Friend", date: "c. 1st–2nd century CE", note: "Part of the Moralia" },
      { title: "Parallel Lives", date: "c. 100–120 CE" },
    ],
  },
  epictetus: {
    note: "He wrote nothing himself. Both works come from his pupil Arrian.",
    works: [
      { title: "Discourses", date: "early 2nd century CE", note: "Lectures recorded by his pupil Arrian" },
      { title: "Enchiridion (Handbook)", date: "early 2nd century CE", note: "Arrian's digest of the Discourses" },
    ],
  },
  marcusaurelius: {
    works: [
      {
        title: "Meditations",
        date: "c. 170–180 CE",
        note: "Private notes in Greek, written largely on military campaigns",
      },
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
  alkindi: {
    note: "Of more than 250 titles attributed to him, fewer than fifty survive.",
    works: [
      { title: "On First Philosophy", date: "mid-9th century" },
      { title: "On the Intellect", date: "mid-9th century" },
      { title: "On the Means of Dispelling Sorrows", date: "mid-9th century" },
    ],
  },
  alfarabi: {
    works: [
      { title: "The Enumeration of the Sciences", date: "10th century" },
      { title: "The Attainment of Happiness", date: "10th century" },
      { title: "The Opinions of the People of the Virtuous City", date: "c. 942–950" },
    ],
  },
  avicenna: {
    works: [
      {
        title: "The Book of Healing (al-Shifāʾ)",
        date: "c. 1020–1027",
        note: "An encyclopedia of logic, natural science and metaphysics",
      },
      { title: "The Canon of Medicine", date: "1025" },
      { title: "Pointers and Reminders (al-Ishārāt)", date: "c. 1030" },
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
  alghazali: {
    works: [
      { title: "The Incoherence of the Philosophers", date: "1095" },
      { title: "The Revival of the Religious Sciences", date: "c. 1096–1106" },
      { title: "Deliverance from Error", date: "c. 1108", note: "An intellectual autobiography" },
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
  erasmus: {
    works: [
      { title: "Adages", date: "1500", note: "Expanded in many later editions" },
      { title: "Handbook of the Christian Soldier", date: "1503" },
      { title: "The Praise of Folly", date: "1511" },
      { title: "The Education of a Christian Prince", date: "1516" },
      { title: "On Free Will", date: "1524", note: "Against Luther" },
    ],
  },
  machiavelli: {
    works: [
      { title: "The Prince", date: "1513", note: "Printed in 1532" },
      { title: "Discourses on Livy", date: "c. 1517", note: "Printed in 1531" },
      { title: "The Art of War", date: "1521" },
      { title: "Florentine Histories", date: "1525" },
    ],
  },
  montaigne: {
    works: [
      { title: "Essays, Books I–II", date: "1580", note: "Includes the \"Apology for Raymond Sebond\"" },
      { title: "Essays, Book III", date: "1588", note: "Published with revised earlier books" },
      { title: "Essays, final edition", date: "1595", note: "Posthumous, from his annotated copy" },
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
  pascal: {
    works: [
      { title: "New Experiments Concerning the Vacuum", date: "1647" },
      { title: "Treatise on the Arithmetical Triangle", date: "1654", note: "Printed in 1665" },
      { title: "Provincial Letters", date: "1656–57" },
      {
        title: "Pensées",
        date: "1670",
        note: "Notes for an unfinished defence of Christianity, published after his death",
      },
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
  hobbes: {
    works: [
      { title: "The Elements of Law", date: "1640" },
      { title: "De Cive (On the Citizen)", date: "1642" },
      { title: "Leviathan", date: "1651" },
      { title: "De Corpore (On Body)", date: "1655" },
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
  bentham: {
    works: [
      { title: "A Fragment on Government", date: "1776" },
      {
        title: "An Introduction to the Principles of Morals and Legislation",
        date: "1789",
        note: "Printed in 1780, published in 1789",
      },
      { title: "Panopticon, or the Inspection-House", date: "1791" },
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
  burke: {
    works: [
      { title: "A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful", date: "1757" },
      { title: "Reflections on the Revolution in France", date: "1790" },
      { title: "An Appeal from the New to the Old Whigs", date: "1791" },
    ],
  },
  paine: {
    works: [
      { title: "Common Sense", date: "1776" },
      { title: "Rights of Man", date: "1791–92", note: "A reply to Burke" },
      { title: "The Age of Reason", date: "1794–1807" },
      { title: "Agrarian Justice", date: "1797" },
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
  schelling: {
    works: [
      { title: "Ideas for a Philosophy of Nature", date: "1797" },
      { title: "System of Transcendental Idealism", date: "1800" },
      { title: "Philosophical Investigations into the Essence of Human Freedom", date: "1809" },
      { title: "The Ages of the World", date: "1811–15", note: "Unfinished drafts, published after his death" },
    ],
  },
  schopenhauer: {
    works: [
      { title: "On the Fourfold Root of the Principle of Sufficient Reason", date: "1813" },
      { title: "The World as Will and Representation", date: "1818", note: "Title page dated 1819; expanded 1844" },
      { title: "Parerga and Paralipomena", date: "1851" },
    ],
  },
  feuerbach: {
    works: [
      { title: "Thoughts on Death and Immortality", date: "1830" },
      { title: "The Essence of Christianity", date: "1841" },
      { title: "Principles of the Philosophy of the Future", date: "1843" },
      { title: "Lectures on the Essence of Religion", date: "1851" },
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
  freud: {
    works: [
      { title: "The Interpretation of Dreams", date: "1899", note: "Dated 1900 on the title page" },
      { title: "Three Essays on the Theory of Sexuality", date: "1905" },
      { title: "Beyond the Pleasure Principle", date: "1920" },
      { title: "The Ego and the Id", date: "1923" },
      { title: "Civilization and Its Discontents", date: "1930" },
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
  bergson: {
    works: [
      { title: "Time and Free Will", date: "1889" },
      { title: "Matter and Memory", date: "1896" },
      { title: "Laughter", date: "1900" },
      { title: "Creative Evolution", date: "1907" },
      { title: "The Two Sources of Morality and Religion", date: "1932" },
    ],
  },
  weber: {
    works: [
      { title: "The Protestant Ethic and the Spirit of Capitalism", date: "1904–05" },
      { title: "Science as a Vocation", date: "1917", note: "A lecture, published 1919" },
      { title: "Politics as a Vocation", date: "1919" },
      { title: "Economy and Society", date: "1922", note: "Unfinished, published after his death" },
    ],
  },
  ortega: {
    works: [
      { title: "Meditations on Quixote", date: "1914" },
      { title: "The Dehumanization of Art", date: "1925" },
      { title: "The Revolt of the Masses", date: "1930" },
    ],
  },
  schmitt: {
    works: [
      { title: "Political Theology", date: "1922" },
      { title: "The Crisis of Parliamentary Democracy", date: "1923" },
      { title: "The Concept of the Political", date: "1927", note: "Expanded in 1932" },
      { title: "The Nomos of the Earth", date: "1950" },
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
  bataille: {
    works: [
      { title: "Inner Experience", date: "1943" },
      { title: "The Accursed Share, vol. 1", date: "1949" },
      { title: "Erotism", date: "1957" },
    ],
  },
  strauss: {
    works: [
      { title: "On Tyranny", date: "1948" },
      { title: "Persecution and the Art of Writing", date: "1952" },
      { title: "Natural Right and History", date: "1953" },
      { title: "Thoughts on Machiavelli", date: "1958" },
    ],
  },
  arendt: {
    works: [
      { title: "The Origins of Totalitarianism", date: "1951" },
      { title: "The Human Condition", date: "1958" },
      { title: "Eichmann in Jerusalem", date: "1963" },
      { title: "On Revolution", date: "1963" },
      { title: "The Life of the Mind", date: "1978", note: "Unfinished, published after her death" },
    ],
  },
  weil: {
    note: "Almost all of her books were assembled from notebooks, letters and essays after her death.",
    works: [
      { title: "The Iliad, or the Poem of Force", date: "1940–41" },
      { title: "Gravity and Grace", date: "1947", note: "Compiled from her notebooks" },
      { title: "The Need for Roots", date: "1949", note: "Written in 1943" },
      { title: "Waiting for God", date: "1950" },
    ],
  },
  mcluhan: {
    works: [
      { title: "The Mechanical Bride", date: "1951" },
      { title: "The Gutenberg Galaxy", date: "1962" },
      { title: "Understanding Media", date: "1964" },
      { title: "The Medium Is the Massage", date: "1967", note: "With Quentin Fiore" },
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
  latour: {
    works: [
      { title: "Laboratory Life", date: "1979", note: "With Steve Woolgar" },
      { title: "Science in Action", date: "1987" },
      { title: "We Have Never Been Modern", date: "1991" },
      { title: "Reassembling the Social", date: "2005" },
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
  kierkegaard: {
    works: [
      { title: "Either/Or", date: "1843" },
      { title: "Fear and Trembling", date: "1843" },
      { title: "The Concept of Anxiety", date: "1844" },
      { title: "Concluding Unscientific Postscript", date: "1846" },
      { title: "The Sickness unto Death", date: "1849" },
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
  cioran: {
    works: [
      { title: "On the Heights of Despair", date: "1934", note: "In Romanian" },
      { title: "A Short History of Decay", date: "1949" },
      { title: "The Temptation to Exist", date: "1956" },
      { title: "The Trouble with Being Born", date: "1973" },
    ],
  },
  camus: {
    works: [
      { title: "The Stranger", date: "1942", note: "Novel" },
      { title: "The Myth of Sisyphus", date: "1942" },
      { title: "The Plague", date: "1947", note: "Novel" },
      { title: "The Rebel", date: "1951" },
      { title: "The Fall", date: "1956", note: "Novel" },
    ],
  },
  saussure: {
    works: [
      { title: "Memoir on the Primitive System of Vowels in Indo-European Languages", date: "1878" },
      {
        title: "Course in General Linguistics",
        date: "1916",
        note: "Compiled from students' lecture notes after his death",
      },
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
  levistrauss: {
    works: [
      { title: "The Elementary Structures of Kinship", date: "1949" },
      { title: "Tristes Tropiques", date: "1955" },
      { title: "Structural Anthropology", date: "1958" },
      { title: "The Savage Mind", date: "1962" },
      { title: "Mythologiques", date: "1964–71", note: "Four volumes" },
    ],
  },
  barthes: {
    works: [
      { title: "Writing Degree Zero", date: "1953" },
      { title: "Mythologies", date: "1957" },
      { title: "The Death of the Author", date: "1967", note: "Essay" },
      { title: "S/Z", date: "1970" },
      { title: "Camera Lucida", date: "1980" },
    ],
  },
  deleuze: {
    works: [
      { title: "Nietzsche and Philosophy", date: "1962" },
      { title: "Difference and Repetition", date: "1968" },
      { title: "Anti-Oedipus", date: "1972", note: "With Félix Guattari" },
      { title: "A Thousand Plateaus", date: "1980", note: "With Félix Guattari" },
      { title: "What Is Philosophy?", date: "1991", note: "With Félix Guattari" },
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
  baudrillard: {
    works: [
      { title: "The System of Objects", date: "1968" },
      { title: "The Consumer Society", date: "1970" },
      { title: "Symbolic Exchange and Death", date: "1976" },
      { title: "Simulacra and Simulation", date: "1981" },
    ],
  },
  derrida: {
    works: [
      { title: "Of Grammatology", date: "1967" },
      { title: "Writing and Difference", date: "1967" },
      { title: "Speech and Phenomena", date: "1967" },
      { title: "Margins of Philosophy", date: "1972" },
      { title: "Specters of Marx", date: "1993" },
    ],
  },
  bloch: {
    works: [
      { title: "The Spirit of Utopia", date: "1918" },
      { title: "Heritage of Our Times", date: "1935" },
      { title: "The Principle of Hope", date: "1954–59", note: "Three volumes, written in exile 1938–47" },
    ],
  },
  gramsci: {
    works: [
      { title: "The Southern Question", date: "1926" },
      { title: "Prison Notebooks", date: "1929–35", note: "Published 1948–51" },
    ],
  },
  benjamin: {
    works: [
      { title: "The Origin of German Tragic Drama", date: "1928" },
      {
        title: "The Work of Art in the Age of Mechanical Reproduction",
        date: "1935",
        note: "Essay, first published 1936",
      },
      { title: "Theses on the Philosophy of History", date: "1940", note: "Published 1942" },
      { title: "The Arcades Project", date: "1927–40", note: "Unfinished, published 1982" },
    ],
  },
  horkheimer: {
    works: [
      { title: "Traditional and Critical Theory", date: "1937", note: "Essay" },
      { title: "Dialectic of Enlightenment", date: "1947", note: "With Adorno; circulated privately in 1944" },
      { title: "Eclipse of Reason", date: "1947" },
    ],
  },
  marcuse: {
    works: [
      { title: "Reason and Revolution", date: "1941" },
      { title: "Eros and Civilization", date: "1955" },
      { title: "One-Dimensional Man", date: "1964" },
      { title: "An Essay on Liberation", date: "1969" },
      { title: "The Aesthetic Dimension", date: "1977" },
    ],
  },
  fromm: {
    works: [
      { title: "Escape from Freedom", date: "1941" },
      { title: "Man for Himself", date: "1947" },
      { title: "The Sane Society", date: "1955" },
      { title: "The Art of Loving", date: "1956" },
      { title: "To Have or to Be?", date: "1976" },
    ],
  },
  adorno: {
    works: [
      { title: "Dialectic of Enlightenment", date: "1947", note: "With Horkheimer" },
      { title: "Minima Moralia", date: "1951" },
      { title: "Negative Dialectics", date: "1966" },
      { title: "Aesthetic Theory", date: "1970", note: "Unfinished, published after his death" },
    ],
  },
  freire: {
    works: [
      { title: "Education as the Practice of Freedom", date: "1967" },
      { title: "Pedagogy of the Oppressed", date: "1968", note: "Published in English in 1970" },
      { title: "Pedagogy of Hope", date: "1992" },
    ],
  },
  bookchin: {
    works: [
      { title: "Post-Scarcity Anarchism", date: "1971" },
      { title: "The Ecology of Freedom", date: "1982" },
      { title: "Remaking Society", date: "1989" },
      { title: "The Philosophy of Social Ecology", date: "1990" },
    ],
  },
  habermas: {
    works: [
      { title: "The Structural Transformation of the Public Sphere", date: "1962" },
      { title: "Knowledge and Human Interests", date: "1968" },
      { title: "The Theory of Communicative Action", date: "1981" },
      { title: "The Philosophical Discourse of Modernity", date: "1985" },
      { title: "Between Facts and Norms", date: "1992" },
    ],
  },
  debord: {
    works: [
      { title: "Report on the Construction of Situations", date: "1957" },
      { title: "The Society of the Spectacle", date: "1967" },
      { title: "Comments on the Society of the Spectacle", date: "1988" },
    ],
  },
  fisher: {
    works: [
      { title: "Capitalist Realism", date: "2009" },
      { title: "Ghosts of My Life", date: "2014" },
      { title: "The Weird and the Eerie", date: "2016" },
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
  whitehead: {
    works: [
      { title: "Principia Mathematica", date: "1910–13", note: "With Bertrand Russell" },
      { title: "Science and the Modern World", date: "1925" },
      { title: "Process and Reality", date: "1929" },
      { title: "Adventures of Ideas", date: "1933" },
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
  hayek: {
    works: [
      { title: "The Road to Serfdom", date: "1944" },
      { title: "The Use of Knowledge in Society", date: "1945", note: "Essay" },
      { title: "The Constitution of Liberty", date: "1960" },
      { title: "Law, Legislation and Liberty", date: "1973–79" },
    ],
  },
  popper: {
    works: [
      { title: "The Logic of Scientific Discovery", date: "1934", note: "In German; English edition 1959" },
      { title: "The Open Society and Its Enemies", date: "1945" },
      { title: "The Poverty of Historicism", date: "1957" },
      { title: "Conjectures and Refutations", date: "1963" },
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
  berlin: {
    works: [
      { title: "The Hedgehog and the Fox", date: "1953" },
      { title: "Two Concepts of Liberty", date: "1958", note: "Lecture" },
      { title: "Four Essays on Liberty", date: "1969" },
      { title: "The Crooked Timber of Humanity", date: "1990" },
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
  kuhn: {
    works: [
      { title: "The Copernican Revolution", date: "1957" },
      { title: "The Structure of Scientific Revolutions", date: "1962" },
      { title: "The Essential Tension", date: "1977" },
    ],
  },
  macintyre: {
    works: [
      { title: "A Short History of Ethics", date: "1966" },
      { title: "After Virtue", date: "1981" },
      { title: "Whose Justice? Which Rationality?", date: "1988" },
      { title: "Dependent Rational Animals", date: "1999" },
    ],
  },
  searle: {
    works: [
      { title: "Speech Acts", date: "1969" },
      { title: "Minds, Brains, and Programs", date: "1980", note: "The Chinese Room paper" },
      { title: "Intentionality", date: "1983" },
      { title: "The Construction of Social Reality", date: "1995" },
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
  nozick: {
    works: [
      { title: "Anarchy, State, and Utopia", date: "1974" },
      { title: "Philosophical Explanations", date: "1981" },
      { title: "The Examined Life", date: "1989" },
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
  dennett: {
    works: [
      { title: "Brainstorms", date: "1978" },
      { title: "The Intentional Stance", date: "1987" },
      { title: "Consciousness Explained", date: "1991" },
      { title: "Darwin's Dangerous Idea", date: "1995" },
      { title: "Freedom Evolves", date: "2003" },
    ],
  },
  emerson: {
    works: [
      { title: "Nature", date: "1836" },
      { title: "The American Scholar", date: "1837", note: "Address" },
      { title: "Essays: First Series", date: "1841", note: "Includes \"Self-Reliance\"" },
      { title: "Essays: Second Series", date: "1844" },
      { title: "The Conduct of Life", date: "1860" },
    ],
  },
  thoreau: {
    works: [
      { title: "Resistance to Civil Government (Civil Disobedience)", date: "1849" },
      { title: "A Week on the Concord and Merrimack Rivers", date: "1849" },
      { title: "Walden", date: "1854" },
      { title: "Walking", date: "1862", note: "Essay" },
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
  nishida: {
    works: [
      { title: "An Inquiry into the Good", date: "1911" },
      { title: "Place", date: "1926", note: "Essay" },
      {
        title: "The Logic of the Place of Nothingness and the Religious Worldview",
        date: "1945",
        note: "His last essay",
      },
    ],
  },
  nishitani: {
    works: [
      { title: "The Self-Overcoming of Nihilism", date: "1949" },
      { title: "Religion and Nothingness", date: "1961", note: "English edition 1982" },
    ],
  },
  watts: {
    works: [
      { title: "The Spirit of Zen", date: "1936" },
      { title: "The Wisdom of Insecurity", date: "1951" },
      { title: "The Way of Zen", date: "1957" },
      { title: "The Book: On the Taboo Against Knowing Who You Are", date: "1966" },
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
}
