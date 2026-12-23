{
const $ = id => document.getElementById(id), C = ICERIK;
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const oku = (k, y) => { try { return JSON.parse(localStorage.getItem("matbah-" + k)) ?? y } catch { return y } };
const yaz = (k, v) => { try { localStorage.setItem("matbah-" + k, JSON.stringify(v)) } catch {} };
const tus = f => e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f(e) } };

/* giriş duvarı: [x%, y%, genişlik] geniş ekran ve telefon için ayrı */
const YER = [
  [[56, 6, "min(31vw,62vh)"], [33, 4, "60vw"]], [[36, 13, "min(14vw,28vh)"], [5, 6.5, "25vw"]],
  [[89, 47, "min(9vw,19vh)"], [71, 40.5, "23vw"]], [[8, 9, "min(19vw,36vh)"], [5, 39, "38vw"]],
  [[77, 68, "min(11vw,20vh)"], [57, 54.5, "28vw"]], [[88, 10, "min(9vw,18vh)"], [9, 24.5, "15vw"]]
];
const dar = matchMedia("(max-width:640px)");
const yerles = () => document.querySelectorAll(".delik").forEach((d, i) => { const [x, y, w] = YER[i][+dar.matches]; d.style.cssText = `--x:${x}%;--y:${y}%;--w:${w}` });
$("delikler").innerHTML = C.delikler.map(([g, a], i) => `<button class="delik" data-n="${i}"><i><img src="gorseller/${g}" alt=""></i><b>${a}</b></button>`).join("");
yerles(); dar.addEventListener("change", yerles);
$("bas").addEventListener("pointermove", e => { const s = $("delikler").style; s.setProperty("--mx", (e.clientX / innerWidth * 2 - 1).toFixed(2)); s.setProperty("--my", (e.clientY / innerHeight * 2 - 1).toFixed(2)) });
$("delikler").addEventListener("click", e => {
  const b = e.target.closest(".delik"); if (!b) return;
  const [, a, t, git, g] = C.delikler[b.dataset.n], r = b.getBoundingClientRect(), s = $("bakis").style;
  s.setProperty("--cx", r.left + r.width / 2 + "px"); s.setProperty("--cy", r.top + r.width / 2 + "px"); s.setProperty("--r", r.width / 2 + "px");
  $("b-img").src = "gorseller/" + g; $("b-img").alt = a; $("b-ad").textContent = a; $("b-yazi").textContent = t; $("b-git").href = "#" + git;
  $("bakis").showModal();
});
$("b-kapat").addEventListener("click", () => $("bakis").close());
$("b-git").addEventListener("click", () => $("bakis").close());

/* düz bölümler */
$("taslak").hidden = !C.taslak;
$("adimlar").innerHTML = C.adimlar.map(([a, t, y, g]) => `<li><div class="kemer"><img src="gorseller/${g}" loading="lazy" alt=""></div><h3>${a}</h3><p>${t}</p><small>${y}</small></li>`).join("");
$("katlar").innerHTML = C.katlar.map(([a, b, c]) => `<li><b>${a}</b><i>${b}</i>${c}</li>`).join("");
$("kimler").innerHTML = C.kimler.map(([a, b, c]) => `<li><b>${a}</b><i>${b}</i>${c}</li>`).join("");
$("mobilyalar").innerHTML = C.mobilyalar.map(([a, g, t]) => `<figure><img src="gorseller/${g}" loading="lazy" alt="${a}"><figcaption><h3>${a}</h3><p>${t}</p></figcaption></figure>`).join("");
$("menu").innerHTML = C.menu.map(([b, l]) => `<h3>${b}</h3><ul>${l.map(([a, t]) => `<li><b>${a}</b><span>${t}</span></li>`).join("")}</ul>`).join("");
$("zaman").innerHTML = C.tarihce.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join("");

/* film */
const V = $("video"); V.src = C.film.dosya; V.poster = C.film.kapak;
$("oynat").addEventListener("click", () => { $("oynat").hidden = true; V.controls = true; V.play().catch(() => {}); V.focus() });
V.addEventListener("ended", () => { V.controls = false; $("oynat").hidden = false; V.load() });

/* dönen dolap */
const KAP = `<svg viewBox="0 0 130 90" aria-hidden="true"><defs><linearGradient id="bk" x1="0" x2="1"><stop stop-color="#7d3514"/><stop offset=".35" stop-color="#e99a63"/><stop offset=".6" stop-color="#b85a26"/><stop offset="1" stop-color="#6b2c10"/></linearGradient></defs>`;
const SEKIL = [
  KAP + `<path d="M12 78Q14 26 65 22Q116 26 118 78Z" fill="url(#bk)"/><circle cx="65" cy="15" r="8" fill="url(#bk)"/><rect x="4" y="77" width="122" height="7" rx="3.5" fill="#5d2610"/></svg>`,
  KAP + `<path d="M8 46H122Q116 84 65 84Q14 84 8 46Z" fill="url(#bk)"/><ellipse cx="65" cy="46" rx="57" ry="9" fill="#f0c39c"/></svg>`,
  KAP + `<path d="M12 60Q14 18 65 14Q116 18 118 60Z" fill="url(#bk)" transform="rotate(-24 118 60)"/><path d="M8 66H122Q114 88 65 88Q16 88 8 66Z" fill="url(#bk)"/></svg>`,
  KAP + `<ellipse cx="65" cy="74" rx="62" ry="11" fill="#fffaf0"/><path d="M26 71Q30 38 65 36Q100 38 104 71Z" fill="url(#bk)"/><circle cx="65" cy="31" r="6" fill="url(#bk)"/></svg>`
];
$("tambur").innerHTML = C.cevir.map(([a, t], i) => `<div style="transform:rotateY(${i * 90}deg) translateZ(110px)"><h3>${a}</h3><p>${t}</p>${SEKIL[i]}</div>`).join("");
let tur = 0;
const cevir = () => { tur++; $("tambur").style.setProperty("--aci", tur * -90 + "deg"); yuz() };
const yuz = () => [...$("tambur").children].forEach((d, i) => d.setAttribute("aria-hidden", i !== tur % 4));
yuz(); $("cevir").addEventListener("click", cevir); $("tambur").parentNode.addEventListener("click", cevir);

/* gezi */
const DIS = "30,380 1080,380 1080,24 1972,24 1972,642 1787,642 1787,518 1266,518 1266,642 1076,642 1076,1088 30,1088";
const DUVAR = {
  zemin: "M229 380V1088M30 642H229M30 830H229M889 380V1088M889 820H1076M1076 380V642M1266 24V230M1266 290V518M1080 290H1266M1080 197H1266M1322 24V230H1440M1445 24V287H1605V24M1445 516V354H1605V516M1787 24V518M1605 290H1787M1605 378H1787M1080 445H1266",
  birinci: "M229 380V1088M30 642H229M30 830H229M889 380V1088M889 642H1076M889 820H1076M1076 380V642M1266 290V518M1080 290H1266M1322 24V230H1440V516M1080 380H1266M1445 24V290H1610V24M1445 350H1610V516M1672 24V290H1790M1610 378H1790V516M1080 445H1266"
};
const SEKIZ = "425,527 691,527 761,597 761,864 691,934 425,934 354,864 354,597";
let kat = "zemin", sira = 0;
function gez(k, i, odak) {
  kat = k; sira = i;
  const L = C.gezi[k], d = L[i];
  for (const t of ["zemin", "birinci"]) $("t-" + t).setAttribute("aria-selected", t === k);
  $("sahne").innerHTML = d.gorsel ? `<img src="gorseller/${d.gorsel}" alt="${d.ad}, iç mekân görseli">` : `<div>Işıklar söndü, film başlıyor</div>`;
  $("plan").innerHTML = `<polygon class="dis" points="${DIS}"/>` +
    L.map((o, n) => o.alan.map(([x, y, w, h]) => `<rect class="oda${n === i ? " on" : ""}" data-n="${n}" x="${x}" y="${y}" width="${w}" height="${h}"/>`).join("")).join("") +
    `<polygon class="hat" points="${SEKIZ}"/><path class="hat" d="${DUVAR[k]}"/>` +
    L.map((o, n) => `<g role="button" tabindex="0" data-n="${n}" aria-label="${n + 1}. ${o.ad}"><circle cx="${o.yer[0]}" cy="${o.yer[1]}" r="64"/><text x="${o.yer[0]}" y="${o.yer[1] + 26}">${n + 1}</text></g>`).join("");
  $("duraklar").innerHTML = L.map((o, n) => `<li><button data-n="${n}" aria-current="${n === i}">${o.ad}</button></li>`).join("");
  $("durak").innerHTML = `<small>${d.konu}</small><h2>${d.ad}</h2><p>${d.yazi}</p><div class="ileri"><button data-y="-1" aria-label="Önceki durak">←</button><button data-y="1" aria-label="Sonraki durak">→</button></div>`;
  if (odak) $("plan").querySelector(`g[data-n="${i}"]`).focus();
}
const sec = e => { const n = e.target.closest("[data-n]"); if (n) gez(kat, +n.dataset.n, e.type === "keydown") };
$("plan").addEventListener("click", sec); $("plan").addEventListener("keydown", tus(sec));
$("duraklar").addEventListener("click", e => { const b = e.target.closest("[data-n]"); if (b) { gez(kat, +b.dataset.n); const a = $("duraklar").querySelector("[aria-current=true]"); a.focus({ preventScroll: true }); a.scrollIntoView({ block: "nearest", inline: "center" }) } });
$("durak").addEventListener("click", e => {
  const y = +(e.target.dataset.y || 0); if (!y) return;
  let k = kat, i = sira + y;
  if (i < 0 || i >= C.gezi[k].length) { k = k === "zemin" ? "birinci" : "zemin"; i = y > 0 ? 0 : C.gezi[k].length - 1 }
  gez(k, i); $("durak").querySelector(`[data-y="${y}"]`).focus({ preventScroll: true });
});
for (const t of ["zemin", "birinci"]) $("t-" + t).addEventListener("click", () => gez(t, 0));
gez("zemin", 0);

/* rezervasyon: masalar planın koordinatlarında [no, kişi, x, y, genişlik, yükseklik] */
const MASA = [
  [1, 2, 1809, 37, 26, 24], [2, 2, 1809, 70, 26, 24], [3, 2, 1809, 103, 26, 24],
  [4, 4, 1919, 60, 44, 36], [5, 4, 1919, 143, 44, 36], [6, 4, 1919, 228, 44, 36],
  [7, 2, 1809, 438, 26, 24], [8, 2, 1809, 471, 26, 24], [9, 2, 1809, 504, 26, 24],
  [10, 4, 1919, 446, 44, 36], [11, 8, 1837, 570, 82, 36]
];
const p2 = n => String(n).padStart(2, "0"), anahtar = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const tarih = (k, u) => { const [y, a, g] = k.split("-"); return new Date(y, a - 1, g).toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: u || "long" }) };
const gunler = []; { const d = new Date(); d.setHours(0, 0, 0, 0); while (gunler.length < 14) { d.setDate(d.getDate() + 1); if (d.getDay() !== C.kapaliGun) gunler.push(anahtar(d)) } }
let rez = oku("rezervasyon", []); if (!Array.isArray(rez)) rez = [];
let f = Object.assign({ gun: gunler[0], saat: C.seanslar[3], kisi: 2, masa: 0, isim: "" }, oku("form", {}));
if (!gunler.includes(f.gun)) f.gun = gunler[0];
if (!C.seanslar.includes(f.saat)) f.saat = C.seanslar[0];
$("gun").innerHTML = gunler.map(g => `<option value="${g}">${tarih(g)}</option>`).join("");
$("kisi").innerHTML = [1, 2, 3, 4, 5, 6, 7, 8].map(n => `<option value="${n}">${n} kişi</option>`).join("");
$("gun").value = f.gun; $("kisi").value = f.kisi; $("isim").value = f.isim;

/* örnek doluluk: aynı gün ve saat hep aynı sonucu verir */
const dolu = (no, g, s) => { let h = 7; for (const c of g + s + "/" + no) h = (h * 31 + c.charCodeAt(0)) >>> 0; h = Math.imul(h ^ h >>> 15, 2654435761); h = (h ^ h >>> 13) >>> 0; return h % 100 < 34 || rez.some(r => r.gun === g && r.saat === s && r.masa === no) };
const uygun = m => m[1] >= f.kisi && !dolu(m[0], f.gun, f.saat);
const sandalye = ([, k, x, y, w, h]) => {
  const s = (a, b) => `<rect class="s" x="${a}" y="${b}" width="9" height="9" rx="2"/>`;
  if (k === 2) return s(x + w + 2, y + h / 2 - 4.5);
  const n = k === 8 ? 3 : 2; let r = "";
  for (let i = 0; i < n; i++) { const a = x + w * (i + .5) / n - 4.5; r += s(a, y - 11) + s(a, y + h + 2) }
  return k === 8 ? r + s(x - 11, y + h / 2 - 4.5) + s(x + w + 2, y + h / 2 - 4.5) : r;
};
function ciz(odak) {
  const secili = MASA.find(m => m[0] === f.masa);
  if (secili && !uygun(secili)) f.masa = 0;
  $("saat").innerHTML = C.seanslar.map(s => `<button type="button" data-s="${s}" aria-pressed="${s === f.saat}">${s}</button>`).join("");
  $("masalar").innerHTML = `<rect x="1792" y="32" width="14" height="100" fill="#1d1a18"/><rect x="1792" y="432" width="14" height="100" fill="#1d1a18"/>
    <path d="M1784 290H1834M1862 290H1978M1784 378H1834M1862 378H1978" stroke="#1d1a18" stroke-width="4"/>
    <text class="y" x="1886" y="338">giriş</text><text class="y" transform="translate(1801 82) rotate(-90)" style="fill:#fff">sedir</text><text class="y" transform="translate(1801 482) rotate(-90)" style="fill:#fff">sedir</text>` +
    MASA.map(m => { const [no, k, x, y, w, h] = m, u = uygun(m); return `<g class="m" role="button" tabindex="${u ? 0 : -1}" data-m="${no}" aria-disabled="${!u}" aria-pressed="${no === f.masa}" aria-label="Masa ${no}, ${k} kişilik${u ? "" : ", uygun değil"}">${sandalye(m)}<rect class="t" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/><text x="${x + w / 2}" y="${y + h / 2 + 4}">${no}</text></g>` }).join("");
  const n = MASA.filter(uygun).length, m = MASA.find(m => m[0] === f.masa);
  $("durum").textContent = m ? `Masa ${m[0]} seçildi, ${m[1]} kişilik${m[0] === 11 ? " ortak sofra" : ""}.` : n ? `Bu saatte ${n} masa uygun. Plandan birini seç; soluk masalar dolu ya da küçük.` : "Bu saatte uygun masa yok. Başka bir saat ya da gün dene.";
  $("ayirt").disabled = !m;
  if (odak) $("masalar").querySelector(`[data-m="${odak}"]`)?.focus();
  yaz("form", f);
}
const masaSec = e => { const g = e.target.closest("[data-m]"); if (g && g.getAttribute("aria-disabled") !== "true") { f.masa = +g.dataset.m; ciz(e.type === "keydown" && f.masa) } };
$("masalar").addEventListener("click", masaSec); $("masalar").addEventListener("keydown", tus(masaSec));
$("saat").addEventListener("click", e => { if (e.target.dataset.s) { f.saat = e.target.dataset.s; ciz(); $("saat").querySelector("[aria-pressed=true]").focus() } });
$("gun").addEventListener("change", e => { f.gun = e.target.value; ciz() });
$("kisi").addEventListener("change", e => { f.kisi = +e.target.value; ciz() });
$("isim").addEventListener("input", e => { f.isim = e.target.value; yaz("form", f) });
function biletler() {
  $("biletler").innerHTML = rez.map((r, i) => `<div class="bilet"><strong>${esc(r.isim)}, masan hazır</strong><button data-i="${i}">İptal et</button><p>${esc(tarih(r.gun))}, saat ${esc(r.saat)}. Masa ${esc(r.masa)}, ${esc(r.kisi)} kişi.<br>Örnek kayıt no: ${esc(r.kod)}</p></div>`).join("");
}
$("form").addEventListener("submit", e => {
  e.preventDefault();
  const isim = f.isim.trim();
  if (!isim) { $("isim").value = ""; $("isim").reportValidity(); return }
  if (!f.masa) return;
  rez.unshift({ gun: f.gun, saat: f.saat, kisi: f.kisi, masa: f.masa, isim, kod: "MTB-" + f.gun.slice(8) + f.saat.slice(0, 2) + p2(f.masa) });
  yaz("rezervasyon", rez); f.masa = 0; biletler(); ciz(); $("biletler").scrollIntoView({ block: "nearest" });
});
$("biletler").addEventListener("click", e => { if (e.target.dataset.i) { rez.splice(+e.target.dataset.i, 1); yaz("rezervasyon", rez); biletler(); ciz() } });
biletler(); ciz();
}
