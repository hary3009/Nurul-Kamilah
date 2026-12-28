function viewRekap(){let rows=DB.jamaah.map(j=>({j,k:totalBayar(j.id,"kabilah"),p:totalBayar(j.id,"pusat")}));
let tk=rows.reduce((s,r)=>s+r.k,0),tp=rows.reduce((s,r)=>s+r.p,0),belum=rows.filter(r=>r.k<40000||r.p<100000).length;
return `<div class="card"><h3>Rekap ${BULAN}</h3><p>Kabilah terkumpul <b class="green-t">${rp(tk)}</b></p><p>Pusat terkumpul <b class="green-t">${rp(tp)}</b></p><p>Belum lunas <b class="gold-t">${belum} jamaah</b></p>
<button class="btn gold" onclick="exportCSV()">Export CSV Rekap</button><button class="btn outline" onclick="backup()">Backup Data JSON</button></div>
<div class="card"><table><tr><th>Jamaah</th><th>Kabilah</th><th>Pusat</th></tr>${rows.map(r=>`<tr><td>${esc(r.j.jasadiyah||r.j.sulthon)}</td><td>${rp(r.k)}</td><td>${rp(r.p)}</td></tr>`).join("")}</table></div>
<div class="card"><h3>Pengaturan</h3><label>Ganti PIN</label><input id="pinBaru" type="password" inputmode="numeric"><button class="btn green" onclick="DB.pin=pinBaru.value;save();alert('PIN diganti')">Simpan PIN</button></div>`}
function download(nama,isi,tipe){let a=document.createElement("a");a.href=URL.createObjectURL(new Blob([isi],{type:tipe}));a.download=nama;a.click()}
function exportCSV(){let csv="Ismu Sulthon,Ismu Jasadiyah,Bulan,Kabilah,Pusat\n"+DB.jamaah.map(j=>[j.sulthon,j.jasadiyah,BULAN,totalBayar(j.id,"kabilah"),totalBayar(j.id,"pusat")].join(",")).join("\n");download("rekap-nurul-kamilah-"+BULAN+".csv",csv,"text/csv")}
function backup(){download("backup-nurul-kamilah.json",JSON.stringify(DB,null,2),"application/json")}
