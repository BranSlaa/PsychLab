const paradigmText=`
@stroop|Stroop interference|attention|Stroop (1935)|https://psychclassics.yorku.ca/Stroop/
Name the visible ink color while ignoring the word. Compare congruent color words, incongruent color words, and neutral stimuli.
Measure correct-trial naming latency and error rate. The neutral condition helps separate facilitation from interference, though the choice of neutral stimulus matters.
Illustrative data: congruent 560 ms, neutral 610 ms, incongruent 710 ms. The incongruent condition costs 100 ms relative to neutral, and congruency speeds responding by 50 ms.
The cost depends on language experience, stimulus design, response mode, and whether the neutral condition is appropriately matched. It is not a pure measure of inhibition.
A lab reports only 710 ms for incongruent trials and 560 ms for congruent trials. What cannot be isolated?|Interference relative to baseline versus facilitation relative to baseline.|The total difference between those two conditions.|Whether reported average naming was slower on incongruent trials.|The raw 150 ms congruency contrast.|A neutral comparison provides a reference. The total contrast combines both contributions when the neutral condition is intermediate.
@posner|Spatial cueing|attention|Posner (1980)|https://doi.org/10.1080/00335558008248231
Hold central fixation while a cue indicates a possible target location. The target follows at a valid or invalid location, with neutral trials as a comparison.
Vary cue–target interval, cue type, and predictiveness. Analyze response time and accuracy by cue condition. Use fixation monitoring where appropriate.
Illustrative data: valid 290 ms, neutral 330 ms, invalid 380 ms at a short interval. Validity benefits and costs appear on either side of the neutral baseline.
Overt eye movements can change what the task measures. At longer intervals peripheral cues may produce a different pattern, and learned target probabilities can change strategy.
A lab wants to separate covert attention from looking directly at the cue. Which addition is most useful?|Monitor fixation and specify how trials with gaze shifts will be handled.|Increase the cue’s predictiveness to 100 percent.|Drop valid trials and keep only invalid trials.|Use a larger target without measuring gaze.|Eye tracking can identify overt orienting. Higher predictiveness may increase anticipation without distinguishing eye movements from covert shifts.
@sternberg|Memory scanning|attention|Sternberg (1966)|https://pubmed.ncbi.nlm.nih.gov/5939936/
Remember a short item set, then judge whether a probe appeared in it. Vary set size and balance probe-present and probe-absent trials.
Estimate how response time changes per additional item separately for positive and negative probes. Analyze errors as well as latency.
Illustrative data: positive slope 29 ms per item, negative slope 30 ms per item. This matches a classic serial-exhaustive prediction.
Different process models can generate similar mean slopes. Distributional data, probe position, and model comparisons can add leverage.
If scanning is serial self-terminating and present probes are equally likely at each position, what classic pattern is expected?|Positive trials typically have a shallower slope than negative trials.|All slopes must be zero.|Positive trials typically have a steeper slope because they match a memory item.|Probe-present and probe-absent slopes must always be identical.|A present probe can end a self-terminating search once it is found. An absent probe requires checking the full set under this model.
@visualsearch|Feature and conjunction search|attention|Treisman and Gelade (1980)|https://doi.org/10.1016/0010-0285(80)90005-5
Search for a target uniquely defined by one feature or defined by a combination of two features. Vary the number of distractors.
Record target-present and target-absent responses, reaction time, and accuracy. Compare the slopes relating display size to response time.
Illustrative data: one-feature search 3 ms per added item, conjunction search 25 ms per item. The task with a more distinctive target shows lower set-size costs.
Search efficiency varies with similarity, target salience, experience, and layout. A steep slope alone does not identify one specific processing architecture.
A conjunction task is slower, but its target also has lower contrast. What redesign makes the comparison clearer?|Match or independently vary contrast and target–distractor similarity while manipulating the defining features.|Use only the largest set size.|Treat all displays as identical because participants received identical instructions.|Remove target-absent trials without changing stimulus contrasts.|Matching or factorially varying perceptual difficulty separates the type of target definition from visibility and similarity.
@signal|Signal detection|attention|Tanner and Swets (1954)|https://doi.org/10.1037/h0058700
Mix trials containing a faint signal with noise-only trials. Ask whether a signal was present, while varying payoff or signal strength.
Estimate hit and false-alarm rates. Use a suitable signal detection model to distinguish sensitivity and criterion. Multiple criteria can trace a receiver operating characteristic.
Illustrative data: a liberal criterion increases hits from .70 to .85 and false alarms from .20 to .37, yielding nearly unchanged d′ under the equal-variance Gaussian model.
A single operating point supports estimates only under modeling assumptions. Extreme observed rates can require correction, and unequal variances change interpretation.
A new scoring rule rewards hits and no longer penalizes false alarms. Which prediction best isolates a criterion shift?|Hits and false alarms both rise while sensitivity remains similar under the model.|Hits rise and false alarms necessarily fall.|False alarms are unchanged by payoffs under any model.|Both rates fall with stronger signal intensity.|Liberal responding raises the probability of saying signal present on both kinds of trial, even without better signal–noise separation.
@misinfo|Post-event misinformation|memorymechanisms|Loftus and Palmer (1974)|https://doi.org/10.1016/S0022-5371(74)80011-3
Expose participants to the same event, then vary the wording or content of later information. Test event memory after a delay.
Compare reports of suggested details across matched conditions. A source test can ask whether details appeared in the event, the later material, or neither.
Illustrative data: more participants report a misleading detail after suggestive wording. This indicates an effect on reports under the tested conditions.
Report changes can arise from response bias, source confusion, or changes in accessible event information. A false detail report alone does not separate these.
Which result is most directly diagnostic of a source monitoring error?|Participants correctly remember encountering the detail but wrongly attribute it to the video.|Participants recall fewer total details in every condition.|Participants respond faster on an unrelated task.|Participants correctly attribute the detail to the later summary.|A source monitoring error concerns where remembered information came from. Correctly identifying the summary as its source does not show that error.
@retrieval|Retrieval practice|memorymechanisms|Roediger and Karpicke (2006)|https://doi.org/10.1111/j.1467-9280.2006.01693.x
Give learners equivalent initial exposure, then assign restudy or retrieval practice. Assess performance after planned retention intervals.
Compare final recall by practice condition and delay. Match opportunities, feedback, or time as appropriate to the question being tested.
Illustrative data: restudy 78 percent and retrieval 70 percent at five minutes. Restudy 37 percent and retrieval 54 percent after one week. The relative advantage changes with retention interval.
A final test matching the practice test can favor specific transfer. Feedback, successful retrieval, and the nature of learning materials can change results.
Which design best tests whether the advantage transfers beyond identical test wording?|Cross practice condition with final test format and include application items scored by a common rubric.|Use only the identical practice questions as final outcomes.|Differentiate final test format by condition so each group receives a unique assessment.|Exclude all learners who recall any material at baseline.|Crossing practice and final test format allows an interaction test and assesses performance on tasks with different retrieval demands.
@rif|Retrieval-induced forgetting|memorymechanisms|Anderson, Bjork, and Bjork (1994)|https://doi.org/10.1037/0278-7393.20.5.1063
Study several categories of exemplars. Practice retrieving some exemplars in some categories, then test every exemplar.
Compare practiced items, related but unpracticed items, and items from completely unpracticed categories. Counterbalance items to control baseline difficulty.
Illustrative data: practiced 76 percent, related–unpracticed 42 percent, untouched baseline 53 percent. Related items show an 11-point performance cost against baseline.
Competition, test order, and other mechanisms can influence the result. The pattern alone does not uniquely establish active inhibitory control.
Without an untouched-category baseline, what cannot be concluded from practiced items outperforming related unpracticed items?|Whether related unpracticed items fell below their expected no-practice performance.|Whether practiced and related unpracticed items differed within the sample.|Which sample had the higher observed recall percentage.|Whether there was any observed difference in the final test.|The practiced group may simply have benefited. A no-practice baseline helps distinguish facilitation from a cost.
@infant|Violation of expectation|developmental|Baillargeon, Spelke, and Wasserman (1985)|https://doi.org/10.1016/0010-0277(85)90008-3
Present familiarization followed by events differing in their consistency with a physical expectation. Record infant looking time.
Match perceptual salience and counterbalance the conditions. Predefine looking-time and exclusion rules, and where possible mask coders.
Illustrative data: infants look 12 seconds at one event and 8 seconds at the comparison event. This difference calls for an explanation of why looking differed.
Novelty, complexity, familiarity preferences, and coding could explain longer looking unless the design separates them from the hypothesized expectation.
Which control best separates the rule violation from simple perceptual novelty?|Redesign stimuli so perceptual novelty is matched or crossed independently with the hypothesized violation.|Keep the violation tied to the brighter stimulus in every trial.|Measure only total session length.|Report only infants who showed the predicted looking preference.|An orthogonal or matched design tests whether looking follows the inferred rule after accounting for changes in low-level features.
@framing|Risky-choice framing|socialadvanced|Tversky and Kahneman (1981)|https://doi.org/10.1126/science.7455683
Assign equivalent options described in gain or loss terms. Keep expected outcomes and associated probabilities the same across frames.
Compare the proportion choosing a sure versus risky option. Vary comprehension checks or context when examining alternative accounts.
Illustrative data: 65 percent choose the sure option in a gain frame and 40 percent in a loss frame. The contrast estimates a wording effect in this simulated sample.
Different participants may interpret the options pragmatically or use different reference points. The behavior does not uniquely identify loss aversion.
Which change would undermine interpretation as a pure wording effect?|Using different outcome probabilities across frames.|Randomly assigning participants to one frame.|Checking how participants interpreted the options.|Keeping the payoff distributions equal.|Equivalent framing holds the objective options fixed. Different probabilities would vary both presentation and the decision itself.
@minimal|Minimal groups|socialadvanced|Tajfel and colleagues (1971)|https://doi.org/10.1002/ejsp.2420010202
Assign people to groups on a trivial or arbitrary basis. Ask them to allocate rewards among anonymous recipients from their group or another group.
Change allocation matrices or group labels to assess in-group preference, relative difference, and efficiency. Control personal incentives and expectations.
Illustrative data: participants favor their own group by small amounts despite lacking prior history with recipients. This documents behavior within the allocation task.
The task may cue expectations or reciprocal thinking. An allocation bias does not establish hostility or predict the same behavior in every real-world context.
What design helps distinguish maximizing relative in-group advantage from maximizing total group payoff?|Offer allocations where the largest in-group advantage trades off against the largest combined payout.|Only let participants choose one amount that raises every payoff equally.|Tell participants that all out-group allocations will be canceled.|Drop choices that involve a tradeoff between comparison motives.|Constructing a tradeoff creates different predictions for competing allocation motives.
@replication|Direct replication|causal|Open Science Collaboration (2015)|https://doi.org/10.1126/science.aac4716
Repeat the key design and outcome contrast of an earlier study while planning sample size, analysis, and acceptable procedural differences in advance.
Compare effect estimates, uncertainty intervals, and protocol details. A prospectively chosen smallest effect of interest makes substantive comparisons clearer.
Illustrative data: original effect 0.60, replication 0.09 with interval −0.03 to 0.21. The replication is consistent with effects far smaller than the original estimate.
A changed context, sampling differences, uncertainty in the original estimate, or other factors can contribute. Comparing significance labels alone obscures the evidence.
Which replication outcome provides the most information about whether the original effect size is plausible here?|A precise estimate with an interval that excludes the original magnitude.|Any study that produces p above .05, regardless of its interval.|A small noisy follow-up with a point estimate of zero.|A significantly positive estimate with no interval or method comparison.|The interval describes plausible magnitudes under the model. Precision distinguishes informative disagreement from inconclusive estimates.
`;

const paradigms=paradigmText.trim().split(/^@/m).filter(Boolean).map(block=>{
 const [heading,design,measure,pattern,limit,challenge]=block.trim().split("\n");
 const [id,name,unit,source,url]=heading.split("|");
 const [prompt,correct,a,b,c,explanation]=challenge.split("|");
 return {id,name,unit,source,url,design,measure,pattern,limit,
  question:{id:"paradigm-"+id,unit,prompt,correct,options:[a,b,c],explanation,url,source,label:name}};
});
const lenses=[
 {name:"Behavioral",question:"What consequences and cues maintain the avoidance?",prediction:"Avoidance should be more likely when it reliably reduces an aversive response or situation. It may decline when a safe alternative provides a better consequence.",test:"Track the temporal relation between avoiding and relief, then vary available alternatives or contingencies in a controlled task."},
 {name:"Cognitive",question:"Which predictions and interpretations make the presentation feel threatening?",prediction:"Avoidance should vary with expected negative evaluation and with how ambiguous audience feedback is interpreted.",test:"Vary feedback ambiguity while holding task difficulty constant, and measure threat judgments before avoidance choices."},
 {name:"Biological",question:"How do arousal, attention, and physiological regulation accompany the decision?",prediction:"Threat cues may alter measurable arousal or attentional responses before the decision, with patterns varying by context and individual.",test:"Measure timing across trials and add matched control situations. A physiological association alone does not establish a cause."},
 {name:"Social and cultural",question:"How do norms, relationships, and power shape the cost of speaking?",prediction:"Avoidance may change with peer support, perceived norms, or whether the audience holds evaluative authority.",test:"Randomly vary a message about group norms or audience context, and check whether perceived norms actually changed."},
 {name:"Developmental",question:"How do earlier experiences and current environments interact over time?",prediction:"Trajectories of avoidance may differ as demands and support change, even among people starting with similar tendencies.",test:"Use repeated measurements across transitions and assess whether changing supports predict within-person changes under explicit assumptions."},
 {name:"Humanistic",question:"Does the situation fit the learner’s goals, values, and sense of agency?",prediction:"Perceived choice and alignment with personal goals may alter willingness to engage even when evaluation conditions are similar.",test:"Compare an autonomy-supportive introduction with a matched directive introduction, and measure perceived choice as well as participation."}
];
