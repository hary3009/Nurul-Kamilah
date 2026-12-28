const KEY="nurulKamilahV1";
const seed={pin:"123456",jamaah:[
{id:1,sulthon:"Contoh Jamaah Satu",jasadiyah:"Nama Asli Satu",wa:"6281200000001",aktifMulai:"2026-01",status:"aktif"},
{id:2,sulthon:"Contoh Jamaah Dua",jasadiyah:"Nama Asli Dua",wa:"6281200000002",aktifMulai:"2026-01",status:"aktif"},
{id:3,sulthon:"Contoh Jamaah Tiga",jasadiyah:"Nama Asli Tiga",wa:"",aktifMulai:"2026-10",status:"aktif"}],
bayar:[],kas:[],aset:[
{id:1,nama:"Sound System",jumlah:1,status:"ada",ket:"Di majelis"},
{id:2,nama:"Karpet",jumlah:6,status:"ada",ket:"Gulung"},
{id:3,nama:"Kursi Plastik",jumlah:50,status:"dipinjam",ket:"Dipinjam jamaah"},
{id:4,nama:"Dispenser",jumlah:1,status:"rusak",ket:"Perlu servis"}]};
let DB=JSON.parse(localStorage.getItem(KEY)||"null")||structuredClone(seed);
function save(){localStorage.setItem(KEY,JSON.stringify(DB))}
function rp(n){return "Rp"+Number(n||0).toLocaleString("id-ID")}
function bulanIni(){return new Date().toISOString().slice(0,7)}
let BULAN=bulanIni();
const JENIS=[{id:"kabilah",nama:"Kabilah",nominal:40000},{id:"pusat",nama:"Pusat",nominal:100000}];
function totalBayar(jid,jenis,bulan=BULAN){return DB.bayar.filter(b=>b.jamaahId==jid&&b.jenis==jenis&&b.bulan==bulan).reduce((s,b)=>s+ +b.nominal,0)}
function statusBayar(jid,jenis,nominal,bulan=BULAN){let t=totalBayar(jid,jenis,bulan);return t>=nominal?"lunas":t>0?"sebagian":"belum"}
function esc(s){return String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
