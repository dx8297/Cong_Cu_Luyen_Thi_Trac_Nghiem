/** CÔNG CỤ LUYỆN THI TRẮC NGHIỆM 6.5 · Web App học sinh. Xem docs/INSTALL.md trước khi triển khai. */
const TN = {
  tabs: ['Tạo đề','Ngân hàng','Nhật ký tạo Form','Nhật ký nộp bài'],
  bank: ['Mã câu','Môn học','Chủ đề','Độ khó','Câu hỏi','A','B','C','D','E','F','Đáp án','Điểm','Giải thích','Sử dụng'],
  forms: ['Tạo lúc','Tên đề','Số câu','Tổng điểm','Web App · HS','Form · GV','Trạng thái','Ghi chú','Mã Form','Cấu hình','Mã yêu cầu','Đã quét đến','Câu họ tên','Chế độ ghi','Form · HS'],
  log: ['Nộp lúc','Điểm','Mã Form','Khóa chống trùng','Họ tên (tùy chọn)','Email (tùy chọn)','MSSV','Thông tin khác','Tên đề','Chế độ','Đúng','Sai','Bỏ trống'],
  fields: [
    ['title','Tên đề','Luyện tập trắc nghiệm','Tên hiển thị trên Google Forms.'],
    ['desc','Lời hướng dẫn','Đọc kỹ từng câu và chọn đáp án đúng.','Hiện ở đầu đề. Có thể bỏ trống.'],
    ['subject','Môn học','','Bỏ trống để lấy tất cả môn.'],
    ['topic','Chủ đề','','Bỏ trống để lấy tất cả chủ đề.'],
    ['level','Độ khó','','Dễ, Trung bình, Khó. Bỏ trống để lấy tất cả.'],
    ['count','Số câu',5,'Nhập 0 để lấy toàn bộ câu phù hợp. Tối đa 100 câu mỗi đề.'],
    ['random','Chọn ngẫu nhiên',true,'Rút một bộ câu chung khi tạo đề. Tắt để lấy lần lượt từ trên xuống.'],
    ['shuffle','Trộn câu hỏi',true,'Đổi thứ tự câu mỗi lượt. Tất cả câu hiện trên một trang.'],
    ['answers','Trộn đáp án',true,'Web App trộn lại mỗi lượt. Link Forms gốc chỉ trộn khi tạo đề.'],
    ['number','Đánh số câu',false,'Chỉ áp dụng khi tắt Trộn câu hỏi.'],
    ['required','Bắt buộc trả lời',true,'Yêu cầu hoàn thành tất cả câu trước khi nộp.'],
    ['name','Thu họ tên',false,'Thêm ô họ tên bắt buộc. Bật tùy chọn này sẽ tắt chế độ ẩn danh.'],
    ['email','Thu email',false,'Dùng trang Google Forms gốc để thu email.'],
    ['once','Giới hạn 1 lượt',false,'Dùng trang Google Forms gốc và yêu cầu đăng nhập.'],
    ['thanks','Lời xác nhận','Đã nhận bài làm của bạn. Cảm ơn bạn!','Hiện sau khi nộp bài.'],
    ['review','Xem đáp án và lời giải',true,'Web App chỉ cho xem chi tiết sau khi nộp. Tắt để chỉ trả điểm và thống kê.'],
    ['mssv','Thu MSSV',false,'Yêu cầu mã số sinh viên. Giữ nguyên các số 0 ở đầu.'],
    ['extra','Trường khác','','Mỗi trường một dòng hoặc cách nhau bằng dấu chấm phẩy. Thêm ? ở cuối nếu không bắt buộc.'],
    ['practice','Luyện tập',true,'Làm tự do. Trả điểm sau khi nộp.'],
    ['mock','Thi thử',true,'Đếm ngược và nộp khi hết giờ trên Web App.'],
    ['minutes','Thời gian thi (phút)',60,'Từ 1 đến 180 phút.'],
    ['zen','Focus Zen',true,'Kiểm tra từng câu và nghe nhạc trên máy. Chỉ mở nếu bật xem đáp án.']
  ],
  sample: [
    ['NET01','Mạng máy tính','Địa chỉ IP','Dễ','Địa chỉ IPv4 có độ dài bao nhiêu bit?','16 bit','32 bit','64 bit','128 bit','','','B',1,'IPv4 có 4 octet, mỗi octet gồm 8 bit.',true],
    ['NET02','Mạng máy tính','Giao thức','Dễ','Giao thức nào thường dùng để phân giải tên miền thành địa chỉ IP?','DHCP','FTP','DNS','SMTP','','','C',1,'Bản ghi A và AAAA trong DNS tương ứng với IPv4 và IPv6.',true],
    ['NET03','Mạng máy tính','Thiết bị','Dễ','Thiết bị nào chuyển tiếp gói tin giữa các mạng IP dựa vào bảng định tuyến?','Bộ định tuyến','Bộ lặp','Hub','Bộ chuyển đổi tín hiệu quang điện','','','A',1,'Router chọn đường đi dựa trên địa chỉ IP đích và bảng định tuyến.',true],
    ['NET04','Mạng máy tính','Địa chỉ IP','Trung bình','Mạng IPv4 /26 có tổng cộng bao nhiêu địa chỉ, tính cả địa chỉ mạng và quảng bá?','16','32','64','128','','','C',1,'Có 6 bit phần host nên tổng số địa chỉ là 2⁶ = 64.',true],
    ['NET05','Mạng máy tính','Giao thức','Trung bình','Chọn tất cả giao thức thuộc tầng vận chuyển trong mô hình TCP/IP.','TCP','ARP','UDP','HTTP','','','A,C',1,'TCP và UDP cung cấp dịch vụ ở tầng vận chuyển.',true],
    ['NET06','Mạng máy tính','Giao thức','Dễ','Giao thức nào thường tự động cấp địa chỉ IP cho máy trạm?','SMTP','DHCP','FTP','SSH','','','B',1,'DHCP cho phép máy trạm nhận cấu hình IP tự động.',true],
    ['NET07','Mạng máy tính','Địa chỉ IP','Trung bình','Địa chỉ nào thuộc dải IPv4 dùng riêng?','8.8.8.8','172.32.0.1','192.168.1.10','1.1.1.1','','','C',1,'192.168.0.0/16 là một trong các dải IPv4 dùng riêng.',true],
    ['NET08','Mạng máy tính','Địa chỉ IP','Khó','Chia đều mạng IPv4 /24 thành 8 mạng con. Độ dài tiền tố mới là bao nhiêu?','/25','/26','/27','/28','','','C',1,'Mượn 3 bit để có 2³ = 8 mạng con. Tiền tố mới là 24 + 3 = 27.',true],
    ['MS01','Mạch số','Cổng logic','Dễ','Cổng AND hai đầu vào cho đầu ra bằng 1 khi nào?','Cả hai bằng 0','Chỉ một đầu vào bằng 1','Cả hai bằng 1','Luôn bằng 1','','','C',1,'Tích logic chỉ bằng 1 khi mọi đầu vào đều bằng 1.',true],
    ['MS02','Mạch số','Biểu diễn số','Dễ','Số nhị phân không dấu 1011 tương ứng số thập phân nào?','9','10','11','13','','','C',1,'8 + 2 + 1 = 11.',true],
    ['MS03','Mạch số','Cổng logic','Trung bình','Chọn các cặp đầu vào làm cổng XOR hai đầu vào cho kết quả 1.','00','01','10','11','','','B,C',1,'XOR cho kết quả 1 khi hai đầu vào khác nhau.',true],
    ['MS04','Mạch số','Mạch tuần tự','Trung bình','Cần tối thiểu bao nhiêu flip-flop để mã hóa 5 trạng thái khác nhau?','1','2','3','5','','','C',1,'Hai bit chỉ biểu diễn được 4 trạng thái. Ba bit biểu diễn được 8 trạng thái.',true]
  ]
};
const MODES4={practice:'Luyện tập',mock:'Thi thử',zen:'Focus Zen'};
const PLAN6_=['Tên lộ trình','Buổi','Nội dung','Trang đầu','Trang cuối','Phút','Mục tiêu','Ôn lại','Câu luyện','Môn học','Chủ đề','Mở cho HS','Liên kết HS','Mã lịch','Dấu tệp','Đề cuối','Nội dung đọc','Mã câu luyện'];
const FAST63_=['Mã đề','Mốc sửa','Số phần'];
const WAIT63_=['Biên nhận','Đã nhận lúc','Mã Form','Trạng thái','Cập nhật','Mã đồng bộ','Số phần'];

function str_(v) { return v == null ? '' : String(v).trim(); }

function key_(v) { return str_(v).normalize('NFC').toLowerCase(); }

function check_(b, msg) { if (!b) throw new Error(msg); }

function defaults_() { const c={}; TN.fields.forEach(f=>c[f[0]]=f[2]); return c; }

function bool_(v) {
  if (v === true || ['true','1','có','x','yes'].includes(key_(v))) return true;
  if (v === false || ['false','0','không','no'].includes(key_(v))) return false;
  throw new Error('Cần giá trị TRUE hoặc FALSE.');
}

function modes_(c){return ['practice','mock','zen'].filter(k=>c[k]!==false && (k!=='zen'||c.review===true));}

function profile_(c,reg){
  const out=[];
  if(c.name)out.push({key:'name',label:'Họ và tên',required:true});
  if(c.mssv)out.push({key:'mssv',label:'MSSV',required:true});
  const labels=str_(c.extra).split(/[;\n\r]/).map(str_).filter(Boolean);
  check_(labels.length<=8,'Chỉ thêm tối đa 8 trường khác.');
  const used=new Set(['họ tên','họ và tên','mssv','email']);
  labels.forEach((raw,i)=>{
    const label=raw.replace(/\?$/,'').trim();
    check_(label && label.length<=70 && !used.has(key_(label)) && !/[\x00-\x1f]/.test(label),'Tên trường khác phải riêng biệt, dài 1–70 ký tự và không trùng Họ tên, Email, MSSV.');
    used.add(key_(label));out.push({key:'x'+i,label,required:!raw.endsWith('?')});
  });
  if(reg)out.forEach(f=>f.itemId=String(f.key==='name'?reg[12]:(c.ids||{})[f.key]||''));
  return out;
}

function studentInfo_(c,obj){
  const values={};
  if(typeof obj==='string')obj={name:obj};
  profile_(c).forEach(f=>{
    const v=obj && typeof obj[f.key]==='string'?obj[f.key].trim():'';
    demand_((v || !f.required) && v.length<=120 && !/[\r\n]/.test(v),'Hãy kiểm tra trường '+f.label+'.');
    values[f.key]=v;
  });
  return values;
}

function question_(row) {
  const r=TN.bank.map((_,i)=>str_(row[i]));
  check_(/^[\p{L}\p{N}_-]{1,50}$/u.test(r[0]),'Mã câu cần 1–50 chữ, số, dấu - hoặc _.');
  check_(r[1] && r[4],'Thiếu môn học hoặc nội dung câu hỏi.');
  check_(r.slice(1,4).every(s=>s.length<=120) && r.slice(4,14).every(s=>s.length<=2000),'Nội dung hoặc nhãn quá dài.');
  const level=['Dễ','Trung bình','Khó'].find(x=>key_(x)===key_(r[3]));
  check_(level,'Độ khó cần là Dễ, Trung bình hoặc Khó.'); r[3]=level;
  const options=r.slice(5,11).filter(Boolean);
  check_(options.length>=2 && options.every((v,i)=>r[5+i]===v),'Cần 2–6 phương án liên tiếp từ A.');
  check_(new Set(options.map(key_)).size===options.length,'Có phương án trùng nhau.');
  const keys=r[11].toUpperCase().split(/[\s,;|]+/).filter(Boolean);
  check_(keys.length && new Set(keys).size===keys.length && keys.every(v=>/^[A-F]$/.test(v) && r[5+v.charCodeAt(0)-65]),'Đáp án sai hoặc không có phương án tương ứng. Ví dụ A hoặc A,C.');
  r[11]=keys.sort().join(',');
  check_(/^\d+$/.test(r[12]) && +r[12]>=1 && +r[12]<=100,'Điểm phải là số nguyên từ 1 đến 100.');
  r[12]=+r[12]; r[14]=r[14]==='' ? true : bool_(row[14]);
  return r;
}

function prepare_(rows,existing,first) {
  const ids=new Set(existing.map(r=>key_(r[0]))), good=[], errors=[];
  rows.forEach((row,i)=>{
    if(!row.some(x=>str_(x)!==''))return;
    try {
      check_(row.length===TN.bank.length,'Cần đủ '+TN.bank.length+' cột.');
      const r=question_(row);
      check_(!ids.has(key_(r[0])),'Trùng mã '+r[0]+'.'); ids.add(key_(r[0])); good.push(r);
    } catch(e){errors.push('Dòng '+(i+first)+' · '+e.message);}
  });
  check_(!errors.length,errors.slice(0,6).join('\n')+(errors.length>6?'\nCòn '+(errors.length-6)+' lỗi.':''));
  return good;
}

function mix_(a) {
  const b=a.slice();
  for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}
  return b;
}

function lock_(work) {
  const l=LockService.getScriptLock();
  check_(l.tryLock(25000),'Hệ thống đang bận. Vui lòng đợi vài giây rồi thử lại.');
  try { return work(); } finally { try { SpreadsheetApp.flush(); } finally { l.releaseLock(); } }
}

function tab_(ss,i) {
  const s=ss.getSheetByName(TN.tabs[i]); check_(s,'Thiếu trang '+TN.tabs[i]+'. Hãy kiểm tra lại.');
  const h=headers_(i); check_(JSON.stringify(s.getRange(1,1,1,h.length).getValues()[0])===JSON.stringify(h),'Sai tiêu đề trang '+TN.tabs[i]+'. Khôi phục tên và thứ tự cột.');
  return s;
}

function headers_(i) { return [['Tùy chọn','Giá trị','Hướng dẫn  •  Luyện thi → Tạo Form ngay từ trang Tạo đề'],TN.bank,TN.forms,TN.log][i]; }

function size_(s,end) { const n=s.getMaxRows(); if(n<end)s.insertRowsAfter(n,Math.max(end-n,200)); }

function literal_(v) { return typeof v==='string' && /^[\s]*[=+@'\-]/.test(v) ? "'"+v : v; }

function write_(s,start,rows) {
  if(!rows.length)return;
  size_(s,start+rows.length-1);
  s.getRange(start,1,rows.length,rows[0].length).setValues(rows.map(r=>r.map(literal_)));
}

function rows_(s,n) {const len=s.getLastRow()-1; return len>0?s.getRange(2,1,len,n).getValues():[];}

function bank_(ss){return prepare_(rows_(tab_(ss,1),TN.bank.length),[],2);}

function when_(ss,d) {return d instanceof Date?Utilities.formatDate(d,ss.getSpreadsheetTimeZone(),'dd/MM/yyyy HH:mm:ss'):str_(d);}

function time_(d) {return d instanceof Date?d.getTime():0;}

function viewForms_(ss) {
  return [...index62_(ss).values()].map(x=>x.r).sort((a,b)=>time_(b[0])-time_(a[0])).map(r=>({
    archived:!r[0],at:when_(ss,r[0])||('Mã …'+str_(r[8]).slice(-8)),title:str_(r[1]),n:Number(r[2])||0,max:Number(r[3])||0,student:str_(r[4]),edit:str_(r[5]),native:str_(r[14]),status:str_(r[6]),note:str_(r[7]),id:str_(r[8]),mode:str_(r[13])
  }));
}

function answerLine_(text,values,score,max){
  return text+'\n'+(values.length?'Đã chọn · '+values.join('  |  '):'Bỏ trống')+'\n'+score+' / '+max+' điểm';
}

function makeLog_(reg,stamp,id,score,info,mode,ok,wrong,blank,lines){
  const cfg=JSON.parse(reg[9]),extra=profile_(cfg).filter(f=>f.key[0]==='x'&&info[f.key]).map(f=>f.label+' · '+info[f.key]).join('\n');
  return [stamp,score,reg[8],digest_(String(reg[8])+'|'+id),info.name||'',info.email||'',info.mssv||'',extra,reg[1],mode,ok,wrong,blank,...lines];
}

function prepareColumns_(s,n){
  const old=s.getLastColumn(),want=TN.log.length+n,limit=s.getMaxColumns();
  if(old>=want)return;
  if(limit<want)s.insertColumnsAfter(limit,want-limit);
  const header=s.getRange(1,old+1,1,want-old);
  header.setValues([Array.from({length:want-old},(_,i)=>'Câu '+(old-TN.log.length+i+1))]);
  header.setBackground('#355e7f').setFontWeight('bold').setFontColor('#ffffff');
  if(header.setHorizontalAlignment)header.setHorizontalAlignment('center').setVerticalAlignment('middle');
  s.setColumnWidths(old+1,want-old,370);
}

function putLog_(s,start,items,reg){
  if(!items.length)return;
  size_(s,start+items.length-1);
  const cols=items[0].length;
  prepareColumns_(s,cols-TN.log.length);
  s.getRange(start,5,items.length,6).setNumberFormat('@');
  if(cols>TN.log.length)s.getRange(start,TN.log.length+1,items.length,cols-TN.log.length).setNumberFormat('@');
  write_(s,start,items);
  s.getRange(start,1,items.length,1).setNumberFormat('dd/MM/yyyy HH:mm:ss');
  s.getRange(start,2,items.length,1).setNumberFormat('0" / '+Number(reg[3])+'"');
  s.getRange(start,1,items.length,cols).setWrap(true).setVerticalAlignment('middle');
  s.setRowHeights(start,items.length,114);
}

function saveResults_(ss,reg,items,through){
  return lock_(()=>{
    const live=index62_(ss).get(reg[8]);
    if(!live||live.r[6]!=='Đã tạo')return 0;
    if(items.length){
      const skip=skipped62_(ss);
      items=items.filter(r=>!skip.has(str_(r[3])));
    }
    const s=tab_(ss,3),last=s.getLastRow();
    const old=items.length && last>1?s.getRange(2,4,last-1,7).getValues():[];
    const seen=new Map(old.map((r,i)=>[r[0],{line:i+2,title:r[5],mode:r[6]}]));
    const fresh=[];
    for(const row of items){
      const prior=seen.get(row[3]);
      if(!prior){fresh.push(row);seen.set(row[3],{title:true});continue;}
      if(prior.line && !prior.title){
        row[9]='Lượt cũ';
        const saved=s.getRange(prior.line,1,1,6).getValues()[0];
        for(let i=0;i<6;i++)row[i]=saved[i];
        putLog_(s,prior.line,[row],reg);
      }else if(prior.line && prior.mode==='Google Form' && row[9]!=='Google Form'){
        putLog_(s,prior.line,[row],reg);
      }
    }
    putLog_(s,last+1,fresh,reg);
    if(through){
      const f=live.sheet,cur=live;
      if(time_(cur.r[11])<time_(through))f.getRange(cur.line,12).setValue(through);
    }
    return fresh.length;
  });
}

function triggerBook_(){return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('TN_FILE'));}

function nonce_(){return Utilities.getUuid().replace(/-/g,'').toLowerCase();}

function webMode_(c){return !c.email && !c.once;}

function baseWeb_(){
  const url=str_(PropertiesService.getScriptProperties().getProperty('TN_WEB'));
  check_(url && /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url),'Hãy lưu đường dẫn /exec vào thuộc tính tập lệnh TN_WEB rồi chọn Luyện thi → Kết nối Web App trong Sheets.');
  return url;
}

function validDe_(s){return typeof s==='string' && /^[a-f0-9]{32}$/.test(s);}

function doGet(e){
  const id=e && e.parameter && e.parameter.de;
  let boot='null';
  if(validDe_(id)){
    const info=thongTinDe(id);
    if(!info.error)boot=JSON.stringify(info).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
  }
  const html=HtmlService.createHtmlOutputFromFile('Thi').getContent().replace('__TN_DE__',validDe_(id)?id:'').replace('__TN_LEARN__',validDe_(e?.parameter?.lo)?e.parameter.lo:'').replace('/*BOOT63*/null',()=>boot);
  return HtmlService.createHtmlOutput(html).setTitle('CÔNG CỤ LUYỆN THI TRẮC NGHIỆM').addMetaTag('viewport','width=device-width, initial-scale=1');
}

function digest_(s){
  return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,s,Utilities.Charset.UTF_8));
}

function demand_(condition,msg){
  if(!condition){const e=new Error(msg);e.showTN=true;throw e;}
}

function studentCall_(fn){
  try {return fn();}
  catch(e){
    if(e.showTN)return {error:e.message};
    console.error('Luyện thi Web: '+e.message+' '+e.stack);
    return {error:'Chưa kết nối được với đề thi. Hãy thử lại hoặc báo cho giáo viên kiểm tra Form.'};
  }
}

function registry4_(id){
  const missing='Đường dẫn chưa đúng hoặc đề đã ngừng nhận bài. Hãy liên hệ giáo viên.';
  demand_(validDe_(id),missing);
  const ss=triggerBook_(), url=PropertiesService.getScriptProperties().getProperty('TN_WEB')+'?de='+id;
  const reg=[...index62_(ss).values()].map(x=>x.r).find(r=>r[6]==='Đã tạo' && r[4]===url && r[8]);
  demand_(reg,missing);
  const c=Object.assign(defaults_(),JSON.parse(reg[9]));
  return {ss,reg,c,missing};
}

function thongTinDe(id){
  return studentCall_(()=>{
    const {reg,c}=registry4_(id);
    const base={title:str_(reg[1]),n:Number(reg[2]),max:Number(reg[3])};
    if(!webMode_(c)){
      demand_(/^https:\/\/docs\.google\.com\/forms\//.test(reg[14]),'Hãy xin đường dẫn Google Form từ giáo viên.');
      return Object.assign(base,{native:reg[14]});
    }
    return Object.assign(base,{fields:profile_(c),modes:modes_(c),minutes:c.minutes,review:!!c.review});
  });
}

function exam_(id,force){
  const {ss,reg,c,missing}=registry4_(id);
  demand_(webMode_(c),missing);
  const form=FormApp.openById(reg[8]);
  demand_(form.isQuiz() && form.isAcceptingResponses() && (!form.supportsAdvancedResponderPermissions()||form.isPublished()),missing);
  demand_(!form.collectsEmail() && !form.hasLimitOneResponsePerUser(),'Đề đã thay đổi điều kiện đăng nhập. Hãy xin lại đường dẫn từ giáo viên.');
  const cached=!force&&Utilities.gzip&&read63_(ss,id,reg);
  if(cached){
    demand_(form.getItems().length===cached.qs.length+profile_(c,reg).length,'Đề đã thay đổi, hãy báo giáo viên cập nhật đề Web.');
    return {form,ss,reg,c,qs:cached.qs,fields:profile_(c,reg),version:cached.version,fast:true};
  }
  const changed='Cấu trúc hoặc thang điểm trong Form đã thay đổi. Hãy báo giáo viên kiểm tra đề.';
  const qs=[];
  const fields=profile_(c,reg);
  for(const item of form.getItems()){
    const kind=String(item.getType()), qid=String(item.getId());
    if(kind==='TEXT'){
      const f=fields.find(f=>f.itemId===qid);
      demand_(f,changed);f.item=item.asTextItem();continue;
    }
    const multi=kind==='CHECKBOX';
    demand_(multi || kind==='MULTIPLE_CHOICE',changed);
    const q=multi?item.asCheckboxItem():item.asMultipleChoiceItem(), opts=q.getChoices();
    const values=opts.map(x=>x.getValue()), keys=opts.filter(x=>x.isCorrectAnswer()).map(x=>x.getValue());
    demand_(values.length>=2 && new Set(values).size===values.length && keys.length && (multi||keys.length===1),changed);
    qs.push({id:qid,text:q.getTitle(),multi,pts:q.getPoints(),required:q.isRequired(),values,keys,q});
  }
  demand_(fields.every(f=>f.item) && qs.length && qs.length===Number(reg[2]) && qs.reduce((n,q)=>n+q.pts,0)===Number(reg[3]),changed);
  const version=version63_(reg,qs);
  return {c,reg,ss,form,qs,fields,version};
}

function shuffleAgain_(a,previous){
  const result=mix_(a);
  if(result.length>1 && Array.isArray(previous) && result.every((x,i)=>x===previous[i])){
    const j=1+Math.floor(Math.random()*(result.length-1));
    [result[0],result[j]]=[result[j],result[0]];
  }
  return result;
}

function batDau(id,before,mode,who){
  return studentCall_(()=>{
    const {form,qs,c,reg,version}=exam_(id), ticket=nonce_();
    mode=mode||'practice';
    demand_(modes_(c).includes(mode),'Chế độ này không được mở cho đề hiện tại.');
    const info=studentInfo_(c,who);
    const prev=Array.isArray(before) && before.length<=100?before.filter(x=>x && typeof x.id==='string'):[];
    const questions=qs.map(x=>{
      const old=prev.find(o=>o.id===x.id);
      return {id:x.id,text:x.text,pts:x.pts,multi:x.multi,required:x.required,options:c.answers?shuffleAgain_(x.values,old && old.options):x.values};
    });
    const order=c.shuffle?shuffleAgain_(questions.map(x=>x.id),prev.map(o=>o.id)):questions.map(x=>x.id);
    const started=Date.now(),deadline=mode==='mock'?started+Number(c.minutes)*60000:0;
    const indices=order.map(k=>{
      const x=qs.find(x=>x.id===k);
      return questions.find(v=>v.id===k).options.map(v=>x.values.indexOf(v));
    });
    const session={id,version,mode,started,deadline,order,indices,person:digest_(JSON.stringify(info)),fixed:{}};
    CacheService.getScriptCache().put('take:'+ticket,JSON.stringify(session),21600);
    return {title:str_(form.getTitle())||str_(reg[1]),desc:form.getDescription()||'',identified:!!profile_(c).length,
      max:Number(reg[3]),ticket,mode,time:deadline?deadline-started:0,questions:order.map(k=>questions.find(x=>x.id===k))};
  });
}

function readTake_(id,ticket){
  const msg='Lượt làm đã hết hạn. Hãy mở lại đề.';
  demand_(validDe_(id) && validDe_(ticket),msg);
  const data=JSON.parse(CacheService.getScriptCache().get('take:'+ticket)||'null');
  demand_(data && data.id===id,msg);
  return data;
}

function keepTake_(ticket,obj){
  CacheService.getScriptCache().put('take:'+ticket,JSON.stringify(obj),21600);
}

function luuNhapThi(id,ticket,seq,picks){
  return studentCall_(()=>cacheLock63_(()=>{
    const s=readTake_(id,ticket);
    if(s.mode!=='mock'||s.pending||s.done||Date.now()>s.deadline||!Number.isSafeInteger(seq)||seq<=(s.seq||0))return {saved:false};
    demand_(Array.isArray(picks)&&picks.length===s.order.length && picks.every((a,i)=>Array.isArray(a)&&a.length<=s.indices[i].length && a.every(j=>Number.isInteger(j)&&j>=0&&j<s.indices[i].length)),'Bản nháp không hợp lệ.');
    s.seq=seq;s.draft=picks;keepTake_(ticket,s);
    return {saved:true};
  }));
}

function kiemTraZen(id,ticket,qid,values){
  return studentCall_(()=>{
    const s=readTake_(id,ticket),msg='Không thể kiểm tra câu này.';
    demand_(s.mode==='zen'&&!s.done&&!s.pending&&s.order.includes(qid),msg);
    const ex=zenExam63_(id,s),x=ex.qs.find(x=>x.id===qid);
    demand_(x && s.version===ex.version && ex.c.review===true,msg);
    demand_(Array.isArray(values) && values.length && values.length<=x.values.length && (x.multi||values.length===1) && new Set(values).size===values.length && values.every(v=>x.values.includes(v)),msg);
    const hash=digest_(JSON.stringify(values.slice().sort()));
    const ok=values.length===x.keys.length && x.keys.every(k=>values.includes(k));
    const why=feedback63_(x,ok);
    return cacheLock63_(()=>{
      const now=readTake_(id,ticket);
      demand_(!now.pending && !now.done && (!now.fixed[qid]||now.fixed[qid]===hash),msg);
      now.fixed[qid]=hash;keepTake_(ticket,now);
      return {ok,keys:x.keys,why};
    });
  });
}

function grade_(ex,answers,info,timed,session){
  const {qs,form,reg,c}=ex, bad='Bài làm chưa hợp lệ. Hãy kiểm tra lại các lựa chọn.';
  demand_(Array.isArray(answers) && answers.length===qs.length,bad);
  const resp=ex.fast?null:form.createResponse();
  if(resp)ex.fields.forEach(f=>{if(info[f.key])resp.withItemResponse(f.item.createResponse(info[f.key]));});
  const lines=[];
  let score=0,right=0,blank=0;
  const details=[];
  for(const x of qs){
    const a=answers.find(v=>v && v.id===x.id), vals=a && a.values;
    demand_(Array.isArray(vals) && vals.length<=x.values.length && new Set(vals).size===vals.length && vals.every(v=>x.values.includes(v)) && (x.multi||vals.length<=1),bad);
    if(session.order)demand_(answers[session.order.indexOf(x.id)]===a,bad);
    if(session.fixed && session.fixed[x.id])demand_(session.fixed[x.id]===digest_(JSON.stringify(vals.slice().sort())),'Không thể đổi phương án sau khi kiểm tra.');
    demand_(timed||!x.required||vals.length,'Bạn còn câu bắt buộc chưa trả lời.');
    if(vals.length){if(resp)resp.withItemResponse(x.q.createResponse(x.multi?vals:vals[0]));}
    else blank++;
    const ok=vals.length===x.keys.length && x.keys.every(v=>vals.includes(v));
    if(ok){right++;score+=x.pts;}
    lines.push({id:x.id,text:answerLine_(x.text,vals,ok?x.pts:0,x.pts)});
    if(c.review===true){
      const why=feedback63_(x,ok);
      details.push({id:x.id,ok,keys:x.keys,why});
    }
  }
  const total=qs.length;
  return {resp,lines:answers.map(a=>lines.find(l=>l.id===a.id).text),result:{score,max:Number(reg[3]),right,wrong:total-right-blank,blank,pct:Math.round(right*1000/total)/10,details,thanks:c.thanks||''}};
}

function nopBai(id,ticket,answers,who){
  return studentCall_(()=>{
    const received=Date.now(),s=readTake_(id,ticket),ex=exam_(id);
    demand_(s.version===ex.version,'Đề đã thay đổi. Hãy mở lại đề.');
    const info=studentInfo_(ex.c,who);
    demand_(!s.person || s.person===digest_(JSON.stringify(info)),'Thông tin học sinh không khớp với lượt làm.');
    const timed=s.mode==='mock' && received>=s.deadline-1200;
    const late=s.mode==='mock' && received>s.deadline+30000;
    const payload=digest_(JSON.stringify([answers,info]));
    demand_(!s.done || s.done===payload,'Lượt làm đã được nộp.');
    const fallback=s.done?!!s.fallback:late;
    if(fallback){
      const draft=s.draft || s.order.map(()=>[]);
      answers=s.order.map((qid,i)=>{
        const x=ex.qs.find(x=>x.id===qid);
        return {id:qid,values:draft[i].map(j=>x.values[s.indices[i][j]])};
      });
    }
    const {resp,result,lines}=grade_(ex,answers,info,timed,s);
    if(fallback)result.thanks='Nhận bài sau hạn. Đã chấm theo bản nháp gần nhất trước khi hết giờ.';
    if(ex.fast){
      s.fallback=fallback;
      enqueue63_(ex,answers,info,timed,s,ticket,payload,result,lines,received);
      result.queued=true;return result;
    }
    const shouldSend=lock_(()=>{
      const now=readTake_(id,ticket);
      if(now.done){
        demand_(now.done===payload,'Lượt làm đã được nộp.');
        return false;
      }
      demand_(!now.pending,'Đang xử lý bài nộp này. Hãy đợi vài giây.');
      demand_(JSON.stringify(now.fixed)===JSON.stringify(s.fixed),'Vừa kiểm tra một câu. Hãy nộp lại.');
      now.pending=true;keepTake_(ticket,now);return true;
    });
    if(!shouldSend)return result;
    let sent;
    try{sent=resp.submit();}catch(e){keepTake_(ticket,s);throw e;}
    s.done=payload;s.fallback=fallback;keepTake_(ticket,s);
    try{
      const stamp=sent.getTimestamp()||new Date(),rid=sent.getId();
      check_(rid,'Thiếu mã phản hồi.');
      const label=(MODES4[s.mode]||'Luyện tập')+(timed?' · Hết giờ':'');
      const row=makeLog_(ex.reg,stamp,rid,result.score,info,label,result.right,result.wrong,result.blank,lines);
      saveResults_(ex.ss,ex.reg,[row],null);
    }catch(e){console.warn('Đã nộp Form, chờ đồng bộ nhật ký. '+e.message);}
    return result;
  });
}

function planSheet6_(ss,create){
 let s=ss.getSheetByName('Lộ trình');
 if(!s&&create){
  s=ss.insertSheet('Lộ trình');
  const h=s.getRange(1,1,1,PLAN6_.length);
  h.setValues([PLAN6_]).setBackground('#0c5e4b').setFontColor('#ffffff').setFontWeight('bold');
  s.setFrozenRows(1);s.setFrozenColumns(2);
  [235,56,295,85,95,70,365,195,90,170,245,100,235,140,105,185].forEach((w,i)=>s.setColumnWidth(i+1,w));
  s.setRowHeight(1,36);s.hideColumns(14,2);s.hideColumns(17,2);
 }
 if(s)check_(JSON.stringify(s.getRange(1,1,1,PLAN6_.length).getValues()[0])===JSON.stringify(PLAN6_),'Trang Lộ trình có cấu trúc khác. Giữ bản cũ với tên khác để tạo trang Lộ trình mới.');
 return s;
}

function allPlans6_(ss){
 const s=planSheet6_(ss,false);
 if(!s)return [];
 const plans=new Map();
 rows_(s,PLAN6_.length).forEach((r,i)=>{
   if(!validDe_(r[13]))return;
   const id=r[13];
   if(!plans.has(id))plans.set(id,{id,lessons:[]});
   const p=plans.get(id);
   if(+r[1]===1)Object.assign(p,{title:str_(r[0]),subject:str_(r[9]),enabled:r[11]===true,url:str_(r[12]),finger:str_(r[14]),exam:str_(r[15]),line:i+2});
   p.lessons.push({n:+r[1],title:str_(r[2]),from:+r[3],to:+r[4],min:+r[5],goal:str_(r[6]),review:str_(r[7]),count:+r[8],topic:str_(r[10]),body:str_(r[16]),ids:str_(r[17]).split(",").filter(Boolean)});
 });
 return Array.from(plans.values()).filter(p=>p.line).map(p=>{p.lessons.sort((a,b)=>a.n-b.n);return p}).reverse();
}

function planLink6_(id){return baseWeb_()+'?lo='+id}

function readShared6_(id){
 const msg='Liên kết chưa đúng hoặc giáo viên chưa mở lộ trình.';
 demand_(validDe_(id),msg);
 const ss=triggerBook_(),p=allPlans6_(ss).find(p=>p.id===id&&p.enabled&&p.url===planLink6_(id));
 demand_(p,msg);
 return {p,ss};
}

function xemLoTrinh(id){
 return studentCall_(()=>{
  const {p,ss}=readShared6_(id);
  const exam=p.exam&&p.exam.indexOf(baseWeb_()+'?de=')===0&&viewForms_(ss).some(r=>r.student===p.exam&&r.status==='Đã tạo')?p.exam:'';
  return {id,title:p.title,subject:p.subject,lessons:p.lessons.map(({ids,...rest})=>rest),finger:p.finger,exam};
 });
}

function layCauHoc(id,n){
 return studentCall_(()=>{
  const {p,ss}=readShared6_(id),l=p.lessons.find(x=>x.n===n);
  demand_(l&&l.count>0&&l.count<=30&&p.subject,'Buổi này chưa gắn bộ câu hỏi.');
  const chosen=mix_(bank_(ss).filter(r=>r[14]&&(!l.ids.length||l.ids.includes(r[0]))&&key_(r[1])===key_(p.subject)&&(!l.topic||key_(r[2])===key_(l.topic)))).slice(0,l.count);
  demand_(chosen.length,'Chưa có câu đang dùng cho nội dung này.');
  const ticket=nonce_(),batch=[],questions=chosen.map(r=>{
    const ops=mix_(r.slice(5,11).map((v,i)=>[v,r[11].includes('ABCDEF'[i])]).filter(x=>x[0]));
    batch.push([r[0],digest_(JSON.stringify(r)),ops.map((x,i)=>x[1]?i:-1).filter(i=>i>=0)]);
    return {q:r[4],opts:ops.map(x=>x[0]),multi:r[11].includes(',')};
  });
  CacheService.getScriptCache().put('learn:'+ticket,JSON.stringify({id,batch}),3600);
  return {ticket,questions};
 });
}

function chamCauHoc(id,ticket,a){
 return studentCall_(()=>{
  const err='Lượt luyện đã hết hạn hoặc câu hỏi đã đổi. Hãy luyện lại.';
  demand_(validDe_(ticket)&&Array.isArray(a)&&a.length<=30,err);
  const data=JSON.parse(CacheService.getScriptCache().get('learn:'+ticket)||'null');
  demand_(data&&data.id===id&&data.batch.length===a.length,err);
  const {ss}=readShared6_(id),bank=new Map(bank_(ss).map(r=>[r[0],r]));
  return {results:data.batch.map(([k,hash,correct],i)=>{
   const row=bank.get(k);
   demand_(row&&digest_(JSON.stringify(row))===hash&&Array.isArray(a[i])&&a[i].length<=6,err);
   return {correct,ok:JSON.stringify(correct)===JSON.stringify(a[i]),why:row[13]};
  })};
 });
}

function boDocPDF6(){
 const html=HtmlService.createHtmlOutputFromFile('PdfEngine').getContent();
 return Array.from(html.matchAll(/<pre>([\s\S]*?)<\/pre>/g),m=>m[1].replace(/\s+/g,''));
}

function internal62_(ss,kind,make){
  const catalog=kind==='defs',name=catalog?'_LuyenThi_DanhMuc':'_LuyenThi_BoQua';
  const h=catalog?TN.forms:['Khóa bài đã bỏ khỏi nhật ký'];
  let s=ss.getSheetByName(name);
  if(!s&&make){
    s=ss.insertSheet(name);
    s.getRange(1,1,1,h.length).setValues([h]);
    s.setFrozenRows(1);s.hideSheet();
  }
  if(s)check_(JSON.stringify(s.getRange(1,1,1,h.length).getValues()[0])===JSON.stringify(h),'Sai cấu trúc trang kỹ thuật '+name+'.');
  return s;
}

function sources62_(ss){
  const main=tab_(ss,2),other=internal62_(ss,'defs',false);
  return [main,other].filter(Boolean).flatMap((sheet,t)=>rows_(sheet,TN.forms.length).map((r,i)=>({sheet,t,line:i+2,r})));
}

function index62_(ss){
  const map=new Map();
  for(const x of sources62_(ss))if(x.r[8]&&!map.has(x.r[8]))map.set(x.r[8],x);
  return map;
}

function skipped62_(ss){
  const s=internal62_(ss,'skip',false);
  return new Set(s?rows_(s,1).map(r=>str_(r[0])).filter(Boolean):[]);
}

function sheet63_(ss,queue,create){
  const n=queue?'_LuyenThi_ChoDongBo':'_LuyenThi_DeNhanh', h=queue?WAIT63_:FAST63_;
  let sh=ss.getSheetByName(n);
  if(!sh && create){
    sh=ss.insertSheet(n);sh.hideSheet();sh.getRange(1,1,1,h.length).setValues([h]);
  }
  if(sh)check_(JSON.stringify(sh.getRange(1,1,1,h.length).getValues()[0])===JSON.stringify(h),'Cần kiểm tra trang '+n+'.');
  return sh;
}

function pack63_(data){
  return Utilities.base64Encode(Utilities.gzip(Utilities.newBlob(JSON.stringify(data),'application/json')).getBytes());
}

function unpack63_(encoded){
  return JSON.parse(Utilities.ungzip(Utilities.newBlob(Utilities.base64Decode(encoded),'application/x-gzip')).getDataAsString('UTF-8'));
}

function store63_(sh,line,head,packed){
  const pieces=packed.match(/.{1,39000}/g);
  const row=[...head,pieces.length,...pieces.map(v=>'~'+v)];
  size_(sh,line);
  if(sh.getMaxColumns()<row.length)sh.insertColumnsAfter(sh.getMaxColumns(),row.length-sh.getMaxColumns());
  sh.getRange(line,1,1,row.length).setValues([row]);
}

function pieces63_(sh,line,col,n){
  check_(n>=1 && n<=sh.getMaxColumns()-col+1,'Dữ liệu chưa đủ.');
  return sh.getRange(line,col,1,n).getValues()[0].map(x=>String(x).replace(/^~/,'')).join('');
}

function version63_(reg,qs){
  return digest_(JSON.stringify([reg[8],reg[9],qs.map(x=>[x.id,x.text,x.multi,x.pts,x.required,x.values,x.keys])]));
}

function cache63_(id,blob){
  try{if(blob.length<99000)CacheService.getScriptCache().put('exam63:'+id,blob,7200);}catch(e){}
}

function read63_(ss,id,reg){
  try{
    let blob=CacheService.getScriptCache().get('exam63:'+id);
    if(!blob){
      const sh=sheet63_(ss,false,false);
      if(!sh)return null;
      const all=rows_(sh,3),i=all.findIndex(r=>r[0]===id);
      if(i<0)return null;
      blob=pieces63_(sh,i+2,4,all[i][2]);
    }
    const data=unpack63_(blob);
    if(data.formId!==reg[8]||data.config!==reg[9]||data.qs.length!==Number(reg[2])||
        data.qs.reduce((a,x)=>a+x.pts,0)!==Number(reg[3])||version63_(reg,data.qs)!==data.version)return null;
    cache63_(id,blob);return data;
  }catch(e){console.warn('Đọc lại bản gốc của đề. '+e.message);return null;}
}

function feedback63_(x,ok){
  if('yes' in x)return (ok?x.yes:x.no)||'';
  const f=ok?x.q.getFeedbackForCorrect():x.q.getFeedbackForIncorrect();
  return f?f.getText()||'':'';
}

function zenExam63_(id,s){
  try{
    const blob=CacheService.getScriptCache().get('exam63:'+id);
    if(blob){
      const d=unpack63_(blob);
      if(d.version===s.version)return {qs:d.qs,version:d.version,c:JSON.parse(d.config)};
    }
  }catch(e){}
  return exam_(id);
}

function cacheLock63_(work){
  const l=LockService.getScriptLock();
  check_(l.tryLock(10000),'Hệ thống đang bận, hãy thử lại.');
  try{return work();}finally{l.releaseLock();}
}

function receipt63_(ticket){return 'R'+digest_('63|'+ticket);}

function enqueue63_(ex,answers,info,timed,s,ticket,payload,result,lines,received){
  const key=receipt63_(ticket);
  const list=ex.fields.filter(f=>info[f.key]).map(f=>[f.itemId,'t',info[f.key]]);
  const byId=new Map(ex.qs.map(x=>[x.id,x]));
  answers.forEach(a=>{
    const q=byId.get(a.id);
    if(a.values.length)list.push([q.id,q.multi?'m':'s',q.multi?a.values:a.values[0]]);
  });
  const mode=(MODES4[s.mode]||'Luyện tập')+(timed?' · Hết giờ':'');
  const packed=pack63_({payload,mode,info,list,lines,score:result.score,right:result.right,wrong:result.wrong,blank:result.blank});
  lock_(()=>{
    const now=readTake_(s.id,ticket);
    if(now.done){demand_(now.done===payload,'Lượt làm đã được nộp.');return;}
    demand_(!now.pending&&JSON.stringify(s.fixed)===JSON.stringify(now.fixed),'Bài vừa được cập nhật. Hãy nộp lại.');
    if(s.mode==='mock')demand_(s.seq===now.seq,'Đã nhận bản nháp mới. Hãy nộp lại.');
    const latest=index62_(ex.ss).get(ex.reg[8])?.r;
    demand_(latest&&latest[6]==='Đã tạo'&&latest[4]===ex.reg[4]&&latest[9]===ex.reg[9],'Đề đã thay đổi hoặc ngừng nhận bài.');
    const sh=sheet63_(ex.ss,true,true),rows=rows_(sh,7),i=rows.findIndex(r=>r[0]===key);
    if(i<0){
      store63_(sh,sh.getLastRow()+1,[key,new Date(received),ex.reg[8],'Chờ',new Date(),''],packed);
      SpreadsheetApp.flush();
    }else{
      const saved=unpack63_(pieces63_(sh,i+2,8,rows[i][6]));
      demand_(saved.payload===payload,'Lượt làm đã được nộp.');
    }
    now.done=payload;now.fallback=s.fallback;now.queued=true;keepTake_(ticket,now);
  });
}

function change63_(ss,key,fn){
  return lock_(()=>{
    const sh=sheet63_(ss,true,false);if(!sh)return null;
    const all=rows_(sh,7),i=all.findIndex(r=>r[0]===key);
    if(i<0)return null;
    const r=all[i],line=i+2;
    const mark=(state,rid)=>sh.getRange(line,4,1,3).setValues([[state,new Date(),rid||'']]);
    return fn(sh,line,r,mark);
  });
}

function buildResponse63_(form,list){
  const response=form.createResponse();
  for(const [id,kind,value] of list){
    const it=form.getItemById(Number(id));
    const q=kind==='t'?it.asTextItem():kind==='m'?it.asCheckboxItem():it.asMultipleChoiceItem();
    response.withItemResponse(q.createResponse(value));
  }
  return response;
}

function flushOne63_(ss,key){
  const job=change63_(ss,key,(sh,line,r,mark)=>{
    const state=r[3],stale=Date.now()-time_(r[4])>480000;
    if(state!=='Chờ'&&state!=='Đã gửi'&&!stale)return null;
    const uncertain=state==='Đang gửi'||state==='Cần đối chiếu';
    const body=unpack63_(pieces63_(sh,line,8,r[6]));
    mark(uncertain?'Cần đối chiếu':r[5]?'Ghi nhật ký':'Đang chuẩn bị',r[5]);
    return {body,stamp:r[1],fid:r[2],rid:r[5],uncertain};
  });
  if(!job)return false;
  const {body:d,fid,stamp}=job;
  let rid=job.rid,uncertain=job.uncertain;
  const reg=index62_(ss).get(fid)?.r;
  if(!reg||reg[6]!=='Đã tạo')return false;
  if(!rid&&!uncertain){
    try{
      const form=FormApp.openById(fid);
      check_(form.isQuiz()&&form.isAcceptingResponses()&&!form.collectsEmail()&&!form.hasLimitOneResponsePerUser()&&(!form.supportsAdvancedResponderPermissions()||form.isPublished()),'Form đã đổi điều kiện nhận bài.');
      const resp=buildResponse63_(form,d.list);
      const ok=change63_(ss,key,(sh,line,r,mark)=>{if(r[3]!=='Đang chuẩn bị')return false;mark('Đang gửi');return true;});
      if(!ok)return false;
      uncertain=true;
      const sent=resp.submit();rid=sent.getId();
      check_(rid,'Thiếu mã phản hồi Forms.');
      change63_(ss,key,(sh,line,r,mark)=>mark('Đã gửi',rid));
      uncertain=false;
    }catch(e){
      // Không gửi lại khi Forms có thể đã nhận. Giữ bài trong nhật ký ngay cả khi Form đóng.
      console.warn('Đã lưu Web App, cần đối chiếu Forms. '+e.message);
    }
  }
  const label=d.mode+(rid?'':uncertain?' · Kiểm tra Forms':' · Chỉ lưu Sheet');
  const row=makeLog_(reg,stamp,rid||key,d.score,d.info,label,d.right,d.wrong,d.blank,d.lines);
  saveResults_(ss,reg,[row],null);
  change63_(ss,key,(sh,line)=>sh.deleteRows(line,1));
  return rid?true:'sheet';
}

function hoanTat63(id,ticket){
  return studentCall_(()=>{
    const s=readTake_(id,ticket);
    demand_(s.done&&s.queued,'Chưa có bài đã nộp.');
    const key=receipt63_(ticket);
    return {saved:flushOne63_(triggerBook_(),key)};
  });
}
