function viewJamaah(){let q=(window._q||"").toLowerCase();let list=DB.jamaah.filter(j=>(j.sulthon+" "+j.jasadiyah).toLowerCase().includes(q));
return `<input placeholder="Cari Ismu Sulthon / Jasadiyah" value="${esc(window._q||"")}" oninput="window._q=this.value;render()">
<p class="muted">${DB.jamaah.length} jamaah • Bulan <input type="month" value="${BULAN}" onchange="BULAN=this.value;render()" style="width:auto;display:inline-block;padding:8px"></p>
<button class="btn gold" onclick="formJamaah()">+ Tambah Jamaah</button>
<label>Import CSV dari Google Sheets istri</label><input type="file" accept=".csv" onchange="importCSV(this)">
<div style="height:14px"></div>`+list.map(j=>`<div class="card" onclick="detailJamaah(${j.id})"><div class="row"><b>${esc(j.sulthon)}</b><span class="chip ${j.status=="aktif"?"ada":"rusak"}">${esc(j.status)}</span></div><div class="muted">${esc(j.jasadiyah)}</div>
${JENIS.map(x=>`<span class="chip ${statusBayar(j.id,x.id,x.nominal)}">${x.nama}: ${statusBayar(j.id,x.id,x.nominal)}</span>`).join("")}</div>`).join("")}
function formJamaah(){openSheet(`<h3>Tambah Jamaah</h3><label>Ismu Sulthon</label><input id="f_s"><label>Ismu Jasadiyah</label><input id="f_j"><label>No WA (628...)</label><input id="f_w"><label>Aktif mulai</label><input id="f_a" type="month" value="${BULAN}"><button class="btn gold" onclick="simpanJamaah()">Simpan</button>`)}
function simpanJamaah(){DB.jamaah.push({id:Date.now(),sulthon:f_s.value,jasadiyah:f_j.value,wa:f_w.value.replace(/[^0-9]/g,""),aktifMulai:f_a.value,status:"aktif"});save();closeSheet();render()}
function detailJamaah(id){let j=DB.jamaah.find(x=>x.id==id);let total=JENIS.reduce((s,x)=>s+x.nominal,0),dibayar=JENIS.reduce((s,x)=>s+totalBayar(id,x.id),0);
openSheet(`<h3>${esc(j.sulthon)}</h3><p class="muted">${esc(j.jasadiyah)} • ${esc(j.wa||"WA belum ada")}</p>
<div class="card"><div class="row"><span>Total kewajiban ${BULAN}</span><b>${rp(total)}</b></div><div class="row"><span>Sudah dibayar</span><b class="green-t">${rp(dibayar)}</b></div><div class="row"><span>Sisa</span><b class="gold-t">${rp(total-dibayar)}</b></div></div>
${JENIS.map(x=>{let t=totalBayar(id,x.id);return `<div class="card"><div class="row"><b>${x.nama} ${rp(x.nominal)}</b><span class="chip ${statusBayar(id,x.id,x.nominal)}">${statusBayar(id,x.id,x.nominal)}</span></div><p class="muted">Masuk ${rp(t)} • Sisa ${rp(Math.max(0,x.nominal-t))}</p><button class="btn green" onclick="formBayar(${id},'${x.id}')">Catat Pembayaran</button></div>`}).join("")}
<button class="btn outline" onclick="ingatkan(${id})">Ingatkan via WA</button><button class="btn outline" onclick="bukti(${id})">Kirim Bukti Bayar WA</button>`)}
function formBayar(id,jenis){openSheet(`<h3>Catat Pembayaran ${jenis}</h3><label>Nominal (bisa nyicil)</label><input id="b_n" type="number" placeholder="5000"><label>Metode</label><select id="b_m"><option>Tunai</option><option>QRIS</option><option>Transfer</option></select><label>Keterangan</label><input id="b_k"><button class="btn gold" onclick="simpanBayar(${id},'${jenis}')">Pastikan Saldo Masuk, Simpan</button>`)}
function simpanBayar(id,jenis){let n=+b_n.value;if(!n)return alert("Isi nominal");DB.bayar.push({id:Date.now(),jamaahId:id,jenis,bulan:BULAN,nominal:n,metode:b_m.value,ket:b_k.value,tanggal:new Date().toISOString().slice(0,10)});save();detailJamaah(id)}
function waLink(j,teks){if(!j.wa)return alert("Nomor WA jamaah belum ada");window.open("https://wa.me/"+j.wa+"?text="+encodeURIComponent(teks),"_blank")}
function ingatkan(id){let j=DB.jamaah.find(x=>x.id==id);let sisa=JENIS.map(x=>x.nama+" sisa "+rp(Math.max(0,x.nominal-totalBayar(id,x.id)))).join(", ");
waLink(j,`Assalamualaikum ${j.jasadiyah}, izin mengingatkan infak Majlis Nurul Kamilah bulan ${BULAN}: ${sisa}. Jika sudah membayar, mohon konfirmasi ya. Jazakumullah khairan.`)}
function bukti(id){let j=DB.jamaah.find(x=>x.id==id);let rincian=JENIS.map(x=>x.nama+" tercatat "+rp(totalBayar(id,x.id))+" dari "+rp(x.nominal)).join("\n");
waLink(j,`Bukti Bayar Majlis Nurul Kamilah\nNama: ${j.jasadiyah}\nBulan: ${BULAN}\n${rincian}\nTerima kasih, semoga berkah.`)}
function importCSV(input){let f=input.files[0];if(!f)return;f.text().then(t=>{let rows=t.split(/\r?\n/).map(r=>r.split(","));let added=0;
rows.forEach(r=>{if(r[0]&&/^\d+$/.test(r[0].trim())&&r[1]){if(!DB.jamaah.some(j=>j.sulthon==r[1].trim())){DB.jamaah.push({id:Date.now()+added,sulthon:r[1].trim(),jasadiyah:(r[2]||"").trim(),wa:"",aktifMulai:"2026-01",status:"aktif"});added++}}});
save();alert("Import selesai: "+added+" jamaah baru. Pembayaran lama cek manual di Sheets.");render()})}
