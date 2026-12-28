let PAGE="beranda";
function login(){if(pin.value===DB.pin){sessionStorage.setItem("login","1");show()}else alert("PIN salah")}
function logout(){sessionStorage.removeItem("login");location.reload()}
function show(){document.getElementById("login").classList.add("hidden");document.getElementById("app").classList.remove("hidden");render()}
function go(p){PAGE=p;render()}
function openSheet(html){sheet.innerHTML=html+`<button class="btn outline" onclick="closeSheet()">Tutup</button>`;modal.classList.remove("hidden")}
function closeSheet(){modal.classList.add("hidden")}
function viewBeranda(){let t=totalKas();let aktif=DB.jamaah.filter(j=>j.status=="aktif");
let belum=aktif.filter(j=>totalBayar(j.id,"kabilah")<40000||totalBayar(j.id,"pusat")<100000).length;
return `<p class="muted">Assalamualaikum, Bu Bendahara • <input type="month" value="${BULAN}" onchange="BULAN=this.value;render()" style="width:auto;display:inline-block;padding:8px"></p>
<div class="card hero"><div class="muted">SALDO KAS MAJLIS</div><div class="saldo">${rp(t.saldo)}</div><div class="row"><span class="green-t">Masuk ${rp(t.masuk)}</span><span class="red-t">Keluar ${rp(t.keluar)}</span></div></div>
${JENIS.map(x=>{let masuk=DB.jamaah.reduce((s,j)=>s+totalBayar(j.id,x.id),0),target=aktif.length*x.nominal,pct=target?Math.min(100,Math.round(masuk/target*100)):0;
return `<div class="card"><div class="row"><b>Infak ${x.nama} ${rp(x.nominal)}</b><b class="gold-t">${pct}%</b></div><p class="muted">Terkumpul ${rp(masuk)} dari ${rp(target)}</p><div class="progress"><i style="width:${pct}%"></i></div></div>`}).join("")}
<div class="grid"><div class="card"><b class="gold-t">${belum}</b><p class="muted">Jamaah belum lunas</p><button class="btn green" onclick="go('jamaah')">Lihat Jamaah</button></div>
<div class="card"><b class="red-t">${DB.aset.filter(a=>a.status!="ada").length} aset</b><p class="muted">Dipinjam / rusak</p><button class="btn green" onclick="go('aset')">Lihat Aset</button></div></div>`}
function render(){judul.textContent={beranda:"Beranda",jamaah:"Jamaah",kas:"Arus Kas",aset:"Aset",rekap:"Rekap"}[PAGE];
document.querySelectorAll("[data-nav]").forEach(b=>b.classList.toggle("active",b.dataset.nav==PAGE));
main.innerHTML={beranda:viewBeranda,jamaah:viewJamaah,kas:viewKas,aset:viewAset,rekap:viewRekap}[PAGE]()}
if(sessionStorage.getItem("login"))show();
