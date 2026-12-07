var EMP=[
 {id:"OS-001",nama:"Budi Santoso",site:"Site A - Gedung Pusat"},
 {id:"OS-002",nama:"Siti Rahmawati",site:"Site A - Gedung Pusat"},
 {id:"OS-003",nama:"Andi Prasetyo",site:"Site A - Gedung Pusat"},
 {id:"OS-004",nama:"Dewi Lestari",site:"Site B - Pabrik Timur"},
 {id:"OS-005",nama:"Rizky Maulana",site:"Site B - Pabrik Timur"},
 {id:"OS-006",nama:"Fitri Handayani",site:"Site B - Pabrik Timur"}
];
var SITES=["Site A - Gedung Pusat","Site B - Pabrik Timur"];
var KEY="absensi_os_v1";
var data=[];
try{var raw=localStorage.getItem(KEY);if(raw)data=JSON.parse(raw)||[];}catch(e){data=[];}
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));}catch(e){}}
function $(i){return document.getElementById(i);}
function p2(n){return n<10?"0"+n:""+n;}
function ymd(d){return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate());}
function hms(d){return p2(d.getHours())+":"+p2(d.getMinutes())+":"+p2(d.getSeconds());}
function fmtDate(s){var a=s.split("-");return a[2]+"/"+a[1]+"/"+a[0];}
function empById(id){for(var i=0;i<EMP.length;i++)if(EMP[i].id===id)return EMP[i];}
function find(id,tgl){for(var i=0;i<data.length;i++)if(data[i].id===id&&data[i].tgl===tgl)return data[i];}

// init pilihan
EMP.forEach(function(e){var o=document.createElement("option");o.value=e.id;o.textContent=e.id+" - "+e.nama;$("emp").appendChild(o);});
$("empTable").innerHTML=EMP.map(function(e){return "<tr><td>"+e.id+"</td><td>"+e.nama+"</td><td>"+e.site+"</td></tr>";}).join("");
$("fSite").innerHTML='<option value="">Semua site</option>'+SITES.map(function(s){return '<option>'+s+'</option>';}).join("");

function tick(){var d=new Date();$("clock").textContent=hms(d);
 $("today").textContent=d.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"});}
setInterval(tick,1000);tick();

function showMsg(t,ok){var m=$("msg");m.className="msg "+(ok?"ok":"er");m.textContent=t;}
function status(){
 var e=empById($("emp").value),r=find(e.id,ymd(new Date()));
 var t="<b>"+e.nama+"</b> &middot; "+e.site+"<br>";
 if(!r)t+="Status hari ini: belum absen masuk.";
 else if(!r.pulang)t+="Status hari ini: masuk pukul "+r.masuk+", belum absen pulang.";
 else t+="Status hari ini: masuk "+r.masuk+", pulang "+r.pulang+" (selesai).";
 $("status").innerHTML=t;
}

function absen(jenis){
 var e=empById($("emp").value),now=new Date(),tgl=ymd(now),r=find(e.id,tgl);
 if(jenis==="masuk"){
  if(r){showMsg("Gagal: "+e.nama+" sudah absen masuk hari ini pukul "+r.masuk+".",false);return;}
  data.push({id:e.id,nama:e.nama,site:e.site,tgl:tgl,masuk:hms(now),pulang:""});
  showMsg("Berhasil: absen masuk "+e.nama+" pukul "+hms(now)+".",true);
 }else{
  if(!r){showMsg("Gagal: "+e.nama+" belum absen masuk, tidak bisa absen pulang.",false);return;}
  if(r.pulang){showMsg("Gagal: "+e.nama+" sudah absen pulang hari ini pukul "+r.pulang+".",false);return;}
  r.pulang=hms(now);
  showMsg("Berhasil: absen pulang "+e.nama+" pukul "+r.pulang+".",true);
 }
 save();status();render();
}

function render(){
 var fd=$("fDate").value,fs=$("fSite").value;
 var list=data.filter(function(r){return (!fd||r.tgl===fd)&&(!fs||r.site===fs);});
 list.sort(function(a,b){return (b.tgl+b.masuk).localeCompare(a.tgl+a.masuk);});
 $("sTot").textContent=list.length;
 $("sIn").textContent=list.length;
 $("sOut").textContent=list.filter(function(r){return r.pulang;}).length;
 if(!list.length){$("rows").innerHTML='<tr><td colspan="6" class="empty">Belum ada data absensi.</td></tr>';return;}
 $("rows").innerHTML=list.map(function(r){
  return "<tr><td>"+r.nama+"</td><td>"+r.site+"</td><td>"+fmtDate(r.tgl)+"</td><td>"+r.masuk+"</td><td>"+(r.pulang||"-")+"</td><td>"+
  (r.pulang?'<span class="badge b1">Selesai</span>':'<span class="badge b2">Belum pulang</span>')+"</td></tr>";}).join("");
}

$("bIn").onclick=function(){absen("masuk");};
$("bOut").onclick=function(){absen("pulang");};
$("emp").onchange=function(){status();$("msg").className="msg";};
$("fDate").onchange=render;$("fSite").onchange=render;
$("bReset").onclick=function(){$("fDate").value="";$("fSite").value="";render();};
var armed=false;
$("bClear").onclick=function(){
 if(!armed){armed=true;this.textContent="Klik lagi untuk konfirmasi hapus";var b=this;setTimeout(function(){armed=false;b.textContent="Hapus Semua Riwayat";},3000);return;}
 data=[];save();armed=false;this.textContent="Hapus Semua Riwayat";status();render();showMsg("Semua riwayat dihapus.",true);
};
status();render();
