// Every visible string lives here (TR + EN). Product data: products.json (built by scripts/products.mjs).
//
// Sources: the archived arimisseat.com (Wayback Machine, Dec 2019 snapshot) for facts, product codes,
// spec lines, contact data; the six banners and 272 product photos are the company's own.
// ASSUMPTIONS / TO VERIFY WITH ARIMIS (placeholder: true below):
//  - ISO 9001:2008 is what the 2019 site said. That edition expired in 2018; confirm the current one.
//  - 90 % export and the 18-country list are from 2019; confirm they are still true.
//  - Mission, vision and quality policy text: carried over from the earlier draft, confirm wording.
//  - Production URL: fatihdurmayaz.github.io/arimis-koltuk (GitHub Pages) until they choose a domain; arimisseat.com is offline (HTTP 500).
import productsJson from './products.json';
import type { GroundKey } from '../lib/terrain';

export type Lang = 'tr' | 'en';
export type Product = { slug: string; code: string; note?: string; cats: string[]; img: string | null; spec: string[] };
export const products = productsJson as Product[];

export const company = {
  legalName: 'Arimis Koltuk Sistemleri',
  brand: 'Arimis',
  street: 'Hamzabey OSB 3. Cadde No: 16',
  city: 'İnegöl / Bursa',
  country: { tr: 'Türkiye', en: 'Türkiye' },
  phone: '+90 224 484 26 54',
  phoneHref: 'tel:+902244842654',
  fax: '+90 224 484 26 58',
  email: 'sales@arimisseat.com',
  maps: 'https://www.google.com/maps/search/?api=1&query=Hamzabey+OSB+3.+Cadde+16+%C4%B0neg%C3%B6l+Bursa',
  factoryOpened: { tr: 'Ekim 2015', en: 'October 2015' },
  exportShare: 90,
  certs: 'ISO 9001 · CE',
  placeholderCerts: true,
};

export type Category = {
  key: string; slug: Record<Lang, string>; name: Record<Lang, string>; short: Record<Lang, string>;
  ground: GroundKey; groundName: Record<Lang, string>; img: string; intro: Record<Lang, string>;
};

export const categories: Category[] = [
  {
    key: 'tractor', slug: { tr: 'traktor-bicerdover', en: 'tractor-combine' },
    name: { tr: 'Traktör ve biçerdöver', en: 'Tractor and combine' },
    short: { tr: 'Pnömatik, mekanik ve pan tipi tarım koltukları', en: 'Pneumatic, mechanical and pan type farm seats' },
    ground: 'field', groundName: { tr: 'Tarla', en: 'Field' }, img: 'Tractor-and-Combine.webp',
    intro: {
      tr: 'Plastik kalıp, çelik ve pan tipi gövdeler. Her koltuk vinil, kumaş ya da dikişli kaplamayla gelir. Uzun hasat günlerinde direksiyon başında kalan sürücü için.',
      en: 'Plastic mould, steel and pan type shells. Every seat comes in vinyl, cloth or a stitched finish. Built for the driver who stays at the wheel through long harvest days.',
    },
  },
  {
    key: 'forklift', slug: { tr: 'forklift-endustriyel', en: 'forklift-industrial' },
    name: { tr: 'Forklift ve endüstriyel', en: 'Forklift and industrial' },
    short: { tr: 'Depo ve şantiye makineleri için', en: 'For warehouse and site machines' },
    ground: 'floor', groundName: { tr: 'Depo zemini', en: 'Warehouse floor' }, img: 'Forklift.webp',
    intro: {
      tr: 'Katlanır kolçaklar, 30 dereceye kadar sırt ayarı, 160 mm kızak ve opsiyonel 36 kademeli döner tabla. Vardiya boyunca inip binen operatör için.',
      en: 'Foldable armrests, backrest adjustment up to 30 degrees, a 160 mm slide track and an optional 36 stage turntable. For the operator who climbs on and off all shift.',
    },
  },
  {
    key: 'lawn-garden', slug: { tr: 'bahce-bakim', en: 'lawn-garden' },
    name: { tr: 'Bahçe bakım', en: 'Lawn and garden' },
    short: { tr: 'Çim biçme ve bahçe traktörleri', en: 'Ride-on mowers and garden tractors' },
    ground: 'turf', groundName: { tr: 'Çim', en: 'Turf' }, img: 'Lawn-and-Garden.webp',
    intro: {
      tr: 'Çim biçme makineleri ve küçük bahçe traktörleri için kompakt, hafif koltuklar. Pan tipi modeller mekanik süspansiyonla da sunulur.',
      en: 'Compact, light seats for ride-on mowers and small garden tractors. Pan type models are also available with mechanical suspension.',
    },
  },
  {
    key: 'cushion-kits', slug: { tr: 'minder-kitleri', en: 'cushion-kits' },
    name: { tr: 'Minder kitleri', en: 'Cushion kits' },
    short: { tr: 'Oturak ve sırt minderleri, yenileme setleri', en: 'Seat and back cushions, renewal sets' },
    ground: 'soft', groundName: { tr: 'Yumuşak', en: 'Soft' }, img: 'Cushions.webp',
    intro: {
      tr: 'Yıpranan oturak ve sırt minderleri için yedek kitler. Koltuğu değiştirmeden yeniler.',
      en: 'Replacement kits for worn seat and back cushions. They renew a seat without replacing it.',
    },
  },
  {
    key: 'spare-part', slug: { tr: 'yedek-parca', en: 'spare-parts' },
    name: { tr: 'Yedek parça', en: 'Spare parts' },
    short: { tr: 'Kolçak, baş desteği, emniyet kemeri, süspansiyon', en: 'Armrests, headrests, seat belts, suspensions' },
    ground: 'gravel', groundName: { tr: 'Çakıl', en: 'Gravel' }, img: 'Misc.webp',
    intro: {
      tr: 'Taşıdığımız koltukların parçaları: kolçaklar, baş destekleri, emniyet kemerleri, körük kitleri ve süspansiyon mekanizmaları.',
      en: 'Parts for the seats we carry: armrests, headrests, seat belts, bellow kits and suspension units.',
    },
  },
  {
    key: 'cab-interiors', slug: { tr: 'kabin-ici', en: 'cab-interiors' },
    name: { tr: 'Kabin içi', en: 'Cab interiors' },
    short: { tr: 'Kabin döşeme ve kaplama parçaları', en: 'Cab trim and upholstery parts' },
    ground: 'road', groundName: { tr: 'Yol', en: 'Road' }, img: 'Cab-Interiors.webp',
    intro: {
      tr: 'Kabin içi döşeme ve kaplama parçaları. Koltuğun çevresindeki kabin için, koltukla aynı atölyeden.',
      en: 'Cab trim and upholstery parts. For the cab around the seat, made in the same workshop as the seat.',
    },
  },
];

// Spec lines from the archived product pages, keyed in products.json.
export const specText: Record<string, Record<Lang, string>> = {
  pneu: { tr: 'Pnömatik süspansiyon, 12 V veya 24 V', en: 'Pneumatic suspension, 12 V or 24 V' },
  mech: { tr: 'Mekanik süspansiyon', en: 'Mechanical suspension' },
  lumbar: { tr: 'Mekanik bel desteği', en: 'Mechanical lumbar support' },
  lumbarMech: { tr: 'Mekanik bel ayarı', en: 'Mechanical lumbar adjustment' },
  tf: { tr: 'Traktör veya forklift için', en: 'For tractor or forklift' },
  tfOnly: { tr: 'Traktör ve forklift için', en: 'For tractor and forklift' },
  tfl: { tr: 'Traktör, forklift ve bahçe makineleri için', en: 'For tractor, forklift and lawn and garden' },
  pan: { tr: 'Pan tipi koltuk', en: 'Pan type seat' },
  foldArm: { tr: 'Katlanır kolçaklar', en: 'Foldable armrests' },
  foldArm1: { tr: 'Katlanır kolçak', en: 'Foldable armrest' },
  optArm: { tr: 'Opsiyonel katlanır kolçaklar', en: 'Optional foldable armrests' },
  angle22: { tr: 'Açı ayarı: 22°, 28°, 32°', en: 'Angle adjustment: 22°, 28°, 32°' },
  vinylOnly: { tr: 'Yalnızca vinil', en: 'Vinyl only' },
  fwdFold: { tr: 'Öne katlanır oturak', en: 'Forward foldable seat' },
  height4: { tr: '4 kademeli yükseklik ayarı', en: '4 stage height adjustment' },
  blackYellow: { tr: 'Siyah veya sarı vinil', en: 'Black or yellow vinyl' },
  scissor: { tr: 'Mekanik makas tipi süspansiyon', en: 'Mechanical scissor type suspension' },
  slide160: { tr: 'Kızak: 160 mm', en: 'Slide track: 160 mm' },
  blackVinyl: { tr: 'Siyah vinil', en: 'Black vinyl' },
  full: { tr: 'Tam süspansiyon', en: 'Full suspension' },
  wrap: { tr: 'Saran sırtlık', en: 'Wrap around backrest' },
  trap: { tr: 'Trapez sırtlık', en: 'Trapezoid backrest' },
  vc: { tr: 'Vinil ve kumaş', en: 'Vinyl and cloth' },
  multiVC: { tr: 'Çok sayıda vinil ve kumaş seçeneği', en: 'Multiple vinyl and cloth options' },
  base116: { tr: 'Sabit açılı taban: 116°', en: 'Fixed angle base: 116°' },
  base5: { tr: 'Ayarlanabilir taban: 5 açı', en: 'Adjustable base: 5 angles' },
  fixedBase: { tr: 'Sabit taban', en: 'Fixed base' },
  foldSeat: { tr: 'Katlanır oturak', en: 'Foldable seat' },
  bucket: { tr: 'Kova tipi koltuk', en: 'Bucket style seat' },
  spring2: { tr: 'Çift yaylı süspansiyon', en: '2 spring suspension' },
  redBlack: { tr: 'Kırmızı ve siyah vinil', en: 'Red and black vinyl' },
  fixedPos: { tr: 'Sabit pozisyon', en: 'Fixed position' },
  rubber: { tr: 'Kauçuk yaylı süspansiyon', en: 'Rubber spring suspension' },
  blackBlue: { tr: 'Siyah veya mavi vinil', en: 'Black or blue vinyl' },
  back30: { tr: 'Sırt ayarı: 30°', en: 'Backrest adjustment: 30°' },
  turn36: { tr: 'Opsiyonel 36 kademeli döner tabla', en: 'Optional 36 stage turntable' },
  selfSpring: { tr: 'Kendinden yaylı', en: 'Self spring action' },
  backAdj: { tr: 'Sırt ayarı', en: 'Backrest adjustment' },
};

export const countries: Record<Lang, string[]> = {
  tr: ['ABD', 'Kanada', 'Meksika', 'İtalya', 'İspanya', 'Fransa', 'İrlanda', 'Almanya', 'Hollanda', 'Yunanistan', 'Bulgaristan', 'Birleşik Krallık', 'Avusturya', 'Polonya', 'Güney Afrika', 'Tayland', 'Yeni Zelanda', 'Avustralya'],
  en: ['the United States', 'Canada', 'Mexico', 'Italy', 'Spain', 'France', 'Ireland', 'Germany', 'the Netherlands', 'Greece', 'Bulgaria', 'Great Britain', 'Austria', 'Poland', 'South Africa', 'Thailand', 'New Zealand', 'Australia'],
};

export const routes = {
  home: { tr: '/', en: '/en/' },
  products: { tr: '/urunler/', en: '/en/products/' },
  category: (c: Category, l: Lang) => (l === 'tr' ? `/urunler/${c.slug.tr}/` : `/en/products/${c.slug.en}/`),
  product: (p: Product, l: Lang) => (l === 'tr' ? `/urun/${p.slug}/` : `/en/product/${p.slug}/`),
  about: { tr: '/hakkimizda/', en: '/en/about/' },
  contact: { tr: '/iletisim/', en: '/en/contact/' },
};

export const t = {
  tr: {
    siteTitle: 'Arimis Koltuk Sistemleri',
    siteDesc: "İnegöl'de traktör, biçerdöver, forklift ve bahçe makineleri için pnömatik ve mekanik süspansiyonlu koltuk, minder kiti ve kabin içi üretimi. Üretimin %90'ı ihraç edilir.",
    skip: 'İçeriğe geç',
    nav: { products: 'Ürünler', about: 'Hakkımızda', contact: 'İletişim', menu: 'Menü', close: 'Kapat', quote: 'Teklif iste', langLabel: 'English', langShort: 'EN' },
    hero: {
      l1: 'Zemin sarsar.', l2: 'Koltuk sönümler.',
      lead: "Arimis, İnegöl'deki fabrikasında traktör, forklift, iş ve bahçe makineleri için operatör koltuğu üretir. Üretiminin %90'ı 18 ülkeye gider.",
      ground: 'Zemin', seat: 'Koltuk', where: 'İnegöl, Bursa', cta: 'Kataloğa git',
    },
    index: { title: 'Ne üretiyoruz', lead: 'Altı ürün grubu. Her biri farklı bir zeminde çalışan makine için.', models: 'model', ground: 'Zemin' },
    explain: {
      title: 'Bir koltuğun içinde ne var',
      lead: 'F10 / MA2: hava körüklü, pnömatik süspansiyonlu bir traktör ve forklift koltuğu. Kataloğun geri kalanı bu parçaların farklı birleşimleri.',
      img: 'Hava körüklü pnömatik süspansiyonu, kolçakları ve baş desteğiyle siyah kumaş Arimis F10 / MA2 operatör koltuğu',
      chapters: [
        { m: '50 78', k: 'Süspansiyon', h: 'Pnömatik ya da mekanik', p: 'Pnömatik modellerde 12 V veya 24 V ile çalışan hava körüğü; mekanik modellerde yay, makas mekanizması ya da kauçuk yay. Model kodundaki MA havalı, MM mekanik süspansiyon ünitesini gösterir.' },
        { m: '60 28', k: 'Sırt ve bel', h: 'Saatlerce dik oturmak için', p: 'Mekanik bel desteği, 30 dereceye kadar sırt ayarı, saran ya da trapez sırtlık. Taban 116 derece sabit ya da 5 açıda ayarlanır.' },
        { m: '83 44', k: 'Kolçak ve tabla', h: 'Kabine göre ayar', p: 'Katlanır kolçaklar, 160 mm kızak, 4 kademeli yükseklik ayarı ve forkliftler için opsiyonel 36 kademeli döner tabla.' },
        { m: '24 97', k: 'Kaplama', h: 'Vinil, kumaş ya da dikişli', p: 'Siyah, sarı, mavi ya da kırmızı vinil; kumaş; dikişli kaplama. Renk ve malzeme siparişe göre seçilir.' },
      ],
    },
    facts: { title: 'Rakamlarla', items: [
      { v: '%90', l: 'Üretimin ihraç edilen payı' },
      { v: '18', l: 'Koltuk gönderilen ülke' },
      { v: '{n}', l: 'Katalogdaki model' },
      { v: '2015', l: 'Hamzabey OSB fabrikasının açılışı' },
    ], certs: 'ISO 9001 kalite yönetimi, tüm ürünlerde CE' },
    export: { title: 'Nereye gidiyor', pre: 'Arimis koltukları bugün', post: '’daki makinelerde çalışıyor.' },
    footer: { big: 'Teklif isteyin', lead: 'Model kodu, adet ve kaplama tercihini yazın. Teknik çizimleri e-postayla gönderiyoruz.', mail: 'E-posta', phone: 'Telefon', fax: 'Faks', address: 'Adres', rights: 'Arimis Koltuk Sistemleri', made: 'Bu site gönüllü bir tanıtım çalışmasıdır.' },
    catalog: { title: 'Ürün kataloğu', lead: '{n} model, altı grup. Model kodunu yazın ya da gruba göre süzün.', all: 'Tümü', search: 'Model kodu ara', searchLabel: 'Model kodu ile ara', none: 'Bu aramayla eşleşen model yok. Kodu kısaltmayı deneyin.', count: '{n} model gösteriliyor', groups: 'Ürün grupları' },
    category: { back: 'Tüm katalog', models: '{n} model', ground: 'Zemin', others: 'Diğer gruplar' },
    product: {
      code: 'Model', group: 'Grup', specs: 'Özellikler', finish: 'Kaplama', finishText: 'Vinil, kumaş veya dikişli. Renk siparişe göre.',
      noSpecs: 'Ölçü ve uyumluluk bilgisi için satış ekibimize yazın.', quote: 'Bu model için teklif iste', drawing: 'Teknik çizim iste',
      subjectQuote: 'Teklif talebi', subjectDrawing: 'Teknik çizim talebi', related: 'Aynı gruptan', sheet: 'Ürün föyü', sheetNo: 'Katalog sırası', scale: 'Ölçek', scaleV: 'Fotoğraf',
      photo: 'Arimis {code} ({group}) ürün fotoğrafı',
    },
    about: {
      title: 'Hakkımızda', h1: "İnegöl'de koltuk yapıyoruz",
      lead: "Arimis Koltuk; tarım traktörleri ve biçerdöverler, iş makineleri, bahçe bakım makineleri ve forkliftler için her tipte koltuk üreten bir tesis. Bursa İnegöl Hamzabey OSB'deki fabrikamız Ekim 2015'te açıldı.",
      p2: 'Pnömatik, mekanik, çelik ve plastik kalıp koltuklar üretiyor, bunları dikişli dahil farklı kaplamalarla sunuyoruz. Yurt içi ve yurt dışı tecrübemiz bizi koltuk pazarında aranan bir marka yaptı; ürünlerimizin %90\'ını ihraç ediyoruz.',
      mission: 'Misyon', missionText: 'Traktör, forklift, iş makineleri ve koltuk mekanizmalarında; müşterinin beklentisine kalite ve fiyat dengesi en iyi olan ürünü ve hizmeti sunmak.',
      vision: 'Vizyon', visionText: 'Hizmet, kalite ve fiyat dengesiyle müşterilerimizin tamamını memnun ederek sektörde akla gelen ilk firma olmak.',
      quality: 'Kalite politikası', qualityItems: [
        'Kalite yönetim sistemini ISO 9001 gerekliliklerine göre sürekli geliştirmek.',
        'İş süreçlerini gözden geçirip ürün ve çalışan performansı için önleyici yaklaşımlar belirlemek.',
        'Sürekli iyileştirmeyle bütün süreçleri uluslararası rekabet seviyesine taşımak.',
        'Çevre ve iş sağlığı ve güvenliği sistemleriyle bütünleşik, örnek bir işletme olmak.',
      ],
      fairs: 'Fuarlar', fairItems: [
        { y: '2018', n: 'EIMA', c: 'Bologna, İtalya' },
        { y: '2017', n: 'Agritechnica', c: 'Hannover, Almanya · Hol 17, Stant 29' },
        { y: '2016', n: 'EIMA', c: 'Bologna, İtalya' },
      ],
      fairImg: 'Arimis stand duyurusu',
    },
    contact: {
      title: 'İletişim', h1: 'Bize yazın',
      lead: 'Satış ekibi teklif, teknik çizim ve OEM talepleri için e-postayla dönüyor.',
      form: 'Teklif formu', formNote: 'Gönder dediğinizde e-posta uygulamanız mesaj hazır olarak açılır.',
      name: 'Ad soyad', company: 'Firma', email: 'E-posta', phone: 'Telefon', subject: 'Konu', models: 'Model kodları ve adet', message: 'Mesaj', send: 'E-postayı hazırla', directions: 'Yol tarifi al', web: 'Web sitesi talebi',
    },
    notFound: { title: 'Sayfa bulunamadı', h1: 'Burada zemin bitti.', lead: 'Aradığınız sayfa yok ya da taşındı. Kataloğa ya da ana sayfaya dönün.', home: 'Ana sayfa' },
  },
  en: {
    siteTitle: 'Arimis Seating Systems',
    siteDesc: 'Pneumatic and mechanical suspension seats, cushion kits and cab interiors for tractors, combines, forklifts and garden machinery, made in İnegöl, Türkiye.',
    skip: 'Skip to content',
    nav: { products: 'Products', about: 'About', contact: 'Contact', menu: 'Menu', close: 'Close', quote: 'Request a quote', langLabel: 'Türkçe', langShort: 'TR' },
    hero: {
      l1: 'The ground shakes.', l2: 'The seat absorbs.',
      lead: 'Arimis builds operator seats for tractors, forklifts, construction and garden machinery in its factory in İnegöl, Türkiye. 90% of what we make goes to 18 countries.',
      ground: 'Ground', seat: 'Seat', where: 'İnegöl, Bursa', cta: 'Open the catalog',
    },
    index: { title: 'What we make', lead: 'Six product groups, each for a machine that works on a different ground.', models: 'models', ground: 'Ground' },
    explain: {
      title: 'What is inside a seat',
      lead: 'F10 / MA2: a tractor and forklift seat with an air bellow and pneumatic suspension. The rest of the catalog combines the same parts in other ways.',
      img: 'Black cloth Arimis F10 / MA2 operator seat with air bellow pneumatic suspension, armrests and headrest',
      chapters: [
        { m: '50 78', k: 'Suspension', h: 'Pneumatic or mechanical', p: 'Pneumatic models use an air bellow on 12 V or 24 V; mechanical models use springs, a scissor unit or rubber springs. In a model code, MA marks an air suspension unit and MM a mechanical one.' },
        { m: '60 28', k: 'Back and lumbar', h: 'For sitting upright for hours', p: 'Mechanical lumbar support, backrest adjustment up to 30 degrees, a wrap around or trapezoid backrest. The base is fixed at 116 degrees or adjusts to 5 angles.' },
        { m: '83 44', k: 'Armrests and base', h: 'Set to the cab', p: 'Foldable armrests, a 160 mm slide track, 4 stage height adjustment and, for forklifts, an optional 36 stage turntable.' },
        { m: '24 97', k: 'Finish', h: 'Vinyl, cloth or stitched', p: 'Black, yellow, blue or red vinyl; cloth; stitched finish. Colour and material are chosen per order.' },
      ],
    },
    facts: { title: 'In numbers', items: [
      { v: '90%', l: 'Share of output exported' },
      { v: '18', l: 'Countries we ship seats to' },
      { v: '{n}', l: 'Models in the catalog' },
      { v: '2015', l: 'Hamzabey OSB factory opened' },
    ], certs: 'ISO 9001 quality management, CE on every product' },
    export: { title: 'Where they go', pre: 'Arimis seats work today on machines in', post: '.' },
    footer: { big: 'Request a quote', lead: 'Send the model code, quantity and finish. We reply by e-mail with technical drawings.', mail: 'E-mail', phone: 'Phone', fax: 'Fax', address: 'Address', rights: 'Arimis Seating Systems', made: 'This site is a volunteer showcase draft.' },
    catalog: { title: 'Product catalog', lead: '{n} models in six groups. Type a model code or filter by group.', all: 'All', search: 'Search model code', searchLabel: 'Search by model code', none: 'No model matches this search. Try a shorter code.', count: 'Showing {n} models', groups: 'Product groups' },
    category: { back: 'Full catalog', models: '{n} models', ground: 'Ground', others: 'Other groups' },
    product: {
      code: 'Model', group: 'Group', specs: 'Features', finish: 'Finish', finishText: 'Vinyl, cloth or stitched. Colour per order.',
      noSpecs: 'Write to our sales team for dimensions and fitment.', quote: 'Request a quote for this model', drawing: 'Request a technical drawing',
      subjectQuote: 'Quote request', subjectDrawing: 'Technical drawing request', related: 'From the same group', sheet: 'Product sheet', sheetNo: 'Catalog no.', scale: 'Scale', scaleV: 'Photo',
      photo: 'Arimis {code} ({group}) product photo',
    },
    about: {
      title: 'About', h1: 'We build seats in İnegöl',
      lead: 'Arimis Seating is a plant that produces seats for agricultural tractors and combines, construction equipment, lawn and garden machinery and forklifts. Our factory in Hamzabey OSB, İnegöl, Bursa opened in October 2015.',
      p2: 'We make pneumatic, mechanical, steel and plastic mould seats in many finishes, stitching included. Domestic and international experience made us a sought after brand in the seat market; we export 90% of our products.',
      mission: 'Mission', missionText: 'To offer the product and service with the best balance of quality and price for tractors, forklifts, construction equipment and seat mechanisms.',
      vision: 'Vision', visionText: 'To be the first company that comes to mind in our sector, by satisfying every customer through the balance of service, quality and price.',
      quality: 'Quality policy', qualityItems: [
        'Keep improving our quality management system to the requirements of ISO 9001.',
        'Review our processes and set preventive measures for product and employee performance.',
        'Bring every process to an internationally competitive level through continuous improvement.',
        'Be an exemplary business, integrated with environmental and occupational health and safety systems.',
      ],
      fairs: 'Trade fairs', fairItems: [
        { y: '2018', n: 'EIMA', c: 'Bologna, Italy' },
        { y: '2017', n: 'Agritechnica', c: 'Hanover, Germany · Hall 17, Booth 29' },
        { y: '2016', n: 'EIMA', c: 'Bologna, Italy' },
      ],
      fairImg: 'Arimis booth announcement',
    },
    contact: {
      title: 'Contact', h1: 'Write to us',
      lead: 'Our sales team answers quotes, technical drawing and OEM requests by e-mail.',
      form: 'Quote form', formNote: 'When you press send, your e-mail app opens with the message ready.',
      name: 'Full name', company: 'Company', email: 'E-mail', phone: 'Phone', subject: 'Subject', models: 'Model codes and quantity', message: 'Message', send: 'Prepare the e-mail', directions: 'Get directions', web: 'Website enquiry',
    },
    notFound: { title: 'Page not found', h1: 'The ground ends here.', lead: 'This page does not exist or has moved. Go back to the catalog or the home page.', home: 'Home' },
  },
} as const;

export const catByKey = (k: string) => categories.find((c) => c.key === k)!;
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));

// Part descriptions come from the archived catalog in English; Turkish versions below.
const noteTrMap: Record<string, string> = {
  'Air suspension': 'Havalı süspansiyon', 'Fixed base suspension': 'Sabit tabanlı süspansiyon', 'Angled fixed base suspension': 'Açılı sabit tabanlı süspansiyon', 'Mechanical suspension': 'Mekanik süspansiyon', 'Height adjustable suspension': 'Yüksekliği ayarlanabilir süspansiyon',
  'Replacement bottom cushion (F1)': 'Yedek oturak minderi (F1)', 'Replacement back cushion (F1)': 'Yedek sırt minderi (F1)',
  'Cushion set rail style': 'Raylı tip minder seti', 'Replacement cushion set': 'Yedek minder seti',
  'Air compressor': 'Hava kompresörü', 'Swivel kit 36 stage adj.': 'Döner tabla kiti, 36 kademe', 'Operator presence switch': 'Operatör varlık sensörü',
  'Ball-bearing slidetrack kit': 'Bilyalı kızak kiti', 'Slidetrack kit': 'Kızak kiti', 'Static seat belt': 'Sabit emniyet kemeri', 'Retractable seat belt': 'Makaralı emniyet kemeri',
  'Plastic cover set': 'Plastik kapak seti', 'Seat bracket kit': 'Koltuk bağlantı kiti', 'Universal mounting bracket': 'Üniversal montaj braketi',
  'Leatherette black': 'Suni deri, siyah', 'Leatherette yellow': 'Suni deri, sarı', 'Leatherette blue': 'Suni deri, mavi', 'Leatherette grey': 'Suni deri, gri', 'Leatherette red': 'Suni deri, kırmızı',
  'Velour grey': 'Kadife, gri', 'Fabric black': 'Kumaş, siyah', 'Fabric brown': 'Kumaş, kahverengi', 'Velour black w / white dots': 'Kadife, siyah, beyaz noktalı', 'Velour wine w / red dots': 'Kadife, bordo, kırmızı noktalı', 'Velour dark grey / blue': 'Kadife, koyu gri ve mavi',
};
const notePatterns: [RegExp, string][] = [
  [/^Bottom cushion for (.+)$/, '$1 için oturak minderi'], [/^Back cushion for (.+)$/, '$1 için sırt minderi'],
  [/^Wrap cushion for (.+)$/, '$1 için saran sırt minderi'], [/^Trapezoid cushion for (.+)$/, '$1 için trapez sırt minderi'], [/^Cushion set for (.+)$/, '$1 için minder seti'],
  [/^Headrest for (.+)$/, '$1 için baş desteği'], [/^Armrests for (.+)$/, '$1 için kolçaklar'], [/^Retractable seat belt for (.+)$/, '$1 için makaralı emniyet kemeri'],
  [/^Bellow kit for (.+)$/, '$1 için körük kiti'], [/^Plastic kit for (.+)$/, '$1 için plastik kit'], [/^Spring kit for (.+)$/, '$1 için yay kiti'],
  [/^Shock absorb kit for (.+)$/, '$1 için amortisör kiti'], [/^Weight adj\. kit for (.+)$/, '$1 için ağırlık ayar kiti'], [/^Height adj\. kit for (.+)$/, '$1 için yükseklik ayar kiti'],
  [/^Air compr\. bottom for (.+)$/, '$1 için kompresör alt parçası'], [/^Plastic handgrip kit for (.+)$/, '$1 için plastik tutamak kiti'], [/^Plastic knob kit for (.+)$/, '$1 için plastik düğme kiti'],
  [/^Air hose kit for (.+)$/, '$1 için hava hortumu kiti'], [/^Mount brackets for (.+)$/, '$1 için montaj braketleri'], [/^Air spring for (.+)$/, '$1 için hava yayı'],
];
export function noteText(note: string | undefined, lang: Lang) {
  if (!note) return '';
  if (lang === 'en') return note;
  if (noteTrMap[note]) return noteTrMap[note];
  for (const [re, rep] of notePatterns) if (re.test(note)) return note.replace(re, rep).replace(' series', ' serisi').replace('(trap.)', '(trapez)');
  return note;
}
