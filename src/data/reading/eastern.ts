import type { ReadingPath } from "../types.ts"

const SEP = "Stanford Encyclopedia of Philosophy"
const IEP = "Internet Encyclopedia of Philosophy"

export const easternReading: Record<string, ReadingPath> = {
  patanjali: {
    overview: {
      title: "Yoga Sutras of Patañjali",
      by: `Edwin Bryant, ${IEP}`,
      why: "A free overview of the Yoga Sutras as philosophy: its theory of mind, its eight limbs and its goal of liberation.",
      links: [{ label: "IEP entry", url: "https://iep.utm.edu/yoga/" }],
    },
    introduction: {
      title: "The Yoga Sutra of Patanjali: A Biography",
      by: "David Gordon White. Princeton, 2014",
      isbn: "9780691143774",
      why: "A short history of the text: where it came from, how it was read, and how it became modern yoga's scripture.",
    },
    companion: {
      title: "The Yoga Sutras of Patañjali: A New Edition, Translation, and Commentary",
      by: "Edwin F. Bryant. North Point Press, 2009",
      isbn: "0865477361",
      why: "Explains each sutra with the help of the traditional Indian commentators; good for slow, close reading.",
    },
    primary: {
      title: "The Yoga-Sutra of Patanjali, Books I and II",
      by: "Chip Hartranft (trans.). Shambhala, 2003",
      isbn: "1590300238",
      why: "The sutras are terse aphorisms; Hartranft's plain translation and short notes make the first two books approachable.",
      links: [
        { label: "Yoga Sutras (free, Johnston interpretation)", url: "https://www.gutenberg.org/ebooks/2526" },
      ],
    },
  },
  shankara: {
    overview: {
      title: "Śaṅkara",
      by: `Neil Dalal, ${SEP}`,
      why: "A free guide to Śaṅkara's non-dualism: the self as brahman, and the world as appearance.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/shankara/" },
        { label: "IEP: Advaita Vedānta", url: "https://iep.utm.edu/advaita-vedanta/" },
      ],
    },
    introduction: {
      title: "Advaita Vedānta: A Philosophical Reconstruction",
      by: "Eliot Deutsch. East-West Center Press, 1969",
      isbn: "0824800850",
      why: "A short, clear restatement of Advaita's core ideas in the vocabulary of Western philosophy.",
    },
    primary: {
      title: "A Thousand Teachings (Upadeśasāhasrī)",
      by: "Sengaku Mayeda (trans.). SUNY, 1992",
      isbn: "0791409449",
      why: "Śaṅkara's one independent treatise accepted as genuine, written to teach students; shorter than his commentaries.",
      links: [
        {
          label: "Commentary on the Brahma Sutras (free, Thibaut trans.)",
          url: "https://www.gutenberg.org/ebooks/16295",
        },
      ],
    },
  },
  ramanuja: {
    overview: {
      title: "Ramanuja",
      by: `Shyam Ranganathan, ${IEP}`,
      why: "A free account of Rāmānuja's qualified non-dualism and why he rejected Śaṅkara's view of the world as illusion.",
      links: [{ label: "IEP entry", url: "https://iep.utm.edu/ramanuja/" }],
    },
    primary: {
      title: "Selections from Rāmānuja (in the Vedānta chapter)",
      by: "Sarvepalli Radhakrishnan and Charles A. Moore (eds.), A Source Book in Indian Philosophy. Princeton, 1989",
      isbn: "0691019584",
      why: "His commentary is long and technical; this sourcebook gives key passages alongside Śaṅkara's for comparison.",
      links: [
        {
          label: "Commentary on the Vedānta Sutras (free, Thibaut trans.)",
          url: "https://www.gutenberg.org/ebooks/7297",
        },
      ],
    },
  },
  buddha: {
    overview: {
      title: "Buddha",
      by: `Mark Siderits, ${SEP}`,
      why: "Sets out the core teachings, the four noble truths and non-self, as philosophical claims with arguments.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/buddha/" }],
    },
    introduction: {
      title: "The Buddha: A Very Short Introduction",
      by: "Michael Carrithers. Oxford, 2001",
      isbn: "0192854534",
      why: "A compact account of his life and teaching in its Indian setting, separating history from legend where possible.",
    },
    companion: {
      title: "What the Buddha Taught",
      by: "Walpola Rahula. Grove, 1974",
      isbn: "0802130313",
      why: "A classic short explanation of the teachings by a Buddhist scholar-monk, with a selection of texts.",
    },
    primary: {
      title: "In the Buddha's Words: An Anthology of Discourses from the Pāli Canon",
      by: "Bhikkhu Bodhi (ed. and trans.). Wisdom, 2005",
      isbn: "0861714911",
      why: "Arranges the early discourses by theme with short introductions, so you can find your way in a huge canon.",
      links: [{ label: "Dhammapada (free, Müller trans.)", url: "https://www.gutenberg.org/ebooks/2017" }],
    },
  },
  nagarjuna: {
    overview: {
      title: "Nāgārjuna",
      by: `Jan Westerhoff, ${SEP}`,
      why: "A free guide to emptiness and the two truths, with the main arguments of his Middle Way verses.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/nagarjuna/" },
        { label: "IEP entry", url: "https://iep.utm.edu/nagarjun/" },
      ],
    },
    introduction: {
      title: "Buddhism as Philosophy: An Introduction",
      by: "Mark Siderits. Hackett, 2007",
      isbn: "0872208737",
      why: "Builds up from early Buddhism to Madhyamaka, so Nāgārjuna's arguments make sense in context.",
    },
    companion: {
      title: "Nagarjuna's Madhyamaka: A Philosophical Introduction",
      by: "Jan Westerhoff. Oxford, 2009",
      isbn: "0195384962",
      why: "Works through his key ideas one by one; more demanding, but the clearest guide once you start the verses.",
    },
    primary: {
      title: "Fundamental Verses on the Middle Way (Mūlamadhyamakakārikā)",
      by: "Jay L. Garfield (trans.), The Fundamental Wisdom of the Middle Way. Oxford, 1995",
      isbn: "0195103173",
      why: "The verses are cryptic on their own; Garfield gives a translation followed by a plain commentary on each chapter.",
    },
  },
  vasubandhu: {
    overview: {
      title: "Vasubandhu",
      by: `Jonathan C. Gold, ${SEP}`,
      why: "A free overview of his work, from Abhidharma analysis to the 'consciousness-only' view of Yogācāra.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/vasubandhu/" }],
    },
    introduction: {
      title: "Buddhism as Philosophy: An Introduction",
      by: "Mark Siderits. Hackett, 2007",
      isbn: "0872208737",
      why: "Its chapters on Abhidharma and Yogācāra explain the arguments Vasubandhu makes, including those of the Twenty Verses.",
    },
    primary: {
      title: "The Twenty Verses and the Thirty Verses",
      by: "Stefan Anacker (trans.), Seven Works of Vasubandhu, the Buddhist Psychological Doctor. Motilal Banarsidass, 1984",
      isbn: "0895812290",
      why: "Two short works that state and defend the view that we experience only mental representations.",
    },
  },
  huineng: {
    overview: {
      title: "Huineng (Hui-neng)",
      by: `John M. Thompson, ${IEP}`,
      why: "Separates the legend of the illiterate woodcutter from what the Platform Sutra actually teaches.",
      links: [{ label: "IEP entry", url: "https://iep.utm.edu/huineng/" }],
    },
    introduction: {
      title: "Chan Buddhism",
      by: "Peter D. Hershock. Hawaii, 2004",
      isbn: "0824828356",
      why: "A short introduction to Chan's history and ideas, including sudden awakening and the role of the Sixth Patriarch.",
    },
    companion: {
      title: "The Platform Sutra of the Sixth Patriarch",
      by: "Philip B. Yampolsky (trans.). Columbia, 1978",
      isbn: "0231083610",
      why: "Translates the earliest manuscript, with a long introduction on how the text and its legend took shape.",
    },
    primary: {
      title: "The Platform Sutra",
      by: "Red Pine (trans.). Counterpoint, 2008",
      isbn: "1593761775",
      why: "A readable translation with notes; the sutra is short and tells Huineng's story before his sermons.",
    },
  },
  dogen: {
    overview: {
      title: "Japanese Zen Buddhist Philosophy",
      by: `Shigenori Nagatomo, ${SEP}`,
      why: "There is no SEP entry on Dōgen alone; this one gives most of its space to his ideas on practice and time.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/japanese-zen/" }],
    },
    introduction: {
      title: "Dogen: Japan's Original Zen Teacher",
      by: "Steven Heine. Shambhala, 2021",
      isbn: "9781611809800",
      why: "A readable life of Dōgen by a leading scholar, explaining his teaching as it developed.",
    },
    companion: {
      title: "Readings of Dōgen's Treasury of the True Dharma Eye",
      by: "Steven Heine. Columbia, 2020",
      isbn: "9780231182294",
      why: "A guide to the Shōbōgenzō: how it was written, how its fascicles fit together, and how to approach them.",
    },
    primary: {
      title: "Universal Recommendation for Zazen, Instructions for the Cook, and 'Actualizing the Fundamental Point' (Genjōkōan)",
      by: "Kazuaki Tanahashi (ed.), Moon in a Dewdrop. North Point Press, 1985",
      isbn: "0865471851",
      why: "Short pieces on sitting, cooking and awakening; the standard readable selection of his writings.",
    },
  },
  nishitani: {
    overview: {
      title: "The Kyoto School",
      by: `Bret W. Davis, ${SEP}`,
      why: "There is no separate entry on Nishitani; this one covers his account of nihilism and emptiness at length.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/kyoto-school/" }],
    },
    introduction: {
      title: "Philosophers of Nothingness: An Essay on the Kyoto School",
      by: "James W. Heisig. Hawaii, 2001",
      isbn: "0824824806",
      why: "Introduces Nishida, Tanabe and Nishitani in turn; the Nishitani chapters prepare you for his main book.",
    },
    primary: {
      title: "Religion and Nothingness, chapters 1 and 2",
      by: "Jan Van Bragt (trans.). California, 1982",
      isbn: "0520043294",
      why: "The opening chapters ask what religion is and set out his move from nihilism to emptiness.",
    },
  },
  watts: {
    overview: {
      title: "Japanese Zen Buddhist Philosophy",
      by: `Shigenori Nagatomo, ${SEP}`,
      why: "No encyclopedia covers Watts himself; this entry describes the Zen tradition he popularised, for comparison.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/japanese-zen/" }],
    },
    primary: {
      title: "The Way of Zen, then The Wisdom of Insecurity",
      by: "Alan Watts. Vintage, 1999",
      isbn: "0375705104",
      why: "His clearest book on Zen's background and practice, followed by a short book applying it to anxiety.",
    },
  },
  confucius: {
    overview: {
      title: "Confucius",
      by: `Mark Csikszentmihalyi, ${SEP}`,
      why: "Covers what we know of the man, how the Analects was put together, and its central ideas.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/confucius/" }],
    },
    introduction: {
      title: "Confucianism: A Very Short Introduction",
      by: "Daniel K. Gardner. Oxford, 2014",
      isbn: "0195398912",
      why: "Explains Confucius' teaching on virtue, ritual and government, and how the tradition grew from it.",
    },
    companion: {
      title: "Introduction to Classical Chinese Philosophy",
      by: "Bryan W. Van Norden. Hackett, 2011",
      isbn: "9781603844680",
      why: "Lecture-style chapters written to be read alongside the classic texts, starting with the Analects.",
    },
    primary: {
      title: "Analects, Books 1 to 7",
      by: "Edward Slingerland (trans.), Confucius Analects. Hackett, 2003",
      isbn: "0872206351",
      why: "Short sayings that reward slow reading; Slingerland adds traditional commentary that explains the context.",
      links: [{ label: "Analects (free, Legge trans.)", url: "https://www.gutenberg.org/ebooks/3330" }],
    },
  },
  mencius: {
    overview: {
      title: "Mencius",
      by: `Bryan Van Norden, ${SEP}`,
      why: "A free guide to his claim that human nature is good, and his famous arguments for it.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/mencius/" }],
    },
    introduction: {
      title: "Introduction to Classical Chinese Philosophy",
      by: "Bryan W. Van Norden. Hackett, 2011",
      isbn: "9781603844680",
      why: "Explains Mencius' debates with rival schools, which the Mengzi assumes you already know.",
    },
    primary: {
      title: "Mengzi, especially Book 2A and Book 6A (the debate with Gaozi)",
      by: "Bryan W. Van Norden (trans.), The Essential Mengzi. Hackett, 2009",
      isbn: "9780872209862",
      why: "Selected passages with traditional commentary, including the child at the well and the argument over human nature.",
      links: [
        {
          label: "The Works of Mencius (free, Legge trans.)",
          url: "https://en.wikisource.org/wiki/The_Chinese_Classics/Volume_2/The_Works_of_Mencius",
        },
      ],
    },
  },
  xunzi: {
    overview: {
      title: "Xunzi",
      by: `Paul R. Goldin, ${SEP}`,
      why: "Explains why Xunzi thought human nature is bad, and his naturalistic view of Heaven and ritual.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/xunzi/" }],
    },
    introduction: {
      title: "Introduction to Classical Chinese Philosophy",
      by: "Bryan W. Van Norden. Hackett, 2011",
      isbn: "9781603844680",
      why: "Places Xunzi in his debate with Mencius and the other schools, in plain lecture-style chapters.",
    },
    primary: {
      title: "\"Discourse on Heaven\" and \"Human Nature Is Bad\"",
      by: "Burton Watson (trans.), Xunzi: Basic Writings. Columbia, 2003",
      isbn: "9780231521314",
      why: "His two most famous essays, in a readable selection; they are argued prose rather than sayings.",
    },
  },
  zhuxi: {
    overview: {
      title: "Zhu Xi",
      by: `Kirill Thompson, ${SEP}`,
      why: "A free account of his metaphysics of principle and vital energy, and his programme of learning.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/zhu-xi/" },
        { label: "IEP: Neo-Confucian Philosophy", url: "https://iep.utm.edu/neo-conf/" },
      ],
    },
    introduction: {
      title: "Neo-Confucianism: A Philosophical Introduction",
      by: "Stephen C. Angle and Justin Tiwald. Polity, 2017",
      isbn: "9780745662480",
      why: "Explains Neo-Confucian ideas topic by topic, with Zhu Xi as a central figure throughout.",
    },
    primary: {
      title: "Selections from the Conversations of Master Zhu",
      by: "Daniel K. Gardner (trans.), Learning to Be a Sage. California, 1990",
      isbn: "0520065255",
      why: "His recorded conversations on how to read and learn are more direct than his commentaries.",
    },
  },
  wangyangming: {
    overview: {
      title: "Wang Yangming",
      by: `Bryan Van Norden, ${SEP}`,
      why: "Explains the unity of knowing and acting, and why Wang broke with Zhu Xi's programme of study.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/wang-yangming/" }],
    },
    introduction: {
      title: "Neo-Confucianism: A Philosophical Introduction",
      by: "Stephen C. Angle and Justin Tiwald. Polity, 2017",
      isbn: "9780745662480",
      why: "Sets Wang's views beside Zhu Xi's on each topic, which makes their disagreement clear.",
    },
    primary: {
      title: "Questions on the Great Learning and selections from Instructions for Practical Living",
      by: "Philip J. Ivanhoe (trans.), Readings from the Lu-Wang School of Neo-Confucianism. Hackett, 2009",
      isbn: "9780872209602",
      why: "A compact selection with short introductions and notes, covering his best-known arguments.",
    },
  },
  laozi: {
    overview: {
      title: "Laozi",
      by: `Alan Chan, ${SEP}`,
      why: "Covers the legend of Laozi, the history of the Daodejing, and its central ideas of dao and non-action.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/laozi/" }],
    },
    introduction: {
      title: "Daoism: A Beginner's Guide",
      by: "James Miller. Oneworld, 2008",
      isbn: "1851685669",
      why: "A short introduction to Daoist thought and practice, putting the Daodejing in its wider tradition.",
    },
    companion: {
      title: "The Philosophy of the Daodejing",
      by: "Hans-Georg Moeller. Columbia, 2006",
      isbn: "0231136781",
      why: "Short chapters on the book's key images and ideas, written for readers new to it.",
    },
    primary: {
      title: "Daodejing",
      by: "Philip J. Ivanhoe (trans.). Hackett, 2003",
      isbn: "9781603846387",
      why: "Eighty-one short chapters; Ivanhoe's translation is spare and accurate, with helpful notes.",
      links: [{ label: "Tao Te Ching (free, Legge trans.)", url: "https://www.gutenberg.org/ebooks/216" }],
    },
  },
  zhuangzi: {
    overview: {
      title: "Zhuangzi",
      by: `Chad Hansen, ${SEP}`,
      why: "A free guide to his scepticism, perspectivism and humour, and to the problem of who wrote what.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/zhuangzi/" }],
    },
    introduction: {
      title: "Introduction to Classical Chinese Philosophy",
      by: "Bryan W. Van Norden. Hackett, 2011",
      isbn: "9781603844680",
      why: "Its chapter on Zhuangzi explains the arguments behind the stories and where he differs from Laozi.",
    },
    primary: {
      title: "The Inner Chapters (chapters 1 to 7)",
      by: "Burton Watson (trans.), Zhuangzi: Basic Writings. Columbia, 2003",
      isbn: "0231129599",
      why: "The chapters most likely by Zhuangzi himself, full of stories like the butterfly dream; Watson's translation is lively.",
      links: [
        { label: "Chuang Tzu (free, Giles trans.)", url: "https://www.gutenberg.org/ebooks/59709" },
      ],
    },
  },
  wangbi: {
    overview: {
      title: "Wang Bi (Wang Pi)",
      by: `Ronnie Littlejohn, ${IEP}`,
      why: "A free account of his short life and his reading of the Daodejing in terms of non-being.",
      links: [
        { label: "IEP entry", url: "https://iep.utm.edu/wangbi/" },
        { label: "SEP: Neo-Daoism", url: "https://plato.stanford.edu/entries/neo-daoism/" },
      ],
    },
    primary: {
      title: "The Daodejing with Wang Bi's commentary",
      by: "Richard John Lynn (trans.), The Classic of the Way and Virtue. Columbia, 1999",
      isbn: "0231105800",
      why: "Translates the Daodejing as Wang Bi read it, with his commentary under each chapter.",
    },
  },
}
