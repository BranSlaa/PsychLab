export type TestId = "anova" | "kruskal" | "mann" | "welch" | "paired" | "pearson" | "spearman" | "chi";
export interface Step {label: string; value: string}
export interface TestResult {
  symbol: string;
  statistic: number;
  p: number;
  method: string;
  df?: string;
  effect?: {label:string; value:number};
  steps: Step[];
  table?: {caption:string; headers:string[]; rows:string[][]};
  warning?: string;
  ranks?: {value:number; group:number; rank:number}[];
}

const epsilon = 3e-14;
const tiny = 1e-280;
const coefficients = [
  676.5203681218851, -1259.1392167224028, 771.3234287776531, -176.6150291621406,
  12.507343278686905, -0.13857109526572012, 9.984369578019572e-6, 1.5056327351493116e-7,
];

function logGamma(z:number):number {
  if(z<0.5)return Math.log(Math.PI)-Math.log(Math.sin(Math.PI*z))-logGamma(1-z);
  const n=z-1;
  const sum=coefficients.reduce((acc,c,i)=>acc+c/(n+i+1),0.9999999999998099);
  const t=n+7.5;
  return 0.5*Math.log(2*Math.PI)+(n+0.5)*Math.log(t)-t+Math.log(sum);
}

const safe = (n:number) => Math.abs(n)<tiny ? (n<0?-tiny:tiny) : n;
const probability = (p:number) => Math.max(0,Math.min(1,p));

function betaFraction(a:number,b:number,x:number) {
  let c=1;
  let d=1/safe(1-(a+b)*x/(a+1));
  let estimate=d;
  for(let m=1;m<=500;m++){
    const twice=2*m;
    let term=m*(b-m)*x/((a+twice-1)*(a+twice));
    d=1/safe(1+term*d);
    c=safe(1+term/c);
    estimate*=d*c;
    term=-(a+m)*(a+b+m)*x/((a+twice)*(a+twice+1));
    d=1/safe(1+term*d);
    c=safe(1+term/c);
    const change=d*c;
    estimate*=change;
    if(Math.abs(change-1)<epsilon)break;
  }
  return estimate;
}

function betaI(x:number,a:number,b:number):number {
  if(x<=0 || x>=1)return x<=0 ? 0 : 1;
  if(x>(a+1)/(a+b+2))return 1-betaI(1-x,b,a);
  const factor=Math.exp(logGamma(a+b)-logGamma(a)-logGamma(b)+a*Math.log(x)+b*Math.log1p(-x));
  return probability(factor*betaFraction(a,b,x)/a);
}

function gammaQ(a:number,x:number):number {
  if(x<=0)return 1;
  const factor=Math.exp(a*Math.log(x)-x-logGamma(a));
  if(x<a+1){
    let term=1/a, sum=term;
    for(let i=1;i<=1000;i++){
      term*=x/(a+i);
      sum+=term;
      if(Math.abs(term)<epsilon*Math.abs(sum))break;
    }
    return probability(1-factor*sum);
  }
  let b=x+1-a, c=1/tiny, d=1/b, estimate=d;
  for(let i=1;i<=1000;i++){
    const coefficient=-i*(i-a);
    b+=2;
    d=1/safe(coefficient*d+b);
    c=safe(b+coefficient/c);
    const change=d*c;
    estimate*=change;
    if(Math.abs(change-1)<epsilon)break;
  }
  return probability(factor*estimate);
}

const tP = (t:number,df:number) => betaI(df/(df+t*t),df/2,0.5);
const fP = (f:number,df1:number,df2:number) => betaI(df2/(df2+df1*f),df2/2,df1/2);
const chiP = (x:number,df:number) => gammaQ(df/2,x/2);
const sum = (items:number[]) => items.reduce((a,b)=>a+b,0);
const mean = (items:number[]) => sum(items)/items.length;
const squared = (items:number[],center:number) => sum(items.map(n=>(n-center)**2));
const variance = (items:number[]) => squared(items,mean(items))/(items.length-1);
export function formatStat(n:number):string {
  if(n===0)return "0";
  const abs=Math.abs(n);
  return abs<0.0001||abs>=1e7 ? n.toExponential(3) : new Intl.NumberFormat("en-CA",{maximumFractionDigits:5,useGrouping:false}).format(n);
}
const step=(label:string,value:number|string):Step=>({label,value:typeof value==="number"?formatStat(value):value});

export function parseNumbers(input:string,label:string):number[] {
  const tokens=input.trim().split(/[\s,;]+/).filter(Boolean);
  if(!tokens.length)throw Error(label+" needs at least one number.");
  if(tokens.length>500)throw Error(label+" can contain up to 500 numbers.");
  const values=tokens.map(token=>{
    if(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(token))throw Error(label+" contains an invalid number: "+token);
    const value=Number(token);
    if(!Number.isFinite(value)||Math.abs(value)>1e12)throw Error(label+" requires finite numbers between −1 trillion and 1 trillion.");
    return value;
  });
  return values;
}

function rank(values:number[]) {
  const sorted=values.map((value,index)=>({value,index})).sort((a,b)=>a.value-b.value);
  const ranks=new Array<number>(values.length);
  let ties=0;
  for(let i=0;i<sorted.length;){
    let end=i+1;
    while(end<sorted.length&&sorted[end].value===sorted[i].value)end++;
    for(let j=i;j<end;j++)ranks[sorted[j].index]=(i+1+end)/2;
    const count=end-i;
    ties+=count**3-count;
    i=end;
  }
  return {ranks,ties};
}

function groupRankSums(groups:number[][]) {
  const {ranks,ties}=rank(groups.flat());
  let offset=0;
  const sums=groups.map(group=>{
    const total=sum(ranks.slice(offset,offset+group.length));
    offset+=group.length;
    return total;
  });
  const observations=groups.flatMap((group,index)=>group.map(value=>({value,group:index+1})));
  const ranked=observations.map((item,index)=>({...item,rank:ranks[index]})).sort((a,b)=>a.rank-b.rank);
  return {sums,ties,ranked};
}

function rankTable(groups:number[][], totals:number[]) {
  return {caption:"Rank totals by group",headers:["Group","n","Rank sum","Mean rank"],
    rows:groups.map((group,i)=>["Group "+(i+1),String(group.length),formatStat(totals[i]),formatStat(totals[i]/group.length)])};
}

function anova(groups:number[][]):TestResult {
  if(groups.length<2 || groups.some(g=>g.length<2))throw Error("ANOVA needs at least two groups and two observations per group.");
  const all=groups.flat(), grandMean=mean(all);
  const between=sum(groups.map(g=>g.length*(mean(g)-grandMean)**2));
  const within=sum(groups.map(g=>squared(g,mean(g))));
  const df1=groups.length-1, df2=all.length-groups.length;
  if(within<=0)throw Error("Within-group variation is zero, so a finite F statistic cannot be calculated.");
  const meanBetween=between/df1, meanWithin=within/df2, f=meanBetween/meanWithin;
  return {symbol:"F",statistic:f,p:fP(f,df1,df2),df:df1+", "+df2,method:"Upper-tail F test",
    effect:{label:"η² (eta squared)",value:between/(between+within)},
    steps:[step("Grand mean",grandMean),step("SS between = Σ nⱼ(x̄ⱼ − x̄)²",between),step("SS within = ΣΣ (xᵢⱼ − x̄ⱼ)²",within),
      step("F = MS between ÷ MS within",formatStat(meanBetween)+" ÷ "+formatStat(meanWithin)+" = "+formatStat(f))],
    table:{caption:"One-way ANOVA table",headers:["Source","SS","df","MS"],rows:[
      ["Between",formatStat(between),String(df1),formatStat(meanBetween)],["Within",formatStat(within),String(df2),formatStat(meanWithin)],
      ["Total",formatStat(between+within),String(all.length-1),"—"],
    ]}};
}

function kruskal(groups:number[][]):TestResult {
  if(groups.length<3 || groups.some(g=>g.length<2))throw Error("Use three or more groups with at least two observations per group in this lesson.");
  const n=groups.flat().length, {sums,ties,ranked}=groupRankSums(groups);
  const uncorrected=Math.max(0,12/(n*(n+1))*sum(sums.map((r,i)=>r*r/groups[i].length))-3*(n+1));
  const correction=1-ties/(n**3-n);
  if(correction<=0)throw Error("All observations are tied. Kruskal–Wallis H is undefined for this input.");
  const h=uncorrected/correction, df=groups.length-1;
  return {symbol:"H",statistic:h,p:chiP(h,df),df:String(df),method:"Tie-corrected χ² approximation",
    steps:[step("Total observations N",n),step("Uncorrected H",uncorrected),step("Tie correction C",correction),step("Corrected H = uncorrected H ÷ C",h)],
    table:rankTable(groups,sums),ranks:ranked,warning:groups.some(g=>g.length<5)?"The χ² approximation can be inaccurate with fewer than five observations in a group. Use this result as a worked example.":undefined};
}

// Count every way to choose the first group's ranks under the untied null.
function exactMannP(a:number,b:number,u:number) {
  const largestSum=a*(2*(a+b)-a+1)/2;
  const ways=Array.from({length:a+1},()=>new Float64Array(largestSum+1));
  ways[0][0]=1;
  for(let r=1;r<=a+b;r++){
    for(let count=Math.min(a,r);count>=1;count--){
      for(let s=largestSum;s>=r;s--)ways[count][s]+=ways[count-1][s-r];
    }
  }
  const cutoff=Math.min(u,a*b-u)+a*(a+1)/2;
  let tail=0,total=0;
  ways[a].forEach((count,s)=>{total+=count;if(s<=cutoff)tail+=count;});
  return probability(2*tail/total);
}

function mann(a:number[],b:number[]):TestResult {
  const n1=a.length,n2=b.length,n=n1+n2,{sums,ties,ranked}=groupRankSums([a,b]);
  const u=sums[0]-n1*(n1+1)/2;
  const expected=n1*n2/2;
  const sd=Math.sqrt(n1*n2/12*(n+1-ties/(n*(n-1))));
  if(!sd)throw Error("All observations are tied. The null variance is zero, so the Mann–Whitney p-value is undefined.");
  const exact=!ties && n1<=20 && n2<=20;
  const z=Math.max(0,Math.abs(u-expected)-0.5)/sd;
  const p=exact ? exactMannP(n1,n2,u) : gammaQ(0.5,z*z/2);
  return {symbol:"U₁",statistic:u,p,method:exact?"Exact two-sided, untied ranks":"Two-sided normal approximation, with tie and continuity corrections",
    effect:{label:"Rank-biserial r (Group 1 − Group 2)",value:2*u/(n1*n2)-1},
    steps:[step("Group 1 rank sum R₁",sums[0]),step("U₁ = R₁ − n₁(n₁ + 1)/2",u),step("U₂ = n₁n₂ − U₁",n1*n2-u),
      ...(!exact?[step("Expected U under H₀",expected),step("Tie-corrected SD of U",sd),step("Continuity-corrected |z|",z)]:[])],
    table:rankTable([a,b],sums),ranks:ranked,
    warning:!exact&&Math.min(n1,n2)<8?"A normal approximation may be inaccurate for small samples with ties. Software using permutation tests can give a different p-value.":undefined};
}

function tTest(a:number[],b:number[],paired:boolean):TestResult {
  if(a.length<2||b.length<2)throw Error("Enter at least two observations in each sample.");
  if(paired&&a.length!==b.length)throw Error("Paired samples must have the same length, in matching order.");
  const differences=paired?a.map((x,i)=>x-b[i]):[];
  const aa=variance(a)/a.length, bb=variance(b)/b.length;
  const difference=paired?mean(differences):mean(a)-mean(b);
  const se=paired?Math.sqrt(variance(differences)/differences.length):Math.sqrt(aa+bb);
  if(!se)throw Error("The estimated standard error is zero for these values.");
  const df=paired?a.length-1:(aa+bb)**2/(aa**2/(a.length-1)+bb**2/(b.length-1));
  const t=difference/se;
  return {symbol:"t",statistic:t,p:tP(t,df),df:formatStat(df),method:paired?"Paired, two-sided Student t test":"Welch–Satterthwaite df, two-sided t test",
    effect:paired?{label:"Cohen’s dᶻ",value:difference/Math.sqrt(variance(differences))}:undefined,
    steps:[step(paired?"Mean paired difference":"Mean difference (A − B)",difference),
      ...(paired?[step("Sample SD of paired differences",Math.sqrt(variance(differences)))]:[step("Contribution s₁²/n₁",aa),step("Contribution s₂²/n₂",bb)]),
      step("Standard error",se),step("Degrees of freedom",df),step("t = difference ÷ standard error",t)]};
}

function correlate(a:number[],b:number[],spearman:boolean):TestResult {
  if(a.length!==b.length||a.length<3)throw Error("Enter at least three pairs, with matching sample lengths.");
  const x=spearman?rank(a).ranks:a, y=spearman?rank(b).ranks:b, mx=mean(x), my=mean(y);
  const dx=x.map(v=>v-mx),dy=y.map(v=>v-my);
  const numerator=sum(dx.map((v,i)=>v*dy[i]));
  const denom=Math.sqrt(sum(dx.map(v=>v*v))*sum(dy.map(v=>v*v)));
  if(!denom)throw Error("Both variables need variation to calculate a correlation.");
  const r=Math.max(-1,Math.min(1,numerator/denom)), df=x.length-2;
  const perfect=Math.abs(r)>=1;
  const t=perfect?Infinity:Math.abs(r)*Math.sqrt(df/(1-r*r));
  return {symbol:spearman?"rₛ":"r",statistic:r,p:perfect?0:tP(t,df),df:String(df),
    method:spearman?"Pearson r on average ranks, two-sided t approximation":"Two-sided t test for Pearson r",
    steps:[step("Paired observations n",a.length),step("Sum of cross-products",numerator),step("Scale denominator",denom),step("Correlation = cross-products ÷ denominator",r)],
    warning:spearman?"The t approximation can be inaccurate for small samples or many ties. A permutation test can be more appropriate.":undefined};
}

function chiSquare(table:number[][]):TestResult {
  const cols=table[0]?.length??0;
  if(table.length<2||cols<2||table.some(row=>row.length!==cols))throw Error("Enter a rectangular table with at least two rows and two columns.");
  if(table.some(row=>row.some(x=>!Number.isInteger(x)||x<0)))throw Error("Enter nonnegative whole-number counts.");
  const rows=table.map(sum), columns=Array.from({length:cols},(_,j)=>sum(table.map(row=>row[j])));
  if(rows.includes(0)||columns.includes(0))throw Error("Every row and column needs a positive total.");
  const n=sum(rows);
  const expected=rows.map(value=>columns.map(col=>value*col/n));
  const contributions=table.map((row,i)=>row.map((value,j)=>(value-expected[i][j])**2/expected[i][j]));
  const statistic=sum(contributions.flat()), df=(rows.length-1)*(cols-1);
  const sparse=expected.flat().some(x=>x<5);
  return {symbol:"χ²",statistic,p:chiP(statistic,df),df:String(df),method:"Pearson χ² approximation, without Yates correction",
    effect:{label:"Cramér’s V",value:Math.sqrt(statistic/(n*Math.min(rows.length-1,cols-1)))},
    steps:[step("Total count N",n),step("Smallest expected count",Math.min(...expected.flat())),step("χ² = Σ (observed − expected)² ÷ expected",statistic)],
    table:{caption:"Expected counts under independence",headers:["Row",...columns.map((_,j)=>"Column "+(j+1))],
      rows:expected.map((row,i)=>["Row "+(i+1),...row.map(formatStat)])},
    warning:sparse?"Some expected counts are below five. Check whether the approximation is adequate. Fisher’s exact test is an option for sparse 2 × 2 tables.":undefined};
}

export function calculate(test:TestId,inputs:string[]):TestResult {
  if(test==="chi"){
    const rows=inputs[0]?.trim().split(/\r?\n/).filter(row=>row.trim())??[];
    if(rows.length>12)throw Error("Enter up to 12 rows.");
    const matrix=rows.map((row,i)=>parseNumbers(row,"Row "+(i+1)));
    if(matrix.some(row=>row.length>12))throw Error("Enter up to 12 columns.");
    return chiSquare(matrix);
  }
  const samples=inputs.map((input,i)=>parseNumbers(input,"Sample "+(i+1)));
  if(test==="anova")return anova(samples);
  if(test==="kruskal")return kruskal(samples);
  const [a,b]=samples;
  if(!a||!b)throw Error("Enter two samples.");
  if(test==="mann")return mann(a,b);
  if(test==="welch"||test==="paired")return tTest(a,b,test==="paired");
  return correlate(a,b,test==="spearman");
}
