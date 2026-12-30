// Hai ngữ cảnh dùng chung Sheet và bộ nhớ đệm giả lập, giống bản gắn với Sheet và bản /exec.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {ctx: admin, data, props, fl, sheets} = require('./mock.cjs');
const web = {console, Date};
for (const id of ['HtmlService','SpreadsheetApp','PropertiesService','LockService','Utilities','FormApp','ScriptApp','CacheService']) web[id] = admin[id];

const source = fs.readFileSync('web/Code.gs','utf8');
assert.doesNotMatch(source, /\bDriveApp\b|function giaoVien\(/);
vm.runInNewContext(source, web);
const publicApi = Object.keys(web).filter(k => typeof web[k]==='function' && !k.endsWith('_') && k!=='Date');
assert.deepEqual(publicApi.sort(), [
 'doGet','thongTinDe','batDau','luuNhapThi','kiemTraZen','nopBai','hoanTat63',
 'xemLoTrinh','layCauHoc','chamCauHoc','boDocPDF6'
].sort());
const base = props.TN_WEB;
for (const url of ['', 'https://example.org/exec', base.replace('/exec','/dev'), base+'?bad=1']) {
  props.TN_WEB=url;
  assert.throws(()=>admin.taoForm_(data.cfg,'DEMO_00000001'), /TN_WEB/);
  assert.equal(fl.length,0);
}
props.TN_WEB=base;
const form=admin.taoForm_({...data.cfg,count:5,random:false},'DEMO_00000002');
const de=form.student.split('?de=')[1];
assert.equal(web.thongTinDe(de).n,5);
const take=web.batDau(de,[],'practice',{});
assert.equal(take.questions.length,5);
const answers=take.questions.map(q=>({id:q.id,values:fl[0].q.find(x=>x.id==q.id).opts.filter(o=>o.isCorrectAnswer()).map(o=>o.getValue())}));
assert.equal(web.nopBai(de,take.ticket,answers,{}).score,5);
assert.equal(sheets[3].getLastRow(),2);
const course=admin.taoLich6_({
  title:'Thử nghiệm',subject:data.bank[0][1],finger:'',exam:form.student,
  lessons:[{title:'Bài 1',from:1,to:2,min:10,count:2,goal:'Ôn tập',review:'Tự kiểm tra',topic:'',body:'Đọc bài.'}]
})[0];
assert(web.xemLoTrinh(course.id).error);
admin.chiaSe6_(course.id,true);
assert.equal(web.xemLoTrinh(course.id).lessons.length,1);
const q=web.layCauHoc(course.id,1);
assert.equal(q.questions.length,2);
assert.doesNotMatch(JSON.stringify(q),/correct|keys|why/);
assert.equal(web.chamCauHoc(course.id,q.ticket,[[0],[0]]).results.length,2);
admin.chiaSe6_(course.id,false);
assert(web.xemLoTrinh(course.id).error);
console.log('PASS · tách Web App, kiểm tra cấu hình, chấm bài, mở và thu hồi liên kết sổ tay');
