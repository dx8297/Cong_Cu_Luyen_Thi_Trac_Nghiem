const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const {gunzipSync} = require('node:zlib');
const read = file => fs.readFileSync(file,'utf8');
const load = (file, start, end, context) => {
  const source = read(file);
  const first = source.indexOf(start);
  const last = source.indexOf(end,first);
  assert(first >= 0 && last > first, file);
  vm.runInContext(source.slice(first,last), context);
};
const context = vm.createContext({el:()=>({addEventListener(){}})});
load('apps-script/Thi.html','let drill65=null;','function resetTools4(){',context);
load('apps-script/App.html','function insights65(','function listLog(){',context);
assert.equal(context.fold65('Nhà nước và Đất đai'),'nha nuoc va dat dai');
let due = null;
for (const [day, correct, expected] of [[0,3,0],[0,4,1],[1,5,4],[4,5,11],[11,5,25],[25,5,55],[55,2,55]]) {
  due = context.schedule65(due,correct,5,day);
  assert.equal(due.due,expected);
}
const row = (...items)=>[...Array(11),...items];
const p='Câu một\nĐã chọn · A\n0 / 1 điểm', q='Câu hai\nBỏ trống\n0 / 1 điểm';
const stats=context.insights65([row(p,q),row(q,p.replace('0 /','1 /'))]);
assert.equal(stats.length,2);
assert.equal(stats[0].blank,2);
assert.equal(stats[1].pct,50);
const engine=read('apps-script/PdfEngine.html');
const blocks=[...engine.matchAll(/<pre>([\s\S]+?)<\/pre>/g)];
assert.equal(blocks.length,2);
for (const block of blocks) assert(gunzipSync(Buffer.from(block[1],'base64')).length>100000);

function files(dir) {
  return fs.readdirSync(dir,{withFileTypes:true}).flatMap(item=>{
    const file=path.join(dir,item.name);
    return ['.git','node_modules','.local','private'].includes(item.name)?[]:item.isDirectory()?files(file):[file];
  });
}
for (const file of files('.')) {
  if (!/\.(gs|html|md|txt|json|csv|cjs|yml)$/i.test(file)) continue;
  const content=read(file);
  assert.doesNotMatch(content,/AKfycb[\w-]{24,}|(?:\?|&)(?:de|lo)=[a-f0-9]{32}|docs\.google\.com\/(?:spreadsheets|forms)\/d\/[\w-]{20,}|github_pat_[\w]{24,}/,file);
  if (!file.endsWith('.md')) continue;
  for (const link of content.matchAll(/(?:\]\(|(?:src|srcset|href)=")([^)"\s]+)/g)) {
    const rel=link[1].split('#')[0];
    if (!rel || /^https?:/.test(rel)) continue;
    assert(fs.existsSync(path.resolve(path.dirname(file),rel)),file+' → '+rel);
  }
}
console.log('PASS · thống kê, lịch ôn, PDF.js, liên kết tài liệu và nhận diện URL riêng');
