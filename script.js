// ===== PENGATURAN TOKO (boleh diedit) =====
const CONFIG = {
  whatsapp: "62895622903587", // awali 62, tanpa + atau spasi
  qris: "assets/qris.svg",
  ewallet: { "GoPay / ShopeePay": "0895622903587", "DANA": "0895618345140" },
  pinAdmin: "ganti-pin-ini",
  biayaSellerYoutube: 6000
};

// ===== PRODUK: ubah harga di angka, tanpa titik =====
const H1="1 hari", H3="3 hari", H7="7 hari", B1="1 bulan";
const JADWAL="Wajib atur jadwal login dengan admin. Login membutuhkan kode verifikasi; customer dan admin harus standby. Jangan login sebelum mendapat konfirmasi admin.";
const P=(id,name,desc,plans,note="")=>({id,name,desc,plans,note});
const PRODUK=[
P("netflix","Netflix","Streaming film dan serial.",{"1U":{[H1]:7000,[H3]:14000,[H7]:18000,[B1]:40000},"2U":{[B1]:28000},"SEMPRIV":{[B1]:49000}}),
P("canva","Canva Designer","Aplikasi desain premium.",{"Canva Designer":{[H1]:2000,[H3]:4000,[H7]:5000,[B1]:10000,"2 bulan":12000,"3 bulan":15000,"4 bulan":18000}},"Wajib memasukkan email Canva."),
P("youtube","YouTube","YouTube Premium.",{"FAMPLAN":{[B1]:12000,"2 bulan":20000},"INDPLAN":{[B1]:20000}},"Akun Seller tambah Rp6.000. Akun Customer: satu email maksimal 2 kali berlangganan Premium (kebijakan YouTube). Jika sudah 2 kali, wajib pakai email lain."),
P("capcut","CapCut","Edit video premium.",{"SHARING":{[H7]:18000,[B1]:35000},"PRIVATE":{[H7]:26000,[B1]:48000}}),
P("prime","Prime Video","Streaming film dan serial.",{"SHARING":{[H1]:4000,[H3]:8000,[H7]:12000},"ANLIM":{[B1]:20000},"PRIVATE":{[B1]:35000}}),
P("viu","Viu","Drama dan variety show Asia.",{"ANLIM":{[H1]:3000,[H3]:6000,[H7]:10000,[B1]:15000}}),
P("disney","Disney","Streaming film dan serial.",{"SHARING":{[H1]:5000,[H3]:12000,[H7]:20000,[B1]:35000}},JADWAL),
P("loklok","Loklok","Streaming film dan drama.",{"BASIC":{[B1]:25000},"STANDARD":{[B1]:30000}},"Basic tidak bisa digunakan di TV. Standard mendukung TV."),
P("spotify","Spotify","Musik premium.",{"FAMPLAN":{[B1]:25000}},"Akun Seller: akun disediakan seller, tanpa biaya tambahan.\nAkun Customer: memakai akunmu dengan sistem replace, followers berpotensi hilang.\nNo Replace bisa jika akun belum pernah berlangganan Spotify Premium."),
P("wetv","WeTV","Drama dan hiburan Asia.",{"SHARING":{[H1]:5000,[H3]:7000,[H7]:10000,[B1]:15000},"ANLIM":{[B1]:25000},"STANDARD":{[B1]:40000}}),
P("iqiyi","iQIYI","Drama dan anime.",{"SHARING":{[H1]:4000,[H3]:8000,[H7]:10000,[B1]:15000},"ANLIM":{[B1]:25000},"PRIVATE":{[B1]:45000}}),
P("vidio","Vidio Platinum","Pilih jenis perangkat dulu.",{"Mobile / Private":{[H1]:10000,[H3]:15000,[H7]:20000,[B1]:38000},"Mobile / Sharing":{"1 bulan (2U)":28000},"All Device / Private":{[H1]:14000,[H3]:21000,[H7]:32000,[B1]:56000},"All Device / Sharing":{"1 bulan (2U)":35000}}),
P("gpt","GPT Plus","Akses ChatGPT Plus.",{"SHARE 5U":{[H1]:14000,[H3]:19000,[H7]:26000,[B1]:55000}},JADWAL),
P("ms365","Microsoft 365","Aplikasi produktivitas Microsoft.",{"FAMPLAN":{[B1]:15000}}),
P("bstation","Bstation","Anime dan video.",{"SHARING":{[B1]:15000},"PRIVATE":{[B1]:43000}}),
P("picsart","PicsArt","Edit foto dan desain.",{"SHARING":{[B1]:15000},"PRIVATE":{"2 bulan":25000}}),
P("youku","Youku","Drama dan hiburan Asia.",{"SHARING":{[B1]:15000}}),
P("duolingo","Duolingo","Belajar bahasa.",{"FAMPLAN":{[B1]:20000}}),
P("wattpad","Wattpad","Baca cerita.",{"SHARING":{[B1]:15000}})
];

const LOGO={
  netflix:{url:"https://cdn.simpleicons.org/netflix/E50914",icon:"🎬"},
  canva:{url:"https://cdn.simpleicons.org/canva/00C4CC",icon:"🎨"},
  youtube:{url:"https://cdn.simpleicons.org/youtube/FF0000",icon:"▶️"},
  capcut:{url:"https://cdn.simpleicons.org/capcut/000000",icon:"✂️"},
  prime:{url:"https://cdn.simpleicons.org/primevideo/00A8E1",icon:"🎬"},
  viu:{url:"https://cdn.simpleicons.org/viu/F5C518",icon:"📺"},
  disney:{url:"https://cdn.simpleicons.org/disneyplus/113CCF",icon:"✨"},
  loklok:{url:"",icon:"🎞️"},
  spotify:{url:"https://cdn.simpleicons.org/spotify/1DB954",icon:"🎵"},
  wetv:{url:"",icon:"📺"},
  iqiyi:{url:"https://cdn.simpleicons.org/iqiyi/00CC66",icon:"🎬"},
  vidio:{url:"",icon:"📺"},
  gpt:{url:"https://cdn.simpleicons.org/openai/412991",icon:"🤖"},
  ms365:{url:"https://cdn.simpleicons.org/microsoft365/D83B01",icon:"💻"},
  bstation:{url:"https://cdn.simpleicons.org/bilibili/00A4DB",icon:"🎞️"},
  picsart:{url:"https://cdn.simpleicons.org/picsart/000000",icon:"🎨"},
  youku:{url:"",icon:"🎬"},
  duolingo:{url:"https://cdn.simpleicons.org/duolingo/58CC02",icon:"🦉"},
  wattpad:{url:"https://cdn.simpleicons.org/wattpad/FF500A",icon:"📖"}
};
const AWAL={mode:"auto",promo:"",products:{},
faq:[["Bagaimana cara memesan?","Pilih produk, plan, dan durasi, isi data, lalu buat pesanan."],["Bagaimana cara membayar?","Pilih QRIS, GoPay/ShopeePay, atau DANA, lalu konfirmasi ke WhatsApp. Pembayaran dicek manual oleh admin."],["Berapa lama pesanan diproses?","[Isi estimasi waktu proses]"],["Bagaimana menghubungi admin?","Tekan tombol Hubungi Admin (09.00–22.00 WIB)."],["Bagaimana ketentuan garansi?","Wajib mengirim screenshot login saat pemesanan. Klaim diproses maksimal 3 × 24 jam. [Tambahkan ketentuan lain]"]],
testi:[["[Inisial]","[Contoh: isi dengan testimoni asli customer]",""]]};

// ===== PROGRAM =====
const $=s=>document.querySelector(s), KEY="salmaStore";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rp=n=>"Rp"+n.toLocaleString("id-ID");
const opt=a=>a.map(x=>`<option>${esc(x)}</option>`).join("");
let lokal={};try{lokal=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const pub=window.PUBLISHED||{};
let S={...AWAL,...pub,...lokal,products:{...pub.products,...lokal.products}};
const produk=()=>PRODUK.map(p=>({...p,...S.products[p.id]}));
const wa=t=>`https://wa.me/${CONFIG.whatsapp}${t?"?text="+encodeURIComponent(t):""}`;
const dlg=$("#dlg"),isi=$("#isi");
const buka=h=>{isi.innerHTML=h;if(!dlg.open)dlg.showModal()};
$(".x").onclick=()=>dlg.close();

function status(){
  const jam=+new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Jakarta",hour:"2-digit",hourCycle:"h23"}).format(new Date());
  const on=S.mode==="auto"?jam>=9&&jam<22:S.mode==="open";
  $("#status").textContent=on?"🟢 OPEN":"🔴 CLOSED";
}
function render(){
  const q=$("#cari").value.toLowerCase();
  $("#grid").innerHTML = produk()
  .filter(p => p.name.toLowerCase().includes(q))
  .map(p => {
    const logo = LOGO[p.id] || {url:"", icon:"📱"};
    const harga = Math.min(...Object.values(p.plans).flatMap(Object.values));

    return `
      <button class="produk-card" data-id="${p.id}">
        <div class="product-logo">
          ${logo.url
            ? `<img src="${logo.url}" alt="Logo ${esc(p.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.hidden=false">`
            : ""}
          <span ${logo.url ? "hidden" : ""}>${logo.icon}</span>
        </div>
        <b>${esc(p.name)}</b>
        <small>Mulai ${rp(harga)}</small>
        <span class="lihat-produk">Lihat produk ✧</span>
      </button>
    `;
  }).join("") || "<p>Aplikasi tidak ditemukan.</p>";
  $("#testi").innerHTML = `
  <div class="testi-link">
    <p>Lihat pengalaman dan bukti transaksi customer Salma Store ♡</p>
    <a class="btn" href="https://t.me/slmaarchive" target="_blank" rel="noopener">
      Lihat Semua Testimoni ✧
    </a>
  </div>
`;
  $("#faqList").innerHTML=S.faq.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
  $("#promo").textContent=S.promo;
  $("#gApp").innerHTML='<option value="">Pilih aplikasi</option>'+opt(produk().map(p=>p.name));
  status();
}
function pesan(id){
  const p=produk().find(x=>x.id===id), keys=Object.keys(p.plans), vid=id==="vidio", akun=id==="youtube"||id==="spotify";
  buka(`<h2>${esc(p.name)}</h2><p>${esc(p.desc)}</p><p class="note pre">${esc(p.note)}</p>
  <details open><summary>Daftar harga</summary>${Object.entries(p.plans).map(([k,d])=>`<p><b>${esc(k)}</b><br>${Object.entries(d).map(([t,h])=>`${esc(t)}: ${rp(h)}`).join("<br>")}</p>`).join("")}</details>
  <form id="fo">
  ${vid?`<label>Perangkat<select id="dev" required><option value="">Pilih perangkat dulu</option>${opt([...new Set(keys.map(k=>k.split(" / ")[0]))])}</select></label>`:""}
  <label>Plan<select id="plan" required></select></label><label>Durasi<select id="dur" required></select></label>
  ${akun?`<label>Pilihan akun<select id="akun">${opt(id==="youtube"?["Akun Customer","Akun Seller"]:["Akun Seller","Akun Customer"])}</select></label>`:""}
  ${id==="spotify"?`<label class="cek" id="nr"><input type="checkbox" id="noRep">Minta No Replace (akun belum pernah Premium)</label>`:""}
  <label>Jumlah<input id="qty" type="number" min="1" max="99" value="1" required></label>
  <label>Nama<input id="nama" required></label>
  <label>Nomor WhatsApp<input id="hp" type="tel" pattern="(\\+?62|0)8[0-9]{7,12}" title="Contoh: 081234567890" required></label>
  <label><span id="lm"></span><input id="email" type="email"></label>
  <label>Catatan tambahan (jangan isi password/PIN)<textarea id="cat"></textarea></label>
  <label>Metode pembayaran<select id="bayar" required><option value="">Pilih metode</option>${opt(["QRIS",...Object.keys(CONFIG.ewallet)])}</select></label>
  <div id="ring" class="note pre"></div><button class="btn">Buat pesanan</button></form><div id="pay"></div>`);
  const v=s=>$(s)?.value.trim()||"";
  const plans=()=>{const d=v("#dev");$("#plan").innerHTML=opt(vid?(d?keys.filter(k=>k.startsWith(d+" / ")):[]):keys);durasi()};
  const durasi=()=>{$("#dur").innerHTML=opt(Object.keys(p.plans[v("#plan")]||{}))};
  const hitung=()=>{
    const cust=v("#akun")==="Akun Customer", wajib=id==="canva"||(akun&&cust);
    $("#lm").textContent=id==="canva"?"Email Canva (Wajib)":wajib?"Email akun (Wajib)":"Email (opsional)";
    $("#email").required=wajib;
    if($("#nr"))$("#nr").hidden=!cust;
    const h=(p.plans[v("#plan")]?.[v("#dur")]||0)+(id==="youtube"&&!cust?CONFIG.biayaSellerYoutube:0);
    const ok=v("#dur"), q=Math.max(1,Math.floor(+v("#qty"))||1);
    $("#ring").textContent=ok?`Ringkasan: ${p.name} - ${v("#plan")}, ${ok}\n${akun?v("#akun")+"\n":""}${q} × ${rp(h)}\nTotal: ${rp(q*h)}`:"Pilih plan dan durasi.";
    return {h,q};
  };
  plans();hitung();
  $("#fo").oninput=e=>{if(e.target.id==="dev")plans();if(e.target.id==="plan")durasi();hitung();$("#pay").innerHTML=""};
  $("#fo").onsubmit=e=>{
    e.preventDefault();
    const {h,q}=hitung(), m=v("#bayar"), no="SS-"+Date.now().toString(36).toUpperCase()+Math.floor(Math.random()*90+10), no_hp=CONFIG.ewallet[m];
    const extra=[akun&&v("#akun"),id==="spotify"&&v("#akun")==="Akun Customer"&&($("#noRep").checked?"No Replace":"Replace"),v("#email")&&"Email: "+v("#email"),v("#cat")].filter(Boolean).join("; ")||"-";
    const teks=`Halo Salma, saya sudah melakukan pembayaran ♡\n\nNo. pesanan: ${no}\nNama: ${v("#nama")}\nWhatsApp: ${v("#hp")}\nMetode pembayaran: ${m}\n\nDetail pesanan\n\n1. ${p.name} - ${v("#plan")}, ${v("#dur")}\n   ${q} × ${rp(h)} = ${rp(q*h)}\n\nTotal: ${rp(q*h)}\nCatatan: ${extra}\n\nMohon dicek dan diproses yaa kak, terima kasih! 🍅`;
    $("#pay").innerHTML=`<h3>${no}</h3><p>Bayar <b>${rp(q*h)}</b> lewat ${esc(m)}</p>
    ${no_hp?`<p><b>${no_hp}</b> <button class="btn alt" id="salin">Salin nomor</button></p>`:`<img src="${CONFIG.qris}" alt="QRIS Salma Store">`}
    <p class="note">${no_hp?"Kirim ke nomor di atas":"Scan atau simpan QRIS"} sesuai total, simpan bukti bayar, lalu konfirmasi dan lampirkan buktinya. Pembayaran diverifikasi manual oleh admin.</p>
    <a class="btn" target="_blank" rel="noopener" href="${wa(teks)}">Sudah bayar, konfirmasi via WhatsApp</a>`;
    if(no_hp)$("#salin").onclick=ev=>navigator.clipboard.writeText(no_hp).then(()=>ev.target.textContent="Tersalin ✓",()=>ev.target.textContent="Salin manual nomor di samping");
    $("#pay").scrollIntoView();
  };
}
function admin(){
  if(prompt("PIN admin")!==CONFIG.pinAdmin)return;
  const baris=a=>a.map(x=>x.join(" | ")).join("\n");
  buka(`<h2>Dashboard Admin</h2><p class="note">Perubahan hanya tersimpan di perangkat ini. Agar tampil ke semua pengunjung, unduh override.js lalu upload ke folder assets di GitHub. Pesanan tidak masuk ke sini; cek WhatsApp.</p>
  <label>Status toko<select id="aMode"><option value="auto">Otomatis</option><option value="open">Paksa OPEN</option><option value="closed">Tutup / libur</option></select></label>
  <label>Promosi<textarea id="aPromo">${esc(S.promo)}</textarea></label>
  <label>FAQ (satu baris: tanya | jawab)<textarea id="aFaq">${esc(baris(S.faq))}</textarea></label>
  <label>Testimoni (nama | isi | rating; hapus baris untuk menghapus)<textarea id="aTes">${esc(baris(S.testi))}</textarea></label>
  <label>Edit produk<select id="aP">${produk().map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join("")}</select></label><div id="aForm"></div>
  <button class="btn" id="aSave">Simpan</button> <button class="btn alt" id="aDown">Unduh override.js</button> <button class="btn alt" id="aReset">Hapus perubahan lokal</button><p id="aMsg"></p>`);
  $("#aMode").value=S.mode;
  const form=()=>{const p=produk().find(x=>x.id===$("#aP").value);
    $("#aForm").innerHTML=`<label>Deskripsi<textarea id="aDesc">${esc(p.desc)}</textarea></label><label>Ketentuan<textarea id="aNote">${esc(p.note)}</textarea></label>`+Object.entries(p.plans).map(([k,d])=>Object.entries(d).map(([t,h])=>`<label>${k}, ${t}<input type="number" min="0" data-k="${k}" data-t="${t}" value="${h}"></label>`).join("")).join("")};
  const simpan=()=>{
    const p=produk().find(x=>x.id===$("#aP").value), plans=structuredClone(p.plans);
    document.querySelectorAll("[data-k]").forEach(i=>{if(+i.value>0)plans[i.dataset.k][i.dataset.t]=+i.value});
    const pecah=s=>$(s).value.split("\n").filter(x=>x.trim()).map(x=>x.split("|").map(y=>y.trim())).map(a=>[a[0],a[1]||"",a[2]||""]);
    Object.assign(S,{mode:$("#aMode").value,promo:$("#aPromo").value,faq:pecah("#aFaq").map(a=>a.slice(0,2)),testi:pecah("#aTes")});
    S.products[p.id]={desc:$("#aDesc").value,note:$("#aNote").value,plans};
    try{localStorage.setItem(KEY,JSON.stringify(S));$("#aMsg").textContent="Tersimpan di perangkat ini ✓"}catch(e){$("#aMsg").textContent="Penyimpanan diblokir; unduh override.js"}
    render();
  };
  let lama=$("#aP").value;form();
  $("#aP").onchange=()=>{const baru=$("#aP").value;$("#aP").value=lama;simpan();$("#aP").value=lama=baru;form()};
  $("#aSave").onclick=simpan;
  $("#aDown").onclick=()=>{simpan();const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["window.PUBLISHED="+JSON.stringify(S,null,1)]));a.download="override.js";a.click()};
  $("#aReset").onclick=()=>{if(confirm("Hapus semua perubahan lokal?")){try{localStorage.removeItem(KEY)}catch(e){}location.reload()}};
}
$("#grid").onclick=e=>{const b=e.target.closest("button");if(b)pesan(b.dataset.id)};
$("#cari").oninput=render;
document.querySelectorAll(".wa").forEach(a=>a.href=wa("Halo Salma, saya mau tanya ♡"));
$("#adminLink").onclick=e=>{e.preventDefault();admin()};
$("#shot").onchange=e=>{const f=e.target.files[0];$("#prev").hidden=!f;if(f)$("#prev").src=URL.createObjectURL(f)};
$("#fg").onsubmit=e=>{e.preventDefault();const d=[...new FormData(e.target)].map(([k,x])=>`${k}: ${x||"-"}`).join("\n");
  window.open(wa(`FORM GARANSI ♡\n\n${d}\nPassword: \nPIN: \n\n(Screenshot problem saya lampirkan di chat ini)`),"_blank")};
render();setInterval(status,30000);
