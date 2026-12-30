/**
 * CÔNG CỤ LUYỆN THI TRẮC NGHIỆM v6.5 • dự án liên kết với Google Sheets. Chạy caiDat một lần.
 * Không triển khai giao diện quản trị dưới dạng web app công khai.
 */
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
function str_(v) { return v == null ? '' : String(v).trim(); }
function key_(v) { return str_(v).normalize('NFC').toLowerCase(); }
function check_(b, msg) { if (!b) throw new Error(msg); }
function defaults_() { const c={}; TN.fields.forEach(f=>c[f[0]]=f[2]); return c; }
function bool_(v) {
  if (v === true || ['true','1','có','x','yes'].includes(key_(v))) return true;
  if (v === false || ['false','0','không','no'].includes(key_(v))) return false;
  throw new Error('Cần giá trị TRUE hoặc FALSE.');
}
function config_(obj) {
  const c={};
  TN.fields.forEach(([k,label,def])=>{
    let v=obj[k]===undefined?def:obj[k];
    if(typeof def==='boolean') v=bool_(v);
    else if(k==='minutes'){
      check_(/^\d+$/.test(str_(v)) && Number(v)>0 && Number(v)<=180,'Thời gian thi từ 1 đến 180 phút.');v=Number(v);
    }else if(k==='count'){
      check_(/^\d+$/.test(str_(v)) && Number(v)<=100,'Số câu phải là số nguyên từ 0 đến 100.');
      v=Number(v);
    } else {
      v=str_(v); check_(v.length<=(k==='title'?180:1500),label+' quá dài.');
    }
    c[k]=v;
  });
  check_(c.title,'Hãy nhập tên đề.'); if(c.shuffle)c.number=false;
  profile_(c);
  check_(!webMode_(c)||modes_(c).length,'Chọn ít nhất một chế độ. Focus Zen cần bật xem đáp án.');
  return c;
}
const MODES4={practice:'Luyện tập',mock:'Thi thử',zen:'Focus Zen'};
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
function eligible_(rows,c) {
  return rows.filter(r=>r[14] && [c.subject,c.topic,c.level].every((v,i)=>!v||key_(v)===key_(r[i+1])));
}
function pick_(rows,c) {
  let a=eligible_(rows,c), n=c.count||a.length;
  check_(a.length,'Không có câu đang dùng phù hợp. Hãy đổi bộ lọc.');
  check_(n<=a.length,'Chỉ có '+a.length+' câu phù hợp. Hãy giảm số câu hoặc đổi bộ lọc.');
  check_(n<=100,'Mỗi đề tối đa 100 câu. Hãy thu hẹp lựa chọn.');
  return (c.random?mix_(a):a).slice(0,n);
}
function choices_(row,shuffle) {
  const a=row.slice(5,11).map((text,i)=>({text,correct:row[11].split(',').includes('ABCDEF'[i])})).filter(o=>o.text);
  return shuffle?mix_(a):a;
}
// === SHEETS ===
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Luyện thi')
    .addItem('Bảng điều khiển','moBangDieuKhien')
    .addItem('Tạo Form ngay từ trang Tạo đề','taoNhanh')
    .addSeparator().addItem('Ngân hàng câu hỏi · Nhập / xuất','moNganHang')
    .addItem('Sổ tay · Lộ trình PDF','moLoTrinh')
    .addSeparator().addItem('Nhật ký tạo Form','moNhatKy').addItem('Nhật ký nộp bài','moBaiNop')
    .addItem('Cập nhật đề Web sau khi sửa Form','capNhatDeNhanh')
    .addSeparator().addItem('Định dạng lại các trang','dinhDangOnThi64')
    .addItem('Dọn dẹp dữ liệu','moDonDep')
    .addSeparator().addItem('Kết nối Web App','nangCapWebApp')
    .addItem('Cài đặt / kiểm tra cấu trúc','caiDat').addToUi();
}
function lock_(work) {
  const l=LockService.getScriptLock();
  check_(l.tryLock(25000),'Hệ thống đang bận. Vui lòng đợi vài giây rồi thử lại.');
  try { return work(); } finally { try { SpreadsheetApp.flush(); } finally { l.releaseLock(); } }
}
function here_() {
  SpreadsheetApp.getUi();
  const s=SpreadsheetApp.getActiveSpreadsheet();
  check_(s && s.getId()===PropertiesService.getScriptProperties().getProperty('TN_FILE'),'Vui lòng chạy caiDat trong bảng tính này trước.');
  return s;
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
function putBank_(s,start,rows) {
  if(!rows.length)return;
  size_(s,start+rows.length-1);
  s.getRange(start,1,rows.length,12).setNumberFormat('@');
  s.getRange(start,14,rows.length,1).setNumberFormat('@');
  s.getRange(start,15,rows.length,1).setDataValidation(SpreadsheetApp.newDataValidation().requireCheckbox().build());
  write_(s,start,rows);
}
function setupTab_(s,i) {
  const h=headers_(i), widths=[[235,330,530],[105,155,155,118,375,155,155,155,155,155,155,108,72,320,90],[165,255,85,100,260,260,130,265,180,200,150,165,130,140,260],[175,88,200,175,165,210,130,200,210,145,68,60,80]][i];
  s.setFrozenRows(1);s.setTabColor(['#127655','#307463','#6856b8','#227d9e'][i]);
  s.setHiddenGridlines(true);
  widths.forEach((w,col)=>s.setColumnWidth(col+1,w));
  const n=i===0?TN.fields.length+1:s.getMaxRows();
  const a=s.getRange(1,1,n,h.length);
  a.setFontFamily('Arial').setFontSize(10).setVerticalAlignment('middle').setFontColor('#17332f').setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP);
  s.setRowHeights(1,n,i===0?41:34);
  const header=s.getRange(1,1,1,h.length);
  header.setValues([h]).setFontColor('#ffffff').setFontWeight('bold').setBackground('#143f37');
  s.setRowHeight(1,44);
  if(i===0){
    const vals=TN.fields.map(f=>[f[1],f[2],f[3]]);
    const cols=s.getRange(2,1,vals.length,3);
    cols.setValues(vals).setWrap(true);
    s.getRange(2,1,vals.length).setFontWeight('bold').setBackground('#ecf2ef');
    s.getRange(2,2,vals.length).setBackground('#e0f8ed').setFontColor('#065944');
    s.getRange(2,3,vals.length).setBackground('#f5f8f7').setFontColor('#475d58');
    TN.fields.forEach((f,j)=>{
      const c=s.getRange(j+2,2);
      if(typeof f[2]==='boolean')c.insertCheckboxes().setValue(f[2]);
      else if(typeof f[2]==='string')c.setNumberFormat('@');
    });
  } else {
    s.setFrozenColumns(i===1?1:0);
    const stripe=SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=ISEVEN(ROW())').setBackground('#f0f6f4').setRanges([s.getRange(2,1,n-1,h.length)]).build();
    s.setConditionalFormatRules([stripe]);
    if(i!==1)s.getRange('A2:A').setNumberFormat('dd/MM/yyyy HH:mm:ss');
    if(i===1){
      s.getRange('A2:L').setNumberFormat('@'); s.getRange('N2:N').setNumberFormat('@');
      s.getRange('D2:D').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Dễ','Trung bình','Khó'],true).setAllowInvalid(false).build());
      s.getRange('O2:O').setDataValidation(SpreadsheetApp.newDataValidation().requireCheckbox().build());
      s.getRange('L1').setNote('Một đáp án ghi A. Nhiều đáp án ghi A,C. Điểm nguyên từ 1–100.');
      s.getRange('O1').setNote('Bỏ chọn để tạm ngừng dùng câu. Khi nhập CSV, bỏ trống tương đương TRUE.');
      putBank_(s,2,TN.sample);
      s.getRange(1,1,n,h.length).createFilter();
    } else if(i===2) {s.hideColumns(9,6);s.getRange('L2:L').setNumberFormat('dd/MM/yyyy HH:mm:ss');}
    else {s.hideColumns(3,2);s.getRange('B1').setNote('Điểm đạt / tổng điểm. Xem theo từng đề trong Luyện thi → Nhật ký nộp bài.');}
  }
}
function caiDat() {
  SpreadsheetApp.getUi();
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  check_(ss,'Hãy tạo dự án từ Tiện ích mở rộng → Apps Script trong Google Sheets.');
  lock_(()=>{
    const props=PropertiesService.getScriptProperties();
    const old=props.getProperty('TN_FILE');
    check_(!old||old===ss.getId(),'Dự án này đã gắn với một bảng tính khác.');
    const names=TN.tabs.map(n=>ss.getSheetByName(n));
    names.forEach((s,i)=>{ if(s){ check_(old===ss.getId() && String(s.getSheetId())===props.getProperty('TN_TAB'+i),'Trang “'+TN.tabs[i]+'” đã tồn tại. Để bảo vệ dữ liệu, hãy dùng bảng tính trống hoặc đổi tên trang này.'); tab_(ss,i); } });
    props.setProperty('TN_FILE',ss.getId());
    names.forEach((s,i)=>{
      if(s)return;
      const t=ss.insertSheet(TN.tabs[i]); props.setProperty('TN_TAB'+i,String(t.getSheetId()));
      setupTab_(t,i);
    });
    ss.setActiveSheet(ss.getSheetByName(TN.tabs[0]));
  });
  onOpen();
  ss.toast('Chọn Luyện thi → Bảng điều khiển.','Cài đặt hoàn tất',8);
}
function dialog_(route) {
  here_();
  const key=nonce_()+nonce_();
  CacheService.getScriptCache().put('admin:'+key,'ok',21600);
  const source=HtmlService.createHtmlOutputFromFile('App').getContent().replace('__TN_ADMIN__',key);
  const html=HtmlService.createHtmlOutput(source.replace('__TN_ROUTE__',route)).setWidth(1180).setHeight(760);
  SpreadsheetApp.getUi().showModalDialog(html,'CÔNG CỤ LUYỆN THI TRẮC NGHIỆM');
}
function giaoVien(cap,method,args) {
  check_(typeof cap==='string' && /^[a-f0-9]{64}$/.test(cap) && CacheService.getScriptCache().get('admin:'+cap)==='ok','Phiên quản trị không hợp lệ. Hãy mở lại từ Google Sheets.');
  here_();
  const allowed={danhSach62:danhSach62_,xemXoa62:xemXoa62_,xoa62:xoa62_,taoLich6:taoLich6_,docLich6:docLich6_,chiaSe6:chiaSe6_,taiDuLieu:taiDuLieu_, luuTuyChon:luuTuyChon_, luuCauHoi:luuCauHoi_, nhapCauHoi:nhapCauHoi_, chuyenTrang:chuyenTrang_, taoForm:taoForm_, dongBo:dongBo_, taiBaiNop:taiBaiNop_};
  check_(typeof method==='string' && Object.prototype.hasOwnProperty.call(allowed,method) && Array.isArray(args),'Thao tác không hợp lệ.');
  return allowed[method](...args);
}
function moBangDieuKhien(){ dialog_('create'); }
function moNganHang(){ dialog_('bank'); }
function moNhatKy(){ dialog_('forms'); }
function moBaiNop(){ dialog_('log'); }
function taoNhanh(){ dialog_('quick'); }
function rows_(s,n) {const len=s.getLastRow()-1; return len>0?s.getRange(2,1,len,n).getValues():[];}
function readConfig_(ss) {
  const cfg={}, v=tab_(ss,0).getRange(2,1,TN.fields.length,2).getValues();
  TN.fields.forEach(([k,label],i)=>{check_(v[i][0]===label,'Không đổi thứ tự các dòng trong trang Tạo đề.'); cfg[k]=v[i][1];});
  return config_(cfg);
}
function writeConfig_(ss,c) {tab_(ss,0).getRange(2,2,TN.fields.length,1).setValues(TN.fields.map(([k])=>[literal_(c[k])]));}
function bank_(ss){return prepare_(rows_(tab_(ss,1),TN.bank.length),[],2);}
function when_(ss,d) {return d instanceof Date?Utilities.formatDate(d,ss.getSpreadsheetTimeZone(),'dd/MM/yyyy HH:mm:ss'):str_(d);}
function time_(d) {return d instanceof Date?d.getTime():0;}
function viewForms_(ss) {
  return [...index62_(ss).values()].map(x=>x.r).sort((a,b)=>time_(b[0])-time_(a[0])).map(r=>({
    archived:!r[0],at:when_(ss,r[0])||('Mã …'+str_(r[8]).slice(-8)),title:str_(r[1]),n:Number(r[2])||0,max:Number(r[3])||0,student:str_(r[4]),edit:str_(r[5]),native:str_(r[14]),status:str_(r[6]),note:str_(r[7]),id:str_(r[8]),mode:str_(r[13])
  }));
}
function taiDuLieu_() {
  const ss=here_();
  let cfg=defaults_(), bank=[],err='',cfgErr='';
  try {cfg=readConfig_(ss);}catch(e){cfgErr=e.message;}
  try {bank=bank_(ss);}catch(e){err=e.message;}
  return {cfg,bank,err,cfgErr,forms:viewForms_(ss),headers:TN.bank};
}
function luuTuyChon_(obj) {return lock_(()=>{const ss=here_(); readConfig_(ss); const c=config_(obj);writeConfig_(ss,c);return c;});}
function luuCauHoi_(row,old) {
  return lock_(()=>{
    const ss=here_(), s=tab_(ss,1), raw=rows_(s,TN.bank.length), bank=prepare_(raw,[],2);
    const pos=old?raw.findIndex(r=>key_(r[0])===key_(old[0])):-1;
    if(old)check_(pos>=0 && JSON.stringify(question_(raw[pos]))===JSON.stringify(old),'Câu này đã thay đổi. Hãy tải lại dữ liệu.');
    const r=question_(row);
    check_(!bank.some(b=>key_(b[0])===key_(r[0]) && (!old||key_(b[0])!==key_(old[0]))),'Mã câu đã tồn tại.');
    putBank_(s,pos<0?s.getLastRow()+1:pos+2,[r]); SpreadsheetApp.flush();return bank_(ss);
  });
}
function nhapCauHoi_(rows) {
  return lock_(()=>{
    const ss=here_(),s=tab_(ss,1);
    check_(rows.length>0 && rows.length<=2000,'Nhập từ 1 đến 2.000 câu mỗi lần.');
    const good=prepare_(rows,bank_(ss),2);check_(good.length,'Không có câu để nhập.');
    const start=s.getLastRow()+1;
    putBank_(s,start,good);
    const rg=s.getRange(start,1,good.length,1);
    if(typeof rg.setNotes==='function'){
      const tag='Luyện thi · Lần nhập '+when_(ss,new Date())+' · '+nonce_().slice(-4);
      rg.setNotes(good.map(()=>[tag]));
    }
    SpreadsheetApp.flush();return bank_(ss);
  });
}
function chuyenTrang_(i) {const ss=here_();check_([0,1,2,3].includes(i),'Trang không hợp lệ.');ss.setActiveSheet(tab_(ss,i));}
// === GOOGLE FORMS ===
function formRow_(sheet,id) {
  const a=rows_(sheet,TN.forms.length), pos=a.findIndex(r=>str_(r[8])===id);
  check_(pos>=0,'Không tìm thấy Form trong nhật ký.');
  return {line:pos+2,r:a[pos]};
}
function clock_() {
  const all=ScriptApp.getProjectTriggers();
  if(!all.some(t=>t.getHandlerFunction()==='quetBaiNop'))ScriptApp.newTrigger('quetBaiNop').timeBased().everyMinutes(5).create();
}
function fast_(form) {
  try {
    const all=ScriptApp.getProjectTriggers();
    if(all.length>=16)return 'Định kỳ';
    ScriptApp.newTrigger('ghiNhanBaiNop').forForm(form).onFormSubmit().create();
    return 'Tức thời + định kỳ';
  } catch(e){return 'Định kỳ';}
}
function removeFast_(id) {
  ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==='ghiNhanBaiNop' && t.getTriggerSourceId()===id).forEach(t=>ScriptApp.deleteTrigger(t));
}
function addQuestion_(form,r,c,i) {
  const multi=r[11].includes(','), q=multi?form.addCheckboxItem():form.addMultipleChoiceItem();
  const opts=choices_(r,c.answers);
  q.setTitle((c.number?'Câu '+(i+1)+'. ':'')+r[4]);
  q.setChoices(opts.map(x=>q.createChoice(x.text,x.correct)));
  q.setRequired(c.required).setPoints(r[12]);
  if(multi)q.setHelpText('Chọn tất cả đáp án đúng.');
  if(r[13]){
    const feedback=FormApp.createFeedback().setText(r[13]).build();
    q.setFeedbackForCorrect(feedback);q.setFeedbackForIncorrect(feedback);
  }
  return {id:String(q.getId()),text:(c.number?'Câu '+(i+1)+'. ':'')+r[4],multi,pts:r[12],required:c.required,
    values:opts.map(x=>x.text),keys:opts.filter(x=>x.correct).map(x=>x.text),yes:r[13]||'',no:r[13]||''};
}
// Đọc lại bản nháp từ Forms. Chỉ ghi lại phần bị thiếu, không thêm câu khi thử lại.
function kiemTraDe61_(id,c,chosen,reg) {
  const fields=profile_(c,reg);
  let pending=chosen.map((_,i)=>i);
  for(let pass=0;pass<4;pass++){
    if(pass) Utilities.sleep(350*pass);
    const form=FormApp.openById(id), items=form.getItems();
    check_(form.isQuiz() && items.length===fields.length+chosen.length,'Số mục trong Form chưa khớp với đề.');
    check_(form.collectsEmail()===c.email && form.hasLimitOneResponsePerUser()===c.once,'Chế độ đăng nhập hoặc thu email chưa khớp.');
    fields.forEach((f,i)=>{
      const it=items[i], msg='Hãy kiểm tra trường “'+f.label+'”.';
      check_(String(it.getType())==='TEXT' && String(it.getId())===f.itemId,msg);
      const field=it.asTextItem();
      check_(field.getTitle()===f.label && field.isRequired()===f.required && !field.getPoints(),msg);
    });
    const retry=[];
    pending.forEach(i=>{
      const it=items[i+fields.length],r=chosen[i],multi=r[11].includes(','),tag='Câu '+(i+1)+' · '+r[0];
      check_(String(it.getType())===(multi?'CHECKBOX':'MULTIPLE_CHOICE'),tag+' sai loại câu hỏi.');
      const q=multi?it.asCheckboxItem():it.asMultipleChoiceItem();
      check_(q.getTitle()===(c.number?'Câu '+(i+1)+'. ':'')+r[4],tag+' sai nội dung hoặc vị trí.');
      const opts=q.getChoices(),expected=new Map(choices_(r,false).map(x=>[x.text,x.correct]));
      const values=opts.map(o=>o.getValue());
      check_(opts.length===expected.size && new Set(values).size===expected.size &&
        opts.every((o,j)=>expected.get(values[j])===o.isCorrectAnswer()),tag+' có phương án hoặc đáp án không khớp.');
      const pts=q.getPoints()!==r[12], req=q.isRequired()!==c.required;
      const yes=r[13]&&!q.getFeedbackForCorrect(), no=r[13]&&!q.getFeedbackForIncorrect();
      if(!pts&&!req&&!yes&&!no)return;
      const what=[pts?'điểm':'',req?'chế độ bắt buộc':'',yes||no?'lời giải':''].filter(Boolean).join(', ');
      check_(pass<3,tag+' chưa lưu được '+what+'.');
      if(req)q.setRequired(c.required);
      if(pts)q.setPoints(r[12]);
      if(yes||no){
        const feedback=FormApp.createFeedback().setText(r[13]).build();
        if(yes)q.setFeedbackForCorrect(feedback);
        if(no)q.setFeedbackForIncorrect(feedback);
      }
      retry.push(i);
    });
    if(!retry.length)return form;
    pending=retry;
  }
}
function taoForm_(obj,requestId) {
  baseWeb_();
  check_(/^[A-Za-z0-9_-]{10,90}$/.test(requestId),'Thiếu mã thao tác.');
  const ss=here_(), sheet=tab_(ss,2);
  const begin=lock_(()=>{
    const prev=rows_(sheet,TN.forms.length).find(r=>r[10]===requestId);
    if(prev){
      if(prev[6]==='Đã tạo')return {done:true,id:prev[8]};
      throw new Error('Yêu cầu này đã xử lý. Hãy kiểm tra Nhật ký tạo Form.');
    }
    const saved=readConfig_(ss), c=obj?config_(obj):saved, chosen=pick_(bank_(ss),c);
    const publicUrl=linkDe_();
    tab_(ss,3); clock_();
    if(obj)writeConfig_(ss,c);
    const row=[new Date(),c.title,chosen.length,chosen.reduce((a,r)=>a+r[12],0),'','','Đang tạo','','',JSON.stringify(c),requestId,'','','',''];
    const line=sheet.getLastRow()+1; write_(sheet,line,[row]); return {c,chosen,row,publicUrl};
  });
  if(begin.done)return viewForms_(ss).find(x=>x.id===begin.id);
  const {c,chosen,row}=begin;
  let form, published=false, stage='Khởi tạo biểu mẫu';
  function record(){
    lock_(()=>{
      const pos=rows_(sheet,TN.forms.length).findIndex(r=>r[10]===requestId);
      check_(pos>=0,'Dòng tạo đề đã bị thay đổi. Hãy kiểm tra Form.');
      write_(sheet,pos+2,[row]);
    });
  }
  try {
    form=newQuiz63_(c);
    row[8]=form.getId();row[5]=form.getEditUrl();record();
    stage='Thiết lập bài kiểm tra';
    form.setTitle(c.title);
    if(!form.isQuiz())form.setIsQuiz(true);
    if(form.collectsEmail()!==c.email)form.setCollectEmail(c.email);
    form.setLimitOneResponsePerUser(c.once);
    form.setPublishingSummary(false).setAllowResponseEdits(false).setShowLinkToRespondAgain(!c.once);
    form.setDescription(c.desc).setShuffleQuestions(c.shuffle);
    if(c.thanks)form.setConfirmationMessage(c.thanks);
    const configured=Object.assign({},c,{ids:{}});
    profile_(c).forEach(f=>{
      stage='Trường thông tin “'+f.label+'”';
      // TextItem mới mặc định 0 điểm. Ghi setPoints(0) có thể bị Forms từ chối.
      const item=form.addTextItem().setTitle(f.label).setRequired(f.required);
      configured.ids[f.key]=String(item.getId());
      if(f.key==='name')row[12]=configured.ids[f.key];
    });
    row[9]=JSON.stringify(configured);
    const ready63=[];
    chosen.forEach((r,i)=>{
      stage='Câu '+(i+1)+'/'+chosen.length+' · Mã '+r[0];
      ready63.push(addQuestion_(form,r,c,i));
    });
    stage='Đối chiếu điểm và đáp án';
    form=kiemTraDe61_(row[8],configured,chosen,row);
    stage='Kết nối nhật ký nộp bài';
    row[13]=fast_(form);
    record();
    stage='Xuất bản và kiểm tra liên kết';
    if(form.supportsAdvancedResponderPermissions())form.setPublished(true);
    if(!form.isAcceptingResponses())form.setAcceptingResponses(true);
    row[4]=begin.publicUrl;row[14]=form.getPublishedUrl();
    check_(row[4] && row[5] && row[14],'Không lấy được đủ ba đường dẫn.');
    check_(form.isAcceptingResponses(),'Form chưa nhận bài. Hãy kiểm tra quyền xuất bản.');
    published=true;
    stage='Lưu nhật ký tạo Form';
    row[6]='Đã tạo'; row[7]=modeNote_(c); record();
    warmNew63_(ss,row,configured,ready63);
  } catch(e) {
    if(form && !published){
      try {if(form.supportsAdvancedResponderPermissions())form.setPublished(false);else form.setAcceptingResponses(false);}catch(ignore){}
      try {removeFast_(row[8]);}catch(ignore){}
    }
    row[6]=published?'Cần kiểm tra':'Lỗi'; row[7]=(stage+' · '+str_(e.message)).slice(0,450);
    if(!published)row[4]='';
    try {record();}catch(ignore){}
    throw new Error(row[7]+' Xem Nhật ký tạo Form trước khi thử lại.'+(row[5]?' Link chỉnh sửa: '+row[5]:''));
  }
  return viewForms_(ss).find(x=>x.id===row[8]);
}
// Đối chiếu bằng mã câu trong Form, không dùng vị trí A/B/C sau khi trộn.
function points_(res) {
  const supplied=res.getScore();
  if(typeof supplied==='number' && isFinite(supplied))return supplied;
  const item=res.getItem(), kind=String(item.getType());
  if(kind!=='MULTIPLE_CHOICE' && kind!=='CHECKBOX')return 0;
  const q=kind==='CHECKBOX'?item.asCheckboxItem():item.asMultipleChoiceItem();
  const expected=q.getChoices().filter(v=>v.isCorrectAnswer()).map(v=>v.getValue()).sort();
  const actual=[].concat(res.getResponse()||[]).map(String).sort();
  return expected.length && JSON.stringify(actual)===JSON.stringify(expected)?q.getPoints():0;
}
function quizItems_(form){
  return form.getItems().filter(x=>['MULTIPLE_CHOICE','CHECKBOX'].includes(String(x.getType()))).map(it=>{
    const q=String(it.getType())==='CHECKBOX'?it.asCheckboxItem():it.asMultipleChoiceItem();
    return {id:String(q.getId()),text:q.getTitle(),pts:q.getPoints()};
  });
}
function answerLine_(text,values,score,max){
  return text+'\n'+(values.length?'Đã chọn · '+values.join('  |  '):'Bỏ trống')+'\n'+score+' / '+max+' điểm';
}
function makeLog_(reg,stamp,id,score,info,mode,ok,wrong,blank,lines){
  const cfg=JSON.parse(reg[9]),extra=profile_(cfg).filter(f=>f.key[0]==='x'&&info[f.key]).map(f=>f.label+' · '+info[f.key]).join('\n');
  return [stamp,score,reg[8],digest_(String(reg[8])+'|'+id),info.name||'',info.email||'',info.mssv||'',extra,reg[1],mode,ok,wrong,blank,...lines];
}
function summary_(res,reg,structure){
  const c=JSON.parse(reg[9]), id=res.getId(),stamp=res.getTimestamp();
  check_(id&&stamp,'Thiếu mã hoặc giờ nộp.');
  const responses=res.getItemResponses(),info={};
  const lookup=new Map(responses.map(r=>[String(r.getItem().getId()),r]));
  profile_(c,reg).forEach(f=>{const r=lookup.get(f.itemId);if(r)info[f.key]=str_(r.getResponse()).slice(0,500);});
  if(c.email)info.email=str_(res.getRespondentEmail());
  let total=0,right=0,blank=0;
  const lines=structure.map(x=>{
    const r=lookup.get(x.id), values=r?[].concat(r.getResponse()||[]).filter(v=>v!=='').map(String):[];
    const score=values.length?points_(r):0;
    total+=score;
    if(!values.length)blank++;else if(score===x.pts)right++;
    return answerLine_(x.text,values,score,x.pts);
  });
  return makeLog_(reg,stamp,id,total,info,'Google Form',right,structure.length-right-blank,blank,lines);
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
function validEvent_(e,handler){
  return !!(e && e.triggerUid && ScriptApp.getProjectTriggers().some(t=>t.getHandlerFunction()===handler && String(t.getUniqueId())===String(e.triggerUid)));
}
function ghiNhanBaiNop(e) {
  if(!e || !e.response || !e.source || typeof e.source.getId!=='function' || !validEvent_(e,'ghiNhanBaiNop'))return;
  const ss=triggerBook_(), reg=index62_(ss).get(e.source.getId())?.r;
  if(!reg||reg[6]!=='Đã tạo')return;
  saveResults_(ss,reg,[summary_(e.response,reg,quizItems_(e.source))],null);
}
function syncOne_(ss,reg,full) {
  const form=FormApp.openById(reg[8]), t=new Date(), last=time_(reg[11]);
  let results=full||!last?form.getResponses():form.getResponses(new Date(last-120000));
  if(!full&&results.length){
    const log=tab_(ss,3),len=log.getLastRow()-1;
    const seen=len>0?new Set(log.getRange(2,4,len,1).getValues().flat()):new Set();
    results=results.filter(r=>!seen.has(digest_(String(reg[8])+'|'+r.getId())));
  }
  if(!results.length && !full && last && t.getTime()-last<1800000)return 0;
  const structure=results.length?quizItems_(form):[];
  const records=results.map(r=>summary_(r,reg,structure));
  return saveResults_(ss,reg,records,t);
}
function quetBaiNop(e){
  if(!validEvent_(e,'quetBaiNop'))return;
  const ss=triggerBook_(), props=PropertiesService.getScriptProperties(), started=Date.now();
  drain63_(ss,started+90000);
  const regs=[...index62_(ss).values()].map(x=>x.r).filter(r=>r[6]==='Đã tạo');
  if(!regs.length)return;
  let p=Number(props.getProperty('TN_NEXT')||0)%regs.length;
  for(let i=0;i<Math.min(8,regs.length) && Date.now()-started<120000;i++){
    const reg=regs[p];p=(p+1)%regs.length;
    try {syncOne_(ss,reg,false);} catch(e){console.warn('Chưa đồng bộ được đề tại dòng '+(i+1)+': '+e.message);}
  }
  props.setProperty('TN_NEXT',String(p));
  for(let n=0;n<Math.min(8,regs.length)&&Date.now()-started<190000;n++){
    try{if(refresh63_(ss,regs[(p+n)%regs.length],false))break;}catch(e){console.warn('Cập nhật đề Web. '+e.message);}
  }
}
function dongBo_(id) {
  const ss=here_(), reg=find62_(ss,id).r;
  check_(reg[6]==='Đã tạo'&&reg[4],'Đề không còn đồng bộ.');return syncOne_(ss,reg,true);
}
function taiBaiNop_(id) {
  const ss=here_(), reg=find62_(ss,id).r, cfg=JSON.parse(reg[9]),sheet=tab_(ss,3);
  const count=Math.min(Number(reg[2])||0,Math.max(0,sheet.getLastColumn()-TN.log.length));
  const data=rows_(sheet,TN.log.length+count).filter(r=>str_(r[2])===id).sort((a,b)=>time_(b[0])-time_(a[0]));
  return {name:!!cfg.name,email:!!cfg.email,mssv:!!cfg.mssv,extra:!!cfg.extra,count,rows:data.map(r=>[when_(ss,r[0]),Number(r[1]),...r.slice(4).map(str_)])};
}
// === WEB APP HỌC SINH ===
function nonce_(){return Utilities.getUuid().replace(/-/g,'').toLowerCase();}
function webMode_(c){return !c.email && !c.once;}
function modeNote_(c){
  return (webMode_(c)?'Web App':'Google Forms')+' · '+(c.name||c.email||c.mssv||c.extra?'Có thu thông tin':c.once?'Đăng nhập':'Ẩn danh');
}
function baseWeb_(){
  const url=str_(PropertiesService.getScriptProperties().getProperty('TN_WEB'));
  check_(url && /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url),'Hãy lưu đường dẫn /exec vào thuộc tính tập lệnh TN_WEB rồi chọn Luyện thi → Kết nối Web App trong Sheets.');
  return url;
}
function linkDe_(){
  const base=baseWeb_();
  return base+'?de='+nonce_();
}
// Chọn Luyện thi → Kết nối Web App sau khi triển khai. Có thể chạy lại, giữ mã đề cũ.
function nangCapWebApp(){
  const ss=here_(),base=baseWeb_(),props=PropertiesService.getScriptProperties();
  const rooms=TN.tabs.map((name,i)=>{
    const t=ss.getSheetByName(name);
    check_(t && String(t.getSheetId())===props.getProperty('TN_TAB'+i),'Không tìm thấy đúng trang '+name+'.');
    return t;
  });
  const [s,bank,log,sub]=rooms;
  const updated=lock_(()=>{
    const current=s.getRange(2,1,TN.fields.length,3).getValues();
    TN.fields.forEach((f,i)=>{
      if(current[i][0]===f[1])return;
      check_(i>=15 && current[i].every(x=>x==='') && s.getRange(i+2,1,1,3).isBlank(),'Kiểm tra dòng '+(i+2)+' trang Tạo đề trước khi nâng cấp.');
    });
    const oldHead=log.getRange(1,1,1,15).getValues()[0];
    const oldLog=sub.getRange(1,1,1,13).getValues()[0];
    check_(oldHead.every((v,i)=>v===TN.forms[i] || i===4&&v==='Link công khai'||i===5&&v==='Link chỉnh sửa'||i===14&&!v),'Nhật ký tạo Form có cột khác mẫu.');
    check_(oldLog.every((v,i)=>v===TN.log[i]||i>=6&&!v),'Nhật ký nộp bài có cột khác mẫu.');
    if(!oldHead[14])check_(log.getRange(1,15,log.getMaxRows(),1).isBlank(),'Cột O đang có dữ liệu.');
    if(!oldLog[6])check_(sub.getLastColumn()<=6,'Nhật ký nộp bài có dữ liệu khác sau cột F.');
    TN.fields.forEach((f,i)=>{
      if(current[i][0]===f[1])return;
      const line=i+2,area=s.getRange(line,1,1,3);
      area.setValues([[f[1],f[2],f[3]]]).setWrap(true).setFontSize(10).setVerticalAlignment('middle');
      s.getRange(line,1).setFontWeight('bold').setBackground('#ecf2ef');
      const cell=s.getRange(line,2).setBackground('#e0f8ed').setFontColor('#065944');
      if(typeof f[2]==='boolean')cell.insertCheckboxes().setValue(f[2]);
      else if(typeof f[2]==='string')cell.setNumberFormat('@');
      s.getRange(line,3).setBackground('#f5f8f7').setFontColor('#475d58');
      s.setRowHeight(line,i===17?56:41);
    });
    [9,10,14,15,17].forEach(n=>s.getRange(n,3).setValue(TN.fields[n-2][3]));
    [[log,TN.forms],[sub,TN.log]].forEach(([t,h])=>t.getRange(1,1,1,h.length).setValues([h]).setFontWeight('bold').setFontColor('#ffffff').setBackground('#143f37'));
    log.setColumnWidth(15,265);log.hideColumns(9,6);log.showColumns(15);
    sub.hideColumns(3,2);sub.showColumns(5,9);
    [170,90,200,180,160,180,120,180,210,145,65,60,75].forEach((w,i)=>sub.setColumnWidth(i+1,w));
    sub.setFrozenColumns(2);
    const restored=[];
    rows_(log,TN.forms.length).forEach((r,i)=>{
      if(!r[8]||r[6]!=='Đã tạo'||!r[4])return;
      const c=JSON.parse(r[9]);
      const match=str_(r[4]).match(/\?de=([a-f0-9]{32})$/);
      if(!match&&!/^https:\/\/docs\.google\.com\/forms\//.test(r[4]))return;
      const url=base+'?de='+(match?match[1]:nonce_());
      const native=r[14]||(match?FormApp.openById(r[8]).getPublishedUrl():r[4]);
      check_(native,'Chưa lấy được đường dẫn Form ở dòng '+(i+2)+'.');
      log.getRange(i+2,15).setValue(native);log.getRange(i+2,5).setValue(url);
      log.getRange(i+2,8).setValue(modeNote_(c));
      r[4]=url;r[14]=native;restored.push(r);
    });
    props.setProperty('TN_WEB',base);clock_();
    return restored;
  });
  const need=new Set(rows_(sub,TN.log.length).filter(row=>row[3]&&!row[8]).map(row=>row[2]));
  let failed=0;
  updated.filter(r=>need.has(r[8])).forEach(reg=>{
    try{syncOne_(ss,reg,true);}catch(e){failed++;console.warn(e.message);}
  });
  ss.toast(failed?'Một số đề cần bấm Đồng bộ trong Nhật ký nộp bài.':'Đã kết nối '+updated.length+' đề. Mở Nhật ký tạo Form để lấy ba đường dẫn.','Kết nối Web App',10);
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

// Lộ trình. Chỉ phiên quản trị còn hạn trong bảng tính được tạo hoặc đổi quyền mở.
const PLAN6_=['Tên lộ trình','Buổi','Nội dung','Trang đầu','Trang cuối','Phút','Mục tiêu','Ôn lại','Câu luyện','Môn học','Chủ đề','Mở cho HS','Liên kết HS','Mã lịch','Dấu tệp','Đề cuối','Nội dung đọc','Mã câu luyện'];
function moLoTrinh(){dialog_('road')}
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
function docLich6_(){return allPlans6_(here_())}
function taoLich6_(plan){
 return lock_(()=>{
  const ss=here_(), text=(v,len)=>{check_(typeof v==='string'&&v.trim().length<=len,'Nội dung lộ trình quá dài hoặc không hợp lệ.');return v.trim()};
  const title=text(plan.title,145),subject=text(plan.subject,120),finger=text(plan.finger,90),lessons=plan.lessons;
  check_(title&&Array.isArray(lessons)&&lessons.length>=1&&lessons.length<=120,'Lộ trình cần từ 1 đến 120 buổi.');
  const exam=plan.exam||'';
  if(exam)check_(viewForms_(ss).some(r=>r.student===exam&&r.status==='Đã tạo')&&exam.indexOf(baseWeb_()+'?de=')===0,'Chọn đề đã tạo trong hệ thống.');
  const id=nonce_();let end=0;
  const rows=lessons.map((l,i)=>{
   const last=i===lessons.length-1&&l.from===0&&l.to===0;
   check_(Number.isInteger(l.from)&&Number.isInteger(l.to)&&(last||l.from===end+1&&l.to>=l.from&&l.to<=50000),'Kiểm tra thứ tự trang trước buổi '+(i+1)+'.');
   check_(Number.isInteger(l.min)&&l.min>=5&&l.min<=480&&Number.isInteger(l.count)&&l.count>=0&&l.count<=30,'Thời gian hoặc số câu của buổi chưa đúng.');
   end=l.to;
   return [title,i+1,text(l.title,195),l.from||'',l.to||'',l.min,text(l.goal,900),text(l.review,280),l.count,subject,text(l.topic,120),i?'':false,'',id,i?'':finger,i?'':exam,text(l.body||'',40000),text((l.ids||[]).join(','),20000)];
  });
  const s=planSheet6_(ss,true),start=s.getLastRow()+1;
  size_(s,start+rows.length);
  const rg=s.getRange(start,1,rows.length,PLAN6_.length);
  rg.setWrap(true).setVerticalAlignment('middle').setBackground('#ffffff');
  s.getRange(start,1,1,PLAN6_.length).setBackground('#dcf4e9').setFontWeight('bold');
  s.setRowHeights(start,rows.length,105);
  write_(s,start,rows);
  SpreadsheetApp.flush();return allPlans6_(ss);
 });
}
function chiaSe6_(id,enable){
 return lock_(()=>{
  const ss=here_(),s=planSheet6_(ss,false),p=allPlans6_(ss).find(x=>x.id===id);
  check_(p&&typeof enable==='boolean','Không tìm thấy lộ trình.');
  const url=enable?planLink6_(id):'';
  s.getRange(p.line,12,1,2).setValues([[enable,url]]);
  SpreadsheetApp.flush();return allPlans6_(ss);
 });
}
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

// Luyện thi 6.2. Chỉ gọi các thao tác dọn dẹp qua giaoVien trong Sheet.
function moDonDep(){dialog_('clean')}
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
function find62_(ss,id){
  const x=index62_(ss).get(id);check_(x,'Không tìm thấy đề trong danh mục.');return x;
}
function skipped62_(ss){
  const s=internal62_(ss,'skip',false);
  return new Set(s?rows_(s,1).map(r=>str_(r[0])).filter(Boolean):[]);
}
function remember62_(ss,arr){
  const prev=skipped62_(ss), keys=[...new Set(arr.map(x=>str_(x.r[3])))].filter(k=>k&&!prev.has(k));
  if(!keys.length)return;
  const s=internal62_(ss,'skip',true);
  write_(s,s.getLastRow()+1,keys.map(k=>[k])); SpreadsheetApp.flush();
}
function retain62_(ss,arr){
  const keep=arr.filter(x=>x.r[8]);
  if(!keep.length)return;
  const s=internal62_(ss,'defs',true), known=new Map(rows_(s,TN.forms.length).map(r=>[r[8],r]));
  const add=[];
  for(const {r} of keep){
    const prev=known.get(r[8]);
    if(prev){check_(prev[5]===r[5]&&prev[4]===r[4]&&prev[6]===r[6]&&prev[9]===r[9],'Đề trùng mã trong danh mục. Hãy tải lại.');continue;}
    // Không lưu thời gian tạo, ghi chú nhật ký hoặc nội dung bài làm.
    const x=r.slice();x[0]='';x[7]='';x[13]='';
    if(x[6]!=='Đã tạo')x[4]=x[14]='';
    add.push(x);known.set(r[8],x);
  }
  if(add.length)write_(s,s.getLastRow()+1,add);
  SpreadsheetApp.flush();
}
function drop62_(s,items){
  const lines=items.map(x=>x.line).sort((a,b)=>b-a);
  if(s.getMaxRows()<=lines.length+1)size_(s,lines.length+3);
  for(let i=0;i<lines.length;){
    const high=lines[i++];
    let low=high;
    while(i<lines.length&&lines[i]===low-1)low=lines[i++];
    check_(low>=2,'Không thể xóa tiêu đề.');
    s.deleteRows(low,high-low+1);
  }
}
function data62_(ss,k){
  check_(['bank','history','log','drive'].includes(k),'Danh sách không hợp lệ.');
  if(k==='history'||k==='drive'){
    const a=k==='history'?sources62_(ss).filter(x=>!x.t):[...index62_(ss).values()];
    return a.filter(x=>x.r.some(v=>str_(v))&&(k!=='drive'||(x.r[8]&&x.r[6]!=='Trong thùng rác')));
  }
  const bank=k==='bank',s=tab_(ss,bank?1:3),raw=rows_(s,bank?TN.bank.length:TN.log.length);
  const notes=bank&&raw.length?s.getRange(2,1,raw.length,1).getNotes():[];
  return raw.map((r,i)=>({sheet:s,t:0,line:i+2,r,note:notes[i]?notes[i][0]:''})).filter(x=>x.r.some(v=>str_(v)));
}
function key62_(x){
  const a=x.r.slice();if(x.form)a[11]='';
  return x.t+'-'+x.line+'-'+digest_(JSON.stringify([a,x.note||'']));
}
function pickData62_(ss,k){
  const form=k==='history'||k==='drive';
  return data62_(ss,k).map(x=>{x.form=form;x.key=key62_(x);return x;});
}
function isBusy62_(x){return x.form&&x.r[6]==='Đang tạo'}
function danhSach62_(k){
  const ss=here_(), arr=pickData62_(ss,k);
  const sample=new Set(TN.sample.map(r=>key_(r[0])));
  const list=arr.map(x=>{
    const r=x.r, key=x.key;
    if(k==='bank'){
      const id=str_(r[0]),group=str_(r[1])||'Chưa có môn';
      const batch=x.note.startsWith('Luyện thi · Lần nhập ')?x.note.slice('Luyện thi · '.length):sample.has(key_(id))?'Mã câu mẫu':'Không rõ đợt nhập';
      return {key,title:str_(r[4])||'Câu thiếu nội dung',sub:[id,r[2],r[3]].filter(Boolean).join(' · '),group,filter:batch,ref:id,flag:r[14]===false?'Tạm ẩn':''};
    }
    if(k==='log'){
      const label=str_(r[8])||'Đề cũ',ref=str_(r[2]).slice(-8);
      return {key,title:str_(r[4])||str_(r[6])||'Ẩn danh',sub:[when_(ss,r[0]),r[4]?r[6]:'',r[9]].filter(Boolean).join(' · '),group:label+' · '+ref,flag:str_(r[1])+' điểm',ref};
    }
    const status=str_(r[6])||'Chưa rõ',ref=str_(r[8]).slice(-8);
    return {key,title:str_(r[1])||'Đề chưa đặt tên',sub:[x.t?'Đã xóa nhật ký':when_(ss,r[0]),r[2]+' câu',ref].join(' · '),group:status,flag:status,ref,edit:str_(r[5]),block:isBusy62_(x)};
  });
  return k==='bank'?list:list.reverse();
}
function selected62_(ss,k,keys){
  check_(Array.isArray(keys)&&keys.length>0&&new Set(keys).size===keys.length,'Hãy chọn các mục khác nhau.');
  const map=new Map(pickData62_(ss,k).map(x=>[x.key,x]));
  return keys.map(key=>{
    const x=map.get(key);
    check_(x,'Danh sách đã thay đổi. Hãy tải lại rồi chọn lại để tránh xóa nhầm.');
    check_(!isBusy62_(x),'Có đề đang tạo. Hãy đợi hoàn tất.');return x;
  });
}
function impact62_(ss,k,items){
  const lines=[];
  if(k==='bank'){
    const rows=items.map(x=>x.r);
    for(const p of allPlans6_(ss)){
      const linked=rows.filter(r=>r[14]!==false&&key_(r[1])===key_(p.subject));
      if(!linked.length)continue;
      const n=p.lessons.filter(l=>{
        if(!l.count)return false;
        const ids=new Set(l.ids);
        return linked.some(r=>(!ids.size||ids.has(r[0]))&&(!l.topic||key_(l.topic)===key_(r[2])));
      }).length;
      if(n)lines.push(p.title+' · '+n+' bài có thể mất câu luyện'+(p.enabled?' (đang mở cho HS)':''));
    }
  }
  if(k==='drive'){
    const ids=new Set(items.map(x=>x.r[4]).filter(Boolean));
    for(const p of allPlans6_(ss))if(ids.has(p.exam))lines.push(p.title+' sẽ mất liên kết đề cuối khóa.');
    const live=items.filter(x=>x.r[6]==='Đã tạo').length;
    if(live)lines.push(live+' đề đã tạo sẽ ngừng nhận bài, kể cả qua Web App.');
  }
  return lines;
}
function xemXoa62_(k,keys){
  const ss=here_(), items=selected62_(ss,k,keys), effects=impact62_(ss,k,items), token=nonce_();
  const hash=digest_(JSON.stringify([k,keys,effects]));
  CacheService.getScriptCache().put('clean:'+token,hash,300);
  return {token,effects,n:keys.length};
}
function xoa62_(k,keys,token,word){
  return lock_(()=>{
    const ss=here_(),cache=CacheService.getScriptCache();
    check_(validDe_(token)&&['xóa','xoa'].includes(key_(word)),'Nhập XÓA để xác nhận.');
    const stored=cache.get('clean:'+token);
    check_(stored,'Xác nhận đã hết hạn. Hãy xem lại danh sách.');
    const items=selected62_(ss,k,keys);
    check_(stored===digest_(JSON.stringify([k,keys,impact62_(ss,k,items)])),'Phạm vi đã thay đổi. Hãy kiểm tra lại.');
    cache.remove('clean:'+token);
    if(k==='drive')return trash62_(ss,items);
    if(k==='history')retain62_(ss,items);
    if(k==='log')remember62_(ss,items);
    drop62_(items[0].sheet,items);
    return {n:items.length,errors:[]};
  });
}

// Chỉ bản quản trị gắn với Sheet mới cần dịch vụ Drive. Không nhận fileId từ trình duyệt.
function trash62_(ss,items){
  const errors=[],start=Date.now();
  let n=0;
  for(const x of items){
    const r=x.r, id=str_(r[8]);
    if(Date.now()-start>85000){errors.push('Đã dừng trước giới hạn thời gian. Hãy chọn tiếp '+(items.length-n-errors.length)+' Form còn lại.');break;}
    let form,closed=false,trashed=false;
    try{
      check_(/^[a-zA-Z0-9_-]{15,120}$/.test(id)&&r[5]==='https://docs.google.com/forms/d/'+id+'/edit'&&r[10]&&r[9],'Thiếu dữ liệu để xác minh Form của hệ thống.');
      check_(JSON.parse(r[9]).title===r[1],'Tên đề trong cấu hình không khớp.');
      checkQueue63_(ss,id);
      const file=DriveApp.getFileById(id);
      check_(file.getId()===id&&file.getMimeType()==='application/vnd.google-apps.form','Tệp không phải Google Form.');
      const owner=file.getOwner();
      check_(owner&&owner.getEmail()&&owner.getEmail()===Session.getEffectiveUser().getEmail(),'Chỉ chủ sở hữu được chuyển Form vào Thùng rác.');
      const fresh=x.sheet.getRange(x.line,1,1,TN.forms.length).getValues()[0];
      check_(key62_({...x,r:fresh})===x.key,'Dữ liệu đã thay đổi. Hãy tải lại.');
      if(!file.isTrashed()){
        form=FormApp.openById(id);
        check_(form.getEditUrl()===r[5]&&form.getId()===id,'Sai liên kết chỉnh sửa.');
        if(r[14])check_(form.getPublishedUrl()===r[14],'Liên kết học sinh đã thay đổi.');
        if(form.supportsAdvancedResponderPermissions()){
          if(form.isPublished()){form.setPublished(false);closed=true;}
        }else if(form.isAcceptingResponses()){form.setAcceptingResponses(false);closed=true;}
        file.setTrashed(true);
      }
      trashed=true;
      try{clearFast63_(ss,r);}catch(e){console.warn(e.message);}
      x.sheet.getRange(x.line,5,1,4).setValues([['',r[5],'Trong thùng rác','Đã dừng nhận bài']]);
      x.sheet.getRange(x.line,14,1,2).setValues([['','']]);
      SpreadsheetApp.flush();n++;
      try{removeFast_(id);}catch(e){errors.push('Đã chuyển Form …'+id.slice(-8)+'. Hãy kiểm tra trình kích hoạt ghi bài.');}
    }catch(e){
      let msg=str_(e.message);
      if(trashed)msg='Tệp đã vào Thùng rác. Hãy kiểm tra nhật ký và tải lại. '+msg;
      if(closed&&!trashed){
        try{
          if(!DriveApp.getFileById(id).isTrashed()){
            if(form.supportsAdvancedResponderPermissions())form.setPublished(true);else form.setAcceptingResponses(true);
          }
        }catch(ignore){msg+=' Kiểm tra lại trạng thái nhận bài.';}
      }
      errors.push('…'+id.slice(-8)+' · '+msg);
    }
  }
  return {n,errors};
}

// Luyện thi 6.3. Dữ liệu đề và lời giải chỉ được đọc ở phía máy chủ.
const FAST63_=['Mã đề','Mốc sửa','Số phần'];
const WAIT63_=['Biên nhận','Đã nhận lúc','Mã Form','Trạng thái','Cập nhật','Mã đồng bộ','Số phần'];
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
function save63_(ss,reg,qs,stamp){
  const id=String(reg[4]).split('?de=')[1];
  if(!validDe_(id)||!Utilities.gzip)return;
  const blob=pack63_({formId:reg[8],config:reg[9],stamp,qs,version:version63_(reg,qs)});
  lock_(()=>{
    const sh=sheet63_(ss,false,true),all=rows_(sh,3),pos=all.findIndex(r=>r[0]===id);
    if(pos>=0 && Number(all[pos][1])>stamp)return;
    const line=pos>=0?pos+2:sh.getLastRow()+1;
    store63_(sh,line,[id,stamp],blob);
    if(pos>=0) {
      const n=Math.ceil(blob.length/39000);
      if(all[pos][2]>n)sh.getRange(line,4+n,1,all[pos][2]-n).clearContent();
    }
    cache63_(id,blob);
  });
}
function feedback63_(x,ok){
  if('yes' in x)return (ok?x.yes:x.no)||'';
  const f=ok?x.q.getFeedbackForCorrect():x.q.getFeedbackForIncorrect();
  return f?f.getText()||'':'';
}
function plain63_(ex){
  return ex.qs.map(x=>{
    const {q,...rest}=x;
    return {...rest,yes:feedback63_(x,true),no:feedback63_(x,false)};
  });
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
function warmNew63_(ss,reg,c,qs){
  if(!Utilities.gzip||!webMode_(c))return;
  try{save63_(ss,reg,qs,stamp63_(reg));}
  catch(e){console.warn('Đề sẽ được đọc từ Form. '+e.message);}
}
function clearFast63_(ss,r){
  const id=String(r[4]).split('?de=')[1];
  if(!validDe_(id))return;
  CacheService.getScriptCache().remove('exam63:'+id);
  const sh=sheet63_(ss,false,false);
  if(sh){const i=rows_(sh,1).findIndex(row=>row[0]===id);if(i>=0)sh.deleteRows(i+2,1);}
}

// Mỗi lượt có một biên nhận riêng. Dữ liệu được ghi bền trước khi trả điểm.
// Học sinh chỉ có thể yêu cầu đồng bộ chính lượt đã nộp, không truyền mã Form.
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
function drain63_(ss,until){
  const sh=sheet63_(ss,true,false);if(!sh)return;
  const jobs=rows_(sh,7).filter(r=>r[0]&&(r[3]==='Chờ'||r[3]==='Đã gửi'||Date.now()-time_(r[4])>480000));
  for(const r of jobs){
    if(Date.now()>until)break;
    try{flushOne63_(ss,r[0]);}catch(e){console.warn('Đang chờ ghi nhật ký. '+e.message);}
  }
}
function checkQueue63_(ss,fid){
  const sh=sheet63_(ss,true,false);
  check_(!sh||!rows_(sh,3).some(r=>r[2]===fid),'Còn bài đang đồng bộ. Hãy thử lại sau vài phút.');
}

// Chỉ dành cho bản quản trị gắn với Sheet.
function newQuiz63_(c){
  const id=PropertiesService.getScriptProperties().getProperty('TN_MAU63');
  if(!id)return FormApp.create(c.title,false);
  const base=FormApp.openById(id),file=DriveApp.getFileById(id);
  check_(!file.isTrashed()&&base.isQuiz()&&!base.getItems().length&&!base.getResponses().length&&
    base.supportsAdvancedResponderPermissions()&&!base.isPublished(),'Mẫu trả điểm phải là bài kiểm tra trống, chưa xuất bản.');
  const copy=file.makeCopy(c.title);
  const f=FormApp.openById(copy.getId());
  if(f.supportsAdvancedResponderPermissions()&&f.isPublished())f.setPublished(false);
  check_(f.isQuiz()&&!f.getItems().length,'Hãy kiểm tra lại mẫu trả điểm của hệ thống.');
  return f;
}
function stamp63_(r){return DriveApp.getFileById(r[8]).getLastUpdated().getTime();}
function refresh63_(ss,r,force){
  if(!Utilities.gzip||r[6]!=='Đã tạo'||!webMode_(JSON.parse(r[9])))return false;
  const id=String(r[4]).split('?de=')[1];
  if(!validDe_(id))return false;
  const stamp=stamp63_(r),sheet=sheet63_(ss,false,false);
  const prior=sheet&&rows_(sheet,3).find(row=>row[0]===id);
  if(!force&&prior&&Number(prior[1])===stamp)return false;
  const ex=exam_(id,true),qs=plain63_(ex);
  check_(stamp===stamp63_(r),'Form vừa được chỉnh sửa. Hãy cập nhật lại.');
  save63_(ss,ex.reg,qs,stamp);
  return true;
}
function capNhatDeNhanh(){
  const ss=here_(),sh=ss.getActiveSheet();
  check_(sh.getName()===TN.tabs[2] && sh.getActiveCell().getRow()>1,'Chọn một dòng đề trong Nhật ký tạo Form trước.');
  ss.toast('Đang đọc lại câu hỏi và đáp án từ Form…','CÔNG CỤ LUYỆN THI TRẮC NGHIỆM',30);
  const r=sh.getRange(sh.getActiveCell().getRow(),1,1,TN.forms.length).getValues()[0];
  ss.toast(refresh63_(ss,r,true)?'Đã cập nhật đề trên Web App.':'Đề chưa mở trên Web App.','CÔNG CỤ LUYỆN THI TRẮC NGHIỆM',6);
}

// Luyện thi 6.4 · Định dạng 5 trang làm việc. Các cột kỹ thuật và giá trị gốc được giữ nguyên.
function dinhDangOnThi64(){
  const ss=triggerBook_();
  check_(ss.getId()===PropertiesService.getScriptProperties().getProperty('TN_FILE'),'Không đúng bảng quản trị.');
  const sheets=TN.tabs.map((_,i)=>tab_(ss,i));
  const plan=planSheet6_(ss,false);if(plan)sheets.push(plan);
  const state=()=>sheets.map((s,i)=>{
    const end=s.getLastRow(),width=s.getLastColumn();
    return [s.getSheetId(),end,width,digest_(JSON.stringify(s.getRange(1,1,Math.min(end,501),width).getValues()))];
  });
  const before=JSON.stringify(state());
  sheets.forEach((s,i)=>styleSheet64_(s,i));
  SpreadsheetApp.flush();
  const match=before===JSON.stringify(state());
  console.log('Luyện thi · '+sheets.length+' trang. Đối chiếu dữ liệu '+(match?'khớp':'có thay đổi, kiểm tra lượt nộp và thao tác đồng thời')+'.');
  ss.toast('Đã định dạng '+sheets.length+' trang làm việc.','CÔNG CỤ LUYỆN THI TRẮC NGHIỆM',5);
}
function styleSheet64_(s,i){
  const mint='#e3f5ed',pine='#12654f',dark='#133c36',text='#223d38',sub='#526961',line='#dce8e3';
  const hues=['#087961','#09766c','#65539b','#25668e','#356289'];
  const w=[[248,343,542],[148,178,212,126,418,229,229,229,229,180,180,108,85,328,104],[155,231,73,91,136,118,115,150,180,210,130,165,130,140,118],[175,97,180,185,173,192,125,150,245,168,80,80,96],[214,70,302,84,88,70,346,280,86,175,232,108,150,140,100,161,350,190]][i];
  const n=i===0?TN.fields.length:s.getMaxRows()-1,cols=i===3?Math.max(s.getLastColumn(),TN.log.length):w.length;
  const rg=(c,k=1)=>s.getRange(2,c,n,k);
  const header=s.getRange(1,1,1,cols);
  s.setHiddenGridlines(true);s.setFrozenRows(1);s.setFrozenColumns([1,1,2,2,2][i]);s.setTabColor(hues[i]);
  w.forEach((x,j)=>s.setColumnWidth(j+1,x));
  const body=rg(1,cols);
  body.setFontFamily('Arial').setFontSize(10).setVerticalAlignment('middle').setFontColor(text).setBackground('#ffffff');
  header.setBackground(dark).setFontFamily('Arial').setFontColor('#ffffff').setFontWeight('bold').setFontSize(10)
    .setHorizontalAlignment('center').setVerticalAlignment('middle').setWrap(true);
  const thick=SpreadsheetApp.BorderStyle.SOLID_MEDIUM,normal=SpreadsheetApp.BorderStyle.SOLID;
  header.setBorder(null,null,true,null,null,null,hues[i],thick);s.setRowHeight(1,49);
  function focus(c,k,bg,fg,center){
    const a=rg(c,k);a.setBackground(bg).setFontColor(fg).setFontWeight('bold');
    if(center)a.setHorizontalAlignment('center');
    s.getRange(1,c,1,k).setBackground(hues[i]);
  }
  function link(c,label,bg,fg){
    const a=rg(c);a.setNumberFormat('0;[Red]-0;0;"↗  '+label+'"').setHorizontalAlignment('center').setFontColor(fg).setFontWeight('bold').setBackground(bg).setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP);
    s.getRange(1,c).setBackground(fg);
  }
  if(i===0){
    const store=[],weight=[],fg=[],align=[];
    const groups=[[2,7,'#0b6756','#ebf6f0'],[8,12,'#236590','#eaf4fc'],[13,15,'#6a4e92','#f4effb'],[16,17,'#126256','#e8f5f0'],[18,19,'#6a4e92','#f4effb'],[20,23,'#226088','#eaf4fc']];
    TN.fields.forEach(([k,label,value],j)=>{
      const [,end,accent,bg]=groups.find(([a,b])=>j+2>=a&&j+2<=b)||groups[0];
      store.push([bg,j%2?'#f4faf7':'#ffffff',j%2?'#f7faf9':'#ffffff']);
      fg.push([accent,pine,sub]);weight.push(['bold','bold','normal']);
      align.push(['left',typeof value==='string'?'left':'center','left']);
    });
    body.setBackgrounds(store).setFontColors(fg).setFontWeights(weight).setHorizontalAlignments(align).setWrap(true);
    body.setBorder(null,null,true,true,true,true,line,normal);
    s.setRowHeights(2,n,43);
    [2,3,16,19].forEach(r=>s.setRowHeight(r,58));
    s.getRange(1,2).setBackground('#087961');
    groups.forEach(([from,to,color])=>{
      s.getRange(from,1,to-from+1,1).setBorder(null,true,null,null,null,null,color,thick);
    });
    return;
  }
  const rules=s.getConditionalFormatRules().filter(rule=>{
    const cond=rule.getBooleanCondition();
    if(!cond)return true;
    const formula=String(cond.getCriteriaValues()[0]||'').replace(/\s/g,'');
    return !(formula.includes('OT64_')||formula==='=ISEVEN(ROW())'&&rule.getRanges().some(x=>x.getRow()===2&&x.getColumn()===1));
  });
  const colored=[];
  function band(formula,ranges,bg,fg){
    const builder=SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('='+formula+'*1+N("OT64_'+i+'")').setRanges(ranges).setBackground(bg);
    if(fg)builder.setFontColor(fg).setBold(true);
    colored.push(builder.build());
  }
  let stripes=[];
  if(i===1){
    body.setWrap(true);s.setRowHeightsForced(2,Math.max(1,s.getLastRow()-1),90);
    focus(1,1,'#e9f6f1',pine,true);focus(12,2,mint,pine,true);
    rg(2,2).setFontColor(sub);rg(4).setHorizontalAlignment('center');rg(5).setFontWeight('bold');
    rg(15).setHorizontalAlignment('center').setFontColor('#007756');
    s.getRange(1,5).setBackground('#22584f');
    band('($D2="Dễ")',[rg(4)],'#e5f5ed','#166249');
    band('($D2="Trung bình")',[rg(4)],'#f1ecfc','#64479e');
    band('($D2="Khó")',[rg(4)],'#fff0e4','#a34d13');
    stripes=[rg(2,2),rg(5,7),rg(14,2)];
  }else if(i===2){
    body.setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP);rg(2).setWrap(true).setFontWeight('bold');
    rg(1).setHorizontalAlignment('center').setFontColor(sub);rg(3,2).setHorizontalAlignment('center');
    link(5,'Làm bài Web','#e6f7f0','#09674f');link(6,'Sửa Form','#fff4e7','#8a4b21');link(15,'Mở Form','#f2effd','#574597');
    rg(7).setHorizontalAlignment('center');rg(8).setWrap(true).setFontColor(sub);
    band('($G2="Đã tạo")',[rg(7)],'#dff4e9','#0e6046');band('($G2="Lỗi")',[rg(7)],'#ffebe7','#ad3923');
    band('($G2="Trong thùng rác")',[rg(7)],'#edf1f3','#566273');
    s.setRowHeights(2,n,60);stripes=[rg(1,4),rg(8)];
  }else if(i===3){
    rg(1).setFontColor(sub).setHorizontalAlignment('center');focus(2,1,mint,pine,true);
    rg(5,6).setWrap(true);rg(7).setHorizontalAlignment('center');rg(9).setFontWeight('bold');rg(10).setFontColor('#355f89');
    rg(11,3).setHorizontalAlignment('center').setFontWeight('bold');
    ['#167359','#ae4231','#755410'].forEach((c,j)=>{s.getRange(1,11+j).setBackground(c);rg(11+j).setFontColor(c).setBackground(['#e7f7ef','#fff0ec','#fff5dc'][j]);});
    stripes=[rg(1),rg(5,6)];
    if(cols>13){s.setColumnWidths(14,cols-13,370);rg(14,cols-13).setWrap(true);s.getRange(1,14,1,cols-13).setBackground('#355e7f');stripes.push(rg(14,cols-13));}
    if(s.getLastRow()>1)s.setRowHeightsForced(2,s.getLastRow()-1,114);
  }else{
    body.setWrap(true);s.setRowHeightsForced(2,Math.max(1,s.getLastRow()-1),105);
    focus(1,2,'#eaf3fa','#2d577b',false);rg(2).setHorizontalAlignment('center');rg(3).setFontWeight('bold');rg(4,3).setHorizontalAlignment('center');
    rg(9).setHorizontalAlignment('center').setFontWeight('bold').setFontColor(pine);rg(12).setHorizontalAlignment('center');
    link(13,'Mở sổ tay','#e7f6ee','#0b674f');link(16,'Làm bài','#f2effd','#574597');
    band('($B2=1)',[rg(1,12)],'#dfefe8','#15594d');stripes=[rg(3,10)];
  }
  band('ISEVEN(ROW())',stripes,'#f4f8f7');
  s.setConditionalFormatRules([...rules,...colored]);
}
