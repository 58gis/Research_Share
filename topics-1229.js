(()=>{
const $=id=>document.getElementById('r29-'+id);
const db=JSON.parse($('data').textContent);
let current=[],page=0;
const size=26;
function esc(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function qname(q){return 'q2_'+String(q).padStart(2,'0')+'　'+db.q[q]}
function tname(t){return 'Topic '+t+'　'+db.t[t]}
function coef(x){
 if (x===0) return '0.0000';
 return (x>0?'+':'−')+(Math.abs(x)<.0001?Math.abs(x).toFixed(6):Math.abs(x).toFixed(4));
}
function num(x,n){return x>0&&x<Math.pow(10,-n)?'&lt;'+Math.pow(10,-n).toFixed(n):x.toFixed(n)}
function match(q,t){return db.rows.filter(v=>(!q||v[0]===q)&&(!t||v[1]===t))}
function record(v,q,t){
 const [a,b,beta,se,low,high,p,rs]=v;
 const label=q&&t?esc(qname(a))+'<small>'+esc(tname(b))+'</small>':q?esc(tname(b)):t?esc(qname(a)):esc(qname(a))+'<small>'+esc(tname(b))+'</small>';
 return '<tr><th scope="row">'+label+'</th><td data-k="係数" class="beta">'+coef(beta)+'</td><td data-k="標準誤差">'+se.toFixed(4)+'</td><td data-k="95%信頼区間">'+coef(low)+' ～ '+coef(high)+'</td><td data-k="p値">'+num(p,3)+'</td><td data-k="R²">'+num(rs,4)+'</td></tr>';
}
function display(){
 const q=+$('q').value,t=+$('t').value,start=page*size,end=Math.min(current.length,start+size);
 $('chosen').textContent=q?qname(q):t?tname(t):'全設問・全トピック';
 $('col').textContent=q&&t?'設問と広告トピック':q?'広告トピック':t?'設問':'設問と広告トピック';
 $('count').textContent=current.length+'組'+(current.length>size?'（'+(start+1)+'～'+end+'組目）':'');
 $('result').innerHTML=current.slice(start,end).map(v=>record(v,q,t)).join('');
 $('nav').hidden=current.length<=size;
 $('pagecount').textContent=(page+1)+' / '+Math.ceil(current.length/size);
 $('back').disabled=page===0;
 $('forward').disabled=end>=current.length;
}
function change(){page=0;current=match(+$('q').value,+$('t').value);display()}
$('q').value='27';$('t').value='0';
$('q').onchange=change;$('t').onchange=change;
for (const [key,step] of [['back',-1],['forward',1]]) $(key).onclick=()=>{page+=step;display();$('individual').scrollIntoView({block:'start'})};
change();$('filter').hidden=false;

})();