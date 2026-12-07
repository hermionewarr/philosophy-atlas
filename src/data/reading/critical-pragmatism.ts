import type { ReadingPath } from "../types.ts"

const SEP = "Stanford Encyclopedia of Philosophy"
const IEP = "Internet Encyclopedia of Philosophy"

export const criticalPragmatismReading: Record<string, ReadingPath> = {
  bloch: {
    overview: {
      title: "Ernst Bloch",
      by: `Ivan Boldyrev, ${SEP}`,
      why: "A free survey of Bloch's life and of his philosophy of hope, utopia and the Not-Yet.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/bloch/" }],
    },
    introduction: {
      title: "Ernst Bloch",
      by: "Vincent Geoghegan. Routledge, 1996",
      isbn: "0415049032",
      why: "A short book-length introduction that sets Bloch's ideas about hope and utopia in their Marxist context.",
    },
    primary: {
      title: "The Principle of Hope, Vol. 1 (start with the Introduction and Part I, on daydreams)",
      by: "Ernst Bloch; Neville Plaice, Stephen Plaice and Paul Knight (trans.). MIT Press, 1995",
      isbn: "0262521997",
      why: "Bloch's main work; its opening parts on everyday wishes and daydreams are the most approachable way in.",
    },
  },
  gramsci: {
    overview: {
      title: "Antonio Gramsci",
      by: `James Martin, ${SEP}`,
      why: "A clear, free account of Gramsci's life, his prison writings and the idea of hegemony.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/gramsci/" }],
    },
    introduction: {
      title: "Antonio Gramsci",
      by: "Steve Jones. Routledge, 2006",
      isbn: "041531948X",
      why: "A short Routledge Critical Thinkers guide that explains hegemony and common sense with modern examples.",
    },
    primary: {
      title: "Selections from the Prison Notebooks (start with 'The Intellectuals' and the notes on hegemony)",
      by: "Quintin Hoare and Geoffrey Nowell Smith (eds and trans.). Lawrence & Wishart, 1971",
      isbn: "0853152373",
      why: "The standard English selection, with introductions that help with the fragmentary, coded prison notes.",
    },
  },
  benjamin: {
    overview: {
      title: "Walter Benjamin",
      by: `Peter Osborne and Matthew Charles, ${SEP}`,
      why: "A free overview of Benjamin's main themes, from aura and reproduction to his theses on history.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/benjamin/" }],
    },
    introduction: {
      title: "Walter Benjamin",
      by: "Esther Leslie. Reaktion, 2007",
      isbn: "1861893434",
      why: "A short, readable life in the Critical Lives series that explains the ideas alongside the story.",
    },
    companion: {
      title: "The Cambridge Companion to Walter Benjamin",
      by: "David S. Ferris (ed.). Cambridge, 2004",
      isbn: "0521793297",
      why: "Essays by specialists on each strand of Benjamin's work, useful once you have read the essays themselves.",
    },
    primary: {
      title:
        "Illuminations: 'The Work of Art in the Age of Mechanical Reproduction' and 'Theses on the Philosophy of History'",
      by: "Walter Benjamin; Harry Zohn (trans.), Hannah Arendt (ed.). Schocken, 1969",
      isbn: "0805202412",
      why: "The classic collection; these two essays are short and contain the ideas the episode covers.",
    },
  },
  horkheimer: {
    overview: {
      title: "Max Horkheimer",
      by: `J. C. Berendzen, ${SEP}`,
      why: "A free account of Horkheimer's programme for critical theory and his later critique of reason.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/horkheimer/" },
        { label: "IEP: Frankfurt School and Critical Theory", url: "https://iep.utm.edu/critical-theory-frankfurt-school/" },
      ],
    },
    introduction: {
      title: "Critical Theory: A Very Short Introduction",
      by: "Stephen Eric Bronner. Oxford, 2017",
      isbn: "0190692677",
      why: "A brief introduction to the Frankfurt School project that Horkheimer founded and directed.",
    },
    primary: {
      title: "Critical Theory: Selected Essays (start with 'Traditional and Critical Theory')",
      by: "Max Horkheimer; Matthew J. O'Connell and others (trans.). Continuum, 1975",
      isbn: "0826400833",
      why: "His founding essay on what makes theory 'critical' is the clearest statement of the programme.",
    },
  },
  marcuse: {
    overview: {
      title: "Herbert Marcuse",
      by: `Arnold Farr, ${SEP}`,
      why: "A free overview of Marcuse's blend of Hegel, Marx and Freud, and of his one-dimensional society.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/marcuse/" }],
    },
    introduction: {
      title: "Marcuse",
      by: "Alasdair MacIntyre. Fontana, 1970",
      isbn: "0006322573",
      why: "A short Fontana Modern Masters book by a major philosopher; it is openly critical, so read it as one side.",
    },
    primary: {
      title: "One-Dimensional Man (start with the Introduction and chapter 1)",
      by: "Herbert Marcuse. Routledge Classics, 2002",
      isbn: "0415289769",
      why: "The book that made him famous; its opening chapters set out false needs and the absorption of dissent.",
    },
  },
  fromm: {
    overview: {
      title: "Frankfurt School and Critical Theory",
      by: `Claudio Corradetti, ${IEP}`,
      why: "There is no SEP or IEP entry on Fromm; this one places his psychoanalytic social theory in the Frankfurt School.",
      links: [
        { label: "IEP entry", url: "https://iep.utm.edu/critical-theory-frankfurt-school/" },
        { label: "SEP: Critical Theory", url: "https://plato.stanford.edu/entries/critical-theory/" },
      ],
    },
    primary: {
      title: "Escape from Freedom",
      by: "Erich Fromm. Henry Holt (Owl Books), 1994",
      isbn: "0805031499",
      why: "Fromm wrote for general readers, so his own book is the best introduction to his idea of fleeing freedom.",
    },
  },
  adorno: {
    overview: {
      title: "Theodor W. Adorno",
      by: `Henry Pickford and Lambert Zuidervaart, ${SEP}`,
      why: "A free overview of Adorno's social theory, aesthetics and negative dialectics.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/adorno/" },
        { label: "IEP entry", url: "https://iep.utm.edu/adorno/" },
      ],
    },
    introduction: {
      title: "Theodor Adorno: A Very Short Introduction",
      by: "Andrew Bowie. Oxford, 2022",
      isbn: "9780198833864",
      why: "A brief, clear way into a famously difficult writer, covering culture, music and philosophy.",
    },
    companion: {
      title: "Adorno: A Guide for the Perplexed",
      by: "Alex Thomson. Continuum, 2006",
      isbn: "0826474195",
      why: "Explains how to read Adorno's dense style and works through his key arguments, including on mass culture.",
    },
    primary: {
      title: "The Culture Industry: Selected Essays on Mass Culture (start with 'Culture Industry Reconsidered')",
      by: "J. M. Bernstein (ed.). Routledge Classics, 2001",
      isbn: "0415255341",
      why: "His shorter essays on mass culture are more approachable than the major books and match the episode.",
    },
  },
  freire: {
    overview: {
      title: "Paulo Freire",
      by: `Kim Díaz, ${IEP}`,
      why: "A free survey of Freire's life, his critique of banking education and his idea of conscientization.",
      links: [{ label: "IEP entry", url: "https://iep.utm.edu/freire/" }],
    },
    primary: {
      title: "Pedagogy of the Oppressed (start with chapters 1 and 2)",
      by: "Paulo Freire; Myra Bergman Ramos (trans.). Bloomsbury, 50th anniversary ed. 2018",
      isbn: "1501314130",
      why: "Chapter 2 is the famous critique of banking education; this edition adds helpful introductions.",
    },
  },
  bookchin: {
    overview: {
      title: "Environmental Ethics (section on social ecology)",
      by: `Alasdair Cochrane, ${IEP}`,
      why: "There is no SEP or IEP entry on Bookchin; this entry's section on social ecology summarises and criticises his view.",
      links: [
        { label: "IEP entry", url: "https://iep.utm.edu/envi-eth/" },
        { label: "SEP: Anarchism", url: "https://plato.stanford.edu/entries/anarchism/" },
      ],
    },
    primary: {
      title: "The Next Revolution: Popular Assemblies and the Promise of Direct Democracy",
      by: "Debbie Bookchin and Blair Taylor (eds). Verso, 2015",
      isbn: "9781781685815",
      why: "Short late essays that state social ecology and libertarian municipalism more plainly than his longer books.",
    },
  },
  habermas: {
    overview: {
      title: "Jürgen Habermas",
      by: `James Gordon Finlayson and Dafydd Huw Rees, ${SEP}`,
      why: "A free overview of Habermas's work, from the public sphere to communicative action and discourse ethics.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/habermas/" },
        { label: "IEP entry", url: "https://iep.utm.edu/habermas/" },
      ],
    },
    introduction: {
      title: "Habermas: A Very Short Introduction",
      by: "James Gordon Finlayson. Oxford, 2005",
      isbn: "0192840959",
      why: "A brief, clear tour of a large and technical body of work.",
    },
    companion: {
      title: "Jürgen Habermas: Key Concepts",
      by: "Barbara Fultner (ed.). Acumen, 2011",
      isbn: "9781844652372",
      why: "Short chapters that each explain one key idea, such as the public sphere or discourse ethics.",
    },
    primary: {
      title: "The Structural Transformation of the Public Sphere",
      by: "Jürgen Habermas; Thomas Burger with Frederick Lawrence (trans.). MIT Press, 1991",
      isbn: "0262581086",
      why: "His most readable major book, a historical study of how public debate arose and declined.",
    },
  },
  debord: {
    overview: {
      title: "Guy Debord, 1931–1994",
      by: "David Macey, Radical Philosophy 71 (1995)",
      why: "There is no SEP or IEP entry on Debord; this free obituary in a philosophy journal sketches his life and ideas.",
      links: [{ label: "Radical Philosophy", url: "https://www.radicalphilosophy.com/obituary/guy-debord-1931-1994" }],
    },
    introduction: {
      title: "Guy Debord",
      by: "Andy Merrifield. Reaktion, 2005",
      isbn: "1861892616",
      why: "A short life in the Critical Lives series that explains the spectacle and the Situationists.",
    },
    primary: {
      title: "The Society of the Spectacle (start with chapter 1, theses 1–34)",
      by: "Guy Debord; Donald Nicholson-Smith (trans.). Zone Books, 1994",
      isbn: "0942299795",
      why: "Written as numbered theses; the first chapter states the core idea of the spectacle.",
      links: [{ label: "The Society of the Spectacle (free, Knabb trans.)", url: "https://www.bopsecrets.org/SI/debord/index.htm" }],
    },
  },
  fisher: {
    overview: {
      title: "Mark Fisher's k-punk blogs were required reading for a generation",
      by: "Simon Reynolds, The Guardian, 2017",
      why: "There is no SEP or IEP entry on Fisher; this tribute by a fellow critic sums up his ideas and influence.",
      links: [
        {
          label: "The Guardian",
          url: "https://www.theguardian.com/commentisfree/2017/jan/18/mark-fisher-k-punk-blogs-did-48-politics",
        },
      ],
    },
    primary: {
      title: "Capitalist Realism: Is There No Alternative?",
      by: "Mark Fisher. Zero Books, 2009",
      isbn: "1846943175",
      why: "A short, plainly written book of under 90 pages; it is itself the best introduction to his thought.",
    },
  },
  emerson: {
    overview: {
      title: "Ralph Waldo Emerson",
      by: `Russell Goodman, ${SEP}`,
      why: "A free overview of Emerson as a philosopher, covering nature, self-reliance and his influence on pragmatism.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/emerson/" },
        { label: "IEP entry", url: "https://iep.utm.edu/emerson/" },
      ],
    },
    companion: {
      title: "The Cambridge Companion to Ralph Waldo Emerson",
      by: "Joel Porte and Saundra Morris (eds). Cambridge, 1999",
      isbn: "052149611X",
      why: "Essays on Emerson's major writings and contexts, useful once you have read the essays themselves.",
    },
    primary: {
      title: "Selected Essays: 'Nature', 'The American Scholar' and 'Self-Reliance'",
      by: "Larzer Ziff (ed.). Penguin, 1982",
      isbn: "0140390138",
      why: "These three essays contain the ideas the episode covers and are short enough to read in an evening each.",
      links: [
        { label: "Essays: First Series (free)", url: "https://www.gutenberg.org/ebooks/2944" },
        { label: "Nature (free)", url: "https://www.gutenberg.org/ebooks/29433" },
      ],
    },
  },
  thoreau: {
    overview: {
      title: "Henry David Thoreau",
      by: `Rick Anthony Furtak, ${SEP}`,
      why: "A free overview of Thoreau as a philosopher of simple living, nature and conscience.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/thoreau/" },
        { label: "IEP entry", url: "https://iep.utm.edu/thoreau/" },
      ],
    },
    introduction: {
      title: "Henry David Thoreau: A Very Short Introduction",
      by: "Lawrence Buell. Oxford, 2025",
      isbn: "9780197548189",
      why: "A brief introduction by a leading Thoreau scholar to his life, writing and politics.",
    },
    companion: {
      title: "The Cambridge Companion to Henry David Thoreau",
      by: "Joel Myerson (ed.). Cambridge, 1995",
      isbn: "0521440378",
      why: "Includes essays on Walden and on his political writing, helpful alongside the primary texts.",
    },
    primary: {
      title: "Walden and 'Civil Disobedience'",
      by: "Michael Meyer (introd.). Penguin, 1983",
      isbn: "0140390448",
      why: "Both texts in one volume; start with Walden's chapter 'Where I Lived, and What I Lived For'.",
      links: [
        { label: "Walden and Civil Disobedience (free)", url: "https://www.gutenberg.org/ebooks/205" },
        { label: "Civil Disobedience (free)", url: "https://www.gutenberg.org/ebooks/71" },
      ],
    },
  },
  peirce: {
    overview: {
      title: "Charles Sanders Peirce",
      by: `Robert Burch, ${SEP}`,
      why: "A free overview of Peirce's life, his pragmatism, his logic and his theory of signs.",
      links: [{ label: "SEP entry", url: "https://plato.stanford.edu/entries/peirce/" }],
    },
    introduction: {
      title: "Peirce",
      by: "Albert Atkin. Routledge, 2015",
      isbn: "0415488311",
      why: "A clear single-volume introduction to a thinker whose ideas are scattered across many papers.",
    },
    companion: {
      title: "The Cambridge Companion to Peirce",
      by: "Cheryl Misak (ed.). Cambridge, 2004",
      isbn: "0521579104",
      why: "Specialist essays on each part of Peirce's work, including his pragmatism and theory of inquiry.",
    },
    primary: {
      title: "'The Fixation of Belief' and 'How to Make Our Ideas Clear'",
      by: "Nathan Houser and Christian Kloesel (eds), The Essential Peirce, Volume 1. Indiana, 1992",
      isbn: "0253207215",
      why: "Two short magazine essays that founded pragmatism and are his most readable work.",
      links: [
        { label: "The Fixation of Belief (free, Wikisource)", url: "https://en.wikisource.org/wiki/The_Fixation_of_Belief" },
        {
          label: "How to Make Our Ideas Clear (free, Wikisource)",
          url: "https://en.wikisource.org/wiki/Popular_Science_Monthly/Volume_12/January_1878/Illustrations_of_the_Logic_of_Science_II",
        },
      ],
    },
  },
  james: {
    overview: {
      title: "William James",
      by: `Russell Goodman, ${SEP}`,
      why: "A free overview of James's psychology, pragmatism, religious thought and radical empiricism.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/james/" },
        { label: "IEP entry", url: "https://iep.utm.edu/james-o/" },
      ],
    },
    introduction: {
      title: "Pragmatism: An Introduction",
      by: "Michael Bacon. Polity, 2012",
      isbn: "0745646646",
      why: "A short introduction to the pragmatist tradition with a clear chapter on James.",
    },
    companion: {
      title: "The Cambridge Companion to William James",
      by: "Ruth Anna Putnam (ed.). Cambridge, 1997",
      isbn: "0521459060",
      why: "Essays on James's pragmatism, theory of truth and psychology to read alongside his lectures.",
    },
    primary: {
      title: "Pragmatism (start with Lectures I, II and VI)",
      by: "Bruce Kuklick (ed.). Hackett, 1981",
      isbn: "0915145049",
      why: "Popular lectures in a lively style; the early ones explain the pragmatic method, Lecture VI his view of truth.",
      links: [{ label: "Pragmatism (free)", url: "https://www.gutenberg.org/ebooks/5116" }],
    },
  },
  dewey: {
    overview: {
      title: "John Dewey",
      by: `David Hildebrand, ${SEP}`,
      why: "A free overview of Dewey's theory of inquiry, his democratic thought and his philosophy of education.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/dewey/" },
        { label: "IEP entry", url: "https://iep.utm.edu/dewey/" },
      ],
    },
    introduction: {
      title: "Dewey: A Beginner's Guide",
      by: "David Hildebrand. Oneworld, 2008",
      isbn: "1851685804",
      why: "A short, plain introduction by a Dewey specialist, who also wrote the SEP entry.",
    },
    companion: {
      title: "The Cambridge Companion to Dewey",
      by: "Molly Cochran (ed.). Cambridge, 2010",
      isbn: "9780521874564",
      why: "Essays on each area of Dewey's thought, including education and democracy.",
    },
    primary: {
      title: "Democracy and Education (start with chapters 1–7)",
      by: "John Dewey. Free Press, 1997",
      isbn: "0684836319",
      why: "His best-known book; the early chapters set out education as growth and democracy as shared living.",
      links: [{ label: "Democracy and Education (free)", url: "https://www.gutenberg.org/ebooks/852" }],
    },
  },
  rorty: {
    overview: {
      title: "Richard Rorty",
      by: `Bjørn Ramberg and Susan Dieleman, ${SEP}`,
      why: "A free overview of Rorty's critique of representation and his later pragmatist politics.",
      links: [
        { label: "SEP entry", url: "https://plato.stanford.edu/entries/rorty/" },
        { label: "IEP entry", url: "https://iep.utm.edu/rorty/" },
      ],
    },
    introduction: {
      title: "Richard Rorty",
      by: "Alan Malachowski. Princeton, 2002",
      isbn: "0691057087",
      why: "A short introduction from the Philosophy Now series that traces Rorty's arguments book by book.",
    },
    primary: {
      title: "Contingency, Irony, and Solidarity (start with Part I)",
      by: "Richard Rorty. Cambridge, 1989",
      isbn: "0521367816",
      why: "His most accessible major book; Part I sets out his views on language, selfhood and community.",
    },
  },
}
