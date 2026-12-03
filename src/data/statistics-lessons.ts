import type {TestId} from "@/lib/statistics";
import type {Question} from "@/lib/questions";

const scipy = "https://docs.scipy.org/doc/scipy/reference/generated/";
const anovaSource = "https://itl.nist.gov/div898/handbook/ppc/section2/ppc231.htm";
type Lesson = {title:string; short:string; use:string; null:string; assumptions:string[]; formula:[string,string][]; interpretation:string; sample:string[]; source:string; sourceLabel:string; labels?:string[]};
export const lessons:Record<TestId,Lesson> = {
  anova:{
    title:"One-way ANOVA",short:"Compare means across independent groups.",
    use:"Compare the mean of one quantitative outcome across independent groups defined by one factor.",
    null:"All population group means are equal.",
    assumptions:["Observations are independent.","Classical ANOVA assumes equal population variances and approximately normal residuals within groups. Check for strong outliers and unequal spreads."],
    formula:[["Between groups","SSᴮ = Σ nⱼ(x̄ⱼ − x̄)²"],["Within groups","SSᵂ = Σⱼ Σᵢ(xᵢⱼ − x̄ⱼ)²"],
      ["Degrees of freedom","dfᴮ = k − 1 and dfᵂ = N − k"],["Test statistic","F = (SSᴮ / dfᴮ) / (SSᵂ / dfᵂ)"],["Effect size","η² = SSᴮ / (SSᴮ + SSᵂ)"]],
    interpretation:"A small p-value is evidence against equal means. It does not identify the groups that differ. Use planned contrasts or an appropriate multiple-comparison procedure to follow up.",
    sample:["4, 6, 5, 7, 5","6, 8, 9, 7, 8","10, 9, 11, 12, 10"],source:anovaSource,sourceLabel:"NIST · One-way ANOVA"},
  kruskal:{
    title:"Kruskal–Wallis test",short:"Compare ranks across three or more independent groups.",
    use:"Compare independent groups on an ordinal or quantitative outcome when a rank-based test fits the question.",
    null:"The groups come from the same distribution under the usual exchangeability null.",
    assumptions:["The samples are independent and observations can be ordered.","A location or median interpretation requires similarly shaped distributions. Differences in spread or shape can also affect the result.","The χ² reference distribution is an approximation and can be poor with very small groups."],
    formula:[["Pool the ranks","Combine the groups, sort values, and assign averaged ranks to ties."],
      ["Uncorrected statistic","H(raw) = [12 / (N(N + 1))] Σ (Rⱼ² / nⱼ) − 3(N + 1)"],["Tie correction","C = 1 − Σ(t³ − t) / (N³ − N)"],["Test statistic","H = H(raw) / C, with k − 1 degrees of freedom."]],
    interpretation:"Rⱼ is the group’s rank sum and t is the size of each tie block. A small p-value shows evidence of a group difference in the rank pattern. It does not identify which pairs differ.",
    sample:["2, 3, 3, 4, 5","3, 5, 6, 6, 7","6, 7, 8, 9, 9"],source:scipy+"scipy.stats.kruskal.html",sourceLabel:"SciPy · Kruskal–Wallis"},
  mann:{
    title:"Mann–Whitney U test",short:"Compare ranks between two independent groups.",
    use:"Compare two independent groups on an ordinal or quantitative outcome using pooled ranks. This is also called the Wilcoxon rank-sum test.",
    null:"The groups come from the same distribution under the usual exchangeability null.",
    assumptions:["The two groups are independent and observations can be ranked.","A median or location interpretation requires similarly shaped distributions.","This calculator uses the exact two-sided null distribution for untied samples of up to 20 per group. Otherwise it uses a tie-adjusted normal approximation with a continuity correction."],
    formula:[["Pool the ranks","Sort both groups together. If two observations occupy ranks 4 and 5, assign each rank 4.5."],
      ["Test statistic","U₁ = R₁ − n₁(n₁ + 1)/2"],["Other group","U₂ = n₁n₂ − U₁"],["Effect direction","Rank-biserial r = 2U₁/(n₁n₂) − 1"]],
    interpretation:"This page reports U for Group 1. Some packages report the smaller U or a rank-sum statistic. A positive rank-biserial value here means Group 1 tends to have higher values.",
    sample:["1, 3, 5, 7, 9","2, 4, 6, 8, 10"],source:scipy+"scipy.stats.mannwhitneyu.html",sourceLabel:"SciPy · Mann–Whitney U"},
  welch:{
    title:"Welch’s independent t test",short:"Compare two independent means with separate variance estimates.",
    use:"Compare means for two independent groups without pooling their sample variances.",
    null:"The difference between the two population means is zero.",
    assumptions:["Observations and samples are independent.","With small samples, strong skew or extreme outliers can make t-based inference unreliable."],
    formula:[["Mean difference","Δ = x̄₁ − x̄₂"],["Standard error","SE = √(s₁²/n₁ + s₂²/n₂)"],["Test statistic","t = Δ / SE"],
      ["Degrees of freedom","df ≈ (a + b)² / [a²/(n₁ − 1) + b²/(n₂ − 1)], where a = s₁²/n₁ and b = s₂²/n₂."]],
    interpretation:"The sign gives the direction of the sample mean difference. The p-value here is two-sided. Welch’s adjusted degrees of freedom can be fractional.",
    sample:["5, 7, 6, 8, 7, 6","4, 10, 12, 8, 11, 9"],source:scipy+"scipy.stats.ttest_ind.html",sourceLabel:"SciPy · Independent samples t test"},
  paired:{
    title:"Paired t test",short:"Test the mean of within-person or matched-pair differences.",
    use:"Use for the same people measured twice or for properly matched pairs. Enter paired measurements in the same order.",
    null:"The population mean paired difference is zero.",
    assumptions:["Each pair is correctly matched, and different pairs are independent.","With small samples, assess the approximate normality and outliers of the differences."],
    formula:[["One difference per pair","dᵢ = Aᵢ − Bᵢ"],["Standard error","SE = sᵈ / √n"],["Test statistic","t = d̄ / SE, with n − 1 degrees of freedom."],
      ["Effect size","Cohen’s dᶻ = d̄ / sᵈ"]],
    interpretation:"A negative t means the second measurements are higher on average. The unit of analysis is the pair, so n counts pairs.",
    labels:["Before (A)","After (B)"],sample:["12, 14, 10, 13, 15, 11","14, 15, 13, 13, 18, 13"],
    source:scipy+"scipy.stats.ttest_rel.html",sourceLabel:"SciPy · Paired t test"},
  pearson:{
    title:"Pearson correlation",short:"Measure the direction and strength of a linear association.",
    use:"Study a linear relationship between two quantitative variables measured on the same cases.",
    null:"Population Pearson correlation is zero.",
    assumptions:["Data are paired by case, and different cases are independent.","Check the scatterplot for outliers and nonlinearity. The usual p-value assumes a bivariate normal model under the null."],
    formula:[["Centre each variable","Subtract its own mean from every observation."],
      ["Correlation","r = Σ[(xᵢ − x̄)(yᵢ − ȳ)] / √[Σ(xᵢ − x̄)² · Σ(yᵢ − ȳ)²]"],
      ["Test statistic","t = r√[(n − 2)/(1 − r²)], with n − 2 degrees of freedom."]],
    interpretation:"The sign describes direction and the magnitude describes linear association. Confounding and reverse causation can explain an association.",
    labels:["Variable X","Variable Y"],sample:["2, 4, 6, 8, 10, 12","3, 4, 7, 6, 9, 10"],
    source:scipy+"scipy.stats.pearsonr.html",sourceLabel:"SciPy · Pearson correlation"},
  spearman:{
    title:"Spearman rank correlation",short:"Measure the direction and strength of a monotonic association.",
    use:"Use paired ordinal or quantitative observations when the research question is about whether one variable tends to increase or decrease as the other changes.",
    null:"Population Spearman rank correlation is zero for the usual approximate test.",
    assumptions:["Pairs are correctly matched and different cases are independent.","The calculation averages tied ranks. The usual t approximation can be inaccurate in small samples or with many ties."],
    formula:[["Rank each variable","Rank X and Y separately. Average tied ranks within each variable."],
      ["Rank correlation","rₛ = Pearson r applied to the ranked X and ranked Y values."]],
    interpretation:"A monotonic relationship can be curved. Spearman describes consistency in ordering and can differ from Pearson’s linear measure.",
    labels:["Variable X","Variable Y"],sample:["1, 2, 3, 4, 5, 6","1, 4, 9, 9, 16, 36"],
    source:scipy+"scipy.stats.spearmanr.html",sourceLabel:"SciPy · Spearman correlation"},
  chi:{
    title:"Chi-square test of independence",short:"Test association between two categorical variables.",
    use:"Use a contingency table where each cell is a count of cases belonging to a pair of categories.",
    null:"The two categorical variables are independent.",
    assumptions:["Cases are independent and each case contributes to one cell.","Check expected counts. A sparse table can give an unreliable χ² approximation."],
    formula:[["Expected cell count","Eᵢⱼ = (row total × column total) / N"],
      ["Test statistic","χ² = Σ (Oᵢⱼ − Eᵢⱼ)² / Eᵢⱼ"],["Degrees of freedom","df = (rows − 1)(columns − 1)"],
      ["Effect size","Cramér’s V = √[χ² / (N × min(rows − 1, columns − 1))]"]],
    interpretation:"A small p-value is evidence of association. Use the observed and expected counts to see how the pattern differs from independence.",
    labels:["Observed counts · one row per line"],sample:["15, 10, 5\n8, 12, 10"],
    source:scipy+"scipy.stats.chi2_contingency.html",sourceLabel:"SciPy · Chi-square test of independence"},
};

const practice: [TestId,string,string,[string,string,string],string][] = [
 ["anova","An ANOVA on three independent groups gives a small p-value. What can you conclude from that test alone?","There is evidence against all three population means being equal.",["Every pair of means differs.","Group 1 necessarily differs from Group 3.","The group sizes must differ."],"ANOVA is an omnibus test. Follow-up comparisons are needed to locate differences."],
 ["anova","For three groups of five, what are the numerator and denominator degrees of freedom for a one-way ANOVA?","2 and 12",["3 and 14","2 and 14","12 and 2"],"With k = 3 and N = 15, the between-group df is k − 1 = 2, and the within-group df is N − k = 12."],
 ["kruskal","Kruskal–Wallis pools three groups. What does Rⱼ represent in the formula?","The sum of pooled ranks belonging to group j.",["The variance in group j.","The number of observations tied across all groups.","The median score for group j."],"Rank the pooled observations, average ties, and sum each group's assigned ranks."],
 ["kruskal","When is it reasonable to interpret a rank-test difference primarily as a location or median shift?","When the group distributions have similar shapes and spreads.",["Whenever the p-value is less than .05.","When the smallest group has the highest median.","Whenever every value is an integer."],"Rank tests can also respond to changes in the distribution. Similar shapes help support a location interpretation."],
 ["mann","Group 1 has n₁ = 4 and a rank sum of 15. What is its Mann–Whitney U₁?","5",["15","11","9"],"Subtract n₁(n₁ + 1)/2 = 4 × 5/2 = 10 from the rank sum of 15."],
 ["mann","Two values tie across positions 4 and 5 in the pooled data. Which rank should each receive?","4.5",["4 and 5 based on input order","4 each","5 each"],"Average the positions in the tie block so that the total assigned rank is unchanged."],
 ["welch","Two independent groups have noticeably different standard deviations. Which two-group mean test avoids pooling the variances?","Welch’s independent t test.",["Paired t test.","Pearson correlation.","Chi-square test of independence."],"Welch puts s₁²/n₁ and s₂²/n₂ into the standard error separately and adjusts the degrees of freedom."],
 ["welch","The estimated mean difference is 6 and its standard error is 2. What is t for a null difference of zero?","3",["8","12","0.333"],"Subtract the null value zero and divide by the estimated standard error."],
 ["paired","A researcher measures each student's score before and after training. Which values go into the paired t test?","One difference for each student.",["All scores pooled without labels.","The difference between the smallest scores only.","One rank sum for each classroom."],"The comparison is within each matched pair. The test uses the sample mean and standard deviation of the paired differences."],
 ["paired","If there are 12 complete matched pairs, what are the paired t-test degrees of freedom?","11",["12","22","23"],"The analysis is a one-sample t test on 12 paired differences, so df = 12 − 1."],
 ["pearson","Pearson r is close to zero. Which conclusion is warranted from that value alone?","The sample has little linear association by this measure.",["The variables are independent.","There can be no curved relationship.","The variables have identical means."],"A strong nonlinear relationship can have little linear association."],
 ["spearman","Spearman correlation is Pearson correlation applied to what inputs?","The separately ranked values of X and Y.",["The raw values after subtracting a pooled mean.","The combined ranks of X and Y in one list.","The variance of each variable."],"Rank each variable independently and average tied ranks before calculating Pearson r on those ranks."],
 ["chi","A cell is in a row with 30 observations and a column with 20 observations. The grand total is 100. What is its expected count under independence?","6",["0.6","50","15"],"Multiply the row total and column total, then divide by N. Here 30 × 20 / 100 = 6."],
 ["chi","What quantity should you check before relying on the usual chi-square approximation in a small contingency table?","Expected cell counts under the null.",["Only the largest observed count.","The mean of the raw category labels.","Whether all row totals are exactly equal."],"A sparse table can give a poor approximation. Expected counts show where that concern is most relevant."],
];
export const statsPractice: Question[] = practice.map(([id,prompt,answer,distractors,explanation],index)=>({
  id:"psych-stats:"+id+"-"+(index+1),prompt,answer,distractors,explanation,reading:{label:lessons[id].title,source:lessons[id].sourceLabel,url:lessons[id].source},
}));
