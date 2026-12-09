/* Campus Digital · pantalla de demostración de pagos y solicitudes
   SIMULACIÓN: no cobra nada, el QR no es válido y no pide datos bancarios. */

(function(){
 const pays=[{id:'p1',t:'Cuota de diciembre',s:'Vence el 12 de diciembre',a:'Monto de ejemplo'},{id:'p2',t:'Certificado de notas',s:'Trámite en Registro Académico',a:'Monto de ejemplo'}];
 const paid=new Set();let cur=null;
 const list=document.getElementById('payList'),box=document.getElementById('qrBox'),qr=document.getElementById('qrDemo');
 // patrón fijo y decorativo: no codifica nada
 let cells='';for(let y=0;y<21;y++)for(let x=0;x<21;x++){const f=(x<7&&y<7)||(x>13&&y<7)||(x<7&&y>13);const ring=f&&((x%14===0||x%14===6||y%14===0||y%14===6)||((x%14>1&&x%14<5)&&(y%14>1&&y%14<5)));const k=f?ring:((x*7+y*13+x*y)%5<2);cells+=`<i class="${k?'k':''}"></i>`}
 qr.innerHTML=cells+'<div class="stamp"><span>DEMO</span></div>';
 function render(){list.innerHTML=pays.map(p=>`<div class="pay-row"><div><h4>${p.t}</h4><p>${p.s} · <span class="amt">${p.a}</span></p></div>${paid.has(p.id)?'<span class="paid">✓ Pagado (simulación)</span>':`<button class="btn pri" data-pay="${p.id}">Pagar con QR</button>`}</div>`).join('')}
 list.addEventListener('click',e=>{const b=e.target.closest('[data-pay]');if(!b)return;cur=b.dataset.pay;document.getElementById('qrTitle').textContent='Pago de: '+pays.find(p=>p.id===cur).t;box.classList.add('on')});
 document.getElementById('qrDone').addEventListener('click',()=>{if(cur){paid.add(cur);cur=null;box.classList.remove('on');render()}});
 const st=document.getElementById('docState');const steps=['Solicitado','En revisión','Listo para recoger'];
 function showSteps(name,n){st.innerHTML=`<b>${name}</b><div class="steps">${steps.map((s,i)=>`<span class="${i<n?'done':i===n?'now':''}">${s}</span>`).join('')}</div><p style="margin:4px 0 0;font-size:13px;color:var(--soft)">${n<2?'Te avisaremos cuando esté listo.':'Recógelo en Registro Académico con tu carnet.'}</p>`}
 document.getElementById('docBtn').addEventListener('click',()=>{const name=document.getElementById('docSel').value;let n=0;showSteps(name,n);const t=setInterval(()=>{n++;showSteps(name,n);if(n>=2)clearInterval(t)},1500)});
 showSteps('Certificado de alumno regular',1);render();
})();
