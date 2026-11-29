(() => {
  const $ = id => document.getElementById(id);
  const mean=$('sample-mean'), size=$('sample-size'), sd=$('population-sd');
  const format=n=>Number(n).toFixed(3);

  // Interactive one-sample Z lab: statistic, p-value, and decision.
  function normalCdf(z){
    const x=Math.abs(z),t=1/(1+0.2316419*x);
    const density=0.3989422804014327*Math.exp(-x*x/2);
    const tail=density*t*(0.319381530+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));
    return z>=0?1-tail:tail;
  }
  function updateLab(){
    if(!mean||!size||!sd)return;
    const xbar=Number(mean.value),n=Number(size.value),sigma=Number(sd.value),mu0=30;
    const se=sigma/Math.sqrt(n),z=(xbar-mu0)/se;
    const tail=$('lab-tail')?.value||'two',alpha=Number($('lab-alpha')?.value||.05);
    const lower=normalCdf(z),p=tail==='two'?Math.min(1,2*Math.min(lower,1-lower)):tail==='right'?1-lower:lower;
    $('mean-output').textContent=xbar+' min';$('size-output').textContent=n;$('sd-output').textContent=sigma+' min';
    $('z-result').textContent=format(z);$('se-result').textContent=format(se);$('diff-result').textContent=(xbar-mu0).toFixed(1)+' min';
    $('p-result').textContent=p<0.0001?'< 0.0001':p.toFixed(4);
    $('decision-result').textContent=p<alpha?'Reject H₀':'Fail to reject H₀';
    const px=160+Math.max(-3,Math.min(3,z))*43;
    $('z-marker').setAttribute('x1',px);$('z-marker').setAttribute('x2',px);$('z-marker-dot').setAttribute('cx',px);
    const direction=xbar===mu0?'exactly equal to':xbar>mu0?'above':'below';
    const evidence=p<alpha?'The p-value is smaller than α, so reject H₀.':'The p-value is not smaller than α, so fail to reject H₀.';
    $('lab-insight-text').textContent=xbar===mu0
      ?`Your sample mean matches the hypothesized mean, so z = 0. For the selected alternative, p = ${p.toFixed(4)}. ${evidence}`
      :`Your sample mean is ${Math.abs(xbar-mu0).toFixed(1)} minutes ${direction} the claim. The standard error is ${format(se)} minutes, so the observed difference is ${Math.abs(z).toFixed(2)} standard errors from the hypothesized mean. With a ${tail==='two'?'two-tailed':tail==='right'?'right-tailed':'left-tailed'} test, p ≈ ${p.toFixed(4)}. ${evidence}`;
  }
  [mean,size,sd,$('lab-tail'),$('lab-alpha')].filter(Boolean).forEach(input=>input.addEventListener('input',updateLab));
  [mean,size,sd,$('lab-tail'),$('lab-alpha')].filter(Boolean).forEach(input=>input.addEventListener('change',updateLab));
  updateLab();

  // Interactive test selector for the course's one- and two-sample methods.
  const selectorIds=['selector-parameter','selector-design','selector-sigma','selector-variance'];
  const selectorControls=selectorIds.map($).filter(Boolean);
  function updateTestSelector(){
    const parameter=$('selector-parameter')?.value||'mean';
    const design=$('selector-design')?.value||'one';
    const sigma=$('selector-sigma')?.value||'unknown';
    const variance=$('selector-variance')?.value||'yes';
    const sigmaWrap=$('selector-sigma-wrap'),varianceWrap=$('selector-variance-wrap');
    if(sigmaWrap)sigmaWrap.classList.toggle('hidden',parameter!=='mean');
    if(varianceWrap)varianceWrap.classList.toggle('hidden',parameter!=='mean'||design!=='independent'||sigma==='known');
    let method,explanation;
    if(parameter==='proportion'&&design==='one'){
      method='One-proportion Z test';explanation='One sample proportion is compared with a benchmark. Use the one-proportion Z procedure listed on the course formula sheet.';
    }else if(parameter==='proportion'&&design==='independent'){
      method='Two-proportion Z test';explanation='Two unrelated groups are compared on a proportion. This is a two-proportion Z procedure, not a test of two means.';
    }else if(parameter==='proportion'&&design==='paired'){
      method='Check the course method';explanation='This selector does not infer a paired-proportion procedure. Use the exact method and conditions specified in your lecture notes.';
    }else if(design==='one'&&sigma==='known'){
      method='One-sample Z test';explanation='One population mean is compared with a benchmark and population σ is known, assuming the test conditions are satisfied.';
    }else if(design==='one'){
      method='One-sample t test';explanation='One population mean is compared with a benchmark and σ is unknown, so sample s estimates the standard error. Degrees of freedom: n − 1.';
    }else if(design==='paired'){
      method='Paired-samples t test';explanation='The same subjects are measured twice or observations are matched. Calculate one difference per pair and test the mean difference; df = number of pairs − 1.';
    }else if(sigma==='known'){
      method='Independent two-sample Z test';explanation='Two independent population means are compared with known population standard deviations. Check the assumptions and the course procedure.';
    }else if(variance==='yes'){
      method='Pooled independent-samples t test';explanation='Two independent means are compared with unknown σ values using the pooled-variance procedure. Use only when equal population variances are appropriate and this is the class method.';
    }else{
      method='Do not assume pooled t';explanation='The pooled procedure requires an equal-variance assumption. Your course formula sheet includes the pooled method; confirm the instructor-approved alternative before proceeding.';
    }
    $('selector-method').textContent=method;$('selector-explanation').textContent=explanation;
  }
  selectorControls.forEach(control=>control.addEventListener('change',updateTestSelector));
  updateTestSelector();

  const theoryButton=$('show-more-theory');
  if(theoryButton)theoryButton.addEventListener('click',()=>{
    const panel=$('more-theory'),opening=panel.classList.contains('hidden');panel.classList.toggle('hidden');
    theoryButton.innerHTML=opening?'Hide the deeper explanation <span>−</span>':'Read the deeper explanation <span>＋</span>';
  });

  // Three-question quiz. The Next button is revealed only after a response
  // and remains visible even when the learner answers incorrectly.
  const questions=[
    {category:'CHAPTER 03 · SUMMARY MEASURES',prompt:'A business wants to calculate an average where some observations count more heavily because they represent different sales volumes.',hint:'Which measure accounts for different importance or weights?',choices:['Simple arithmetic mean','Weighted mean','Geometric mean','Median'],correct:1,explain:'A weighted mean multiplies each value by its assigned weight and divides by the sum of the weights. It is appropriate when observations do not contribute equally.'},
    {category:'CHAPTER 04 · PROBABILITY',prompt:'A process has a fixed number of independent trials. Each trial has two possible outcomes and the same probability of success.',hint:'Which probability model fits these conditions?',choices:['Binomial distribution','Poisson distribution','Normal distribution','F distribution'],correct:0,explain:'The binomial model is built for a fixed number of independent trials, two outcomes per trial, and a constant probability of success.'},
    {category:'CHAPTER 05 · SAMPLING',prompt:'A company increases its random sample size while the population variability stays the same.',hint:'What happens to the standard error of the sample mean?',choices:['It increases','It stays the same','It decreases','It becomes zero'],correct:2,explain:'The standard error is σ/√n (or estimated with s/√n). Increasing n increases the denominator, so standard error decreases, though it does not become zero.'},
    {category:'CHAPTER 06 · ESTIMATION',prompt:'A sample mean is used to estimate an unknown population mean with a stated confidence level.',hint:'What does a confidence interval provide?',choices:['The exact population mean','A range of plausible values for the population mean','The probability the sample mean is correct','A guarantee that every observation falls in the range'],correct:1,explain:'A confidence interval combines a point estimate and a margin of error to give a range of plausible values for the population parameter. It does not guarantee that every individual observation falls in the interval.'},
    {category:'CHAPTER 07 · HYPOTHESES',prompt:'A company claims its products weigh an average of 5 pounds. You want to test whether the actual population average is different from 5 pounds.',hint:'Which alternative hypothesis matches the question?',choices:['H₁: μ = 5','H₁: μ ≠ 5','H₁: μ > 5','H₁: μ < 5'],correct:1,explain:'“Different” does not specify higher or lower, so the alternative is H₁: μ ≠ 5. This is a two-tailed test; equality belongs in H₀.'},
    {category:'CHAPTER 08 · TWO-SAMPLE DESIGN',prompt:'A manager records sales for the same 15 employees before and after a training program.',hint:'How should the two sets of observations be classified?',choices:['Independent samples','Paired / dependent samples','Two-proportion samples','Three-group ANOVA'],correct:1,explain:'The same employees are measured twice, so each before value is linked to that employee’s after value. Analyze the pairwise differences with a paired-samples t procedure.'},
    {category:'CHAPTER 09 · ANOVA',prompt:'A researcher wants to compare the average output from four different production methods.',hint:'Which method is designed to compare three or more treatment means?',choices:['Paired-samples t test','One-sample Z test','Analysis of variance (ANOVA)','Correlation analysis'],correct:2,explain:'ANOVA evaluates whether three or more treatment means are all equal. Its F statistic compares between-treatment variation with within-treatment error variation.'},
    {category:'CHAPTER 10 · CORRELATION',prompt:'A correlation coefficient is calculated as r = −0.82 for advertising spending and sales in a sample.',hint:'What is the best interpretation of the sign and magnitude?',choices:['Strong positive linear association','Strong negative linear association','No linear association','Advertising spending causes sales to fall'],correct:1,explain:'The negative sign indicates a negative direction, and the magnitude 0.82 indicates a strong linear association. Correlation does not establish that one variable causes the other.'}
  ];
  const answerButtons=[...document.querySelectorAll('#answers .answer')];
  const next=$('next-question'),reset=$('reset-question');
  let questionIndex=0,earned=new Set(),answered=false;
  try{earned=new Set(JSON.parse(localStorage.getItem('study-studio-busn230-xp-v3')||'[]'));}catch{earned=new Set();}
  if($('xp-total'))$('xp-total').textContent=(earned.size*10)+' XP';
  function renderQuestion(){
    const q=questions[questionIndex];answered=false;
    $('question-number').textContent=`QUESTION 0${questionIndex+1} OF 0${questions.length}`;
    $('question-category').textContent=q.category;$('question-prompt').textContent=q.prompt;$('question-hint').textContent=q.hint;
    answerButtons.forEach((b,i)=>{b.querySelector('code').textContent=q.choices[i];b.classList.remove('correct','incorrect');b.disabled=false;});
    $('answer-feedback').classList.add('hidden');$('answer-feedback').classList.remove('wrong');
    $('question-status').textContent='Choose an answer to see your explanation.';
    next.classList.add('hidden');reset.classList.remove('hidden');next.textContent=questionIndex===questions.length-1?'Finish challenge':'Next question →';
  }
  if(answerButtons.length===4&&next&&reset){
    answerButtons.forEach((button,index)=>button.addEventListener('click',()=>{
      if(answered)return;answered=true;
      const q=questions[questionIndex],isCorrect=index===q.correct;
      answerButtons.forEach((b,i)=>{b.classList.remove('correct','incorrect');if(i===q.correct)b.classList.add('correct');if(i===index&&!isCorrect)b.classList.add('incorrect');b.disabled=true;});
      const feedback=$('answer-feedback');feedback.classList.remove('hidden','wrong');
      feedback.innerHTML=(isCorrect?'<strong>Correct.</strong>':'<strong>Not quite. The highlighted choice is correct.</strong>')+q.explain;
      if(!isCorrect)feedback.classList.add('wrong');
      if(isCorrect&&!earned.has(questionIndex)){earned.add(questionIndex);try{localStorage.setItem('study-studio-busn230-xp',JSON.stringify([...earned]));}catch{}$('xp-total').textContent=(earned.size*10)+' XP';}
      $('question-status').textContent=isCorrect?'Correct — 10 XP earned.':'Review the explanation, then continue.';
      next.classList.remove('hidden');reset.classList.add('hidden');
    }));
    next.addEventListener('click',()=>{
      if(questionIndex<questions.length-1){questionIndex++;renderQuestion();}
      else{questionIndex=0;renderQuestion();$('question-status').textContent='Challenge complete. Review the questions or try again.';}
    });
    reset.addEventListener('click',renderQuestion);
    renderQuestion();
  }

  // Chapter 8 check: only the paired option is correct for repeated measures
  // on the same employees. Always reveal the correct answer in the feedback.
  const c8Buttons=[...document.querySelectorAll('[data-c8]')];
  const c8Reset=$('chapter8-reset'),c8Status=$('chapter8-status');
  function resetChapter8Check(){
    c8Buttons.forEach(b=>{b.classList.remove('correct','incorrect');b.disabled=false;});
    $('chapter8-feedback').classList.add('hidden');
    if(c8Status)c8Status.textContent='Choose an answer to see the reasoning.';
  }
  c8Buttons.forEach(button=>button.addEventListener('click',()=>{
    if(button.disabled)return;
    const isCorrect=button.dataset.c8==='paired';
    c8Buttons.forEach(b=>{b.classList.remove('correct','incorrect');if(b.dataset.c8==='paired')b.classList.add('correct');if(b===button&&!isCorrect)b.classList.add('incorrect');b.disabled=true;});
    const feedback=$('chapter8-feedback');feedback.classList.remove('hidden');
    feedback.innerHTML=isCorrect
      ?'<strong>Correct — paired / dependent samples.</strong> The same 15 employees are measured twice. Calculate each employee’s before–after difference, then test the mean difference.'
      :'<strong>Not quite — the correct answer is B, paired / dependent samples.</strong> The same 15 employees appear in both measurements, so each before score is linked to that employee’s after score.';
    if(c8Status)c8Status.textContent=isCorrect?'Correct — you identified the matched design.':'Review why the observations are linked, then try again.';
  }));
  if(c8Reset)c8Reset.addEventListener('click',resetChapter8Check);

  document.querySelectorAll('.nav-link').forEach(link=>link.addEventListener('click',()=>{
    document.querySelectorAll('.nav-link').forEach(item=>item.classList.remove('active'));link.classList.add('active');
  }));
})();
