type ProfileSection = {
  title: string;
  paragraphs: readonly string[];
};

type ProfileWork = {
  year: string;
  title: string;
  note: string;
  href?: string;
};

type ProfileDetails = {
  years?: string;
  sections: readonly ProfileSection[];
  works?: readonly ProfileWork[];
  related?: readonly string[];
};

export const historyProfileDetails: Readonly<Record<string, ProfileDetails | undefined>> = {
  james: {
    years: "1842–1910",
    sections: [
      {
        title: "From physiology to psychology at Harvard",
        paragraphs: [
          "James was born in New York in 1842 and initially trained as a painter. He turned to science and medicine, earned his Harvard medical degree in 1869, and joined the faculty to teach physiology in 1872. In 1875–76 he taught a course on physiology and psychology and established a demonstration laboratory for it. The distinction between his teaching laboratory and Wilhelm Wundt’s research institute in Leipzig helps explain why historical accounts give different dates for psychology’s early laboratories.",
          "His students and colleagues included people who built very different versions of American psychology. Mary Whiton Calkins studied with him, developed her own experimental and philosophical work, and later became APA president. James also drew extensively on research in physiology and experimental psychology while using observation, comparison, and philosophical argument in his own writing.",
        ],
      },
      {
        title: "Functionalism and the stream of thought",
        paragraphs: [
          "James asked what mental activity enables a person to do in a changing environment. Consciousness can direct an organism’s actions by selecting what matters among competing sensations, memories, and possibilities. This emphasis influenced American functionalism, including later work by John Dewey, although James’s own writing crossed the boundaries of any single school.",
          "In The Principles of Psychology, James describes thought as personal, changing, continuous, directed at objects, and selective. The stream includes transitions and a sense of where an idea is going, even when a person cannot yet put the idea into words. Imagine reading a sentence whose meaning is coming into focus before its final word. The felt movement toward meaning is part of the experience James wanted psychology to explain.",
        ],
      },
      {
        title: "Attention, habit, and will",
        paragraphs: [
          "Attention makes one part of experience stand out from competing possibilities. James distinguished forms of attention that are drawn by interest from the effort involved in sustaining attention when distractions compete. In his account of will, keeping a difficult idea in mind can make an intended action more likely. This is a historical account of how voluntary action feels and works, with connections to later research on attention and self-regulation.",
          "James treated habits as acquired dispositions supported by a modifiable nervous system. Once repeated movements become organized into a routine, they can proceed with less deliberate oversight. A beginner attending to each step of a piano passage, and a practiced player attending to phrasing as the fingers carry out the sequence, illustrate the shift he was describing.",
        ],
      },
      {
        title: "The “I” and the “Me”",
        paragraphs: [
          "James distinguished the “I,” the self considered as the knower, from the “Me,” the self someone can think and make claims about. He discussed material aspects of the Me, including the body and possessions, social selves associated with recognition by other people, and a spiritual self involving one's inner capacities and dispositions. A person may recognize different social selves at work, with family, and among friends.",
          "James also explored how self-esteem relates to success and the standards a person sets. His comparison of successes with pretensions can be used to ask two separate questions about a setback: what outcome occurred, and how much did that outcome matter to the person’s sense of self?",
        ],
      },
      {
        title: "Emotion and the feeling of bodily change",
        paragraphs: [
          "In his 1884 essay on emotion, James argued that perceiving a significant event can elicit changes in breathing, muscle tension, or circulation, and that feeling these changes helps constitute the emotion. Carl Lange independently developed a related account with a stronger emphasis on circulation. The combined label James–Lange covers accounts that differ in detail.",
          "Consider hearing a crash and noticing a racing heart and recoil. James’s question is whether those bodily changes partly make up the fear you experience. Later theories ask how bodily feedback interacts with appraisal, context, and brain activity. A racing heart can accompany fear or excitement, which makes context a concrete problem for an account based primarily on bodily patterns.",
        ],
      },
      {
        title: "Pragmatism, religion, and experience",
        paragraphs: [
          "In Pragmatism, James used the practical consequences of an idea to clarify what accepting it would mean. Two theories that sound very different may make the same difference to experience or action, while a small difference in prediction can make a genuine disagreement testable. His philosophical account also treats truth as a matter of how beliefs are borne out in experience over time.",
          "The Varieties of Religious Experience drew on personal accounts of conversion, mysticism, and other experiences to ask how they change people's lives. In his later radical empiricism, James argued that the relations and transitions people experience deserve attention alongside the things they connect. These works show the breadth of his interests beyond the laboratory.",
        ],
      },
      {
        title: "How to compare James, Wundt, and Titchener",
        paragraphs: [
          "Use the same event to separate their questions. When you hear a familiar melody amid conversation, James might ask how attention selects the melody and what hearing it helps you do. Wundt might ask what changes when the stimulus and the timing of attention are controlled. Titchener’s trained observer might be asked to describe constituents of the experience without naming the melody as a familiar object. The comparison highlights differences in aims and methods across the three programs.",
        ],
      },
    ],
    works: [
      {year: "1884", title: "What Is an Emotion?", note: "The original argument for the role of bodily changes in emotional feeling.", href: "https://psychclassics.yorku.ca/James/emotion.htm"},
      {year: "1890", title: "The Principles of Psychology", note: "Start with chapters 4, 9, 10, and 11 for habit, the stream of thought, self, and attention.", href: "https://psychclassics.yorku.ca/James/Principles/index.htm"},
      {year: "1892", title: "Psychology: Briefer Course", note: "James’s shorter teaching treatment of the field.", href: "https://www.gutenberg.org/ebooks/55262"},
      {year: "1899", title: "Talks to Teachers on Psychology", note: "Lectures on how habit, attention, and interest bear on education.", href: "https://www.gutenberg.org/ebooks/16287"},
      {year: "1902", title: "The Varieties of Religious Experience", note: "Lectures based largely on accounts of individual religious experience.", href: "https://www.gutenberg.org/ebooks/621"},
      {year: "1907", title: "Pragmatism", note: "Lectures on the practical bearing of concepts, beliefs, and theories.", href: "https://www.gutenberg.org/ebooks/5116"},
      {year: "1912", title: "Essays in Radical Empiricism", note: "A posthumous collection on experience and the relations within it."},
    ],
    related: ["wundt", "titchener", "dewey", "calkins", "darwin"],
  },
  hippocrates: {
    sections: [
      {title: "A collection with many authors", paragraphs: ["The Hippocratic Corpus is a collection of Greek medical writings composed by different practitioners over time. Some treatises record case histories, others discuss bodily constitutions, and others set out advice for practice. The historical Hippocrates is associated with the tradition, but attributing every claim in the collection to one person obscures disagreements within it."]},
      {title: "What the seizure account changed", paragraphs: ["The writer of On the Sacred Disease interprets seizures in terms of bodily processes and argues for a role of the brain in sensation, thought, and emotion. The text offers a natural explanation with premises that physicians could debate. Its proposed physiology reflects ancient ideas about fluids and bodily balance. Compare the location of mental activity in this text with Aristotle’s heart-centered physiology and the later anatomy of Galen."]},
    ],
    works: [{year: "Late 5th century BCE", title: "On the Sacred Disease", note: "Read the argument for a bodily cause of seizures and the discussion of the brain.", href: "https://classics.mit.edu/Hippocrates/sacred.html"}],
    related: ["alcmaeon", "aristotle", "galen"],
  },
  plato: {
    years: "c. 428–348 BCE",
    sections: [
      {title: "Conflict within a single person", paragraphs: ["In the Republic, Plato discusses reason, spirit, and appetite in the context of what makes an individual and a city just. Appetite can pull someone toward immediate satisfaction while reason objects. Spirit can appear in indignation, ambition, or the resolve to stand by a judgment. The model uses conflict as evidence that a person's motives can come apart."]},
      {title: "How to read the theory", paragraphs: ["The Phaedo asks a different set of questions about the soul’s relation to the body and its possible survival. Read the dialogues in their own argumentative settings. The Republic’s three parts invite comparison with later theories of conflict, such as Freud’s, while the dialogues’ purposes and methods differ substantially."]},
    ],
    works: [{year: "4th century BCE", title: "Republic, book IV", note: "Look for the argument from conflicting desires and the analogy with the organization of a city."}],
    related: ["socrates", "aristotle", "freud"],
  },
  aristotle: {
    years: "384–322 BCE",
    sections: [
      {title: "The capacities of living beings", paragraphs: ["In De Anima, Aristotle describes the soul as the form of a living body, using it to explain what an organized living thing can do. Plants have capacities for nutrition and growth. Animals also perceive, many move, and some display memory or imagination. Human reasoning belongs within this comparative account of life. His discussion of intellect raises further interpretive questions about embodiment."]},
      {title: "Sensation, imagination, and recall", paragraphs: ["Aristotle distinguishes sensing an object now from imagining it when absent and remembering it as belonging to the past. He also examined how one thought can lead to another during an attempt to recollect something. The distinctions are recognizable problems for psychology even though his account of the organs involved differs from modern neuroscience."]},
    ],
    works: [{year: "4th century BCE", title: "On the Soul and On Memory and Recollection", note: "Compare the general account of living capacities with the analysis of memory."}],
    related: ["plato", "alcmaeon", "aquinas"],
  },
  pythagoras: {
    years: "c. 570–490 BCE",
    sections: [
      {title: "The person and the later school", paragraphs: ["Pythagoras taught and attracted followers in Croton. Accounts of his life survive mainly through later writers, sometimes separated from him by centuries. The early tradition associated him with rules for living and the migration of the soul after death. Several mathematical discoveries attributed to him in popular retellings are difficult to connect to the historical person."]},
      {title: "What musical ratios explain", paragraphs: ["The study of ratios in musical intervals became associated with Pythagorean thinkers. For example, strings otherwise alike can produce notes an octave apart when their lengths are in a two-to-one ratio. That illustrates a connection between a physical relation and a perceived quality. Fechner’s later psychophysics investigates a comparable general question through a distinct experimental program."]},
    ],
    related: ["alcmaeon", "plato", "webers-law"],
  },
  descartes: {
    years: "1596–1650",
    sections: [
      {title: "Mechanical bodies and conscious thought", paragraphs: ["Descartes argued that a thinking mind and an extended body have different essential properties. His physiology nevertheless gave substantial explanatory work to the body. He imagined sensory stimulation setting bodily mechanisms in motion and treated some reactions as automatic. That division helped frame later questions about which responses require conscious deliberation."]},
      {title: "The problem of interaction", paragraphs: ["In her correspondence with Descartes, Princess Elisabeth of Bohemia pressed him to explain how an immaterial mind could move a physical body. His assigning the pineal gland a role in coordination gives the theory a bodily location without resolving the question Elisabeth raised. Compare this issue with Spinoza’s account of mind and body as aspects of one reality."]},
    ],
    works: [
      {year: "1641", title: "Meditations on First Philosophy", note: "The distinction between thought and extension is central to his argument."},
      {year: "1649", title: "The Passions of the Soul", note: "The later treatment of emotion and the interaction of mind and body."},
    ],
    related: ["spinoza", "locke", "james"],
  },
  darwin: {
    years: "1809–1882",
    sections: [
      {title: "Expression across humans and other animals", paragraphs: ["In The Expression of the Emotions in Man and Animals, Darwin compared gestures and bodily responses across species. He drew on observations of infants and animals, photographs, and reports solicited from correspondents. Among his proposed explanations were movements retained as habits and opposing expressions associated with opposed states."]},
      {title: "How to test an evolutionary explanation", paragraphs: ["Similarity across species is evidence worth investigating, but several explanations can fit it. Ask whether the behavior shares developmental or anatomical origins, performs a similar function, or is learned in similar circumstances. Darwin’s observations and reports also varied in quality and reflected the assumptions of nineteenth-century observers."]},
    ],
    works: [{year: "1872", title: "The Expression of the Emotions in Man and Animals", note: "The opening chapters describe his three general principles of expression.", href: "https://darwin-online.org.uk/content/contentblock?basepage=1&itemID=F1142&viewtype=text"}],
    related: ["james", "tinbergen"],
  },
  "webers-law": {
    sections: [
      {title: "Just-noticeable differences", paragraphs: ["Weber found that how much a stimulus has to change for someone to notice often depends on where it starts. If 10 grams makes a difference to a 100-gram comparison weight under given conditions, a similar proportion might require about 20 grams at 200 grams. The example illustrates Weber’s ratio, ΔI / I, using hypothetical values."]},
      {title: "From thresholds to a scale of sensation", paragraphs: ["Fechner treated successive just-noticeable differences as equal steps in sensation. Together with Weber’s scaling assumption, this leads to a logarithmic relation between sensation and physical intensity. The logarithm therefore depends on assumptions beyond the threshold findings themselves. Modern psychophysics also measures uncertainty in responses and checks how scaling varies by sense and stimulus range."]},
    ],
    works: [{year: "1860", title: "Elements of Psychophysics", note: "Fechner sets out methods for relating physical stimuli to sensation."}],
    related: ["helmholtz", "donders", "wundt"],
  },
  wundt: {
    years: "1832–1920",
    sections: [
      {title: "What the Leipzig laboratory changed", paragraphs: ["Wundt trained in medicine and physiology, worked with Hermann von Helmholtz at Heidelberg, and moved to Leipzig in 1875. The laboratory associated with 1879 became a place to train researchers and organize sustained investigations. Its historical importance comes from that durable research and teaching program, alongside earlier experimental and demonstration work elsewhere."]},
      {title: "Immediate experience and apperception", paragraphs: ["Wundt distinguished what people experience directly from accounts of the external objects that produce it. He used controlled stimuli and carefully timed observation for questions that could be addressed experimentally. Apperception concerns the active organization of experience through attention, an emphasis that helps distinguish Wundt’s program from Titchener’s later structuralism."]},
      {title: "Language, myth, and collective life", paragraphs: ["Wundt also argued that language, myth, and shared customs called for historical and comparative study. He devoted a multivolume work to those subjects. When comparing Wundt with James, include both the limited questions the Leipzig laboratory could test and the broader range of methods each thought psychology needed."]},
    ],
    works: [
      {year: "1873–1874", title: "Principles of Physiological Psychology", note: "Wundt’s program for connecting physiology and the study of experience."},
      {year: "1900–1920", title: "Völkerpsychologie", note: "The multivolume project on psychological processes expressed in language, myth, and customs."},
    ],
    related: ["helmholtz", "donders", "james", "titchener"],
  },
  ebbinghaus: {
    years: "1850–1909",
    sections: [
      {title: "An experimenter who was also the participant", paragraphs: ["Ebbinghaus used syllable lists to reduce the influence of familiar meanings and associations. He timed his learning under controlled conditions, waited for a set interval, then measured how much practice he needed to regain the same level. His method measured retention even when an ordinary recall test would show little."]},
      {title: "What savings tells you", paragraphs: ["If learning a list initially takes ten repetitions and relearning takes six, the savings is four repetitions out of ten, or 40 percent. His data showed rapid early forgetting followed by a slower decline under his conditions. This is a relation found in a particular self-experiment. The curve changes with material, prior knowledge, schedule, and how memory is tested."]},
    ],
    works: [{year: "1885", title: "Memory: A Contribution to Experimental Psychology", note: "The book reports learning time, savings, and retention intervals.", href: "https://psychclassics.yorku.ca/Ebbinghaus/index.htm"}],
    related: ["calkins", "bartlett", "tulving", "loftus"],
  },
  calkins: {
    years: "1863–1930",
    sections: [
      {title: "Laboratory work on memory", paragraphs: ["Calkins founded an experimental laboratory at Wellesley in 1891 while pursuing advanced study at Harvard. In her paired-associate work, an item such as a color was presented with a number. Later the cue was presented by itself and the participant attempted to recall its partner. This made it possible to vary properties such as how frequently a pair appeared and examine their effect on retrieval."]},
      {title: "Psychology of the self and access to the field", paragraphs: ["Calkins argued that psychology should study persons who experience and act in relation to a world. Her self-psychology drew on introspective observation and philosophical analysis. Harvard declined to award her a doctorate after she completed doctoral work there. She later served as president of both the American Psychological Association and the American Philosophical Association."]},
    ],
    works: [{year: "1896", title: "Association: An Essay Analytic and Experimental", note: "Her early investigation of how associations are formed and recalled."}, {year: "1891–1905", title: "Laboratory, training, and professional recognition", note: "Harvard’s account includes archival evidence on her doctoral work.", href: "https://psychology.fas.harvard.edu/people/mary-whiton-calkins"}],
    related: ["james", "ebbinghaus", "washburn"],
  },
  titchener: {
    years: "1867–1927",
    sections: [
      {title: "Structuralism at Cornell", paragraphs: ["Titchener studied in Leipzig and later developed a distinct experimental program at Cornell. Its goal was to describe the elements of experience and the rules governing their combinations. Researchers trained observers to report properties such as intensity and duration while treating ordinary recognition as a separate question."]},
      {title: "The stimulus error", paragraphs: ["A report that an observer saw a lemon tells you about the recognized object. Titchener’s procedure might ask for qualities of color and brightness and for associated imagery. He called it a stimulus error when an observer substituted knowledge about the object for the requested experiential description. The reliance on trained reports raised questions about observer agreement and the effect of training itself."]},
    ],
    works: [{year: "1898", title: "The Postulates of a Structural Psychology", note: "Titchener distinguishes questions about the structure of experience from questions about its function.", href: "https://psychclassics.yorku.ca/Titchener/structuralism.htm"}],
    related: ["wundt", "james", "dewey", "washburn"],
  },
  freud: {
    years: "1856–1939",
    sections: [
      {title: "From neurology to a method of interpretation", paragraphs: ["Freud trained in medicine and studied with Jean-Martin Charcot in Paris. In Vienna he collaborated with Josef Breuer on cases of symptoms historically described as hysteria. Freud gradually developed free association and treated patterns in patients’ narratives, dreams, and relationships with the analyst as material for interpretation."]},
      {title: "Two models often confused", paragraphs: ["Freud's earlier topographical vocabulary distinguishes conscious, preconscious, and unconscious processes. His later structural model distinguishes id, ego, and superego. These divisions do different work, and the two schemes do not map neatly onto one another. Parts of the ego and superego can be unconscious in the later model."]},
      {title: "Influence and evidence", paragraphs: ["Free association, defenses, and transference became influential in later psychotherapy. Freud’s case histories were selected and interpreted within his own framework, which limits their value for testing causal claims. Experimental studies of unconscious cognition and outcome studies of psychodynamic therapies each ask questions that require evidence beyond those case histories."]},
    ],
    works: [
      {year: "1895", title: "Studies on Hysteria", note: "Freud and Breuer’s case-based account of symptoms and early treatment."},
      {year: "1899–1900", title: "The Interpretation of Dreams", note: "Look at the distinction between remembered dream content and the interpretation Freud assigns to it."},
      {year: "1923", title: "The Ego and the Id", note: "The later structural vocabulary of id, ego, and superego."},
    ],
    related: ["charcot", "janet", "horney", "anna-freud", "klein"],
  },
  pavlov: {
    years: "1849–1936",
    sections: [
      {title: "From digestion to learned signals", paragraphs: ["Pavlov’s laboratory was studying digestive secretions when it began systematically examining responses to cues that preceded food. Food naturally elicits salivation. When a previously neutral sound predicts food, the sound can come to elicit a learned response. Pavlov’s 1904 Nobel Prize had been awarded for the physiology of digestion."]},
      {title: "Acquisition, discrimination, and extinction", paragraphs: ["Acquisition makes the cue predictive under particular conditions. Discrimination occurs when responses differ across cues with different histories. Repeatedly presenting a cue without food can reduce the learned response, yet the response may return after a break or change of setting. That distinction matters when interpreting a decrease in observable behavior."]},
    ],
    works: [{year: "1904", title: "Physiology of Digestion", note: "The Nobel lecture discusses how signals begin to affect glandular responses.", href: "https://www.nobelprize.org/prizes/medicine/1904/pavlov/lecture/"}],
    related: ["watson", "thorndike", "skinner", "meyer"],
  },
  thorndike: {
    years: "1874–1949",
    sections: [
      {title: "What the puzzle box measured", paragraphs: ["Thorndike recorded how long cats confined in a box took to perform an action that opened a door. Across trials, successful responses tended to occur sooner. He interpreted gradual improvement as evidence that the consequences of actions strengthen connections between a situation and a response."]},
      {title: "From the law of effect to operant research", paragraphs: ["Compare Thorndike’s typical measure, time to escape, with Skinner’s measurement of how often a freely repeated response occurs. Both approaches study the consequences of behavior, while the procedures give different views of learning. Other researchers compared gradual learning with apparently sudden changes in problem-solving strategy."]},
    ],
    works: [{year: "1911", title: "Animal Intelligence", note: "The collected studies report learning in puzzle boxes and develop the law of effect."}],
    related: ["skinner", "wertheimer", "pavlov"],
  },
  skinner: {
    years: "1904–1990",
    sections: [
      {title: "The rate of an operant response", paragraphs: ["Skinner recorded freely repeated responses, such as lever presses, and manipulated when those responses produced a consequence. He measured how the response rate changed under different contingencies and schedules. This differs from using a stimulus to elicit a reflex or timing a single escape from a puzzle box."]},
      {title: "What makes a consequence reinforcement?", paragraphs: ["A consequence counts as reinforcement if the behavior becomes more likely under relevant conditions. Putting on a seatbelt can increase if buckling it stops an irritating alarm. That is negative reinforcement because something is removed and the behavior increases. Punishment is defined by a decrease in behavior, whether a consequence is added or removed."]},
      {title: "Radical behaviorism and the argument over language", paragraphs: ["Skinner treated private events such as thinking as part of behavior and asked how they could be understood through the same general principles. In Verbal Behavior he applied learning concepts to language. Chomsky objected that this approach did not adequately explain the productivity of language. The debate helped define questions about what a theory of language must explain."]},
    ],
    works: [{year: "1938", title: "The Behavior of Organisms", note: "The core experimental program on operant behavior."}, {year: "1957", title: "Verbal Behavior", note: "Skinner’s account of verbal behavior in its social and environmental context."}],
    related: ["thorndike", "pavlov", "chomsky", "bandura"],
  },
  piaget: {
    years: "1896–1980",
    sections: [
      {title: "Learning from a child’s reasons", paragraphs: ["Piaget trained in biology and became interested in the patterns behind children’s incorrect answers. His clinical interview asked children to explain a judgment and respond to follow-up questions. The resulting evidence concerned how a child reasoned about a task, beyond whether the answer matched an adult’s."]},
      {title: "Assimilation, accommodation, and conservation", paragraphs: ["A child who calls a zebra a horse interprets a new experience using an existing scheme. Modifying that scheme to recognize a separate kind of animal illustrates accommodation. In conservation tasks, Piaget asked whether a quantity stays the same when its appearance changes, such as when water is poured into a taller, narrower glass."]},
      {title: "What a stage claim commits you to", paragraphs: ["Piaget proposed recurring changes in reasoning across development. A strong stage theory predicts consistency across tasks at a given level. Children often show different reasoning depending on the questions, context, materials, and familiarity of the task. Compare these findings with Vygotsky’s emphasis on assisted performance and participation."]},
    ],
    works: [{year: "1936", title: "The Origins of Intelligence in Children", note: "Originally published in French. It traces early thought through infants’ actions and their coordination."}],
    related: ["vygotsky", "bruner", "bronfenbrenner"],
  },
  vygotsky: {
    years: "1896–1934",
    sections: [
      {title: "Language as a tool for thinking", paragraphs: ["Vygotsky studied how children use cultural tools, including speech, counting systems, and signs. Talking through a puzzle can help a child organize an action that they cannot yet manage silently. His account traces how speech used between people can take on new functions in guiding one’s own actions."]},
      {title: "What assisted performance can reveal", paragraphs: ["Two children may solve the same number of problems independently while responding differently to a worked example or a hint. The zone of proximal development concerns what this difference can tell us about developing abilities. The later term scaffolding describes approaches to providing temporary support and was introduced by later researchers."]},
    ],
    works: [{year: "1934", title: "Thinking and Speech", note: "Examine how thought and word meaning develop in relation to social activity."}, {year: "1978", title: "Mind in Society", note: "A posthumous edited English collection that introduced many readers to the zone of proximal development."}],
    related: ["piaget", "luria", "bruner", "nsamenang"],
  },
  bandura: {
    years: "Albert Bandura, 1925–2021",
    sections: [
      {title: "What children learned from watching", paragraphs: ["Bandura, Dorothea Ross, and Sheila Ross exposed children to different adult models before observing their play. Children who had seen the aggressive model showed more imitation of specific modeled actions in the experimental setting. The result is evidence about the acquisition and expression of behavior under those conditions. It leaves open how well the laboratory behavior predicts enduring aggression."]},
      {title: "Self-efficacy and reciprocal influences", paragraphs: ["Bandura described efficacy beliefs as judgments about whether you can carry out a particular action. An expectation that a strategy would work, if performed correctly, differs from confidence that you can perform it. Social cognitive theory also asks how people’s judgments, actions, and environments influence one another. Practice can change efficacy beliefs, and those beliefs can affect which tasks you attempt and how long you persist."]},
    ],
    works: [{year: "1977", title: "Self-efficacy: Toward a Unifying Theory of Behavior Change", note: "The paper distinguishes efficacy beliefs from expectations about outcomes.", href: "https://longevity.stanford.edu/self-efficacy-toward-a-unifying-theory-of-behavior-change/"}],
    related: ["skinner", "tolman", "dweck"],
  },
  milner: {
    sections: [
      {title: "Clinical neuropsychology in Montreal", paragraphs: ["Milner worked at McGill and the Montreal Neurological Institute and studied the effects of brain surgery on cognition. Henry Molaison underwent bilateral medial temporal surgery for severe epilepsy in 1953. His post-surgical impairment in forming lasting new memories was striking despite relatively preserved general intellectual abilities."]},
      {title: "The mirror-tracing result", paragraphs: ["Molaison traced a shape while seeing his hand and the drawing through a mirror. His performance improved with practice across sessions even when he did not remember earlier practice. Learning a motor skill and consciously recollecting an event can therefore come apart in the same person."]},
      {title: "What the case can localize", paragraphs: ["Molaison’s surgery affected multiple medial temporal structures. The case was crucial for identifying a memory system, while comparisons with other patients and later anatomical evidence were needed to clarify finer-grained localization. Distinguish his ability to hold information briefly from his difficulty forming new long-term memories."]},
    ],
    works: [{year: "1957", title: "Loss of Recent Memory After Bilateral Hippocampal Lesions", note: "The report by William Scoville and Brenda Milner describes Molaison and other surgical cases.", href: "https://doi.org/10.1136/jnnp.20.1.11"}, {year: "2008", title: "McGill interview with Brenda Milner", note: "Milner discusses the use of mirror tracing and work at the Montreal Neurological Institute.", href: "https://reporter-archive.mcgill.ca/40/08/milner/index.html"}],
    related: ["penfield", "tulving", "kandel"],
  },
  rogers: {
    years: "1902–1987",
    sections: [
      {title: "A relationship that enables exploration", paragraphs: ["Rogers developed a style of psychotherapy in which the clinician tries to understand the client’s frame of reference and responds with empathy, genuineness, and acceptance. Reflecting what a client seems to mean gives the client a chance to clarify or revise it. Congruence asks whether the therapist’s presence is genuine. Unconditional positive regard refers to acceptance of the person, including when they discuss difficult feelings or actions."]},
      {title: "From clinical principles to research questions", paragraphs: ["Rogers and colleagues examined recordings and transcripts to study therapeutic change. His 1957 paper proposed six conditions for change, of which three describe the therapist’s stance. That claim remains a historical hypothesis. Research on alliance and specific treatments can separately ask which aspects of a relationship are associated with change and what else is required for different problems."]},
    ],
    works: [{year: "1951", title: "Client-Centered Therapy", note: "Rogers explains how the approach changes the therapist’s role."}, {year: "1957", title: "The Necessary and Sufficient Conditions of Therapeutic Personality Change", note: "Distinguish the full set of six proposed conditions from the three often taught together."}],
    related: ["maslow", "beck", "linehan"],
  },
  beck: {
    sections: [
      {title: "Beck’s cognitive therapy", paragraphs: ["Beck’s work on depression examined recurring negative interpretations of the self, the world, and the future. An automatic thought is the immediate interpretation that surfaces in a situation. A recurring pattern can point to a more general belief. In cognitive therapy, the client and therapist can examine the evidence for an interpretation and design a test of a specific prediction."]},
      {title: "Ellis and a parallel route", paragraphs: ["Ellis described how beliefs about an activating event can mediate emotional and behavioral consequences. A strongly held demand such as needing to succeed at every task can be examined for evidence, logic, and usefulness. Ellis and Beck developed different practices with overlapping emphases on interpretation, behavior, and change."]},
    ],
    works: [{year: "1962", title: "Reason and Emotion in Psychotherapy", note: "Ellis presents the rational-emotive approach."}, {year: "1979", title: "Cognitive Therapy of Depression", note: "Beck and colleagues describe their structured clinical method."}],
    related: ["rogers", "wolpe", "salkovskis", "linehan"],
  },
  milgram: {
    years: "1933–1984",
    sections: [
      {title: "What participants experienced", paragraphs: ["Milgram recruited volunteers for research presented as a study of learning. Participants in the teacher role believed that they were administering increasingly strong shocks after another person gave wrong answers. The learner was part of the research setup and received no shocks. In the 1963 published condition, 26 of 40 participants continued to the maximum labeled setting."]},
      {title: "What changes across conditions", paragraphs: ["Milgram varied features including distance from the learner, the presence of dissenting peers, and where the experiment was conducted. Differences across conditions make the procedure more informative than a single completion percentage. Interpreting behavior also requires asking which participants believed the setup and how they understood what the researchers asked of them."]},
      {title: "Ethics and interpretation", paragraphs: ["The deception, visible distress, and pressure to continue raised questions about participants’ ability to withdraw freely. Later interpretations differ over the roles of perceived authority, identification with the goals of science, and doubts about the situation. The competing accounts illustrate how similar observed behavior can have different motives."]},
    ],
    works: [{year: "1963", title: "Behavioral Study of Obedience", note: "The published study describes the procedure and response distribution.", href: "https://doi.org/10.1037/h0040525"}],
    related: ["asch", "sherif", "zimbardo", "belmont-report"],
  },
  bowlby: {
    years: "1907–1990",
    sections: [
      {title: "Attachment as a system of behavior", paragraphs: ["Bowlby saw proximity-seeking as behavior organized around protection and security. A young child may explore a room when a caregiver is available and seek contact when frightened or tired. Attachment theory explains how the balance between exploration and proximity can shift with circumstances."]},
      {title: "Internal working models and early interpretations", paragraphs: ["Bowlby proposed that repeated interactions help build expectations about whether a caregiver is available and whether help is likely. His historical writing on separation also generated broad claims about maternal care that received criticism. To interpret separation research, consider what other changes accompany it, such as institutional care, loss, or stressful living conditions."]},
    ],
    works: [{year: "1969", title: "Attachment and Loss, volume 1: Attachment", note: "Bowlby develops the behavioral-system account."}],
    related: ["ainsworth", "main-solomon", "bronfenbrenner"],
  },
  ainsworth: {
    years: "Mary Ainsworth, 1913–1999",
    sections: [
      {title: "Observation in Uganda and Baltimore", paragraphs: ["Ainsworth observed caregiver–infant interactions in everyday settings in Uganda and later in Baltimore. The work drew attention to how children use available caregivers as a base for exploration and how a caregiver responds to signals. The Strange Situation brought these questions into a standardized series of episodes."]},
      {title: "Why reunion matters", paragraphs: ["Brief separations and reunions allow observers to compare exploration, seeking contact, avoidance, and resistance in the same relationship. A child’s distress during a separation is only one piece of information. Coding gives particular weight to what happens when the caregiver returns and whether contact helps the child settle and re-engage."]},
      {title: "Using a classification with care", paragraphs: ["The original classifications were developed for observed caregiver–child relationships under specific research conditions. Main and Solomon later added a disorganized or disoriented classification. Differences in caregiving practices and familiarity with separation can affect how the procedure is experienced and interpreted."]},
    ],
    works: [{year: "1970", title: "Attachment, Exploration, and Separation", note: "The report by Ainsworth and Silvia Bell describes behavior during the Strange Situation.", href: "https://pubmed.ncbi.nlm.nih.gov/5490680/"}],
    related: ["bowlby", "main-solomon", "bronfenbrenner"],
  },
  sukhareva: {
    years: "1891–1981",
    sections: [
      {title: "The observations behind the 1925–1926 papers", paragraphs: ["Sukhareva documented children’s strengths, motor coordination, sensitivities, interests, and patterns of interaction. The detailed account of six boys published in German in 1926 followed the Russian publication. She also published observations on girls. Her work used contemporary psychiatric terminology, including terms whose meanings have since changed."]},
      {title: "Priority and the circulation of evidence", paragraphs: ["The observations are recognizable to many readers studying autism today, but the original cases lack the assessments used in modern diagnosis. The later English translation by Sula Wolff helped bring the report into wider discussion. Compare the different questions asked by Sukhareva’s clinical observations and Wing and Gould’s population study."]},
    ],
    related: ["kanner", "asperger", "wing"],
  },
  kanner: {
    years: "1894–1981",
    sections: [
      {title: "How the clinical category took shape", paragraphs: ["Kanner developed child psychiatry at Johns Hopkins. His 1943 paper drew on histories and observations of 11 children, recording variation in speech, focused interests, response to change, and engagement with other people. He emphasized early appearance and a preference for sameness in defining what he considered a distinct pattern."]},
      {title: "Case series, cause, and parent blame", paragraphs: ["A clinic-based case series can describe a pattern and generate hypotheses. It has no suitable comparison for deciding whether a parenting style causes that pattern. Kanner’s ideas about families shifted over time, and psychological explanations that blamed parents became influential despite lacking evidence. Folstein and Rutter later used a different design to investigate genetic contributions."]},
    ],
    related: ["sukhareva", "asperger", "wing", "folstein-rutter"],
  },
  asperger: {
    years: "1906–1980",
    sections: [
      {title: "What the 1944 report described", paragraphs: ["Asperger described boys he saw in Vienna and drew attention to distinctive speech, narrow interests, motor difficulties, and problems with social interaction. Some had fluent speech. His historical use of psychopathy referred to a pattern of personality or constitution in the medical vocabulary of the time and has a different meaning from modern ideas about psychopathy."]},
      {title: "The eponym and the archival record", paragraphs: ["Lorna Wing’s 1981 clinical account and Uta Frith’s English translation in 1991 broadened the circulation of the report. Later archival work examined Asperger’s assessments, institutional roles, and referrals under the Nazi regime. Study the report alongside those records and alongside the earlier clinical descriptions by Sukhareva. DSM-5 revised the diagnostic categories in 2013."]},
    ],
    related: ["sukhareva", "kanner", "wing", "dsm-autism"],
  },
  wing: {
    years: "Lorna Wing, 1928–2014",
    sections: [
      {title: "Why looking beyond clinic referrals mattered", paragraphs: ["Wing and Gould identified children living in one London area through health and educational services. Those children displayed combinations of communication, social, and repetitive-behavior differences that did not all fit Kanner’s early description. Studying a defined area made it possible to ask how common different presentations were among children beyond the cases reaching a specialist."]},
      {title: "A broader classification and different support needs", paragraphs: ["Wing's 1981 account described people with features resembling Asperger’s published cases and discussed overlap with other autistic presentations. Her work helped make variation within autism a central issue for classification. The historical formulation of a triad and later editions of diagnostic manuals organize traits differently. Compare the purpose of a case description, a population study, and a clinical classification."]},
    ],
    related: ["kanner", "sukhareva", "asperger", "dsm-autism"],
  },
  "baron-cohen": {
    sections: [
      {title: "The Sally–Anne task, step by step", paragraphs: ["Sally puts a marble in her basket and leaves. Anne moves it to her box. A child who predicts that Sally will first look in her basket distinguishes Sally’s belief from the child’s own knowledge of the marble’s current location. The researchers also asked control questions about the marble’s current and original locations."]},
      {title: "What a task score can and cannot establish", paragraphs: ["A child must track the story, understand the question, retain who saw what, and report an answer. The 1985 group difference supported further investigation of false-belief reasoning in that sample. Later work documented variation among autistic participants and relationships with language and task format. The original result does not establish who can feel empathy, understand real people in everyday contexts, or communicate effectively."]},
      {title: "A different unit of analysis", paragraphs: ["The experiment measures an individual’s answer to a standardized question. Damian Milton’s double empathy framework asks what happens during interaction between people with different expectations and experiences. Comparing the two approaches highlights how the unit of analysis changes the research question and the evidence needed to answer it."]},
    ],
    related: ["frith-happe", "milton", "sinclair"],
  },
  milton: {
    sections: [
      {title: "From a one-person score to an interaction", paragraphs: ["Milton’s argument shifts attention to how both people interpret one another and the norms each brings to an interaction. For instance, two people may assign different meanings to a pause or a direct answer. What looks like a failure of one person to communicate can depend on the recipient’s expectations and the shared setting."]},
      {title: "Turning reciprocity into a testable question", paragraphs: ["Later studies have compared information transfer and rapport within and across neurotypes. One study used a chain in which each participant retold a story to the next person. This procedure tests transmission under defined conditions and does not represent every communication context. The framework also asks who helps set research questions and what participants consider a successful interaction."]},
    ],
    works: [{year: "2020", title: "Autistic Peer-to-Peer Information Transfer Is Highly Effective", note: "Crompton and colleagues report a test of information transfer within and across neurotypes.", href: "https://doi.org/10.1177/1362361320919286"}],
    related: ["baron-cohen", "sinclair", "asan"],
  },
  "du-bois": {
    years: "1868–1963",
    sections: [
      {title: "Studying social conditions directly", paragraphs: ["Du Bois combined household interviews, records, maps, and statistics in The Philadelphia Negro. This evidence let him examine employment, housing, and community institutions alongside individual experiences. His methods give a historical example of testing an explanation at the level where the causes are thought to operate."]},
      {title: "Double consciousness", paragraphs: ["Du Bois described the tension of developing a sense of self while encountering a society that judges Black people through racist assumptions. The concept connects self-understanding to power, and it asks what someone must do to navigate how others see them. Compare it with James’s social selves and with later accounts of stereotype threat, which use different methods and address different questions."]},
    ],
    works: [{year: "1899", title: "The Philadelphia Negro", note: "Study how Du Bois links individual experience with the social organization of a neighborhood."}, {year: "1903", title: "The Souls of Black Folk", note: "The opening essay develops the idea of double consciousness.", href: "https://www.gutenberg.org/ebooks/408"}],
    related: ["james", "clarks", "fanon", "steele-aronson"],
  },
  "cronbach-meehl": {
    sections: [
      {title: "Reliability and validity answer different questions", paragraphs: ["A test can return similar scores each time and still mainly measure the reading demands of its questions rather than the construct named in the manual. Cronbach and Meehl asked how scores should relate to other observations if our interpretation of them is correct. Reliability supports precision, while validation examines what an interpretation means and whether evidence supports it."]},
      {title: "Using a network of predictions", paragraphs: ["Suppose a new social anxiety questionnaire is intended to reflect apprehension in unfamiliar social situations. You can predict how it should relate to observed avoidance, interview measures, and scores for other forms of anxiety. If predictions fail, investigate the new test, the comparison measures, and the theory used to generate the predictions."]},
    ],
    related: ["anastasi", "spearman", "binet-simon", "cohen"],
  },
  tolman: {
    years: "1886–1959",
    sections: [
      {title: "Learning before a reward is available", paragraphs: ["In maze experiments, rats that had explored without a food reward could show rapid improvement after reward was introduced. Work by Tolman and Charles Honzik distinguished knowledge acquired during exploration from changes in how strongly it was expressed during a rewarded trial."]},
      {title: "How flexible navigation tests competing accounts", paragraphs: ["A detour can help distinguish an account based on repeating specific movements from one based on acquiring information about places and routes. Tolman's cognitive-map proposal gave researchers a way to ask what animals learned about the layout and when they showed that knowledge."]},
    ],
    works: [{year: "1948", title: "Cognitive Maps in Rats and Men", note: "Tolman interprets several kinds of maze tasks as evidence about spatial learning.", href: "https://psychclassics.yorku.ca/Tolman/Maps/maps.htm"}],
    related: ["thorndike", "skinner", "bandura"],
  },
  loftus: {
    sections: [
      {title: "Two results from the 1974 crash studies", paragraphs: ["Loftus and Palmer varied the verb used to ask about the speed of vehicles shown in a film. The wording affected estimated speed. In a follow-up experiment, participants who heard the stronger wording were more likely later to report broken glass, although the films contained none."]},
      {title: "What a changed report means", paragraphs: ["A participant’s report can change because wording changes their memory, how they interpret the question, or what they decide to report. Different research designs can help distinguish those possibilities. In legal settings, confidence, consistency, and accuracy are separate questions, and interview procedures can influence the evidence that investigators obtain."]},
    ],
    related: ["bartlett", "ebbinghaus", "tulving"],
  },
  linehan: {
    sections: [
      {title: "Why dialectics matters to the therapy", paragraphs: ["Linehan’s approach combines validation of the person’s current experience with structured work on changing behaviors. DBT programs can include individual therapy, skills training, and other supports. Common skills domains are mindfulness, emotion regulation, distress tolerance, and interpersonal effectiveness."]},
      {title: "Assessing a treatment package", paragraphs: ["Early randomized research compared the treatment with usual care for people with borderline personality disorder and recurrent self-harm. Later studies ask which components and outcomes account for differences and how well treatment generalizes to other populations or settings. The development of DBT illustrates how a treatment model and its evaluation can evolve together."]},
    ],
    works: [{year: "1993", title: "Cognitive-Behavioral Treatment of Borderline Personality Disorder", note: "Linehan’s early manual describes the rationale and organization of treatment."}],
    related: ["rogers", "beck", "herman"],
  },
  "ibn-sina": {
    years: "980–1037",
    sections: [
      {title: "What happens after a sense organ is stimulated?", paragraphs: ["Ibn Sina separated the internal work of integrating perceptions, retaining sensory forms, imagining new combinations, and judging their significance. In a familiar example from his tradition, a sheep responds to a wolf’s danger in addition to perceiving its appearance. This illustrates why perceiving a thing and perceiving its significance can call for different explanations."]},
      {title: "The Flying Person", paragraphs: ["The thought experiment asks readers to imagine a person brought into existence without sensory contact with the outside world or awareness of their limbs touching. Ibn Sina uses the case to examine what the person could still know about their own existence. The argument concerns immediate self-awareness and what it implies about the self."]},
    ],
    related: ["aristotle", "ibn-al-haytham", "descartes", "james"],
  },
  locke: {
    years: "1632–1704",
    sections: [
      {title: "Two sources of ideas", paragraphs: ["For Locke, sensation gives us ideas through our encounters with things and reflection gives us ideas of our own mental operations, such as doubting, willing, and comparing. The mind can combine and compare simple ideas to form complex ones. His argument against innate ideas leaves room for powers of perception and reasoning."]},
      {title: "Identity and consciousness", paragraphs: ["Locke used the reach of consciousness into past actions to examine what makes someone the same person over time. This distinguishes questions about personal responsibility from those about whether the same organism persists. Later philosophers pressed the theory with cases of forgetting and overlapping memories."]},
    ],
    works: [{year: "1689–1690", title: "An Essay Concerning Human Understanding", note: "Book II treats the sources of ideas and personal identity."}],
    related: ["descartes", "hume", "kant", "james"],
  },
  "binet-simon": {
    sections: [
      {title: "The school problem that motivated the scale", paragraphs: ["Binet and Simon developed tasks for identifying children who needed additional instruction. Their early scales used tasks requiring judgment, memory, comprehension, and other skills. Later versions ordered tasks by the ages at which children typically succeeded, making it possible to compare performance with that of children of similar ages."]},
      {title: "From placement to ranking", paragraphs: ["The historical use of the scale depended on an educational question about support. Later adaptations changed norms, scoring, and the populations being tested. Asking how a score predicts classroom needs differs from claiming it measures a fixed capacity independent of schooling, language, and experience."]},
    ],
    related: ["terman", "spearman", "anastasi", "cronbach-meehl"],
  },
  wertheimer: {
    sections: [
      {title: "Seeing motion where separate lights appear", paragraphs: ["In Wertheimer’s apparent-motion experiments, the timing of two stationary stimuli affected whether observers saw separate flashes or experienced movement. The experience depended on the relation between events in the display. Describing each light alone left something about the resulting percept unexplained."]},
      {title: "Organization in perception and learning", paragraphs: ["Gestalt researchers investigated how grouping, figure–ground relations, and a problem’s structure guide behavior. Köhler interpreted some ape problem solving as evidence of a reorganization of the situation, while learning theorists asked how prior experience contributed to apparently sudden solutions."]},
    ],
    works: [{year: "1912", title: "Experimental Studies on the Perception of Motion", note: "Wertheimer’s original report gives the stimulus timings and the changes observers experienced."}],
    related: ["titchener", "thorndike", "gibson", "treisman-gelade"],
  },
  fanon: {
    years: "1925–1961",
    sections: [
      {title: "Psychiatry under colonial rule", paragraphs: ["Fanon grew up in Martinique and trained in medicine and psychiatry in France. While working in Algeria, he encountered patients whose distress could be understood in relation to the violence and institutions of colonial rule. His writing considered how racial categories shape a person’s everyday interactions and sense of self."]},
      {title: "How to read the clinical cases", paragraphs: ["The clinical cases in The Wretched of the Earth are embedded in an argument about colonialism and war. They let a reader consider how an institution shapes the experiences of patients and clinicians. Their historical purpose differs from that of a representative prevalence study or a controlled investigation of treatment."]},
    ],
    works: [{year: "1952", title: "Black Skin, White Masks", note: "Fanon examines how racialization shapes language, embodiment, and recognition."}, {year: "1961", title: "The Wretched of the Earth", note: "The chapter on colonial war and mental disorders presents clinical cases."}],
    related: ["du-bois", "martin-baro", "herman"],
  },
  "kahneman-tversky": {
    sections: [
      {title: "Judgment under uncertainty", paragraphs: ["Availability concerns how the ease of bringing examples to mind can influence an estimate of frequency. Representativeness concerns how similarity to a category can influence a judgment of membership or probability. The researchers designed problems in which those cues pointed in a different direction from base rates or formal probabilities."]},
      {title: "Risk, reference points, and framing", paragraphs: ["Prospect theory models outcomes as gains and losses relative to a reference point and allows decision weights to differ from stated probabilities. In later framing experiments, describing equivalent outcomes as lives saved or lives lost changed some preferences. Whether a shortcut helps or hurts depends on the structure of the environment and the information the person has."]},
    ],
    works: [{year: "1979", title: "Prospect Theory: An Analysis of Decision under Risk", note: "The original model addresses patterns of choice that challenged expected utility theory."}],
    related: ["cohen", "miller", "loftus"],
  },
  "martin-baro": {
    years: "1942–1989",
    sections: [
      {title: "Research during the Salvadoran civil war", paragraphs: ["Martín-Baró developed public opinion research to document what people reported about political violence and daily conditions. Asking people about their own experiences created evidence that could be compared with official accounts of events. His work connected psychological life to institutions, economic conditions, and collective histories."]},
      {title: "Liberation psychology as a research stance", paragraphs: ["He called for recovering historical memory and examining assumptions that make inequality or repression appear natural. The approach changes which questions get priority, and it offers a way to compare individual research measures with the social conditions that shape the responses people give."]},
    ],
    related: ["du-bois", "fanon", "nsamenang", "crenshaw"],
  },
  bronfenbrenner: {
    years: "1917–2005",
    sections: [
      {title: "Nested settings with concrete links", paragraphs: ["A child participates in microsystems such as a family and a classroom. A mesosystem concerns how those settings connect, for instance through family–school communication. A parent's work schedule can influence home routines even if a child never enters the workplace. The model calls these indirect settings the exosystem and places them within wider cultural and institutional patterns."]},
      {title: "Processes and change over time", paragraphs: ["Later bioecological accounts emphasized recurring interactions, characteristics of the person, the settings involved, and timing. For a study of reading, this means specifying such processes as repeated shared reading, whose resources and interests affect it, where it happens, and how it changes across school transitions."]},
    ],
    works: [{year: "1979", title: "The Ecology of Human Development", note: "The original book defines levels of the developmental environment and their relations."}],
    related: ["vygotsky", "ainsworth", "nsamenang"],
  },
};
