const {ctx,ss,data,fl,sheets,props,Sheet,Range,cache,triggers,html,vm,fs,assert,ui,code,cfg,render,fail}=require('./mock.cjs');
for(let r of data.bank)for(let i=0;i<100;i++){
 const opts=ctx.choices_(r,true);assert.equal(opts.length,4);
 for(let item of opts)assert.equal(item.correct,r[11].includes('ABCDEF'[r.slice(5,11).indexOf(item.text)]));
}
const edit=data.bank[0].slice();edit[0]='NEW';edit[4]='=5+5';edit[5]='-5';
ctx.nhapCauHoi_([edit]);assert.equal(sheets[1].data.length,14);
const raw=edit.slice();raw[0]='SECOND';assert.throws(()=>ctx.nhapCauHoi_([raw,edit]),/Trùng/);assert.equal(sheets[1].data.length,14);
raw[11]='F';assert.throws(()=>ctx.nhapCauHoi_([raw]),/Đáp án/);
raw[11]='A';raw[6]=raw[5];assert.throws(()=>ctx.nhapCauHoi_([raw]),/trùng nhau/);
const newer=edit.slice();newer[14]=false;ctx.luuCauHoi_(newer,edit);assert.throws(()=>ctx.luuCauHoi_(newer,edit),/thay đổi/);
assert.throws(()=>ctx.taoForm_({...cfg,count:13},'REQ_CHECK_TOO_MANY'),/Chỉ có/);assert.equal(fl.length,0);
assert.throws(()=>ctx.taoForm_({...cfg,count:1.5},'REQ_CHECK_NON_INT'),/Số câu/);
console.log('PASS: kiểm tra nhập, sửa, đụng mã, số lượng và đáp án qua 1200 lần trộn.');
let result=ctx.taoForm_({...cfg,count:0},'REQ_CREATE_00001');
assert.equal(fl.length,1);assert.equal(result.n,12);
const form=fl[0];assert.equal(form.q.length,12);assert.equal(form.published,true);
assert.equal(form.IsQuiz,true);assert.equal(form.CollectEmail,false);assert.equal(form.PublishingSummary,false);assert.equal(form.LimitOneResponsePerUser,false);
assert.equal(form.q.filter(q=>q.kind==='CHECKBOX').length,2);assert.ok(form.q.every(q=>q.req&&q.points>0));assert.equal(triggers.length,2);
assert.equal(ctx.taoForm_(cfg,'REQ_CREATE_00001').id,result.id);assert.equal(fl.length,1);
function sub(f,id,partial=false){
 const stamp=new Date();
 return {getId:()=>id,getTimestamp:()=>stamp,getRespondentEmail(){throw new Error('Không được đọc email ở chế độ ẩn danh')},getItemResponses(){return this.getGradableItemResponses()},
 getGradableItemResponses(){return f.q.map(q=>{const opts=q.opts.filter(o=>o.isCorrectAnswer()).map(x=>x.getValue()).reverse();
 return {getScore:()=>null,getItem:()=>q,getResponse:()=>q.kind==='CHECKBOX'?(partial?opts.slice(0,1):opts):opts[0]}})}};
}
const res=sub(form,'resp-123');form.responses.push(res);ctx.ghiNhanBaiNop({triggerUid:"ghiNhanBaiNop",response:res,source:form});ctx.ghiNhanBaiNop({triggerUid:"ghiNhanBaiNop",response:res,source:form});
assert.equal(ctx.dongBo_(result.id),0);assert.equal(sheets[3].data.length,2);assert.equal(sheets[3].data[1][1],12);
assert.ok(!JSON.stringify(sheets[3].data).includes('resp-123'));assert.equal(sheets[3].data[1][4],'');assert.equal(sheets[3].data[1][5],'');
form.responses.push(sub(form,'resp-2',true));ctx.quetBaiNop({triggerUid:"quetBaiNop"});ctx.quetBaiNop({triggerUid:"quetBaiNop"});assert.equal(ctx.taiBaiNop_(result.id).rows.length,2);assert.equal(sheets[3].data[2][1],10);
assert.equal(ctx.points_({getScore:()=>0}),0);assert.equal(ctx.points_({getScore:()=>4}),4);
console.log('PASS: tạo quiz, chống lặp yêu cầu, ẩn danh, chấm đơn/đa, chống trùng nhật ký, quét bù.');
fail();assert.throws(()=>ctx.taoForm_(cfg,'REQ_FAIL_01'),/Thử lỗi/);assert.equal(fl[1].published,false);assert.equal(sheets[2].data[2][6],'Lỗi');
ctx.luuTuyChon_({...cfg,count:2,subject:'Mạch số',shuffle:false,number:true,random:false});
const f3=ctx.taoForm_(null,'REQ_000000003');assert.equal(f3.n,2);assert.match(fl[2].q[0].title,/^Câu 1. Cổng AND/);
for(let i=0;i<17;i++)ctx.taoForm_(null,'REQ_LOAD_TEST'+i);
assert.equal(triggers.length,16);assert.equal(sheets[2].data.at(-1)[13],'Định kỳ');
console.log('PASS: Form lỗi không xuất bản, tạo nhanh theo Sheet, vượt ngưỡng dùng lịch định kỳ.');

const reg=sheets[2].data[1];
let oldURL=reg[4];
sheets[0].data=sheets[0].data.slice(0,17);
sheets[2].data=sheets[2].data.map(a=>{a.length=14;return a});sheets[2].data[0][4]='Link công khai';sheets[2].data[0][5]='Link chỉnh sửa';
sheets[3].data=sheets[3].data.map(a=>{a.length=6;return a});
ctx.nangCapWebApp();
assert.equal(reg[4],oldURL);assert.equal(reg[14],form.getPublishedUrl());assert.equal(sheets[3].data.length,3);
assert.match(sheets[3].data[1][13],/Đã chọn/);assert.equal(sheets[3].data[2][9],'Lượt cũ');
assert.equal(sheets[3].data[2][1],10);
console.log('PASS nâng cấp V3, backfill giữ đúng điểm và link cũ, thêm link Form thứ 3');
assert.equal(ctx.giaoVien([...cache.keys()].find(k=>k.startsWith('admin:')).split(':')[1],'taiDuLieu',[]).bank.length,13);
assert.throws(()=>ctx.giaoVien('','taiDuLieu',[]),/quản trị/);
const de=reg[4].split('?de=')[1];ctx.nangCapWebApp();assert.equal(reg[4].split('?de=')[1],de);assert.equal(reg[5],form.getEditUrl());assert.ok(ctx.batDau(form.id).error);
const a=ctx.batDau(de,[]);assert.ok(!a.error,a.error);assert.ok(!/keys|why|correct|frm1|feedback|[Ee]mail/.test(JSON.stringify(a)));
let b=a;for(let i=0;i<100;i++){const nxt=ctx.batDau(de,b.questions);for(let x of b.questions) assert.notDeepEqual(x.options,nxt.questions.find(o=>o.id===x.id).options);b=nxt;}
const answers=a.questions.map(q=>({id:q.id,values:form.q[+q.id-1].opts.filter(o=>o.isCorrectAnswer()).map(o=>o.getValue()).reverse()}));
let partial=JSON.parse(JSON.stringify(answers));partial.find(v=>v.values.length>1).values.pop();
assert.ok(ctx.nopBai(de,a.ticket,[],'').error);assert.ok(ctx.nopBai(de,a.ticket,[...answers.slice(1),answers[2]],'').error);
const logBefore=sheets[3].data.length;
for(let i=0;i<3;i++)assert.equal(ctx.nopBai(de,a.ticket,answers,'').score,12);
assert.ok(ctx.nopBai(de,a.ticket,partial,'').error);const z=ctx.nopBai(de,b.ticket,b.questions.map(q=>partial.find(x=>x.id===q.id)),'');assert.equal(z.score,11);assert.equal(z.right,11);assert.equal(z.pct,91.7);assert.equal(z.details.length,12);
assert.equal(sheets[3].data.length,logBefore+2);assert.equal(ctx.dongBo_(form.id),0);
reg[9]=JSON.stringify({...cfg,review:false});const c=ctx.batDau(de);assert.equal(ctx.nopBai(de,c.ticket,c.questions.map(q=>answers.find(x=>x.id===q.id)),'').details.length,0);
let d=ctx.batDau(de);form.q[0].title+='updated';assert.ok(ctx.nopBai(de,d.ticket,answers,'').error);
form.published=false;assert.ok(ctx.batDau(de).error);
console.log('PASS: migration + dual links, private admin, no keys, 100 reshuffles per question, grading, partial, retry, sync, review off, stale and closed exam.');
for(const file of ['App','Thi'])new vm.Script(fs.readFileSync('apps-script/'+file+'.html','utf8').split('<script>').pop().split('</script>')[0]);

const opts4={...cfg,name:true,mssv:true,extra:'Lớp;Nhóm?',minutes:1,count:5,random:false};
const ft=ctx.taoForm_(opts4,'V4PROFILE_0001'),slug=ft.student.split('=')[1],tf=fl.at(-1);
assert.equal(ft.native,tf.getPublishedUrl());
const launch=ctx.thongTinDe(slug),person={name:'Người học mẫu',mssv:'000001',x0:'=D1',x1:''};
assert.deepEqual(Array.from(launch.modes),['practice','mock','zen']);assert.equal(launch.fields.length,4);
assert.ok(ctx.batDau(slug,[],'practice',{...person,mssv:''}).error);
assert.ok(ctx.batDau(slug,[],'practice',{...person,x0:''}).error);
assert.throws(()=>ctx.config_({...cfg,extra:'MSSV'}),/Tên trường/);
const getKey=ex=>ex.questions.map(q=>({id:q.id,values:tf.q.find(it=>String(it.id)===q.id).opts.filter(o=>o.isCorrectAnswer()).map(o=>o.getValue())}));
const xm=ctx.batDau(slug,[],'mock',person);assert.equal(xm.time,60000);
let keys4=getKey(xm),only4=keys4.map((a,i)=>i===0?a:{id:a.id,values:[]});assert.ok(ctx.nopBai(slug,xm.ticket,only4,person).error);
assert.ok(ctx.kiemTraZen(slug,xm.ticket,keys4[0].id,keys4[0].values).error);
let picks=only4.map((x,i)=>x.values.map(v=>xm.questions[i].options.indexOf(v)));assert.ok(ctx.luuNhapThi(slug,xm.ticket,1,picks).saved);
function expire4(ticket,secs){const k='take:'+ticket;cache.set(k,JSON.stringify({...JSON.parse(cache.get(k)),deadline:Date.now()-secs*1000}))}
expire4(xm.ticket,5);
const yr=ctx.nopBai(slug,xm.ticket,only4,person);assert.equal(yr.blank,4);assert.equal(yr.score,1);
const last=sheets[3].data.at(-1);assert.equal(last[4],person.name);assert.equal(last[6],person.mssv);assert.match(last[7],/Lớp · =D1/);assert.match(last[13],/Đã chọn/);assert.match(last[14],/Bỏ trống/);assert.equal(last[9],'Thi thử · Hết giờ');
const late4=ctx.batDau(slug,[],'mock',person), kl=getKey(late4);ctx.luuNhapThi(slug,late4.ticket,1,kl.map((x,i)=>i<2?x.values.map(v=>late4.questions[i].options.indexOf(v)):[]));expire4(late4.ticket,50);
assert.equal(ctx.nopBai(slug,late4.ticket,kl,person).score,2);
const zen=ctx.batDau(slug,[],'zen',person),kz=getKey(zen);assert.equal(zen.questions.length,5);
const ans=ctx.kiemTraZen(slug,zen.ticket,kz[0].id,kz[0].values);assert.equal(ans.ok,true);assert.equal(ans.why,'why');
let change4=JSON.parse(JSON.stringify(kz));change4[0].values=[zen.questions[0].options.find(v=>!kz[0].values.includes(v))];
assert.ok(ctx.nopBai(slug,zen.ticket,change4,person).error);assert.equal(ctx.nopBai(slug,zen.ticket,kz,person).score,5);
assert.equal(ctx.dongBo_(ft.id),0);
const frmExtra=tf.createResponse();tf.q.forEach(q=>frmExtra.withItemResponse(q.createResponse(q.kind==='TEXT'?(q.title==='MSSV'?'0008':'test'):q.opts.filter(o=>o.isCorrectAnswer()).map(o=>o.getValue()))));frmExtra.submit();
assert.equal(ctx.dongBo_(ft.id),1);assert.equal(sheets[3].data.at(-1)[6],'0008');assert.equal(sheets[3].data.at(-1)[9],'Google Form');
const secure4=ctx.taoForm_({...cfg,email:true},'V4EMAIL_0001');assert.equal(ctx.thongTinDe(secure4.student.split('=')[1]).native,secure4.native);assert.ok(ctx.batDau(secure4.student.split('=')[1],[],'mock',{}).error);
const sec=ctx.taoForm_({...cfg,review:false},'V4REVIEW_0001');assert.ok(ctx.batDau(sec.student.split('=')[1],[],'zen',{}).error);
console.log('PASS mô phỏng 3 chế độ, bài thi quá giờ, chốt Zen, điểm, ẩn danh, trường bắt buộc, MSSV, Form gốc và Web App.');
const temp={db:data,norm:v=>String(v).trim().toLowerCase()};vm.createContext(temp);
vm.runInContext(html.slice(html.indexOf('function csvVal('),html.indexOf('function formView()')),temp);
const bank4=JSON.parse(JSON.stringify(data.bank));bank4[0][4]='x, ; "câu"\nphần 2\\n\\n';bank4[2][13]='=12\\c\\d\n---\nViệt Nam';bank4[1][14]=false;
for(const ext of ['csv','txt','json']){
 const file=temp.bankFormat4(bank4,ext),a=temp.parseBank4(file,ext);assert.equal(JSON.stringify(ctx.prepare_(a,[],1)),JSON.stringify(bank4));console.log('PASS 12 câu xuất/nhập',ext);
 const sample=temp.parseBank4(fs.readFileSync('examples/questions.'+ext,'utf8').replace(/^\uFEFF/,''),ext);assert.equal(ctx.prepare_(sample,[],1)[0][11],'C');
}
assert.throws(()=>temp.parseBank4('[1','json'));assert.throws(()=>temp.parseBank4('Mã câu: A\nMã câu: B','txt'));assert.throws(()=>temp.parseBank4('Câu,Đáp án','csv'));
