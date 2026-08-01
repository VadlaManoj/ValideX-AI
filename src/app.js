// Minimal client-side demo for ValideX-AI
// - Attempts to parse JSON
// - Runs simple heuristic checks (length, presence of certain keys/phrases)
// - Displays results in the result pane

const $ = (sel) => document.querySelector(sel);
const input = $('#input');
const result = $('#result');
const validateBtn = $('#validate');
const clearBtn = $('#clear');

function simpleChecks(text){
  const res = [];
  if(!text || text.trim().length === 0){
    res.push({ok:false, message:'Input is empty.'});
    return res;
  }
  if(text.trim().length < 10) res.push({ok:false, message:'Input is very short (<10 chars).'});
  // Try parse JSON
  try {
    const data = JSON.parse(text);
    res.push({ok:true, message:'Valid JSON.'});
    // heuristic checks for common schema keys
    const keys = Object.keys(data || {});
    if(keys.length === 0) res.push({ok:false, message:'Parsed JSON is empty object/array.'});
    if(keys.includes('prompt') || keys.includes('input')) res.push({ok:true, message:'Contains prompt/input key'});
    if(keys.includes('model')) res.push({ok:true, message:'Contains model key'});
  } catch(e){
    res.push({ok:false, message:'Not valid JSON (treating as free text).'});
    const lowered = text.toLowerCase();
    if(lowered.includes('ai')) res.push({ok:true, message:'Text mentions "AI".'});
    if(lowered.length > 500) res.push({ok:true, message:'Long text (>500 chars).'});
  }
  return res;
}

function renderChecks(checks){
  const lines = checks.map((c, i) => `${c.ok ? '✅' : '❌'} ${c.message}`);
  result.textContent = lines.join('\n');
}

validateBtn.addEventListener('click', () => {
  const text = input.value;
  result.textContent = 'Running checks…';
  // Simulate async work
  setTimeout(() => {
    const checks = simpleChecks(text);
    renderChecks(checks);
  }, 200);
});

clearBtn.addEventListener('click', () => {
  input.value = '';
  result.textContent = 'No result yet.';
});

// Helpful keyboard shortcut: Ctrl/Cmd+Enter to validate
input.addEventListener('keydown', (ev) => {
  if((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter'){
    validateBtn.click();
  }
});
