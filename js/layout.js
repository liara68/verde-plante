/* Navbar, footer, komponen UI bersama */
const VPUI = (() => {
  const { esc, rupiah, root, me } = VP;
  const R = () => root();
  const catName = id => (VP.cats().find(c => c.id === id) || {}).name || '-';
  const img = p => R() + p.image;

  function navbar() {
    const u = me(); const page = document.body.dataset.page || '';
    const link = (href, label, key) => `<a href="${R()}${href}" class="${page === key ? 'active' : ''}">${label}</a>`;
    const auth = u
      ? `<div class="user-menu"><button class="btn-user" id="userBtn"><i class="fa-regular fa-user"></i> ${esc(u.name.split(' ')[0])} <i class="fa-solid fa-chevron-down"></i></button>
         <div class="dropdown" id="userDrop"><a href="${R()}${u.role === 'admin' ? 'admin/dashboard.html' : 'customer/dashboard.html'}"><i class="fa-solid fa-gauge"></i> ${u.role === 'admin' ? 'Admin Panel' : 'Dashboard'}</a>
         ${u.role === 'customer' ? `<a href="${R()}customer/orders.html"><i class="fa-solid fa-box"></i> Pesanan Saya</a>` : ''}
         <a href="#" id="logoutLink"><i class="fa-solid fa-right-from-bracket"></i> Logout</a></div></div>`
      : `<a href="${R()}login.html" class="btn btn-outline btn-sm">Login</a><a href="${R()}register.html" class="btn btn-primary btn-sm">Register</a>`;
    document.getElementById('navbar').innerHTML = `<header class="nav"><div class="container nav-in">
      <a class="logo" href="${R()}index.html"><i class="fa-solid fa-leaf"></i> VERDÉ PLANTÉ</a>
      <button class="burger" id="burger" aria-label="Menu"><i class="fa-solid fa-bars"></i></button>
      <nav class="nav-links" id="navLinks">${link('index.html','Home','home')}${link('shop.html','Shop','shop')}${link('about.html','About','about')}${link('plant-care.html','Plant Care','care')}${link('contact.html','Contact','contact')}</nav>
      <div class="nav-right"><a class="cart-link" href="${R()}cart.html" aria-label="Keranjang"><i class="fa-solid fa-bag-shopping"></i><span id="cartBadge" class="badge">0</span></a>${auth}</div></div></header>`;
    document.getElementById('burger').onclick = () => document.getElementById('navLinks').classList.toggle('open');
    const ub = document.getElementById('userBtn'); if (ub) ub.onclick = e => { e.stopPropagation(); document.getElementById('userDrop').classList.toggle('show'); };
    document.addEventListener('click', () => { const d = document.getElementById('userDrop'); if (d) d.classList.remove('show'); });
    const lo = document.getElementById('logoutLink'); if (lo) lo.onclick = e => { e.preventDefault(); VP.logout(); location.href = R() + 'index.html'; };
    updateCartBadge();
  }
  function updateCartBadge() { const b = document.getElementById('cartBadge'); if (b) { const n = VP.cart.count(); b.textContent = n; b.style.display = n ? 'flex' : 'none'; } }

  function footer() {
    document.getElementById('footer').innerHTML = `<footer class="footer"><div class="container foot-grid">
      <div><a class="logo light" href="${R()}index.html"><i class="fa-solid fa-leaf"></i> VERDÉ PLANTÉ</a><p>Bring Nature Into Your Space. Toko tanaman hias online untuk rumah, kamar, dan meja kerjamu.</p>
        <div class="social"><a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a><a href="https://tiktok.com" target="_blank" rel="noopener" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a><a href="https://wa.me/6281234567890" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a></div></div>
      <div><h4>Belanja</h4><a href="${R()}shop.html">Semua Produk</a><a href="${R()}shop.html?cat=1">Indoor Plants</a><a href="${R()}shop.html?cat=3">Succulents</a><a href="${R()}shop.html?cat=5">Pots &amp; Planters</a></div>
      <div><h4>Informasi</h4><a href="${R()}about.html">Tentang Kami</a><a href="${R()}plant-care.html">Plant Care</a><a href="${R()}contact.html">Kontak</a></div>
      <div><h4>Kontak</h4><p><i class="fa-solid fa-location-dot"></i> Jl. Kebun Raya No. 12, Bogor</p><p><i class="fa-solid fa-envelope"></i> hello@verdeplante.id</p><p><i class="fa-solid fa-clock"></i> Setiap hari 09.00 - 18.00</p></div></div>
      <div class="copy">© ${new Date().getFullYear()} VERDÉ PLANTÉ. Website ini dibuat untuk keperluan tugas kuliah; pembayaran hanya simulasi.</div></footer>`;
  }

  function productCard(p) {
    const out = p.stock <= 0; const low = p.stock > 0 && p.stock <= 10;
    return `<article class="card"><a class="card-img" href="${R()}product-detail.html?id=${p.id}"><img src="${img(p)}" alt="${esc(p.name)}" loading="lazy">${p.bestSeller ? '<span class="tag">Best Seller</span>' : ''}</a>
      <div class="card-body"><span class="cat">${esc(catName(p.categoryId))}</span><h3><a href="${R()}product-detail.html?id=${p.id}">${esc(p.name)}</a></h3>
      <div class="price-row"><strong>${rupiah(p.price)}</strong><small class="${out ? 'bad' : low ? 'warn' : ''}">${out ? 'Stok habis' : 'Stok ' + p.stock}</small></div>
      <div class="card-actions"><a class="btn btn-outline btn-sm" href="${R()}product-detail.html?id=${p.id}">View Detail</a><button class="btn btn-primary btn-sm" data-add="${p.id}" ${out ? 'disabled' : ''}><i class="fa-solid fa-cart-plus"></i> Add to Cart</button></div></div></article>`;
  }
  function bindAdd(scope = document) { scope.querySelectorAll('[data-add]').forEach(b => b.onclick = () => VP.cart.add(+b.dataset.add, 1)); }

  function custTabs(active) {
    const t = [['dashboard','Dashboard','fa-gauge'],['profile','Profil','fa-user'],['orders','Riwayat Pesanan','fa-box']];
    return `<div class="tabs">${t.map(([k,l,i]) => `<a href="${R()}customer/${k}.html" class="${active === k ? 'on' : ''}"><i class="fa-solid ${i}"></i> ${l}</a>`).join('')}</div>`;
  }
  const statusPill = s => `<span class="pill s-${s.toLowerCase()}">${s}</span>`;

  function init() { navbar(); footer(); }
  return { init, navbar, updateCartBadge, productCard, bindAdd, custTabs, statusPill, catName, img };
})();
document.addEventListener('DOMContentLoaded', () => { if (document.getElementById('navbar')) VPUI.init(); });
