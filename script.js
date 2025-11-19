/* app.js — load model, handle file input, show predictions */




function clearPredictions(){
predictionsEl.innerHTML = '';
}


function makePredictionRow(name, score){
const row = document.createElement('div');
row.className = 'pred-row';


const label = document.createElement('div');
label.className = 'pred-label';
label.textContent = name;


const bar = document.createElement('div');
bar.className = 'pred-bar';
const fill = document.createElement('div');
fill.className = 'pred-fill';
fill.style.width = (score * 100) + '%';
bar.appendChild(fill);


const scoreEl = document.createElement('div');
scoreEl.className = 'pred-score';
scoreEl.textContent = (score * 100).toFixed(1) + '%';


row.appendChild(label);
row.appendChild(bar);
row.appendChild(scoreEl);
return row;
}


fileInput.addEventListener('change', async (e)=>{
const file = e.target.files && e.target.files[0];
if(!file) return;


const url = URL.createObjectURL(file);
preview.src = url;
placeholder.style.display = 'none';
preview.style.display = 'block';
clearPredictions();
});


predictBtn.addEventListener('click', async ()=>{
if(!model){
alert('โมเดลยังไม่ถูกโหลดเสร็จ — รอสักครู่แล้วลองอีกครั้ง');
return;
}
if(!preview.src){
alert('กรุณาเลือกภาพก่อน');
return;
}
// run prediction
const predictions = await model.predict(preview, false);
// sort by probability desc
predictions.sort((a,b)=>b.probability - a.probability);


clearPredictions();
// show top 5 (or all if fewer)
const top = predictions.slice(0, Math.min(predictions.length, 5));
top.forEach(p=>{
const row = makePredictionRow(p.className, p.probability);
predictionsEl.appendChild(row);
});
});


// init on load
initModel();


// optional: also run prediction automatically when image loads
preview.addEventListener('load', ()=>{
// enable quick-predict UX: automatically click predict
// but keep it commented to avoid unexpected calls
// predictBtn.click();
});