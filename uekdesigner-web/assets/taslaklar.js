/* UEK Designer: web taslakları kataloğu (taslaklar.js) */
(() => {
  const EN = document.documentElement.lang === 'en';
  const L = k => (EN ? k[1] : k[0]);
  const WA = 'https://wa.me/905438723926';

  const SECTORS = {
    'elektrik-teknik': ['Elektrik & Teknik', 'Electrical & Technical'],
    'insaat-emlak': ['İnşaat, Emlak & Yapı', 'Construction & Real Estate'],
    'hizmet-saglik': ['Güzellik, Sağlık & Kafe', 'Beauty, Health & Café'],
    'ticari-lojistik': ['Ticari, Oto & Lojistik', 'Commercial, Auto & Logistics']
  };

  // [id, sektör, [tr ad, tr stil, tr açıklama], [en name, en style, en description]]
  const T = [
    ['elektrik_1', 'elektrik-teknik',
      ['Elektrik & Otomasyon: Kurumsal Mühendislik', 'Kurumsal ve endüstriyel', 'Elektrik taahhüt, endüstriyel otomasyon, pano kurulumu ve saha çözümleri için kurumsal yapı.'],
      ['Electrical & Automation: Corporate Engineering', 'Corporate and industrial', 'A corporate layout for electrical contracting, industrial automation, panel assembly and field solutions.']],
    ['elektrik_2', 'elektrik-teknik',
      ['Yerel Elektrikçi: Çok Sayfalı Vitrin', 'Çok sayfalı, kaydırma animasyonlu', 'Kablo tesisatı, pano hazırlama, abonelik evrakları, avize satışı ve akıllı ev hattını öne çıkaran tasarım.'],
      ['Local Electrician: Multi-page Showcase', 'Multi-page with scroll animation', 'Highlights wiring, panel preparation, subscription paperwork, lighting sales and smart-home lines.']],
    ['elektrik_3', 'elektrik-teknik',
      ['Elektrik Çalışma Masası: Bento Izgara', 'Modern ızgara ve fiş seçimi', 'Kablo, pano, evrak, avize ve akıllı ev hizmetlerini seçimli ve hızlı talep yapısıyla sunar.'],
      ['Electrician Workbench: Bento Grid', 'Modern grid with plug picker', 'Presents wiring, panels, paperwork, lighting and smart-home services with quick, selectable requests.']],
    ['elektrik_4', 'elektrik-teknik',
      ['Yerel Elektrikçi: Sayfa Geçişli Vitrin', 'Tek sayfada sekmeli görünümler', 'Ana sayfa, hizmetler, işler ve hakkımızda görünümleri sayfa yenilenmeden değişen elektrikçi sitesi.'],
      ['Local Electrician: Switching Views', 'Tabbed views on one page', 'An electrician site whose home, services, projects and about views switch without a page reload.']],
    ['insaat_1', 'insaat-emlak',
      ['İnşaat & Yapı: Proje ve Taahhüt Vitrini', 'Kurumsal proje kataloğu', 'Konut ve ticari yapı projeleri, devam eden ve tamamlanan işler ile teklif modülü olan inşaat arayüzü.'],
      ['Construction: Projects & Contracting Showcase', 'Corporate project catalogue', 'Residential and commercial projects, ongoing and completed work, and a quote module.']],
    ['emlak_1', 'insaat-emlak',
      ['Emlak & Gayrimenkul: İlan ve Portföy', 'Portföy filtreleme', 'Satılık ve kiralık konut, arsa ve iş yeri portföylerini filtreleyip danışmanla buluşturan emlak sitesi.'],
      ['Real Estate: Listings & Portfolio', 'Portfolio filtering', 'Filter homes, land and commercial properties for sale or rent, then connect with an advisor.']],
    ['ic_mekan_1', 'insaat-emlak',
      ['İç Mekân, Mobilya & Mutfak Tasarımı', 'Galeri ve ölçü keşfi', 'Özel ölçü mutfak dolabı, iç mimari dekorasyon, ahşap uygulamalar ve ölçü randevu formu.'],
      ['Interiors, Furniture & Kitchen Design', 'Gallery and measure visit', 'Made-to-measure kitchens, interior decoration, woodwork and a measuring-visit form.']],
    ['pencere_1', 'insaat-emlak',
      ['PVC, Alüminyum Doğrama & Cam Balkon', 'Ürün ve sistem kataloğu', 'PVC pencere sistemleri, alüminyum doğrama, katlanır ve sürme cam balkon, sineklik çözümleri.'],
      ['PVC, Aluminium Joinery & Glass Balcony', 'Product and system catalogue', 'PVC window systems, aluminium joinery, folding and sliding glass balconies, insect screens.']],
    ['kuafor_1', 'hizmet-saglik',
      ['Kaş Tasarımı & Güzellik Stüdyosu', 'Çok sayfalı stüdyo ve ürün', 'Altın oran kaş tasarımı, laminasyon, microblading uygulamaları ve bakım ürünleri satışı.'],
      ['Brow Design & Beauty Studio', 'Multi-page studio and shop', 'Golden-ratio brow design, lamination, microblading and a care-product shop.']],
    ['saglik_1', 'hizmet-saglik',
      ['Sağlık & Diş Kliniği: Randevu Vitrini', 'Klinik ve tedavi rehberi', 'Tedavi birimleri, hekim kadrosu, hasta bilgilendirme ve çevrimiçi randevu talep altyapısı.'],
      ['Health & Dental Clinic: Booking Showcase', 'Clinic and treatment guide', 'Treatment units, doctors, patient information and an online appointment request flow.']],
    ['yemek_1', 'hizmet-saglik',
      ['Kafe, Restoran & Dijital QR Menü', 'Menü ve masa rezervasyonu', 'Kategori filtreli dijital menü, öne çıkan lezzetler, şube bilgileri ve rezervasyon modülü.'],
      ['Café, Restaurant & Digital QR Menu', 'Menu and table booking', 'A filterable digital menu, signature dishes, branch details and a booking module.']],
    ['ticari_1', 'ticari-lojistik',
      ['Ticari Reklam, Tabela & Dijital Ajans', 'Ajans ve baskı hizmetleri', 'Kurumsal kimlik, açık hava reklamcılığı, tabela, dijital pazarlama ve medya çözümleri.'],
      ['Advertising, Signage & Digital Agency', 'Agency and print services', 'Corporate identity, outdoor advertising, signage, digital marketing and media solutions.']],
    ['otomobil_1', 'ticari-lojistik',
      ['Oto Servis, Bakım & Mekanik Garaj', 'Servis paketleri ve randevu', 'Periyodik bakım, arıza tespiti, mekanik ve elektrik onarım için hızlı servis randevu arayüzü.'],
      ['Auto Service, Maintenance & Garage', 'Service packages and booking', 'Periodic maintenance, diagnostics, mechanical and electrical repair with quick service booking.']],
    ['lojistik_1', 'ticari-lojistik',
      ['Lojistik, Nakliyat & Filo Yönetimi', 'Rota ve yük teklif formu', 'Şehir içi ve şehirler arası taşımacılık, depolama, parsiyel yük ve navlun teklif formu.'],
      ['Logistics, Freight & Fleet Management', 'Route and load quote form', 'City and intercity transport, warehousing, part-load and freight quote form.']]
  ].map(([id, sector, tr, en]) => {
    const p = EN ? en : tr;
    return { id, sector, name: p[0], style: p[1], desc: p[2], path: 'uekdesigner.com/taslaklar/' + id + '/', url: '/taslaklar/' + id + '/' };
  });

  const S = EN ? {
    all: 'All', preview: 'Live preview', pick: 'Choose this template', picked: '✓ Chosen', none: 'No template matches your search or filter.',
    none_sel: 'No template chosen yet. Pick one from the list, or write it below.', open: 'Preview',
    hello: 'Hello, I am writing from the UEK Designer website about a web template.', name: 'Name / company: ', tpl: 'Template: ', pkg: 'Package: ', note: 'Note: '
  } : {
    all: 'Tümü', preview: 'Canlı önizle', pick: 'Bu taslağı seç', picked: '✓ Seçildi', none: 'Arama veya filtreye uygun taslak bulunamadı.',
    none_sel: 'Henüz taslak seçilmedi. Listeden seçin ya da aşağıya yazın.', open: 'Önizleme',
    hello: 'Merhaba, UEK Designer sitesinden bir web taslağı için yazıyorum.', name: 'Ad / firma: ', tpl: 'Taslak: ', pkg: 'Paket: ', note: 'Not: '
  };

  const $ = s => document.querySelector(s);
  const grid = $('#tgrid'), chipsBox = $('#tchips'), q = $('#tq');
  const form = $('#tf'), send = $('#tf-send'), selBox = $('#tsel'), selTxt = $('#tsel-t');
  const modal = $('#tmodal'), frame = $('#tm-frame'), stage = $('#tm-stage');
  let sector = 'all', chosen = null, lastFocus = null;

  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sectorLabel = k => L(SECTORS[k]);

  // Sayaçlar
  const sc = $('#tcount'); if (sc) sc.textContent = T.length;
  const sc2 = $('#tsectors'); if (sc2) sc2.textContent = Object.keys(SECTORS).length;

  // Sektör süzgeçleri
  const chip = (v, label, n, on) => `<label><input type="radio" name="sektor" value="${v}"${on ? ' checked' : ''}><span>${esc(label)}<em>${n}</em></span></label>`;
  chipsBox.innerHTML = chip('all', S.all, T.length, true) +
    Object.keys(SECTORS).map(k => chip(k, sectorLabel(k), T.filter(t => t.sector === k).length, false)).join('');
  chipsBox.addEventListener('change', e => { sector = e.target.value; render(); });
  q.addEventListener('input', render);

  // Canlı küçük resimler: görününce yükle, kutuya sığacak kadar küçült
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const f = e.target.querySelector('iframe');
    if (f && !f.src) f.src = f.dataset.src;
  }), { rootMargin: '300px' }) : null;
  const ro = 'ResizeObserver' in window ? new ResizeObserver(es => es.forEach(e => {
    const f = e.target.querySelector('iframe');
    if (f) f.style.transform = 'scale(' + (e.contentRect.width / 1280) + ')';
  })) : null;

  function render() {
    const term = q.value.trim().toLocaleLowerCase(EN ? 'en' : 'tr');
    const list = T.filter(t => (sector === 'all' || t.sector === sector) &&
      (!term || [t.name, t.desc, t.style, t.id, sectorLabel(t.sector)].join(' ').toLocaleLowerCase(EN ? 'en' : 'tr').includes(term)));
    if (ro) grid.querySelectorAll('.tshot').forEach(n => ro.unobserve(n));
    if (!list.length) { grid.innerHTML = `<p class="tnone">${S.none}</p>`; return; }
    grid.innerHTML = list.map(t => {
      const on = chosen && chosen.id === t.id;
      return `<article class="tcard${on ? ' on' : ''}" data-id="${t.id}">
<div class="tchrome" aria-hidden="true"><i></i><i></i><i></i><span>${t.path}</span></div>
<button class="tshot" type="button" data-open="${t.id}" aria-label="${esc(S.open + ': ' + t.name)}"><iframe data-src="${t.url}" title="" tabindex="-1" aria-hidden="true" sandbox="allow-scripts allow-same-origin"></iframe><span class="go"><b>${S.preview} →</b></span></button>
<div class="tbody"><div class="ttags"><span class="ttag">${esc(sectorLabel(t.sector))}</span><span class="ttag m">${esc(t.style)}</span></div>
<h3>${esc(t.name)}</h3><p>${esc(t.desc)}</p>
<div class="tact"><button class="btn ghost" type="button" data-open="${t.id}">${S.preview}</button><button class="btn ${on ? 'ghost picked' : 'gold'}" type="button" data-pick="${t.id}">${on ? S.picked : S.pick}</button></div></div></article>`;
    }).join('');
    grid.querySelectorAll('.tshot').forEach(n => {
      const f = n.querySelector('iframe');
      f.addEventListener('load', () => f.src && n.classList.add('ok'));
      if (ro) ro.observe(n); else f.style.transform = 'scale(.25)';
      if (io) io.observe(n); else f.src = f.dataset.src;
    });
  }

  // Seçim ve WhatsApp mesajı
  function pick(id, go) {
    chosen = T.find(t => t.id === id) || null;
    if (!chosen) return;
    form.elements.tpl.value = chosen.name + ' (' + chosen.path + ')';
    selTxt.innerHTML = `<b>${esc(chosen.name)}</b>${esc(chosen.style)}`;
    selBox.classList.add('has');
    render(); update();
    if (go) { const r = document.documentElement; r.style.scrollBehavior = 'auto'; $('#teklif .cpanel').scrollIntoView({ block: 'start' }); r.style.scrollBehavior = ''; }
  }
  function update() {
    const lines = [S.hello];
    const ad = form.elements.ad.value.trim(), tpl = form.elements.tpl.value.trim(), nt = form.elements.msg.value.trim();
    const pkg = (form.querySelector('input[name=paket]:checked') || {}).value || '';
    if (ad) lines.push(S.name + ad);
    if (tpl) lines.push(S.tpl + tpl);
    if (pkg) lines.push(S.pkg + pkg);
    if (nt) lines.push('', S.note + nt);
    send.href = WA + '?text=' + encodeURIComponent(lines.join('\n'));
  }
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', e => { e.preventDefault(); update(); send.click(); });

  // Önizleme penceresi
  function setVp(mode) {
    stage.className = 'tm-stage' + (mode === 'desktop' ? '' : ' ' + mode);
    document.querySelectorAll('.tm-vp button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.vp === mode)));
  }
  function open(id, from) {
    const t = T.find(x => x.id === id); if (!t) return;
    lastFocus = from || document.activeElement;
    $('#tm-title').textContent = t.name;
    $('#tm-path').textContent = t.path;
    $('#tm-new').href = t.url;
    $('#tm-pick').onclick = () => { close(); pick(t.id, true); };
    frame.src = t.url;
    setVp('desktop');
    modal.classList.add('open');
    document.body.classList.add('tlock');
    $('#tm-close').focus();
  }
  function close() {
    modal.classList.remove('open');
    document.body.classList.remove('tlock');
    frame.src = 'about:blank';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  grid.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'), p = e.target.closest('[data-pick]');
    if (o) open(o.dataset.open, o);
    else if (p) pick(p.dataset.pick, true);
  });
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  $('#tm-close').addEventListener('click', close);
  document.querySelectorAll('.tm-vp button').forEach(b => b.addEventListener('click', () => setVp(b.dataset.vp)));
  addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {   // odak pencerenin içinde kalsın
      const f = [...modal.querySelectorAll('button:not([disabled]),a[href]')].filter(n => n.offsetParent);
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  selTxt.textContent = S.none_sel;
  render(); update();
})();
