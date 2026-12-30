const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const code=fs.readFileSync('apps-script/Code.gs','utf8');

const html=fs.readFileSync('apps-script/App.html','utf8');
const props={TN_WEB:'https://script.google.com/macros/s/example/exec'}, sheets=[],fl=[],triggers=[];let failNext=false;
const chain=(obj,names)=>{names.split(' ').forEach(name=>obj[name]=()=>obj);return obj};
class Range{
 constructor(s,r,c,n=1,m=1){Object.assign(this,{s,r,c,n,m});chain(this,'setNumberFormat setDataValidation setFontFamily setFontSize setVerticalAlignment setFontColor setWrapStrategy setFontWeight setBackground setWrap insertCheckboxes setNote createFilter');}
 isBlank(){return this.getValues().flat().every(x=>x==="")}setValues(v){assert.equal(v.length,this.n);v.forEach((row,i)=>{assert.equal(row.length,this.m);const t=this.s.data[this.r-1+i]??=[];row.forEach((val,j)=>t[this.c-1+j]=typeof val==='string'?val.replace(/^'/,''):val)});return this}
 setValue(v){return this.setValues([[v]])}
 getValues(){return Array.from({length:this.n},(_,i)=>Array.from({length:this.m},(_,j)=>this.s.data[this.r+i-1]?.[this.c+j-1]??''))}
}
class Sheet{
 constructor(name){this.name=name;this.data=[];this.id=sheets.length+1;chain(this,'setTabColor setHiddenGridlines setColumnWidth setRowHeights setRowHeight setConditionalFormatRules hideColumns showColumns')}
 getSheetId(){return this.id} getLastRow(){return this.data.length} getMaxRows(){return 1000}getLastColumn(){return Math.max(...this.data.map(a=>a.length))}getMaxColumns(){return 26}insertColumnsAfter(){}setColumnWidths(){}
 setFrozenRows(){}setFrozenColumns(){}
 getRange(...args){return new Range(this,...args)}
}
const ss={getSheetByName:n=>sheets.find(s=>s.name===n),getId:()=>'abc',insertSheet:n=>{const sh=new Sheet(n);sheets.push(sh);return sh},getSpreadsheetTimeZone:()=>'Asia/Ho_Chi_Minh',setActiveSheet(){},toast(){}};
let rendered='';
const ui={createMenu:()=>chain({},'addItem addSeparator addToUi'),showModalDialog(o){rendered=o.html}};
const SpreadsheetApp={getActiveSpreadsheet:()=>ss,openById:()=>ss,flush(){},getUi:()=>ui,WrapStrategy:{CLIP:1},newConditionalFormatRule:()=>chain({},'whenFormulaSatisfied setBackground setRanges build'),newDataValidation:()=>chain({},'requireCheckbox requireValueInList setAllowInvalid build')};
class Question{
 constructor(kind,i){this.kind=kind;this.id=i;chain(this,'setHelpText setFeedbackForCorrect setFeedbackForIncorrect')}
 setTitle(v){this.title=v;return this}setPoints(v){this.points=v;return this}setRequired(v){this.req=v;return this}
 getType(){return this.kind}getId(){return this.id}getChoices(){return this.opts}getPoints(){return this.points}asCheckboxItem(){return this}asMultipleChoiceItem(){return this}
 setChoices(a){if(failNext){failNext=false;throw new Error('Thử lỗi ghi câu')}this.opts=a;return this}
 createChoice(s,b){return {getValue:()=>s,isCorrectAnswer:()=>b}}
}
class Form{
 constructor(title,pub){this.title=title;this.published=pub;this.id='frm'+(fl.length+1);this.q=[];this.responses=[];for(let k of 'IsQuiz CollectEmail LimitOneResponsePerUser PublishingSummary AllowResponseEdits ShowLinkToRespondAgain Description ShuffleQuestions ConfirmationMessage'.split(' ')){this['set'+k]=v=>{this[k]=v;return this}}}
 setTitle(v){this.title=v;return this}
 add(k){const q=new Question(k,this.q.length+1);this.q.push(q);return q}
 addMultipleChoiceItem(){return this.add('MULTIPLE_CHOICE')}addCheckboxItem(){return this.add('CHECKBOX')}addTextItem(){return this.add('TEXT')}
 getPublishedUrl(){return 'https://docs.google.com/forms/d/e/'+this.id+'/viewform'}
 getEditUrl(){return 'https://docs.google.com/forms/d/'+this.id+'/edit'}getId(){return this.id}
 setPublished(b){this.published=b;return this}supportsAdvancedResponderPermissions(){return true}isAcceptingResponses(){return this.published}
 getResponses(d){return this.responses.filter(x=>!d||x.getTimestamp()>d)}
}
Object.assign(Question.prototype,{asTextItem(){return this},getTitle(){return this.title},isRequired(){return this.req},createResponse(value){return {getResponse:()=>value,getItem:()=>this,getScore:()=>null}},getFeedbackForCorrect(){return {getText:()=>'why'}},getFeedbackForIncorrect(){return {getText:()=>'no'}}});
Object.assign(Form.prototype,{isPublished(){return this.published},isQuiz(){return this.IsQuiz},collectsEmail(){return this.CollectEmail},hasLimitOneResponsePerUser(){return this.LimitOneResponsePerUser},getTitle(){return this.title},getDescription(){return this.Description},getItems(){return this.q},createResponse(){let f=this,ans=[],id=crypto.randomUUID();return {withItemResponse(v){ans.push(v)},submit(){f.responses.push(this);return this},getId:()=>id,getTimestamp:()=>new Date(),getGradableItemResponses:()=>ans,getItemResponses:()=>ans}}});
const ctx={console,Date,HtmlService:{createHtmlOutputFromFile:()=>({getContent:()=>html}),createHtmlOutput:html=>chain({html},'setWidth setHeight')},
 SpreadsheetApp,PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k],setProperty:(k,v)=>{props[k]=v}})},LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})},
 Utilities:{formatDate:d=>d.toISOString(),DigestAlgorithm:{SHA_256:1},Charset:{UTF_8:1},computeDigest:(_,x)=>crypto.createHash('sha256').update(x).digest(),base64EncodeWebSafe:x=>x.toString('base64url')},
 FormApp:{create:(t,p)=>{const f=new Form(t,p);fl.push(f);return f},createFeedback:()=>chain({},'setText build'),openById:id=>fl.find(x=>x.id===id)},
 ScriptApp:{getProjectTriggers:()=>triggers,newTrigger:h=>{let id;return chain({getUniqueId:()=>h,getHandlerFunction:()=>h,getTriggerSourceId:()=>id,forForm(f){id=f.id;return this},create(){triggers.push(this)}},'timeBased everyMinutes onFormSubmit')},deleteTrigger:t=>triggers.splice(triggers.indexOf(t),1)}};
const cache=new Map();ctx.CacheService={getScriptCache:()=>({get:k=>cache.get(k),put:(k,v)=>cache.set(k,v)})};
ctx.Utilities.getUuid=()=>crypto.randomUUID();ctx.ScriptApp.getService=()=>({getUrl:()=>'https://script.google.com/macros/s/abc/exec'});
vm.createContext(ctx);vm.runInContext(code,ctx);
ctx.caiDat();ctx.caiDat();assert.equal(sheets.length,4);const data=ctx.taiDuLieu_();
assert.equal(data.bank.length,12);assert.equal(data.cfgErr,'');assert.equal(data.err,'');
const cfg=data.cfg;assert.ok(!cfg.email&&!cfg.once&&!cfg.name);assert.equal(cfg.count,5);
for (const [fn,key] of [['moNhatKy','forms'],['taoNhanh','quick'],['moNganHang','bank'],['moBaiNop','log'],['moBangDieuKhien','create']]){
 ctx[fn]();assert.ok(rendered.includes("initialRoute='"+key+"'"));assert.ok(!rendered.includes('__TN_ROUTE__'));assert.ok(!rendered.includes('function top('));
}

console.log('PASS: setup lặp, cấu trúc 4 tab, 12 câu, giao diện quản trị từ Sheets.');

module.exports={ctx,ss,data,fl,sheets,props,Sheet,Range,cache,triggers,html,vm,fs,assert,ui,code,cfg,render:()=>rendered,fail:()=>{failNext=true}};
