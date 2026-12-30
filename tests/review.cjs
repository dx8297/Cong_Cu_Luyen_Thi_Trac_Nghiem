const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const s=fs.readFileSync('apps-script/Thi.html','utf8');
class E {
  constructor(tag,cls,text){this.tag=tag;this.className=cls;this.textContent=text;this.ch=[];this.classList={add(c){}};this.handlers={}}
  addEventListener(k,f){this.handlers[k]=f} setAttribute(k,v){this[k]=v} get childElementCount(){return this.ch.length}
  append(...n){for(const c of n)c.parentElement=this;this.ch.push(...n)}
  prepend(c){this.ch.unshift(c)}
  replaceChildren(...n){this.ch=[];this.append(...n)}
  showModal(){this.isopen=true} close(){this.isopen=false;this.handlers.close?.()} focus(){} scrollIntoView(){}
  querySelector(x){return this.all(x)[0]}
  all(tag){return [...(this.tag===tag?[this]:[]),...this.ch.flatMap(c=>c.all(tag))]}
}
const els={};const data={el:k=>els[k]??=new E('div'),makeEl:(...args)=>new E(...args),saved6:{agenda:{},scores:{},pins:{},done:{}},storeRead6(){},jump6(){},active6:0,book6:{lessons:[{title:'Bài 1'}]},safe6:s=>String(s),tries6:{questions:[{q:'ABC',opts:['M','N','P'],multi:true},{q:'XYZ',opts:['A','B'],multi:false}]},cards:[{q:{id:'A',text:'Q',options:['a','b']},star:true}]};
vm.createContext(data);
vm.runInContext(s.slice(s.indexOf('let drill65=null;'),s.indexOf('function resetTools4(){')),data);
let host=data.el('drillBody65'),dialog=data.el('drill65'),action=()=>host.all('button').at(-1).onclick();
data.prepareDrill65([]);assert.equal(data.el('report').ch.length,0);
data.prepareDrill65([{id:'A',ok:false,keys:['b'],why:'Explanation'}]);assert.equal(data.el('report').all('button').length,2);
data.recap65([{correct:[0,1],ok:false,why:'Both'},{correct:[0],ok:true}]);assert.equal(data.saved6.agenda[0].step,0);assert.match(data.upcoming65(),/Đến lượt ôn/);data.el('quiz6').all('button')[0].onclick();assert(dialog.isopen);
action();assert.equal(host.all('input').length,3);assert.match(host.ch.at(-2).textContent,/Hãy chọn/);host.all('input').find(i=>i.value==='P').checked=true;action();assert.equal(host.all('b').at(-1).textContent,'Chưa đúng');action();assert.match(host.all('h2')[0].textContent,/Đúng 0/);action();assert.match(host.all('b')[0].textContent,/Vòng 2/);host.all('input').forEach(i=>i.checked=i.value!=='P');action();assert.equal(host.all('b').at(-1).textContent,'Chính xác');action();assert.match(host.all('button')[0].textContent,/Hoàn tất/);action();assert(!dialog.isopen);assert.equal(host.childElementCount,0);
assert.equal(data.saved6.agenda[0].correct,1);
console.log('PASS · ôn sau bài đọc, thử sai rồi đúng ở vòng 2, không phát sinh RPC, giữ nguyên điểm. Nút ôn đề chỉ hiện khi có chi tiết đáp án.');
