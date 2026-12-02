const graduateTopics = `
@causal|Causal inference & open science|Designs, counterfactuals, credible inference, and replication|https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/
Estimand|The target quantity a study aims to estimate, defined for a particular population, outcome, contrast, and time.|A team targets the mean difference in symptom scores at week eight if everyone were assigned either of two programs.
Intention-to-treat effect|The effect of assignment to an intervention, regardless of whether assigned participants follow it.|The analysis retains participants who stop using their assigned tutoring app in their original groups.
Exchangeability|A condition under which treatment groups can be compared as though their potential outcomes came from comparable distributions, possibly after conditioning on pre-treatment covariates.|Random assignment supports exchangeability of assigned groups at baseline.
Collider bias|Bias that can arise from conditioning on a common effect of two variables and thereby opening an otherwise closed path.|Among applicants admitted for test scores or extracurricular awards, low scores can appear related to more awards even if the two were unrelated in the applicant pool.
Mediator|A variable on a hypothesized causal pathway from an exposure to an outcome.|An intervention may change sleep regularity, which in turn may change daytime attention.
Moderator|A variable across whose levels an effect or association changes.|A retrieval-practice intervention has a larger estimated effect for difficult than easy material.
Regression to the mean|Extreme observed measurements tend to be followed by less extreme measurements when the measures are imperfectly correlated.|Students selected for unusually low quiz scores often score closer to average at retest even without tutoring.
Preregistration|A time-stamped record of planned hypotheses and analysis decisions made before examining the outcomes relevant to those decisions.|A team specifies its primary outcome, exclusion rules, and contrasts before opening the condition labels.
Multiverse analysis|A sensitivity approach that runs a set of defensible analysis specifications to show how results depend on reasonable choices.|Researchers compare estimates across plausible scoring rules, exclusion rules, and models.
@measurement|Psychometrics & statistics|Measurement, model assumptions, and interval reasoning|https://doi.org/10.1007/BF02294825
Construct underrepresentation|A mismatch in which a measure samples too little of the construct its score is meant to represent.|An assessment labeled general reasoning contains only vocabulary questions.
Convergent validity evidence|Evidence that a measure relates to other indicators of the same or a theoretically similar construct as expected.|Self-report and performance measures of a skill correlate in the predicted direction.
Discriminant validity evidence|Evidence that a measure is distinguishable from measures of conceptually different constructs.|A new spatial reasoning measure has limited association with a reading-speed measure despite similar response formats.
Measurement invariance|A family of tests assessing whether a measurement model functions comparably across groups or occasions.|A team checks whether questionnaire items have comparable factor loadings and intercepts across languages.
Scalar invariance|In a standard continuous-item factor model, equality of factor loadings and item intercepts across groups beyond the shared configuration.|Researchers test whether people at the same latent level are expected to have the same item means across groups.
Differential item functioning|An item behaves differently across groups for people at the same underlying trait level.|An item about hockey equipment is easier for one group even at the same estimated general vocabulary level.
Equivalence testing|Testing whether an effect lies within prespecified bounds of practical similarity.|Researchers specify ±3 points as negligible and test whether the estimate is precise enough to rule out differences beyond those bounds.
Intraclass correlation|The proportion of variance associated with clustering in a simple random-intercept model, with related forms used to quantify agreement or reliability.|Students taught in the same classroom have correlated scores partly because they share a classroom.
Simpson’s paradox|A pattern in pooled data differs from or reverses a pattern seen within relevant strata.|A strategy performs better in both introductory and advanced classes yet looks worse overall because more users are enrolled in harder classes.
@attention|Attention & cognitive modeling|Signal detection, reaction time, and competing cognitive explanations|https://pubmed.ncbi.nlm.nih.gov/5939936/
Signal detection sensitivity|The ability to distinguish signal from noise, often indexed by d′ under an equal-variance Gaussian model.|Two observers with equal false-alarm rates differ in how often they correctly detect faint signals.
Response criterion|The decision threshold or bias for reporting a signal given uncertain evidence.|Lowering the bar for saying a target was present can increase both hits and false alarms.
Speed–accuracy tradeoff|The relation in which faster responding can come at the cost of more errors, or slower responding allows more accurate choices.|A response deadline produces shorter reaction times and more mistakes from the same participants.
Drift rate|In a standard diffusion model, the average rate at which noisy evidence accumulates toward a decision.|Lower visual contrast reduces the estimated quality of evidence accumulated per unit time.
Boundary separation|In a standard diffusion model, the distance between evidence thresholds for the alternatives.|Participants instructed to prioritize accuracy require more accumulated evidence before committing.
Set-size effect|A change in performance as the number of items to process changes.|Finding a target takes longer as more distractors are added to a visual display.
Cue validity|The degree to which a cue predicts the relevant target location or other property.|A spatial cue correctly indicates the target side on 80 percent of trials.
Inhibition of return|Slower orienting or responding to a previously cued location than another location under some cueing conditions, especially at longer intervals.|A peripheral cue first speeds a target response at its location, then delays it later.
Sequential congruency effect|A difference in the congruency effect depending on whether the preceding trial was congruent or incongruent.|A flanker interference effect shrinks after conflict, although stimulus or response repetitions can contribute.
@neuro|Cognitive neuroscience|Neural evidence, measurement limits, and causal dissociation|https://doi.org/10.1016/j.tics.2005.12.004
BOLD signal|An fMRI contrast sensitive to changes in blood oxygenation related indirectly to neural activity.|A task contrast compares hemodynamic responses while people view faces and scenes.
Reverse inference|Inferring that a particular mental process occurred from observed activity in a neural region or pattern.|A researcher sees activity in a region sometimes involved in fear and concludes that the participant must have felt fear.
Double dissociation|A crossed pattern in which two groups or manipulations show relatively greater impairment on different tasks.|One group is mainly impaired on task A and another mainly on task B, constraining a simple one-dimensional difficulty account.
Functional connectivity|A statistical dependency between measured activity in different neural signals or regions.|Two resting-state BOLD time series fluctuate together without a demonstrated direction of influence.
Temporal resolution|How finely a measurement can distinguish events separated in time.|EEG can distinguish voltage changes separated by tens of milliseconds.
Spatial resolution|How finely a measurement can distinguish activity at nearby locations.|A method distinguishes nearby cortical areas that a coarser measure blends together.
Representational similarity analysis|Comparing patterns of similarity or dissimilarity across stimuli or conditions with models or other measurements.|A study tests whether neural responses group pictured animals by category or by visual features.
Circular analysis|Using the same data to select an effect and then estimate or test it as though selection had been independent.|Voxels are chosen for the strongest group differences and their group differences are then reported from the same data.
Transcranial magnetic stimulation|A technique using current induced by changing magnetic fields to perturb or probe neural function.|A masked study compares performance after stimulation at a target site with sham or an active comparison site.
@memorymechanisms|Learning & memory mechanisms|Competition, prediction error, and retrieval under interference|https://doi.org/10.1037/h0025984
Prediction error|The difference between an observed outcome and the outcome predicted by the current model.|An unexpectedly omitted reward produces a negative error in a simple signed learning model.
Blocking|Reduced learning about a new cue when it accompanies a cue that already predicts the outcome.|After a light predicts food, a tone added to the light gains little control over responding in a standard blocking design.
Overshadowing|Reduced learning about one cue when it is trained in compound with another often more salient cue.|A faint tone gains less control over behavior when paired with a flashing light than when trained alone.
Renewal|The return of an extinguished response after a change in context away from the context where extinction occurred.|A cue no longer elicits a response in room B, but responding returns when the cue is tested in the original training room A.
Reinstatement|The return of extinguished responding after exposure to the outcome alone, often influenced by context.|After extinction, unsignaled exposure to the original outcome is followed by renewed responding to the cue.
Spontaneous recovery|The reappearance of some conditioned responding after time passes following extinction.|A response absent at the end of extinction partially returns on a later test.
Source monitoring error|A misattribution of where remembered information came from.|A person remembers a detail but mistakes something they read afterward for something they witnessed.
Retrieval-induced forgetting|Reduced later recall of some related, unpracticed items after selective retrieval of other items, relative to an appropriate baseline.|Practicing some category exemplars is followed by worse recall of related unpracticed exemplars than of exemplars from untouched categories.
Transfer-appropriate processing|Better memory when the cognitive operations at study align with those needed at test.|A sound-focused encoding task can help on a rhyme test even when meaning-focused encoding wins on a standard recall test.
@developmental|Developmental research methods|Age, learning, and interpretation across groups and time|https://doi.org/10.1016/0010-0277(85)90008-3
Cohort effect|A difference between people born at different times arising from distinct historical experiences.|A cross-sectional digital-literacy gap may partly reflect unequal technology exposure across birth cohorts.
Cross-sequential design|A design that follows multiple age or birth cohorts over time.|Researchers repeatedly assess several cohorts that start at different ages, creating some overlapping ages across cohorts.
Selective attrition|Differential loss of participants related to characteristics or outcomes relevant to the analysis.|Participants with the lowest baseline scores are especially likely to miss later assessments.
Multifinality|Similar early conditions can lead to different developmental outcomes.|Children exposed to similar early adversity later follow different adjustment trajectories.
Equifinality|Different developmental pathways can lead to a similar outcome.|Different combinations of vulnerabilities and experiences yield similar behavior by adolescence.
Violation-of-expectation paradigm|A method that contrasts infants’ attention to events hypothesized to vary in expectedness under a model.|Infants look longer at one animated event after familiarization than at a matched comparison event.
Habituation–dishabituation|Reduced response to repeated stimulation followed by increased responding to a changed stimulus.|An infant looks less at a repeated pattern and looks longer when a different pattern appears.
Heterotypic continuity|An underlying developmental construct shows continuity while its observable expression changes with age.|A stable regulatory difficulty appears as tantrums early and problems sustaining attention later.
Differential susceptibility|A pattern in which some individuals are more responsive to both adverse and supportive environments.|One subgroup does worse under low support but better under high support than a less responsive subgroup.
@socialadvanced|Social cognition & judgment|Frames, norms, group structure, and measurement boundaries|https://doi.org/10.1126/science.7455683
Reference dependence|Evaluating outcomes relative to a reference point such as a status quo or expectation.|Receiving the same grade feels like a gain after expecting a lower result and a loss after expecting a higher one.
Loss aversion|Greater weighting of losses than equivalent gains around a reference point in a given decision model or setting.|A person requires a potential gain greater than the equal-sized potential loss to accept a mixed gamble.
Framing effect|A change in judgment or choice when substantively equivalent information is described differently.|People choose differently when the same treatment outcomes are described as survival versus mortality.
Pluralistic ignorance|A group pattern in which individuals privately reject or doubt a norm but incorrectly believe others support it.|Most students are confused but each stays quiet because they interpret others’ silence as understanding.
Descriptive norm|Information about what people typically do.|A message says that most residents set out recycling each week.
Injunctive norm|Information about what behavior a group approves or disapproves of.|A message says most residents believe that recycling is the responsible thing to do.
Minimal group paradigm|A design testing intergroup behavior after assignment to groups with trivial or arbitrary boundaries.|Participants allocate points to anonymous group members after being assigned by an arbitrary label.
Social desirability bias|Distortion in self-reports toward responses perceived to be socially acceptable.|Respondents report more civic participation in a face-to-face survey than in a confidential questionnaire.
Common-method variance|Shared measurement-method influences that can contribute to observed covariation among measures.|Two self-report scales share wording and response format, creating covariance independent of the intended constructs.
@clinicaladvanced|Clinical research & assessment|Trial designs, base rates, and interpretation of change|https://doi.org/10.1037/0022-006X.59.1.12
Active control|A comparison condition that includes a credible activity or intervention and can match features such as contact time or expectations.|A treatment trial compares two matched-length programs delivered by clinicians.
Dismantling design|A study comparing a treatment package with a version that omits a specified component.|A trial compares identical programs except for a structured rehearsal module.
Allegiance effect|An association between investigators’ or therapists’ preferences for an intervention and observed outcomes or comparisons.|A team developed one of the therapies being compared, prompting checks on supervision and fidelity across arms.
Treatment fidelity|The extent to which a program is delivered and received as intended, assessed with procedures such as training or adherence checks.|Independent raters code whether required activities occurred during sessions.
Reliable change index|An index that assesses whether an individual's score change exceeds what would be expected from measurement error under specified assumptions.|A researcher divides pre–post change by the estimated standard error of the difference.
Positive predictive value|The probability of a condition given a positive result in a specified setting.|Among 100 positive screening results, 30 are later confirmed, yielding a positive predictive value of 30 percent.
Sensitivity|The probability that a measure or screen is positive conditional on the condition being present.|A procedure flags 90 of 100 people who have the condition under a reference standard.
Specificity|The probability that a measure or screen is negative conditional on the condition being absent.|A screen is negative for 950 of 1,000 people who do not have the condition under a reference standard.
Noninferiority trial|A trial designed to rule out that a new treatment is worse than a comparator by more than a prespecified margin.|A confidence interval for the new intervention's disadvantage stays below the clinically justified maximum acceptable loss.
`;

const advancedUnits=graduateTopics.trim().split(/^@/m).filter(Boolean).map(block=>{
 const [heading,...rows]=block.trim().split("\n");
 const [id,name,description,url]=heading.split("|");
 return {id,name,description,url,level:"advanced",concepts:rows.map((row,index)=>{
  const [term,definition,example]=row.split("|");
  return {id:id+"-"+(index+1),unit:id,term,definition,example};
 })};
});
function addAdvancedCurriculum(){
 curriculum.push(...advancedUnits);
 concepts.push(...advancedUnits.flatMap(unit=>unit.concepts));
}
addAdvancedCurriculum();
