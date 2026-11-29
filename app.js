(() => {
  const $ = (id) => document.getElementById(id);
  const mean = $('sample-mean'), size = $('sample-size'), sd = $('population-sd');
  const format = (n) => Number(n).toFixed(3);
  function updateLab() {
    const xbar=Number(mean.value), n=Number(size.value), sigma=Number(sd.value), mu0=30;
    const se=sigma/Math.sqrt(n), z=(xbar-mu0)/se;
    $('mean-output').textContent=xbar+' min'; $('size-output').textContent=n; $('sd-output').textContent=sigma+' min';
    $('z-result').textContent=format(z); $('se-result').textContent=format(se); $('diff-result').textContent=(xbar-mu0).toFixed(1)+' min';
    const px=160+Math.max(-3,Math.min(3,z))*43;
    $('z-marker').setAttribute('x1',px); $('z-marker').setAttribute('x2',px); $('z-marker-dot').setAttribute('cx',px);
    const direction=xbar===mu0?'exactly equal to':xbar>mu0?'above':'below', difference=Math.abs(xbar-mu0).toFixed(1);
    $('lab-insight-text').textContent=xbar===mu0?'Your sample mean matches the hypothesized mean. The Z statistic is zero, regardless of the standard error.':`Your sample mean is ${difference} minutes ${direction} the claim. The standard error is ${format(se)} minutes, so the observed difference is ${Math.abs(z).toFixed(2)} standard errors from the hypothesized mean.`;
  }
  [mean,size,sd].forEach(input=>input.addEventListener('input',updateLab)); updateLab();
  $('show-more-theory').addEventListener('click',()=>{
    const panel=$('more-theory'), opening=panel.classList.contains('hidden'); panel.classList.toggle('hidden');
    $('show-more-theory').innerHTML=opening?'Hide the deeper explanation <span>−</span>':'Read the deeper explanation <span>＋</span>';
  });

  const questions=[
    {category:'CONCEPT · HYPOTHESES',prompt:'A company claims its products weigh an average of 5 pounds. You want to test whether the actual population average is different from 5 pounds.',hint:'Which alternative hypothesis matches the question?',choices:['H₁: μ = 5','H₁: μ ≠ 5','H₁: μ > 5','H₁: μ < 5'],correct:1,explain:'“Different” does not specify higher or lower, so this is two-tailed: H₁: μ ≠ 5. Equality belongs in H₀.'},
    {category:'METHOD · ONE POPULATION',prompt:'A quality manager tests a claim about one population mean. The population standard deviation σ is known and the test conditions are satisfied.',hint:'Which test statistic should be used?',choices:['One-sample t','One-sample Z','Independent two-sample t','Paired t'],correct:1,explain:'This is one population mean and σ is known, so use a one-sample Z statistic: z = (x̄ − μ₀)/(σ/√n).'},
    {category:'DESIGN · TWO SAMPLES',prompt:'A manager records sales for the same 15 employees before and after a training program.',hint:'How should the two sets of observations be classified?',choices:['Independent samples','Paired / dependent samples','Two-proportion samples','Three-group ANOVA'],correct:1,explain:'The same employees are measured twice, so each before value is linked to that employee’s after value. Analyze the pairwise differences with a paired-samples t procedure.'}
  ];
  let questionIndex=0, completed=new Set(), earned=new Set();
  const answerButtons=[...document.querySelectorAll('#answers .answer')];
  function renderQuestion(){
    const q=questions[questionIndex];
    $('question-number').textContent=`QUESTION 0${questionIndex+1} OF 03`;
    $('question-category').textContent=q.category; $('question-prompt').textContent=q.prompt; $('question-hint').textContent=q.hint;
    answerButtons.forEach((b,i)=>{b.querySelector('code').textContent=q.choices[i];b.classList.remove('correct','incorrect');b.disabled=false;});
    $('answer-feedback').classList.add('hidden'); $('answer-feedback').classList.remove('wrong');
    $('question-status').textContent='Choose an answer to see your explanation.';
    $('next-question').classList.add('hidden'); $('reset-question').classList.remove('hidden');
    $('next-question').textContent=questionIndex===2?'Review answers ↻':'Next question →';
  }
  answerButtons.forEach((button,i)=>button.addEventListener('click',()=>{
    const q=questions[questionIndex], correct=i===q.correct;
    answerButtons.forEach((b,j)=>{b.classList.remove('correct','incorrect');if(j===q.correct)b.classList.add('correct');else if(j===i)b.classList.add('incorrect');b.disabled=true;});
    const feedback=$('answer-feedback'); feedback.classList.remove('hidden','wrong');
    feedback.innerHTML=(correct?'<strong>Correct.</strong>':'<strong>Not quite. Here is the correct reasoning.</strong>')+q.explain;
    if(!correct)feedback.classList.add('wrong');
    completed.add(questionIndex);
    if(correct&&!earned.has(questionIndex)){earned.add(questionIndex);$('xp-total').textContent=(earned.size*10)+' XP';}
    $('question-status').textContent=correct?'Correct — you earned 10 XP.':'Review the explanation before continuing.';
    $('next-question').classList.remove('hidden'); $('reset-question').classList.add('hidden');
  }));
  $('next-question').addEventListener('click',()=>{questionIndex=(questionIndex+1)%questions.length;renderQuestion();});
  $('reset-question').addEventListener('click',renderQuestion);
  renderQuestion();

  document.querySelectorAll('[data-c8]').forEach(button=>button.addEventListener('click',()=>{
    const feedback=$('chapter8-feedback'); feedback.classList.remove('hidden');
    const correct=button.dataset.c8==='right';
    feedback.textContent=correct?'Correct. The same employees are measured twice, so observations are paired.':'Not quite. Because the same employees are measured before and after, the observations are linked. This is a paired design.';
    document.querySelectorAll('[data-c8]').forEach(b=>b.classList.toggle('correct',b===button&&correct));
  }));
  document.querySelectorAll('.nav-link').forEach(link=>link.addEventListener('click',()=>{
    document.querySelectorAll('.nav-link').forEach(item=>item.classList.remove('active')); link.classList.add('active');
  }));
})();
