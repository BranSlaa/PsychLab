const psychSource={
 triad:["Paulhus & Williams, 2002","https://doi.org/10.1016/S0092-6566(02)00505-6"],
 narcissism:["American Psychiatric Association · NPD","https://www.psychiatry.org/News-room/APA-Blogs/What-Is-Narcissistic-Personality-Disorder"],
 pathological:["Pincus & Lukowitsky, 2010","https://pubmed.ncbi.nlm.nih.gov/20001728/"],
 psychopathy:["Patrick, Fowles & Krueger, 2009","https://doi.org/10.1017/S0954579409000492"],
 aspd:["American Psychiatric Association Publishing · Course of ASPD","https://psychiatryonline.org/doi/10.1176/appi.books.9781615379590.lg06"],
 personality:["American Psychiatric Association · Personality disorders","https://www.psychiatry.org/patients-families/personality-disorders/what-are-personality-disorders"],
 autism:["National Institute of Mental Health · Autism","https://www.nimh.nih.gov/health/publications/autism-spectrum-disorder"],
 masking:["Hull et al., 2017","https://doi.org/10.1007/s10803-017-3166-5"],
 adhd:["National Institute of Mental Health · ADHD","https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd"],
 ocd:["National Institute of Mental Health · OCD","https://www.nimh.nih.gov/health/topics/obsessive-compulsive-disorder-ocd"],
 icd:["World Health Organization · ICD-11 clinical descriptions","https://www.who.int/publications/i/item/9789240077263"],
 bdd:["NICE · OCD and body dysmorphic disorder","https://www.nice.org.uk/guidance/cg31"],
 ptsd:["National Institute of Mental Health · PTSD","https://www.nimh.nih.gov/health/topics/post-traumatic-stress-disorder-ptsd"],
 complex:["VA National Center for PTSD · Complex PTSD","https://www.ptsd.va.gov/professional/treat/essentials/complex_ptsd.asp"],
 bpd:["National Institute of Mental Health · Borderline personality disorder","https://www.nimh.nih.gov/health/topics/borderline-personality-disorder"],
 dissociation:["American Psychiatric Association · Dissociative disorders","https://www.psychiatry.org/patients-families/dissociative-disorders/what-are-dissociative-disorders"]
};
const focusedTerms=`
@traitstudies|Personality traits & disorders|Dark Triad research, personality dimensions, and clinical boundaries|triad
Dark Triad|A research grouping of three partly overlapping constructs: Machiavellianism, narcissistic traits, and psychopathic traits.|A study gives separate scores for each construct instead of using a single category for participants.
Machiavellianism|A dimensional personality construct involving cynical views of others and an instrumental, sometimes strategically manipulative interpersonal style.|A survey assesses agreement with beliefs about using relationships strategically for personal gain.
Grandiose narcissistic traits|Features such as self-importance, entitlement, and a tendency toward assertive self-enhancement in some models of narcissism.|Researchers separately measure beliefs about exceptional status and behavior aimed at gaining admiration.
Vulnerable narcissistic traits|Features such as contingent self-esteem and sensitivity to evaluation when they occur in a broader narcissistic pattern.|A research interview explores intense shame and fear of criticism together with entitlement and self-focused concerns.
Antagonism|A broad personality dimension involving interpersonal tendencies such as hostility, exploitativeness, or entitlement.|Different trait scales correlate partly because both measure exploitative attitudes.
Psychopathic traits|A family of dimensional constructs covering interpersonal, affective, and behavioral features, with definitions that vary by model.|One model separately assesses boldness, meanness, and disinhibition.
Boldness|In the triarchic model, a dimension encompassing social assurance, relative fearlessness, and tolerance of stress.|A person scores high on social composure under pressure and low on the model’s other two dimensions.
Meanness|In the triarchic model, a dimension emphasizing callousness, low affiliation, and exploitative tendencies.|A questionnaire measures willingness to disregard others’ welfare for personal advantage.
Disinhibition|Difficulty restraining impulses or regulating behavior to fit longer-term goals, as defined in some personality models.|A study measures acting without planning and failing to follow through on obligations.
Pervasive pattern|A pattern that appears across a range of personal and social situations and persists over time.|A clinician examines long-term patterns in relationships, work, and other settings instead of relying on one argument.
Cognitive empathy|Understanding or inferring what another person may feel or think.|A participant accurately identifies a character’s feeling in a vignette but reports little shared emotion.
Affective empathy|An emotional response to another person’s experience, distinguished in many models from understanding their perspective.|A participant reports sharing some of another person’s sadness without knowing exactly what caused it.
@developmentprofiles|Autism, ADHD & executive function|Developmental history, attention regulation, masking, and co-occurrence|autism
Neurodevelopmental disorder|A diagnostic category for conditions arising in development that can affect functioning in areas such as learning, attention, movement, or social communication.|A clinician asks about early patterns even when difficulties first become noticeable at university.
Developmental history|Information on how characteristics and functioning have changed across childhood and later life.|A study combines adult interview data with school reports and the person’s recollections when available.
Social communication differences|Differences in how people exchange information, interpret social cues, or use verbal and nonverbal communication.|A person prefers direct language and finds implicit expectations harder to interpret.
Restricted or repetitive patterns|A diagnostic domain in autism that can include repetitive movement or speech, intense interests, preference for sameness, or sensory differences.|A developmental interview asks about both sensory sensitivity and responses to unexpected transitions.
Camouflaging|Strategies used to conceal or compensate for visible autistic characteristics in some situations.|A person rehearses conversation scripts in advance and needs considerable recovery time after social events.
Sensory reactivity|How strongly or weakly a person responds to sensory input in a given environment.|Background noise unnoticed by others makes a shared office difficult for a person to use.
Inattention|Difficulty consistently directing or sustaining attention, organizing work, or following through as needed.|A person repeatedly misses steps in long tasks even though they understand the instructions.
Hyperactivity and impulsivity|Patterns such as excessive movement or restlessness, acting before considering consequences, or difficulty waiting for a turn.|A person reports lifelong restlessness and often answers before a question is finished.
Executive function|A family of processes for regulating goal-directed activity, including working memory, planning, and inhibitory control.|A student can explain an assignment but struggles to break it into steps and begin on time.
ADHD presentation|A description of the current pattern of inattentive and hyperactive–impulsive symptoms, which can change over time.|A person's assessment describes a predominantly inattentive pattern despite minimal visible restlessness.
Co-occurrence|The presence of more than one condition or trait pattern in the same person.|A developmental assessment considers both autism and ADHD without assuming that one excludes the other.
Support needs|The help or accommodations a person needs in a given activity and environment.|One student needs written instructions in class and a quiet work area for tasks with sustained attention demands.
@obsessionprofiles|OCD & related conditions|Intrusions, rituals, uncertainty, and how similar behaviors differ|ocd
Intrusion|An unwanted thought, image, memory, or urge that enters awareness.|A person unexpectedly imagines harming someone and feels distressed by the image.
Mental ritual|A repetitive mental act performed according to a rule or in response to distress, uncertainty, or a sense of incompleteness.|Someone silently repeats a phrase until it feels right whenever an intrusive thought appears.
Checking compulsion|Repeated checking that functions as a ritual, often to reduce distress or uncertainty.|A person returns many times to a locked door to reduce doubt despite remembering locking it.
Reassurance seeking|Asking for confirmation or certainty, which can function as a compulsion in some contexts.|Repeatedly asking whether a mistake caused harm brings brief relief before doubt returns.
Thought–action fusion|A belief that having a thought makes an event more likely or is morally similar to carrying out the thought.|Someone interprets an unwanted thought of harm as evidence that they are morally responsible for possible harm.
Intolerance of uncertainty|Difficulty tolerating the possibility that an outcome is unknown, seen across multiple psychological conditions.|A person repeatedly seeks complete certainty about an outcome where certainty is impossible.
Insight|The extent to which a person recognizes that a belief or fear related to a condition may be inaccurate.|A person recognizes their fear is probably disproportionate yet still feels compelled to perform a ritual.
Negative reinforcement in compulsions|Brief removal of distress or uncertainty can increase the future likelihood of a ritual.|Checking briefly lowers anxiety, which makes checking more likely the next time doubt arises.
Ritual function|What a repeated behavior does for a person in context, such as reducing perceived threat, creating predictability, or regulating sensory input.|Two people arrange items in the same way, one to prevent a feared event and the other to make a crowded desk easier to use.
Perfectionistic control|Rigid standards or a strong need for order or control that can interfere with flexibility or completing tasks.|Someone repeatedly revises routine work because it never meets their standards and consistently misses deadlines.
Appearance preoccupation|Persistent, impairing concern about perceived features of appearance that can involve checking, comparison, or avoidance.|A person spends hours checking a feature others barely notice and stops attending social events.
Exposure and response prevention|An evidence-based psychological treatment for OCD involving planned contact with triggers and reducing ritual responses.|A clinical research study compares an OCD-specific treatment involving responses to triggers with another structured intervention.
@traumaprofiles|Trauma, dissociation & overlapping patterns|PTSD, complex PTSD, developmental context, and differential reasoning|complex
Trauma exposure|The kind of event or exposure relevant to a trauma-related diagnosis, defined differently by the classification system.|A clinician assesses the nature and timing of the exposure separately from later symptoms.
Re-experiencing in the present|An ICD-11 PTSD feature in which aspects of a traumatic event are experienced with a sense that it is happening again.|A cue triggers vivid reliving with a strong sense of the event occurring now.
Trauma-related avoidance|Efforts to avoid reminders of a traumatic event, including thoughts, feelings, situations, or activities.|A person avoids a place because it brings back painful memories of an assault.
Sense of current threat|An ICD-11 PTSD feature often expressed as hypervigilance or heightened startle.|After a traumatic event, a person repeatedly scans benign environments for immediate danger.
Disturbances in self-organization|In ICD-11 complex PTSD, additional persistent problems involving affect regulation, negative self-concept, and relationships.|A study measures the three domains separately from the core ICD-11 PTSD symptoms.
Affect dysregulation|Difficulty modulating emotional responses, which can involve feeling overwhelmed or emotionally shut down.|Someone shifts between intense distress and episodes of emotional numbness.
Negative self-concept|A persistently negative evaluation of oneself, such as seeing oneself as diminished, defeated, or worthless.|A trauma study assesses persistent shame and feelings of worthlessness related to traumatic experience.
Dissociation|A disruption in the usual integration of consciousness, memory, identity, emotion, or perception.|Someone describes feeling detached from their body during a highly stressful moment.
Depersonalization|A sense of detachment from one’s own thoughts, feelings, actions, or body.|A person feels like an observer of their own actions while knowing that the experience is a feeling.
Derealization|A sense that one’s surroundings feel unreal, dreamlike, or distant.|A familiar room appears strangely dreamlike even though the person knows where they are.
Differential assessment|Examining plausible explanations for difficulties using history, context, timing, and functional impact.|A clinician asks whether concentration problems started in childhood, followed trauma, or vary with sleep.
Functional impairment|Interference with important areas of daily life, interpreted relative to context and demands.|A pattern prevents someone from keeping up at school, managing daily routines, or maintaining relationships they value.
`;
const clinicalUnits=focusedTerms.trim().split(/^@/m).filter(Boolean).map(block=>{
 const [heading,...rows]=block.trim().split("\n");
 const [id,name,description,source]=heading.split("|");
 return {id,name,description,level:"focused",url:psychSource[source][1],concepts:rows.map((row,index)=>{
  const [term,definition,example]=row.split("|");
  return {id:id+"-"+(index+1),unit:id,term,definition,example};
 })};
});
curriculum.push(...clinicalUnits);
concepts.push(...clinicalUnits.flatMap(unit=>unit.concepts));

const profileText=`
@machiavellianism|Machiavellianism|traitstudies|Research trait|triad|mach dark triad strategic manipulation
A dimensional research construct involving cynical views of others and an instrumental approach to relationships.
Measures often assess strategic influence and willingness to deceive for personal gain. Some overlap considerably with psychopathic-trait measures.
Planning and ordinary persuasion have many purposes. Machiavellianism concerns broader patterns of exploitative attitudes and behavior, and has no standalone clinical diagnosis.
A study links Machiavellianism scores to misleading others in a game. Ask whether its scale distinguishes exploitation from general competitiveness.
@narcissistic-traits|Narcissistic traits|traitstudies|Research trait|triad,pathological|narcissist narcissism grandiose vulnerable covert overt dark triad
Researchers study narcissistic features dimensionally. Models emphasize different combinations of grandiosity, entitlement, admiration seeking, vulnerability, and self-esteem regulation.
Grandiosity and vulnerability can coexist or vary across situations. Some vulnerable features also overlap with negative affect and sensitivity to rejection.
Confidence or sensitivity to criticism has many explanations. “Covert narcissist” is an informal label. Trait scores and a diagnosis of NPD answer different questions.
A questionnaire measures grandiose self-views. Before generalizing to vulnerable narcissism, check whether it measured shame, contingent self-esteem, or entitlement under threat.
@npd|Narcissistic personality disorder|traitstudies|DSM-5-TR diagnosis|narcissism,personality|narcissist narcissism npd grandiosity entitlement
A diagnosis involving a persistent, pervasive personality pattern that can include grandiosity, need for admiration, entitlement, and difficulties with empathy.
Clinical assessment considers enduring patterns across situations and their impact. A person’s presentation can include both outward self-importance and vulnerability.
An isolated conflict, personal confidence, or a high research-trait score provides insufficient evidence. The person’s broader history matters.
Two people react defensively to criticism. One episode says little about long-term patterns of functioning, empathy, or self-esteem regulation.
@psychopathy|Psychopathy|traitstudies|Research and forensic construct|psychopathy,triad|psychopath psychopathic dark triad callousness triarchic
A family of constructs in research and forensic assessment encompassing interpersonal, emotional, and behavioral features.
The triarchic model describes boldness, meanness, and disinhibition. Other models give different weight to behavior, interpersonal style, and history.
Psychopathy overlaps with antisocial personality disorder and is not a standalone DSM-5-TR diagnosis. A score alone does not establish violence, dangerousness, or a diagnosis.
Two studies use different psychopathy scales. Compare what each measures before assuming their scores represent the same characteristics.
@aspd|Antisocial personality disorder|traitstudies|DSM-5-TR diagnosis|aspd,personality,icd|aspd antisocial sociopath sociopathy conduct disorder
A clinical diagnosis centered on an enduring pattern of disregard for and violation of others’ rights. DSM-5-TR specifies a minimum age of 18 and evidence of conduct disorder before age 15.
Assessment considers behavior over time and across contexts. The ICD-11 uses a different structure for classifying personality difficulties.
“Antisocial” in this diagnosis concerns behavior toward others’ rights. Preferring solitude or avoiding social situations does not imply ASPD.
A file documents repeated lawbreaking in adulthood and provides no developmental history. The information cannot establish all parts of the diagnostic pattern.
@autism|Autism spectrum disorder (autism)|developmentprofiles|Neurodevelopmental condition|autism,masking|asd autistic asperger neurodivergent sensory social communication
A neurodevelopmental condition involving differences in social communication and interaction alongside restricted or repetitive patterns, which may include interests, routines, movement, or sensory experiences.
People vary in language, learning, sensory needs, and helpful supports. Characteristics begin in development and may become more evident when demands rise. Some people camouflage visible differences.
Eye contact varies for many reasons and does not measure caring. ADHD, anxiety, and OCD can coexist with autism. Developmental history and the person’s own account matter.
A student speaks comfortably with familiar peers but relies on scripts in new settings and finds noise exhausting. Speaking well in some settings does not settle their support needs.
@adhd|Attention-deficit/hyperactivity disorder (ADHD)|developmentprofiles|Neurodevelopmental condition|adhd|add adhd inattentive impulsive hyperactive executive dysfunction
A neurodevelopmental condition involving persistent inattention, hyperactivity–impulsivity, or both, with interference in functioning.
An assessment considers whether several symptoms were present before age 12, whether symptoms appear across settings, and how they affect daily tasks. Adult hyperactivity may appear as restlessness.
Sleep loss, anxiety, depression, trauma, and other causes can affect attention. Concentrating on a preferred task does not settle the broader pattern. ADHD and autism can coexist.
A student begins missing deadlines after starting night shifts. Their earlier history, sleep, and changes across settings help interpret the attention difficulties.
@ocd|Obsessive-compulsive disorder (OCD)|obsessionprofiles|Obsessive-compulsive and related disorder|ocd,bdd|ocd compulsions obsessions intrusive harm checking reassurance erp
A condition involving obsessions, compulsions, or both, with significant distress, time cost, or impairment. Obsessions can be unwanted thoughts, images, or urges. Compulsions can be visible or mental.
Rituals may include checking, repeating, mental review, or seeking reassurance. Fear, doubt, or a sense of incompleteness can drive them. Insight varies.
Enjoying order is different from a distressing ritual cycle. An unwanted harm thought by itself does not establish intent. Repetition can have many functions.
Two people repeatedly read an email. One is improving a draft. The other keeps rereading a sent message to reduce an intrusive fear that it caused harm. The purpose and impact matter.
@ocpd|Obsessive-compulsive personality disorder (OCPD)|obsessionprofiles|DSM-5-TR diagnosis|personality|ocpd anankastia obsessive compulsive personality perfectionism
A personality disorder involving a pervasive preoccupation with order, perfectionism, and control at the cost of flexibility or efficiency.
The pattern can affect delegation, relationships, and completing work. A person might see their standards as appropriate while still experiencing problems. Insight varies.
OCPD does not require OCD obsessions or compulsions, and the conditions can coexist. Consider the function of a behavior and the pattern across contexts.
A fictional person misses repeated deadlines because no draft meets their standards and resists delegating unrelated tasks. A single editing habit provides much less information.
@bdd|Body dysmorphic disorder (BDD)|obsessionprofiles|Obsessive-compulsive and related disorder|bdd,icd|body dysmorphia appearance preoccupation checking
A condition involving persistent preoccupation with perceived appearance flaws that are slight or unobservable to others, alongside repetitive behaviors or mental acts and significant distress or impairment.
Behaviors may include mirror checking, comparison, or concealment. Some people also avoid situations where they expect to be seen.
Appearance dissatisfaction alone is insufficient. Repetitive checking also occurs in OCD. The focus and impact of the concern help distinguish patterns.
Someone spends hours comparing a barely noticeable feature and avoids interviews. The teaching point is the preoccupation and its impact.
@ptsd|Post-traumatic stress disorder (PTSD)|traumaprofiles|Trauma-related diagnosis|ptsd,icd|ptsd trauma trauma response flashbacks avoidance hypervigilance
A condition that can develop after qualifying trauma exposure. ICD-11 emphasizes reliving in the present, avoidance of reminders, and a persistent sense of current threat.
DSM-5-TR uses four broad symptom groups: intrusion, avoidance, negative changes in cognition or mood, and changes in arousal or reactivity. Duration, impact, and alternatives also matter.
Trauma exposure alone does not establish PTSD. Poor sleep, avoidance, and concentration problems occur in a range of conditions.
After a collision, a person avoids a particular road. The relationship to the event, symptoms in other domains, and impact provide more information than avoidance alone.
@cptsd|Complex post-traumatic stress disorder (CPTSD)|traumaprofiles|ICD-11 diagnosis|icd,complex|complex ptsd c-ptsd cptsd relational trauma dso
An ICD-11 diagnosis requiring the core PTSD pattern plus persistent problems with affect regulation, negative self-concept, and relationships, called disturbances in self-organization.
It commonly follows prolonged or repeated trauma that was difficult to escape. The duration or type of trauma alone does not determine the resulting pattern.
ICD-11 distinguishes PTSD and CPTSD and uses CPTSD when its full pattern is met. DSM-5-TR has no separate CPTSD diagnosis, although some such symptoms can fall under its broader PTSD criteria.
When reading a study, check which classification framework it used and whether it measured both core PTSD symptoms and disturbances in self-organization.
@bpd|Borderline personality disorder (BPD)|traumaprofiles|DSM-5-TR diagnosis|bpd,complex|bpd borderline emotional dysregulation abandonment
A personality disorder involving a pervasive pattern of instability in relationships, self-image, and emotions, with impulsivity among the possible features.
Features may include intense responses to perceived rejection or abandonment and marked shifts in relationships or emotions. History across time and settings matters.
BPD and CPTSD can overlap and can coexist. Trauma exposure, dissociation, or trouble regulating emotions alone does not distinguish them.
Two fictional cases include dissociation and relationship difficulties. Compare the patterns over time and assess trauma-linked symptom clusters before drawing conclusions.
@dissociation|Dissociation|traumaprofiles|Cross-cutting psychological process|dissociation,complex|dissociation detached derealization depersonalization dissociative
A disruption in the ordinary integration of experience. Forms can include detachment from oneself or surroundings, or gaps in memory that warrant contextual assessment.
Dissociative experiences vary in frequency, duration, and impact. Depersonalization concerns the self. Derealization concerns the surroundings.
One dissociative experience alone does not establish PTSD, CPTSD, or a dissociative disorder. Stress, panic, sleep, substances, and medical factors may warrant consideration.
A person says that a familiar room felt dreamlike during stress. This illustrates derealization. Its cause and clinical significance remain open.
`;
const clinicalProfiles=profileText.trim().split(/^@/m).filter(Boolean).map(block=>{
 const [heading,summary,pattern,distinction,example]=block.trim().split("\n");
 const [id,name,unit,kind,keys,aliases]=heading.split("|");
 return {id,name,unit,kind,aliases,summary,pattern,distinction,example,sources:keys.split(",").map(key=>psychSource[key])};
});
const comparisonPairs=[
 ["machiavellianism","psychopathy","Dark Triad constructs"],
 ["narcissistic-traits","npd","Narcissistic traits and NPD"],
 ["psychopathy","aspd","Psychopathy and ASPD"],
 ["autism","adhd","Autism and ADHD"],
 ["autism","ocd","Autistic routines and OCD rituals"],
 ["ocd","ocpd","OCD and OCPD"],
 ["ocd","bdd","OCD and body dysmorphic disorder"],
 ["ptsd","cptsd","PTSD and complex PTSD"],
 ["cptsd","bpd","Complex PTSD and BPD"]
];
const profileCaseText=`
@machiavellianism
A study finds that high Machiavellianism scores predict taking advantage of a cooperative partner in a game. What conclusion stays closest to the data?|A measured trait was associated with an exploitative choice in that study.|A standalone clinical diagnosis has been confirmed for each high scorer.|Strategic planning inevitably leads to exploitation.|The study proves the trait caused the behavior.|A score and a task behavior can be associated without establishing a diagnosis or cause. The result also depends on how the trait and behavior were measured.
Two Dark Triad questionnaires share several items about willingness to exploit others. Their scores correlate strongly. What should the researchers check first?|Whether shared item content contributes to the observed overlap.|Whether correlation proves the constructs are interchangeable.|Whether every participant has a personality disorder.|Whether they can establish causal direction from the correlation alone.|Measures can correlate partly because they ask similar questions. Evaluate shared content and evidence that each scale distinguishes its intended construct.
@narcissistic-traits
A study measured only bold self-promotion and entitlement. Its abstract says the results generalize to every form of narcissism. What is the main concern?|The measure may not adequately cover vulnerable narcissistic features.|The study must have assessed every clinical criterion for NPD.|Self-promotion is sufficient to establish a mental disorder.|Entitlement rules out vulnerability in the same person.|Grandiose and vulnerable dimensions overlap in some models but are not measured equally by every scale. Generalization requires broader measurement evidence.
A popular article calls anyone who feels rejected easily a “covert narcissist.” Why is that inference weak?|Rejection sensitivity can arise from many processes, and the informal label is not a diagnosis.|Rejection sensitivity rules out all narcissistic traits.|A strong reaction is equivalent to an NPD diagnosis if it lasts an hour.|Vulnerable features can only occur in people who never show grandiosity.|A common feature with many explanations cannot identify a specific personality pattern. Grandiose and vulnerable features may also coexist or fluctuate.
@npd
A person scores high on a grandiose narcissism questionnaire but has supplied no information about relationships or functioning. What is supported?|The person scored high on the measured trait. A clinical diagnosis requires broader evidence.|The questionnaire establishes NPD regardless of context.|The person cannot have vulnerable features.|The score proves difficulties with empathy across all settings.|Trait measures describe scores on the measured dimension. Clinical assessment considers persistence, context, functional impact, and the wider pattern.
Which source of information best helps distinguish an isolated defensive reaction from a clinical personality pattern?|History over time and across relationships and settings, including the impact on functioning.|The strongest adjective used by a single observer.|A brief recording of the reaction with no context.|Whether the person uses confident language in a first meeting.|A personality diagnosis depends on enduring patterns and their consequences. One observer or one reaction provides limited evidence.
@psychopathy
A participant is unusually composed in stressful public speaking but shows no evidence of callousness or poor impulse control. What is the strongest inference under the triarchic model?|Composure may relate to boldness and does not establish the other dimensions.|Composure proves high meanness.|Low fear is enough to diagnose ASPD.|Social assurance establishes dangerousness.|Boldness, meanness, and disinhibition are separable dimensions. A particular behavior does not determine the others.
A paper treats one brief self-report psychopathy score as equivalent to a detailed forensic assessment. What is the most direct problem?|The methods cover different information and their scores are not automatically interchangeable.|Any self-report is always more valid than professional assessment.|Both methods determine whether an individual will be violent.|A common scale name ensures construct equivalence.|Research surveys and forensic assessments may sample different domains and use different evidence. The shared label does not establish equivalence.
@aspd
An adult has a record of repeated rights violations, but childhood history is unavailable. Which DSM-5-TR element cannot be evaluated from that information alone?|Evidence of conduct disorder with onset before age 15.|Whether the person is currently at least 18.|Whether some rights violations occurred during adulthood.|Whether the file contains any adult information.|Adult behavior does not establish the required developmental evidence. Its absence from the file does not prove the history was absent.
A colleague describes someone as antisocial because they prefer solitary tasks and avoid parties. What is the correct distinction?|ASPD concerns patterns of disregard for others’ rights. Social withdrawal has many possible explanations.|Preference for solitude satisfies the clinical meaning of antisocial.|Social withdrawal is sufficient to establish psychopathy.|Disliking parties shows lack of remorse.|The everyday word “antisocial” can describe avoiding company. The diagnostic term refers to a different kind of pattern.
@autism
A student handles a brief structured interview smoothly yet reports exhausting compensatory strategies and substantial sensory difficulties. What is the most informative next step in understanding the discrepancy?|Consider the person’s own report, developmental history, and functioning in other contexts.|Exclude autism because the student conversed fluently.|Conclude the student has low support needs across settings.|Assume eye contact measures affective empathy.|A short structured setting can miss compensatory effort and context-specific needs. A broader history and the person's account provide distinct information.
Two people repeat movements. One describes regulating sensory overload. The other repeats to neutralize a feared event. What does the contrast illustrate?|The same observable behavior can have different functions.|The movements establish identical diagnoses.|Both movements must be driven by intrusive obsessions.|Sensory regulation rules out co-occurring OCD.|Repeated movement can serve different functions. Understanding the context and subjective experience is more informative than relying on appearance.
@adhd
A desk worker develops concentration difficulties after starting rotating night shifts. Which information best distinguishes recent situational inattention from a developmental pattern?|Prior history of attention symptoms, functioning across settings, and whether problems track changes in sleep.|Whether they occasionally forget a password.|Whether they can concentrate on an engaging film.|Whether a single online score crosses a threshold.|Attention difficulties have many possible causes. ADHD assessment examines developmental onset, persistence, across-setting evidence, and impact.
An autistic adult is assumed incapable of also meeting ADHD criteria. Why is that assumption incorrect?|Autism and ADHD can co-occur and are evaluated using relevant evidence for each pattern.|Evidence of autism automatically establishes ADHD.|The same features count as complete evidence for both conditions.|Adult assessments cannot consider developmental conditions.|Evidence for one neurodevelopmental condition does not preclude another. Their overlapping features also require consideration of distinct histories and impacts.
@ocd
After an intrusive doubt, a person mentally replays a conversation until anxiety drops. Why can the cycle persist?|Short-term relief can reinforce the mental review.|Anxiety reduction proves the feared event occurred.|Only visible actions can function as compulsions.|The person must enjoy the thought to repeat the review.|When a response briefly removes distress, that relief can make the response more likely the next time. Mental acts can serve this role.
A fictional case describes a vivid, unwanted harm image that the person finds upsetting. What is the strongest conclusion from that detail alone?|The thought is unwanted and distressing. Intent and the broader history require separate evidence.|The thought demonstrates intent to act.|Its vividness establishes psychopathy.|The person necessarily meets diagnostic criteria for OCD.|Unwanted intrusive thoughts do not establish intent or a diagnosis by themselves. Interpretation depends on context and additional evidence.
@ocpd
Two people revise an assignment repeatedly. One reports an intrusive fear that a typo will cause harm. The other describes pervasive perfectionism and difficulty delegating unrelated tasks. What distinction is most informative?|The function of revision and the broader pattern of rigidity across contexts.|The number of proofreads alone.|Whether they both know how to correct grammar.|Whether either person has a tidy workspace.|The same repetitive act can reflect a ritual aimed at reducing threat or part of a broader pattern of perfectionistic control. The vignette does not establish either diagnosis.
A learner says OCD and OCPD are the same condition at different severities. What is the best correction?|They describe different patterns and can coexist.|OCPD is defined by higher frequency of all OCD symptoms.|OCD requires broad personality rigidity across contexts.|OCPD requires every person to have unwanted intrusive thoughts.|OCD involves obsessions, compulsions, or both. OCPD centers on a pervasive pattern of perfectionism, order, and control.
@bdd
Two fictional participants check mirrors repeatedly. One is preoccupied with a perceived appearance defect. The other fears leaving a hidden stain that will contaminate others. Which detail best distinguishes the examples?|The focus and function of the checking.|Whether the same mirror is used.|The fact that both behaviors are repetitive.|Whether checking causes temporary relief in both examples.|Appearance-related preoccupation and contamination fears can produce outwardly similar checking. Content, function, and impact supply more information than repetition alone.
A research team treats any dissatisfaction with appearance as evidence of BDD. What key evidence is missing?|Whether there is persistent preoccupation, repetitive behavior or mental acts, and clinically significant distress or impairment.|Whether a participant likes at least one feature.|Whether their preferred clothing is practical.|Whether they sometimes avoid being photographed.|Dissatisfaction is common and broad. Clinical assessment considers the specific preoccupation, related behaviors, and meaningful impact.
@ptsd
A student has concentration problems after a frightening event. Which additional pattern would be most directly relevant to the ICD-11 core PTSD formulation?|Reliving in the present, avoidance of reminders, and a persistent sense of current threat.|Concentration difficulties alone.|A childhood pattern of losing assignments before the event.|Preference for routines unrelated to the event.|The ICD-11 core pattern has three groups, along with other diagnostic requirements. Inattention alone is nonspecific.
Which report best illustrates what “re-experiencing in the present” means in ICD-11 PTSD?|A reminder triggers vivid reliving with a sense that the event is happening again.|A person voluntarily recounts the event without a sense of reliving.|A person remembers the date of the event.|A person reads about a similar event and recognizes the topic.|Reliving describes a quality of the experience. Ordinary autobiographical remembering by itself does not demonstrate that quality.
@cptsd
A study calls a group “ICD-11 complex PTSD” solely because participants report prolonged trauma. What is missing?|Evidence of core PTSD symptoms plus persistent difficulties in affect regulation, self-concept, and relationships.|A requirement that everyone have the same exact type of trauma.|Evidence that DSM-5-TR has a separate CPTSD category.|An assumption that prolonged trauma inevitably causes a disorder.|Qualifying exposure is only one part of the assessment. ICD-11 CPTSD requires the PTSD pattern and disturbances in self-organization, with other requirements such as impairment.
A quiz asks which classification explicitly lists CPTSD as a separate diagnosis. Which answer is correct?|ICD-11 lists CPTSD separately. DSM-5-TR does not list it as a standalone diagnosis.|Both ICD-11 and DSM-5-TR separately list CPTSD.|DSM-5-TR lists it separately but ICD-11 does not.|Neither specifies how complex trauma symptoms may be classified.|Diagnostic systems can organize related symptoms differently. A study's classification system affects how its results should be interpreted.
@bpd
Two fictional cases include trauma exposure and emotional dysregulation. What is the most useful next step in distinguishing BPD and CPTSD patterns?|Compare longitudinal patterns and assess trauma-linked PTSD symptoms and disturbances in self-organization.|Use emotional intensity alone as a diagnosis.|Assume trauma rules out BPD.|Treat any report of unstable relationships as definitive evidence of CPTSD.|Shared features do not identify a diagnosis. The full patterns, timing, context, and possibility of co-occurrence matter.
A study excludes anyone with trauma from its BPD group because “BPD is unrelated to trauma.” What is the main flaw?|Trauma can occur in people with BPD, and exclusion can distort the sample.|Trauma exposure is a required diagnostic criterion for BPD.|Trauma and BPD always imply CPTSD.|A history of trauma makes personality assessment impossible.|Trauma exposure is neither a defining requirement nor an automatic exclusion for BPD. Excluding it can alter what population the study represents.
@dissociation
A familiar room feels dreamlike and unreal, but the person knows they are in the room. Which term describes the experience most specifically?|Derealization.|Depersonalization.|Trauma-related avoidance.|A specific diagnosis of complex PTSD.|Derealization concerns the surroundings. Depersonalization concerns detachment from the self. The brief description does not establish a disorder.
A student feels briefly detached during a stressful moment. What additional information matters before interpreting it as part of a disorder?|Frequency, duration, context, distress or impairment, and plausible alternative explanations.|Whether it happened on a particular day of the week.|Whether the feeling is easy to describe in one word.|Whether it was reported on social media.|Dissociation is a cross-cutting experience. The pattern, context, and impact inform interpretation.
`;
const profileCases=profileCaseText.trim().split(/^@/m).filter(Boolean).flatMap(block=>{
 const [id,...rows]=block.trim().split("\n");
 const profile=clinicalProfiles.find(p=>p.id===id);
 const [source,url]=profile.sources[0];
 return rows.map((row,index)=>{
  const [prompt,correct,a,b,c,explanation]=row.split("|");
  return {id:"profile-"+id+"-"+(index+1),focus:id,unit:profile.unit,label:profile.name,prompt,correct,options:[a,b,c],explanation,source,url};
 });
});
