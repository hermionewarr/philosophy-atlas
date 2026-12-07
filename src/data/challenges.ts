export type ChallengeKind = "defend" | "objection"

export type ChallengeOption = {
  text: string
  /** Shown after answering: why this option works, or exactly where it fails. */
  why: string
  best?: true
}

export type ChallengeSource = {
  label: string
  url?: string
}

export type Challenge = {
  id: string
  philosopherId: string
  /** "defend": pick the strongest reply to the objection. "objection": pick the objection that does the most damage. */
  kind: ChallengeKind
  claim: string
  objection?: {
    text: string
    by: string
    /** Atlas id of the objector, when they have a profile. */
    byId?: string
  }
  options: ChallengeOption[]
  /** How the debate actually went. */
  debate: string
  sources: ChallengeSource[]
}

const SEP = "https://plato.stanford.edu/entries/"
const IEP = "https://iep.utm.edu/"

/**
 * Philosophers whose cards are written ahead of their atlas profile. Their cards stay
 * hidden until the profile exists.
 */
export const PENDING_PHILOSOPHERS = new Set(["diogenes"])

export const challenges: Challenge[] = [
  // Thales
  {
    id: "thales-water-opposites",
    philosopherId: "thales",
    kind: "defend",
    claim: "Everything comes from water: it is the single origin (archê) of the world.",
    objection: {
      by: "Anaximander, as reported by Aristotle",
      text: "Water is wet and cold, so it is one of a pair of opposites. If the origin of everything were one of the opposites, it would long ago have destroyed the others: there would be no fire left.",
    },
    options: [
      {
        text: "Fire goes out when water is poured on it, which shows that water is the more fundamental of the two.",
        why: "This concedes the objection. Anaximander's point is exactly that water destroys fire, so a world made of water should have no fire in it.",
      },
      {
        text: "Water is not just one side of a pair. On Thales' view it feeds even the fire of the sun and stars through evaporation, so fire depends on water instead of competing with it.",
        why: "This is the strongest reply. The objection assumes water and fire are rivals of equal standing; reports of Thales (Aëtius) make fire a product that water sustains, which turns the opposites into stages of one process.",
        best: true,
      },
      {
        text: "All nourishment and all seeds are moist, so life clearly depends on water.",
        why: "This is Aristotle's guess at why Thales chose water. It supports the thesis, but it answers 'why water?' rather than 'how can one opposite be the origin of the others?'",
      },
      {
        text: "Water covers most of the world and surrounds the land, so it must have come first.",
        why: "Being widespread does not make something the origin, and it does nothing to explain how fire survives.",
      },
    ],
    debate:
      "Anaximander replaced water with 'the Boundless', something with no qualities of its own, so that no opposite could swallow the rest. His successor Anaximenes went back to a single stuff (air) but added what Thales lacked: a process, thickening and thinning, by which one stuff becomes all the others. The objection set the agenda for monism from then on.",
    sources: [
      { label: "IEP, Thales of Miletus", url: `${IEP}thales/` },
      { label: "IEP, Anaximander", url: `${IEP}anaximander/` },
      { label: "Aristotle, Physics III.5, 204b; Metaphysics I.3, 983b" },
    ],
  },
  {
    id: "thales-magnet-soul",
    philosopherId: "thales",
    kind: "objection",
    claim:
      "A magnet has a soul, because it moves iron; and in general all things are full of gods, since soul is what causes motion.",
    options: [
      {
        text: "Stones are obviously not alive.",
        why: "This just denies the conclusion. Thales offers a reason (soul is the cause of motion, and the magnet causes motion), and 'obviously not' gives him nothing to answer.",
      },
      {
        text: "If causing motion is enough for a soul, then wind has a soul because it moves leaves, and a rolling stone has one because it moves another stone.",
        why: "Plausible but weak against Thales, because he accepts it: 'all things are full of gods' is that conclusion stated as a doctrine. An objection that the opponent happily embraces does little damage.",
      },
      {
        text: "Saying the magnet has a soul adds nothing to saying it moves iron. It is a name for the effect, not an explanation of it, and it predicts nothing we did not already know.",
        why: "This does the most damage. It grants Thales his premises and asks what the soul explains. Later thinkers did explain magnetism by mechanism (the atomists' streams of particles), which is the explanatory work the soul-claim left undone.",
        best: true,
      },
      {
        text: "It conflicts with Greek religion, which put the gods on Olympus, not in stones.",
        why: "Disagreeing with tradition is not a flaw in an argument. Breaking with traditional pictures is the point of what Thales was doing.",
      },
    ],
    debate:
      "Aristotle preserves the magnet report in On the Soul as an early attempt to define soul as the source of motion. Some readers see Thales as a 'hylozoist' who held that matter is itself alive, which is a real view rather than a confusion. The atomists answered with mechanism, and the question of whether life needs anything beyond matter in motion is still argued about.",
    sources: [
      { label: "IEP, Thales of Miletus (section on 'all things are full of gods')", url: `${IEP}thales/` },
      { label: "Aristotle, On the Soul I.2, 405a; I.5, 411a" },
    ],
  },
  {
    id: "thales-myth",
    philosopherId: "thales",
    kind: "defend",
    claim:
      "Earthquakes happen because the earth floats on water and is rocked by it, not because Poseidon is angry.",
    objection: {
      by: "modern critics, in the spirit of F. M. Cornford",
      text: "This is just myth in new clothes. Greek and Near Eastern myths already had the earth rising from a primeval ocean. Swapping the god for the water changes the names, not the kind of thinking.",
    },
    options: [
      {
        text: "Thales also predicted a solar eclipse, so he was clearly a scientist rather than a myth-teller.",
        why: "This appeals to his reputation. It does not show that this explanation differs in kind from a myth.",
      },
      {
        text: "Myths are false, so anything that is not a myth is an improvement.",
        why: "This begs the question. Whether Thales' account is really different from myth is exactly what is in dispute.",
      },
      {
        text: "Unlike the myth, the account appeals to something anyone can observe (things floating and rocking on water), applies the same cause every time, and can be criticised and improved, which is what his successors did.",
        why: "This is the strongest reply. It concedes the shared imagery but points to what changed: a general, impersonal cause that invites argument rather than worship. The rapid criticism by Anaximander and Anaximenes is the evidence.",
        best: true,
      },
      {
        text: "Water really can cause earthquakes, for example when reservoirs are filled.",
        why: "This defends the conclusion with modern facts Thales could not have had. Being right by accident does not answer the charge that his way of thinking was still mythical.",
      },
    ],
    debate:
      "Aristotle reported the floating-earth view and objected that it only moves the problem: what holds up the water? That objection is itself the best evidence for the reply: Thales' account was the kind of thing one could argue with. Karl Popper later made this the defining mark of the Milesians, a tradition of critical discussion rather than of handing down doctrine.",
    sources: [
      { label: "IEP, Thales of Miletus", url: `${IEP}thales/` },
      { label: "SEP, Presocratic Philosophy", url: `${SEP}presocratics/` },
      { label: "Aristotle, On the Heavens II.13, 294a" },
    ],
  },

  // Pythagoras
  {
    id: "pythagoras-harmony",
    philosopherId: "pythagoras",
    kind: "defend",
    claim:
      "The heavenly bodies move in the same whole-number ratios that make musical concords, so their motion makes a music of the heavens.",
    objection: {
      by: "Aristotle",
      byId: "aristotle",
      text: "Bodies that large moving that fast would make an enormous noise. We hear nothing, so the heavens make no sound.",
    },
    options: [
      {
        text: "The sound is very quiet, too faint for human ears.",
        why: "This contradicts the premise the theory needs. On the Pythagorean picture the sound comes from huge bodies at great speed, so it cannot be faint without giving up the physics behind it.",
      },
      {
        text: "We have heard it constantly since birth, and we only notice a sound by contrast with silence, just as people in a smithy stop hearing the hammering.",
        why: "This is the strongest reply, and the one Aristotle reports the Pythagoreans actually gave. It explains the silence from inside the theory instead of abandoning any part of it.",
        best: true,
      },
      {
        text: "'Music' is only a metaphor for the mathematical ratios of the orbits; no one claimed there is literal sound.",
        why: "This saves the ratios by giving up the claim. Aristotle's report, and the later 'harmony of the spheres', treat the music as real.",
      },
      {
        text: "Only a soul purified by the Pythagorean way of life can hear it, as Pythagoras himself reportedly did.",
        why: "Later Pythagoreans did say this, but as a reply it begs the question: anyone who cannot hear the music is ruled out as a witness by definition.",
      },
    ],
    debate:
      "Aristotle rejected the reply: a noise strong enough to come from the stars would shatter things on earth, as thunder splits rocks, so the silence shows the heavens are silent. His own view was that the stars are carried by their spheres and do not push through anything. The SEP notes it is doubtful Pythagoras himself thought in terms of spheres; the developed doctrine belongs to later Pythagoreans.",
    sources: [
      { label: "SEP, Pythagoras (section 5)", url: `${SEP}pythagoras/` },
      { label: "SEP, Pythagoreanism", url: `${SEP}pythagoreanism/` },
      { label: "Aristotle, On the Heavens II.9, 290b–291a" },
    ],
  },
  {
    id: "pythagoras-numbers",
    philosopherId: "pythagoras",
    kind: "objection",
    claim: "Things are numbers, or are made of numbers (the view Aristotle attributes to 'the Pythagoreans').",
    options: [
      {
        text: "Numbers are made of units that have no size and no weight, so no quantity of them can add up to bodies that do have size and weight.",
        why: "This does the most damage. It attacks the central step, getting physical bodies out of numbers, however the details are filled in. It is the objection Aristotle pressed repeatedly.",
        best: true,
      },
      {
        text: "Justice, marriage and opportunity cannot be numbers, but the Pythagoreans said they were.",
        why: "The Pythagoreans accepted these identifications (justice as a square number, for instance). This shows the view is strange, not that it is wrong, and it leaves the theory of physical things untouched.",
      },
      {
        text: "Numbers are human inventions, so the world cannot be made of them.",
        why: "This assumes the very thing in dispute. The Pythagorean view is that numbers are found in the world, as the musical ratios are, not invented.",
      },
      {
        text: "The square root of 2 cannot be written as a ratio of whole numbers, so not everything is a ratio of whole numbers.",
        why: "A serious problem for a narrower claim, that every magnitude is a whole-number ratio. It does not touch the deeper problem of how anything numerical becomes a body, and the story of an 'irrationals crisis' among the Pythagoreans is doubtful.",
      },
    ],
    debate:
      "Aristotle hedged even as he attacked: the Pythagoreans, he said, at least treat bodies as if they consisted of numbers. The SEP points out that Philolaus, the best-documented early Pythagorean, never says things are numbers; he says they are made of 'limiters and unlimiteds' held together by harmony. So the objection may hit Aristotle's version more than any view a Pythagorean held, which is itself a lesson in reading reports.",
    sources: [
      { label: "SEP, Pythagoreanism (section 2.3, Aristotle's 'so-called' Pythagoreans)", url: `${SEP}pythagoreanism/` },
      { label: "Aristotle, Metaphysics I.5, 985b–986a; XIII.8, 1083b" },
    ],
  },
  {
    id: "pythagoras-transmigration",
    philosopherId: "pythagoras",
    kind: "defend",
    claim:
      "The soul survives death and is reborn in other bodies, including animals, so all living things are kin.",
    objection: {
      by: "Locke, and critics of rebirth before him",
      byId: "locke",
      text: "No one remembers a past life. If the creature born after my death has no memory of being me, in what sense is it me?",
    },
    options: [
      {
        text: "We cannot remember being babies either, yet we were those babies.",
        why: "Tempting, but the analogy fails exactly where it matters. The adult and the baby are linked by one continuous body; across death there is no body linking the two lives, so it cannot do the work.",
      },
      {
        text: "Identity consists in being the same soul, not in remembering. Memory is evidence of who you were, not what makes you that person, so forgetting a past life is no proof it was not yours.",
        why: "This is the strongest reply. The Pythagorean view treats the soul as a lasting thing; separating identity from memory keeps that view coherent. Later critics of Locke made the same move.",
        best: true,
      },
      {
        text: "Animals plainly feel pain, so we should treat them as kin and not eat them whether or not souls are reborn.",
        why: "This may be a good reason to be kind to animals, but it drops the doctrine it was supposed to defend.",
      },
      {
        text: "Pythagoras said he remembered being the Trojan hero Euphorbus, so memory of past lives is possible.",
        why: "The tradition does report this, but it rests on his say-so, and it concedes the objector's assumption that memory is what would make the past life his.",
      },
    ],
    debate:
      "Xenophanes mocked the doctrine with a story of Pythagoras stopping a man beating a puppy because he recognised a friend's voice. Plato took transmigration over and explained the forgetting with the river of Lethe in the myth of Er. Locke, in the Essay, argued that a man who believed he had Socrates' soul would not be Socrates unless he shared his consciousness, which is the objection above; Butler and Reid answered that memory presupposes identity and cannot constitute it.",
    sources: [
      { label: "SEP, Pythagoras (section 4.1, metempsychosis)", url: `${SEP}pythagoras/` },
      { label: "Locke, An Essay Concerning Human Understanding II.27" },
    ],
  },

  // Socrates
  {
    id: "socrates-akrasia",
    philosopherId: "socrates",
    kind: "defend",
    claim: "No one does wrong willingly. Anyone who really knows what is best will do it.",
    objection: {
      by: "Aristotle",
      byId: "aristotle",
      text: "This plainly contradicts the facts. People often do what they know is worse, overcome by pleasure or anger. Weakness of will is an everyday experience.",
    },
    options: [
      {
        text: "People who act badly always know, deep down, that they are doing wrong.",
        why: "This concedes the objection. If they know and still do wrong, knowledge is not sufficient, which is what Socrates denied.",
      },
      {
        text: "When we act, a near pleasure looks larger than a distant one, as near objects look larger. We do not know the bad option is worse at that moment; we misjudge. An exact 'art of measurement' would remove the error.",
        why: "This is the strongest reply, and the one Socrates gives in the Protagoras. It explains the experience Aristotle points to while denying that it involves real knowledge at the time of acting.",
        best: true,
      },
      {
        text: "Socrates was being ironic; he did not mean it literally.",
        why: "This saves Socrates by giving up the claim. He argues for it at length and builds his ethics on it.",
      },
      {
        text: "Bad behaviour comes from bad upbringing, not from a lack of knowledge.",
        why: "This answers a different question, where vice comes from. It also contradicts Socrates' view rather than defending it.",
      },
    ],
    debate:
      "Aristotle half agreed: the weak-willed person has knowledge in a way, but not in active use, like a drunk reciting verses. Plato moved further from Socrates in the Republic, dividing the soul into parts so that appetite can defeat reason. The question of whether we can knowingly and freely act against our best judgement is still live in philosophy of action.",
    sources: [
      { label: "SEP, Weakness of Will", url: `${SEP}weakness-will/` },
      { label: "SEP, Socrates", url: `${SEP}socrates/` },
      { label: "Plato, Protagoras 352a–358d; Aristotle, Nicomachean Ethics VII.2–3" },
    ],
  },
  {
    id: "socrates-elenchus",
    philosopherId: "socrates",
    kind: "objection",
    claim:
      "Questioning people's beliefs until they contradict themselves (the elenchus) is how we make progress towards the truth about how to live.",
    options: [
      {
        text: "It is self-refuting: if Socrates knows nothing, he cannot know that he knows nothing.",
        why: "This attacks a slogan Socrates did not hold. In the Apology he says only that he does not think he knows what he does not know, and he claims some moral knowledge outright.",
      },
      {
        text: "Refutation shows only that a set of beliefs is inconsistent. It cannot tell you which belief is the false one, so it never shows the thesis under examination is false.",
        why: "This does the most damage. It grants that Socrates wins every argument and asks what the wins prove. Gregory Vlastos called it 'the problem of the Socratic elenchus'.",
        best: true,
      },
      {
        text: "It humiliates people in public, which is unkind and makes them defensive.",
        why: "This may be true, and it partly explains his trial, but it is a point about manners, not about whether the method finds truth.",
      },
      {
        text: "His opponents were weak; a skilled debater would have beaten him.",
        why: "This is speculation about particular people. The objection needs to show a flaw in the method, not in his opponents.",
      },
    ],
    debate:
      "Vlastos's own answer was that Socrates assumes everyone holds enough true beliefs that, examined, they will always tell against a false thesis. Others read the elenchus more modestly, as a way of testing people and their lives rather than proving doctrines. Plato's later dialogues add new methods, which some take as a sign he felt the limits too.",
    sources: [
      { label: "SEP, Socrates", url: `${SEP}socrates/` },
      { label: "IEP, Socrates", url: `${IEP}socrates/` },
      { label: "Plato, Apology 21b–23b" },
    ],
  },
  {
    id: "socrates-crito",
    philosopherId: "socrates",
    kind: "defend",
    claim:
      "One must never do wrong, even in return for a wrong, so Socrates should stay and die rather than escape, even though his conviction was unjust.",
    objection: {
      by: "Crito",
      text: "The verdict was unjust, so escaping wrongs no one. Staying means abandoning your children and letting people think your friends were too cowardly to save you.",
    },
    options: [
      {
        text: "We should care about what the wise think, not what the many think.",
        why: "True to Socrates, and it disposes of the point about reputation. It does not answer the main charge, that escaping from an unjust verdict is not wrong.",
      },
      {
        text: "By living in Athens for seventy years under its laws, he agreed to abide by its verdicts or persuade the city to change them. Escaping would break that agreement, doing wrong in return for wrong.",
        why: "This is the strongest reply, the argument Socrates puts in the mouth of the Laws. It explains why the injustice of the verdict does not license escape: the wrong would be his, done to the city.",
        best: true,
      },
      {
        text: "Death is not an evil, so there is nothing to gain by escaping.",
        why: "This may lower the stakes, but it does not show escaping is wrong, which is what Crito disputes.",
      },
      {
        text: "The law must be obeyed whatever it commands.",
        why: "This overstates the view. In the Apology Socrates says he would disobey an order to stop doing philosophy; the Laws only demand 'persuade or obey'.",
      },
    ],
    debate:
      "Readers have long asked whether the Crito fits with the Apology; the 'persuade or obey' reading is the usual way of reconciling them. The appeal to tacit agreement became a cornerstone of social-contract theory, and Hume later attacked it: most people cannot leave their country, so staying is no real consent.",
    sources: [
      { label: "IEP, Socrates", url: `${IEP}socrates/` },
      { label: "SEP, Socrates", url: `${SEP}socrates/` },
      { label: "Plato, Crito 48b–54e; Hume, 'Of the Original Contract'" },
    ],
  },

  // Plato
  {
    id: "plato-third-man",
    philosopherId: "plato",
    kind: "defend",
    claim:
      "Large things are large because they share in one Form, Largeness. The Form is what all large things have in common.",
    objection: {
      by: "Parmenides, in Plato's dialogue of that name (Aristotle's 'Third Man')",
      byId: "parmenides",
      text: "If Largeness is itself large, then it and the large things have something in common, which needs a second Form of Largeness to explain it, then a third, without end. There is never one Form.",
    },
    options: [
      {
        text: "An infinite series of Forms is harmless; each one explains the level below.",
        why: "This gives up Plato's own principle. In the Republic he argues that there can be only one Form of each kind, because two would need a third over them, which is the regress itself.",
      },
      {
        text: "The Forms are thoughts in the mind, so they do not need further Forms over them.",
        why: "Parmenides raises and rejects this in the same dialogue: a thought must be a thought of something, and that something is the Form again.",
      },
      {
        text: "Largeness is not one more large thing alongside the others. It is what being large is, so it does not share a feature with large things in a way that needs another Form.",
        why: "This is the strongest reply. The regress needs the Form to be large in the same way its participants are (self-predication) and to be distinct from what makes it large. Deny that the Form is large in that way and the regress cannot start.",
        best: true,
      },
      {
        text: "Largeness is larger than any large thing, so it is in a class of its own.",
        why: "This still makes the Form large in the ordinary way, so it and the large things share largeness and the regress runs again.",
      },
    ],
    debate:
      "Plato raises the problem himself and does not clearly answer it in the Parmenides, so scholars still argue about whether he saw a way out. Aristotle took it as fatal to separate Forms and placed forms in things. Gregory Vlastos's 1954 paper showed the argument needs two hidden premises, self-predication and non-identity, and most later work asks which one Plato should drop.",
    sources: [
      { label: "SEP, Plato's Parmenides (section 4.3)", url: `${SEP}plato-parmenides/` },
      { label: "Plato, Parmenides 132a–b; Republic X, 597c" },
    ],
  },
  {
    id: "plato-meno-recollection",
    philosopherId: "plato",
    kind: "defend",
    claim:
      "Learning is recollection: an untaught slave works out how to double a square, so the knowledge was already in him.",
    objection: {
      by: "critics of the Meno",
      text: "Socrates asks a series of leading questions. The boy did not recollect anything; he was taught by the questions.",
    },
    options: [
      {
        text: "The soul is immortal, so it must have learned everything before birth.",
        why: "This begs the question. In the Meno, recollection is offered as support for immortality, so it cannot rest on it.",
      },
      {
        text: "Socrates never tells the boy the answer. The boy makes mistakes, sees for himself that they are mistakes, and ends up seeing why the answer must be right, which no one can hand over by telling.",
        why: "This is the strongest reply. Even granting that the questions guide him, the boy's recognition that each step is necessary comes from him. That is the part recollection is meant to explain.",
        best: true,
      },
      {
        text: "The boy was a slave with no education in geometry, so he could not have learned it before.",
        why: "This misses the objection, which is that he learned it during the conversation, not before.",
      },
      {
        text: "Socrates himself says he would not insist on every detail of the theory.",
        why: "He does say this, but quoting his modesty concedes the objection rather than answering it.",
      },
    ],
    debate:
      "The debate became the argument over innate ideas. Descartes and Leibniz defended a version of it, and Leibniz used the Meno directly; Locke attacked innate ideas, arguing that a mind that has never noticed a truth cannot be said to contain it. Kant reframed the question as what the mind contributes to all experience.",
    sources: [
      { label: "IEP, Plato's Meno", url: `${IEP}meno/` },
      { label: "SEP, The Distinction Between Innate and Acquired Characteristics", url: `${SEP}innate-acquired/` },
      { label: "Plato, Meno 82b–86c" },
    ],
  },
  {
    id: "plato-republic-justice",
    philosopherId: "plato",
    kind: "objection",
    claim:
      "Justice is each part of the soul doing its own work, with reason ruling, and the just person is happier than the unjust whatever their reputation.",
    options: [
      {
        text: "Someone with the Ring of Gyges, who could never be caught, would be better off being unjust.",
        why: "This is the challenge the Republic sets out to answer, posed by Glaucon in Book II. Restating it does not engage the answer Plato gives.",
      },
      {
        text: "The ideal city that goes with this theory is authoritarian and censors art.",
        why: "A serious charge against Plato's politics, pressed by Popper among others, but it leaves untouched the claim about the individual soul and happiness.",
      },
      {
        text: "Plato defines justice as inner harmony, but the challenge was about ordinary justice: not stealing, not breaking promises. He never shows that a harmonious soul will not steal, so he may have answered a different question.",
        why: "This does the most damage. It grants Plato his psychology and asks whether it connects to the justice Thrasymachus and Glaucon meant. David Sachs called it 'a fallacy in Plato's Republic' (1963).",
        best: true,
      },
      {
        text: "Happiness is subjective, so no one can prove that one kind of life is happier than another.",
        why: "This assumes the subjective view of happiness that Plato rejects. Without an argument for it, it begs the question.",
      },
    ],
    debate:
      "Defenders reply that the just soul lacks the motives for theft and betrayal (greed, fear, the craving for honour), so inner harmony does produce ordinary justice; others think Plato changes the subject on purpose to show what justice really is. The gap Sachs pointed out is still a standard test for any theory that grounds morality in the agent's own good.",
    sources: [
      { label: "SEP, Plato's Ethics and Politics in The Republic", url: `${SEP}plato-ethics-politics/` },
      { label: "IEP, Plato: The Republic", url: `${IEP}republic/` },
      { label: "David Sachs, 'A Fallacy in Plato's Republic', Philosophical Review 72 (1963)" },
    ],
  },

  // Aristotle
  {
    id: "aristotle-function",
    philosopherId: "aristotle",
    kind: "defend",
    claim:
      "Human beings have a characteristic function, reasoning, so the human good is reasoning well over a whole life.",
    objection: {
      by: "critics of the function argument",
      text: "Being peculiar to humans does not make something good. Humans are also the only animals that plan wars or lie, and those do not tell us what our good is.",
    },
    options: [
      {
        text: "Humans are the only rational animals, so reason must be our good.",
        why: "This repeats the step under attack. The objection is that 'only humans do it' does not get you to 'it is our good'.",
      },
      {
        text: "Ethics is not a precise science, and Aristotle says the argument is only an outline.",
        why: "He does say this, but it concedes there is a gap instead of closing it.",
      },
      {
        text: "Everyone wants happiness, so whatever people pursue must be the human function.",
        why: "This confuses what people want with what they are for. Aristotle's argument is meant to show what happiness is, not to take it from what people want.",
      },
      {
        text: "A function is what shapes the whole life of the kind, not any odd thing only it does. A good knife is one that cuts well; a good human is one who reasons well. Lying and planning wars are reasoning done badly, which is vice.",
        why: "This is the strongest reply. It shows the argument relies on the excellent exercise of the function, not on uniqueness alone, so the counterexamples land on Aristotle's side as examples of vice.",
        best: true,
      },
    ],
    debate:
      "The function argument fell out of favour with the idea that facts about human nature cannot ground values (an objection traced to Hume). It came back with 20th-century virtue ethics, in Philippa Foot's 'natural goodness' and in Rosalind Hursthouse, who argue that 'a good human' is as factual as 'a good wolf'. Critics still ask why we should care about being good members of our species.",
    sources: [
      { label: "SEP, Aristotle's Ethics (section 2)", url: `${SEP}aristotle-ethics/` },
      { label: "IEP, Aristotle: Ethics", url: `${IEP}aristotle-ethics/` },
      { label: "Aristotle, Nicomachean Ethics I.7, 1097b–1098a" },
    ],
  },
  {
    id: "aristotle-mean",
    philosopherId: "aristotle",
    kind: "objection",
    claim:
      "Virtue is a mean between two vices, such as courage between cowardice and rashness, and the mean is fixed relative to us by what a person of practical wisdom would choose.",
    options: [
      {
        text: "Some acts, like murder or adultery, have no mean; there is no right amount of them.",
        why: "Aristotle answers this himself: some actions do not admit of a mean because their names already imply that they are bad. The doctrine is about feelings and dispositions, not every act.",
      },
      {
        text: "Moderation is not always right: sometimes great anger is the correct response.",
        why: "This mistakes the mean for moderation. The mean can be great anger when the situation calls for it; it is defined by the right time, object and amount, not by a middle quantity.",
      },
      {
        text: "As a guide it is empty: you can only find the mean by asking what the wise person would do, so it helps only those who already have the wisdom it was supposed to supply.",
        why: "This does the most damage. It grants that the doctrine is a good description of virtue and asks what it tells someone deciding what to do. The answer seems to be: very little.",
        best: true,
      },
      {
        text: "Different cultures disagree about what is excessive, so the mean is relative.",
        why: "Aristotle already makes the mean relative to the person and situation. The objection needs to show it is merely conventional, which it does not.",
      },
    ],
    debate:
      "Many scholars accept the charge but deny it is a flaw: Aristotle never offered a decision procedure, and the SEP has a section saying so. Practical wisdom, trained by habit, does the deciding; the mean describes what it achieves. J. O. Urmson defended the doctrine as a claim about settled character, and modern virtue ethics inherited the 'no rulebook' objection as its main challenge.",
    sources: [
      { label: "SEP, Aristotle's Ethics (section 5.2)", url: `${SEP}aristotle-ethics/` },
      { label: "Aristotle, Nicomachean Ethics II.6, 1106b–1107a" },
    ],
  },
  {
    id: "aristotle-teleology",
    philosopherId: "aristotle",
    kind: "defend",
    claim:
      "Nature acts for the sake of ends: front teeth grow sharp for biting and back teeth broad for grinding.",
    objection: {
      by: "Empedocles, as Aristotle sets out his view",
      text: "Perhaps it is coincidence. Creatures whose parts happened to be useful survived, and the others perished, as Empedocles said of his 'man-faced oxen'. Usefulness does not prove purpose.",
    },
    options: [
      {
        text: "A designer, God, gave animals the teeth they need.",
        why: "Aristotle's teleology is not design. He says nature does not deliberate, any more than a skilled craftsman deliberates over each stroke, so this would defend a view he does not hold.",
      },
      {
        text: "Teeth are useful for eating, and that is what it means to be for the sake of something.",
        why: "This begs the question. The Empedoclean grants that teeth are useful; the dispute is whether usefulness was the reason they came about.",
      },
      {
        text: "Things that happen by chance happen rarely and irregularly. Useful teeth form always or for the most part, generation after generation, so they cannot be coincidence.",
        why: "This is the strongest reply and the one Aristotle gives. Regularity is the mark of a cause, and the objection explains a single lucky survivor, not reliable reproduction.",
        best: true,
      },
      {
        text: "Rain falls in order to make crops grow, so purpose is everywhere in nature.",
        why: "Aristotle explicitly denies this. Rain falls by necessity, and its benefit to crops is coincidental; using it would undermine his own reply.",
      },
    ],
    debate:
      "Darwin quoted this passage in a note to later editions of On the Origin of Species, as an early glimpse of natural selection. His theory answers 'always or for the most part' in a way Aristotle could not: heredity passes on the lucky variations, and selection accumulates them, so chance plus selection produces regularity. Whether biology still needs talk of functions is an open question in philosophy of biology.",
    sources: [
      { label: "SEP, Aristotle on Causality", url: `${SEP}aristotle-causality/` },
      { label: "SEP, Teleological Notions in Biology", url: `${SEP}teleology-biology/` },
      { label: "Aristotle, Physics II.8, 198b–199b" },
    ],
  },

  // Diogenes (written ahead of his atlas profile)
  {
    id: "diogenes-shame",
    philosopherId: "diogenes",
    kind: "defend",
    claim: "If an act is not shameful in private, it is not made shameful by being done in public.",
    objection: {
      by: "critics of Cynic shamelessness",
      text: "Doing something in public affects other people: it offends them and imposes on them. That can make a public act wrong even when the same act in private is fine.",
    },
    options: [
      {
        text: "He was hungry in the marketplace, so he ate in the marketplace.",
        why: "This is Diogenes' own joke, and it is good rhetoric, but it excuses one act rather than defending the principle.",
      },
      {
        text: "The Athenians who criticised him did worse things in private.",
        why: "This is a 'you too' reply. Their hypocrisy does not make his principle true.",
      },
      {
        text: "Animals eat wherever they are, and nature is the right guide.",
        why: "The Cynics did look to animals, but as evidence of how little we need, not as a rule for every act. On its own this proves too much, as animals also kill their young.",
      },
      {
        text: "The offence exists only because of the convention under question. The onlookers are upset because custom tells them to be, not because they are harmed, so the objection assumes the custom has authority instead of showing it.",
        why: "This is the strongest reply. It turns the objection back on itself: the 'effect on others' is produced by the convention, so it cannot justify the convention without circularity.",
        best: true,
      },
    ],
    debate:
      "The Stoics took Cynic ethics seriously but softened its shamelessness. Cicero rejected Cynic teaching outright as hostile to modesty. The reply has a limit worth noticing: some public acts cause harm that does not depend on custom, so the principle survives best as a challenge to show where the harm lies.",
    sources: [
      { label: "IEP, Diogenes of Sinope (section 2)", url: `${IEP}diogenes-of-sinope/` },
      { label: "IEP, Cynics", url: `${IEP}cynics/` },
      { label: "Diogenes Laertius, Lives VI.58; Cicero, On Duties I.148" },
    ],
  },
  {
    id: "diogenes-self-sufficiency",
    philosopherId: "diogenes",
    kind: "objection",
    claim:
      "The good life needs nothing but virtue and the fewest possible wants. By living like a dog, needing almost nothing, Diogenes was self-sufficient and free.",
    options: [
      {
        text: "He was poor and homeless, so he cannot have been happy.",
        why: "This assumes that wealth and comfort are needed for happiness, which is the very thing Diogenes denies. It begs the question.",
      },
      {
        text: "His freedom depended on others: he begged from the people whose conventions he mocked. If everyone lived like him there would be no one to beg from, so the life is parasitic rather than self-sufficient.",
        why: "This does the most damage. It accepts his account of the good and argues that his own life does not meet it: the self-sufficiency is borrowed.",
        best: true,
      },
      {
        text: "Living in a storage jar is bad for your health.",
        why: "Diogenes counts health as indifferent compared with virtue, and claimed he could face hardship. This only restates the conventional values he rejects.",
      },
      {
        text: "He was rude to Alexander the Great and to Plato.",
        why: "This is about his manners, and Cynic rudeness was deliberate. It says nothing about whether his view of the good life is true.",
      },
    ],
    debate:
      "Diogenes had an answer: everything belongs to the gods, the wise are friends of the gods, and friends share, so everything belongs to the wise and begging is only asking for what is his. Few found that convincing. The Stoics kept the claim that virtue suffices for happiness but rejected begging and shamelessness, arguing the wise person can live well within society.",
    sources: [
      { label: "IEP, Cynics", url: `${IEP}cynics/` },
      { label: "IEP, Diogenes of Sinope", url: `${IEP}diogenes-of-sinope/` },
      { label: "Diogenes Laertius, Lives VI.37, VI.72" },
    ],
  },
  {
    id: "diogenes-cosmopolitan",
    philosopherId: "diogenes",
    kind: "defend",
    claim: "Asked where he came from, Diogenes said: 'I am a citizen of the world.'",
    objection: {
      by: "Aristotle",
      byId: "aristotle",
      text: "Humans are by nature political animals. Anyone who lives outside a city is either a beast or a god, not a human being living well.",
    },
    options: [
      {
        text: "Diogenes was exiled from Sinope, so he had no city to belong to.",
        why: "This explains his situation but not his claim. He presents being a citizen of the world as better, not as bad luck.",
      },
      {
        text: "The Cynics called themselves dogs, so Diogenes happily accepts being a beast.",
        why: "Tempting, but it grants Aristotle's point that the cityless life is less than human. The dog persona was about living by nature and without shame, not giving up reason.",
      },
      {
        text: "Aristotle was tutor to Alexander, the conqueror; his view of the city served power.",
        why: "This attacks Aristotle, not his argument.",
      },
      {
        text: "He does not deny that humans need a community, only that the city is the right one. His community is the whole world, governed by nature and reason, so he is not cityless in Aristotle's sense.",
        why: "This is the strongest reply. It accepts Aristotle's premise that humans are social and rejects the step from 'social' to 'tied to a particular city'.",
        best: true,
      },
    ],
    debate:
      "Scholars disagree about whether Diogenes meant anything positive or simply rejected local loyalty. The Stoics, starting with Zeno, developed the positive version: a single cosmic city of all rational beings. It runs through Kant's 'cosmopolitan right' to modern debates about whether we owe more to compatriots than to strangers.",
    sources: [
      { label: "SEP, Cosmopolitanism (section 1.1)", url: `${SEP}cosmopolitanism/` },
      { label: "IEP, Diogenes of Sinope", url: `${IEP}diogenes-of-sinope/` },
      { label: "Diogenes Laertius, Lives VI.63; Aristotle, Politics I.2, 1253a" },
    ],
  },
]

export const challengesByPhilosopher = challenges.reduce<Record<string, Challenge[]>>((groups, card) => {
  ;(groups[card.philosopherId] ??= []).push(card)
  return groups
}, {})

export function assertChallenges(knownIds: Set<string>) {
  const ids = new Set<string>()
  for (const card of challenges) {
    if (ids.has(card.id)) throw new Error(`Duplicate challenge ${card.id}`)
    ids.add(card.id)
    if (!knownIds.has(card.philosopherId) && !PENDING_PHILOSOPHERS.has(card.philosopherId)) {
      throw new Error(`Challenge ${card.id} names unknown philosopher ${card.philosopherId}`)
    }
    if (card.objection?.byId && !knownIds.has(card.objection.byId)) {
      throw new Error(`Challenge ${card.id} cites missing objector ${card.objection.byId}`)
    }
    if (card.kind === "defend" && !card.objection) throw new Error(`Challenge ${card.id} has nothing to defend against`)
    if (card.options.length < 3) throw new Error(`Challenge ${card.id} needs at least 3 options`)
    if (card.options.filter((option) => option.best).length !== 1) {
      throw new Error(`Challenge ${card.id} needs exactly one best option`)
    }
    if (!card.sources.some((source) => source.url)) throw new Error(`Challenge ${card.id} has no linked source`)
  }
}
