const cases = {
 notice: ['Lever: relevance','“Is this about my problem?”','Lead with a problem the buyer recognises in their own language. Give them a reason to lean in before you give them a list of capabilities.'],
 shortlist: ['Lever: credible proof','“Have they done this for someone like us?”','Show one relevant case. Make the starting point, the decision and the outcome easy to compare with their situation.'],
 champion: ['Lever: confidence','“Can I defend this choice internally?”','Give your champion a one-page case for change: what improves, what it takes, what could go wrong and how you’ll manage it.']
};
const buttons = Array.from(document.querySelectorAll('[data-step]'));
const buyerStages = Array.from(document.querySelectorAll('.buyer-journey [data-stage]'));
const fields = ['lever','scenario','suggestion'].map(id => document.getElementById(id));
buttons.forEach(btn => btn.addEventListener('click', () => {
 buttons.forEach(b => b.setAttribute('aria-pressed', String(b===btn)));
 cases[btn.dataset.step].forEach((value,i) => { fields[i].textContent = value; });
 buyerStages.forEach(stage => {
  if (stage.dataset.stage === btn.dataset.step) stage.setAttribute('aria-current', 'step');
  else stage.removeAttribute('aria-current');
 });
}));

const resourceForm = document.getElementById('resource-form');
if (resourceForm) {
 const submit = document.getElementById('resource-submit');
 const result = document.getElementById('resource-download');
 const link = document.getElementById('resource-download-link');
 const name = document.getElementById('resource-name');
 name.addEventListener('input', () => name.setCustomValidity(''));
 resourceForm.addEventListener('submit', (event) => {
  event.preventDefault();
  name.setCustomValidity(name.value.trim() ? '' : 'Enter your full name.');
  if (!resourceForm.reportValidity()) return;
  link.href = 'resources/emotionwire-subconscious-code.pdf';
  result.hidden = false;
  link.click();
  resourceForm.reset();
 });
 submit.disabled = false;
}
