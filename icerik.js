/* SİTENİN BÜTÜN İÇERİĞİ BURADA.
   Metin değiştirmek için bu dosyayı, renk değiştirmek için stil.css'in ilk satırlarını düzenle.
   Görsel değiştirmek için gorseller/ klasörüne aynı adla yeni dosyayı koy. */
const ICERIK = {
  taslak: true, // teslimde false yap: üstteki "ön sürüm" satırı ve videodaki not kalkar

  film: { dosya: "video/tanitim.mp4", kapak: "gorseller/servis.jpg", sure: "1 dakika, sessiz" },

  /* giriş duvarındaki delikler: [görsel, ad, tek cümle, gidilecek bölüm, tam ekran görsel] */
  delikler: [
    ["delik-dolap.jpg", "Dolabın içi", "Semahanenin ortasında, içine girilen bir dolap.", "gezi", "dolap.jpg"],
    ["delik-kiler.jpg", "Kiler", "Küpler, kavanozlar, baharat. Kapağı kaldır, kokla.", "gezi", "semahane-kiler.jpg"],
    ["delik-sini.jpg", "Sini", "Bakır kapağın altında ne var?", "dokun", "sini.jpg"],
    ["delik-defter.jpg", "Tarif defterleri", "El yazısıyla bir mutfağın hafızası. Çekmeceleri açabilirsin.", "gezi", "defter.jpg"],
    ["delik-restoran.jpg", "Sofra", "Otuz altı kişilik restoran, sergiden bir kapı ötede.", "sofra", "restoran.jpg"],
    ["delik-kitap.jpg", "Eski kitaplar", "Yüzyıllık yemek kitapları, yan yana.", "gezi", "kitaplar.jpg"]
  ],

  /* bir tarifin yolculuğu: [ad, metin, yer, görsel] */
  adimlar: [
    ["Getir", "Annenden öğrendiğin tarifi anlat. Sesin ve hikâyen kayda geçer.", "Sözlü tarih holü", "anlatilan-mutfak.jpg"],
    ["Karşılaş", "Tarifinin kabını, ölçüsünü, başka mutfaktaki benzerini sergide bul.", "Semahane ve balkon", "ayni-tarif.jpg"],
    ["Pişir", "Araştırma mutfağında dene, avludaki mutfakta birlikte pişir.", "Birinci bodrum ve avlu", "mutfak-cizim.jpg"],
    ["Paylaş", "Pişen yemek ortak sofrada, aynı gün yenir.", "Avlu yapısı ve sofra odaları", "yer-sofrasi.jpg"],
    ["Bırak", "Tarifin arşive girer. Bir sonraki gelen seninkiyle başlar.", "Arşiv ve kütüphane", "defter.jpg"]
  ],

  /* dönen dolabın dört yüzü */
  cevir: [
    ["Soru", "Bu kapağın altında ne var?"],
    ["Nesne", "Bakır sahan. Kapağıyla birlikte sofraya gelen servis kabı."],
    ["Kullanım", "Kapak, yemeği mutfaktan sofraya kadar sıcak tutar."],
    ["Bugün", "Restoranda yemek sana hâlâ böyle gelir."]
  ],

  katlar: [
    ["Birinci kat", "Araştırma katı", "Sergi balkonu, harita odası, sözlü tarih, araştırma holü, belgeleme odası, arşiv, kütüphane"],
    ["Zemin kat", "Sergi ve sofra katı", "Semahane sergisi, kiler, mutfak filmi, yer sofrası, masalı sofra, restoran"],
    ["Birinci bodrum", "Mutfak ve etkinlik katı", "Araştırma mutfağı, çok amaçlı salon, fuaye"],
    ["İkinci bodrum", "Destek katı", "Teknik odalar, depolar, sığınak, otopark"],
    ["Avlu yapısı", "Uygulama mutfağı", "Mutfak, kiler ve ortak sofra. Tarihî yapıdan ayrı, tek katlı ek yapı"]
  ],

  kimler: [
    ["Ziyaretçi", "Sergiyi gezer, restoranda oturur", "Semahane, kiler, sofra odaları"],
    ["Mahalleli", "Tarifini anlatır, ortak sofraya katılır", "Sözlü tarih holü, avlu yapısı"],
    ["Araştırmacı", "Kaynak tarar, kayıt tutar, sonuç yayımlar", "Arşiv, kütüphane, belgeleme odası"],
    ["Aşçı ve eğitmen", "Tarifi dener, atölye yürütür", "Araştırma mutfağı, avlu yapısı"],
    ["Öğrenci", "Atölyeye ve konuşmalara katılır", "Çok amaçlı salon, uygulama mutfağı"]
  ],

  /* yer: plandaki numaranın konumu, alan: planda boyanan dikdörtgenler [x, y, genişlik, yükseklik] */
  gezi: {
    zemin: [
      { ad: "Semahane", konu: "Mutfak gereçleri", gorsel: "semahane.jpg", yer: [559, 455], alan: [[229, 384, 660, 699]], yazi: "Gezi burada başlar. Meydanın ortasında içine girilen dolap, çevresinde boydan boya sergi duvarı var. Duvar pencereleri kapatmaz, eski duvara değmez, sökülebilir." },
      { ad: "Kiler", konu: "Mutfak malzemeleri", gorsel: "kiler.jpg", yer: [979, 560], alan: [[891, 384, 180, 434]], yazi: "Kaplaması sökülen ahşap dikmelerin arasına kendi ayağında duran raflar girer. Ortadaki masada kapağı kaldırıp baharatı koklarsınız." },
      { ad: "Mutfak filmi", konu: "Görsel işitsel oda", gorsel: null, yer: [979, 950], alan: [[891, 820, 183, 263]], yazi: "Gezinin oturma durağı. Tarifin tarladan sofraya yolunu anlatan kısa film burada döner." },
      { ad: "Yer sofrası", konu: "Tek sini çevresinde", gorsel: "yer-sofrasi.jpg", yer: [1525, 436], alan: [[1445, 354, 160, 162]], yazi: "Herkesin tek kaptan yediği sofra düzeni. Sini, minderler ve sofra eşyası aynı odada, kendi yüksekliğinde." },
      { ad: "Masalı sofra", konu: "Tabak, çatal, sandalye", gorsel: "masali-sofra.jpg", yer: [1525, 158], alan: [[1445, 28, 160, 259]], yazi: "Yerden masaya geçişin hikâyesi. Yer sofrasının tam karşısında durduğu için iki düzen yan yana okunur." },
      { ad: "Restoran", konu: "36 kişilik sofra", gorsel: "restoran.jpg", yer: [1880, 330], alan: [[1790, 28, 182, 612]], yazi: "Gezi sofrada biter. Burada sergi hafifler: sedirin üstünde tek raf, mutfağa açılan bir servis gözü." }
    ],
    birinci: [
      { ad: "Sergi balkonu", konu: "Tarif defterleri ve eski kitaplar", gorsel: "balkon.jpg", yer: [559, 455], alan: [[229, 384, 660, 699]], yazi: "Mutfağın yazılı hafızası: el yazması defterler, eski yemek kitapları, aile ve sofra fotoğrafları. Ziyaretçi kendi tarifini karta yazıp duvara bırakır." },
      { ad: "Tadın haritası", konu: "İstanbul ve mahalle", gorsel: "tadin-haritasi.jpg", yer: [979, 950], alan: [[891, 820, 183, 263]], yazi: "İstanbul'un yemek haritası duvarda, mahallenin haritası masada. Mahalleli kendi fırınını, bostanını, dükkânını işaretler." },
      { ad: "Anlatılan mutfak", konu: "Sözlü tarih", gorsel: "anlatilan-mutfak.jpg", yer: [979, 510], alan: [[891, 384, 180, 256]], yazi: "Duvardaki oturma yuvalarında bir tarifi sahibinin sesinden dinlersiniz." },
      { ad: "Ne bulduk?", konu: "Araştırma sonuçları", gorsel: "ne-bulduk.jpg", yer: [1353, 372], alan: [[1266, 232, 174, 284]], yazi: "Merkezde yürüyen çalışmaların sonuçları burada paylaşılır. Araştırmacıyla ziyaretçi aynı masada karşılaşır." },
      { ad: "Arşiv", konu: "Defterin aslı", gorsel: "arsiv.jpg", yer: [1526, 436], alan: [[1445, 350, 165, 166]], yazi: "Defterin aslı cam arkasında korunur, tıpkıbasımı masada karıştırılır." },
      { ad: "Kütüphane", konu: "Okuma ve çalışma", gorsel: "kutuphane.jpg", yer: [1880, 330], alan: [[1672, 28, 118, 262], [1790, 28, 182, 612]], yazi: "Ahşap dikmelerin arası kitap rafı olur, yapının iskeleti okunur kalır." }
    ]
  },

  mobilyalar: [
    ["Sahan kapaklı sini", "sini.jpg", "Menteşeli bakır kapaklar tek elle açılır."],
    ["Dolabın içi", "dolap.jpg", "5,1 metrelik sekizgen. Önce delikten bakılır, sonra içine girilir."],
    ["Pencere önü", "balkon-pencere.jpg", "Sergi duvarı pencerede durur, oturma yerine dönüşür."]
  ],

  menu: [
    ["Başlangıç", [
      ["Tutmaç çorbası", "Süzme yoğurt, kuşbaşı koyun eti, tutmaç hamuru"],
      ["Ispanak borani", "Ispanak, sarımsaklı yoğurt", "etsiz"],
      ["Sumaklı soğan piyazı", "Soğan, sumak, maydanoz", "etsiz"]
    ]],
    ["Ocaktan", [
      ["Lokma pilavı", "Pirinç, et, soğan, nohut, fıstık, kişniş. Matbahta cuma günleri pişen yemek"],
      ["Herise", "Dövülmüş buğday, gerdan eti"],
      ["Tirit", "Et suyunda ekmek, didiklenmiş et, yoğurt"],
      ["Kereviz kalyesi", "Kereviz, soğan, limon", "etsiz"]
    ]],
    ["Tatlı", [
      ["Badem helvası", "Badem, bal", "etsiz"],
      ["Pekmezli ayva", "Ayva, üzüm pekmezi", "etsiz"],
      ["Kaymaklı güllaç", "Güllaç, süt, kaymak", "etsiz"]
    ]],
    ["İçecek", [
      ["Sirkencübin", "Bal, sirke, soğuk su"],
      ["Gül şerbeti", "Gül yaprağı, limon"],
      ["Vişne hoşafı", "Kuru vişne, karanfil"],
      ["Kahve", "Yemekten sonra"]
    ]]
  ],

  seanslar: ["12.00", "13.30", "18.00", "19.30"],
  kapaliGun: 1, // 1 = pazartesi

  tarihce: [
    ["1623–1631", "Sırrî Abdi Dede mevlevihaneyi kurar."],
    ["1731–1732", "Yapı onarılır."],
    ["1796", "Mihrişah Valide Sultan ile III. Selim yeniden yaptırır."],
    ["1834–1835", "II. Mahmud döneminde son biçimini alır."],
    ["1925", "Tekkeler kapatılır. Yapı sonra güreş salonu ve okul olur."],
    ["1979", "Yangında yok olur."],
    ["2016–2024", "Vakıflar Genel Müdürlüğü yeniden inşa eder, yapı açılır."],
    ["Bu proje", "Mutfak ve sofra kültürü araştırma merkezi olarak yeniden işlevlendirme önerisi."]
  ]
};
