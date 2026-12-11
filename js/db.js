/* VERDÉ PLANTÉ - "Database" berbasis localStorage + helper umum */
const VP = (() => {
  const K = { users:'vp_users', cats:'vp_categories', prods:'vp_products', orders:'vp_orders', msgs:'vp_messages', news:'vp_newsletter', session:'vp_session', cart:'vp_cart', seeded:'vp_seeded_v1' };
  const get = (k, d = []) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } };
  const set = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  // Hash sederhana (SIMULASI untuk tugas, bukan pengganti password_hash sungguhan)
  const hash = (s) => { let h1 = 5381, h2 = 52711; const t = 'vp-salt:' + s; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); h1 = (h1 * 33) ^ c; h2 = (h2 * 31 + c) | 0; } return 'h' + (h1 >>> 0).toString(16) + (h2 >>> 0).toString(16) + t.length; };
  const nextId = (arr) => arr.reduce((m, x) => Math.max(m, x.id), 0) + 1;
  const daysAgo = (n, h = 10) => { const d = new Date(); d.setDate(d.getDate() - n); d.setHours(h, 15, 0, 0); return d.toISOString(); };

  function seed() {
    if (localStorage.getItem(K.seeded)) return;
    const cats = ['Indoor Plants','Outdoor Plants','Succulents','Flowering Plants','Pots & Planters','Plant Care Essentials'].map((n, i) => ({ id: i + 1, name: n, description: [
      'Tanaman hias daun untuk ruangan dengan cahaya terbatas.','Tanaman tahan matahari untuk teras dan taman.','Tanaman berdaun tebal yang mudah dirawat.','Tanaman berbunga untuk mempercantik sudut ruangan.','Pot keramik dan planter pilihan.','Media tanam, pupuk, dan perlengkapan perawatan.'][i] }));
    const P = (id, name, cat, price, stock, img, best, desc, care, ago) => ({ id, name, categoryId: cat, price, stock, image: 'assets/img/' + img + '.svg', bestSeller: best, description: desc, care, createdAt: daysAgo(ago) });
    const prods = [
      P(1,'Monstera Deliciosa',1,185000,24,'monstera-deliciosa',true,'Ikon tanaman hias dengan daun besar berlubang yang dramatis. Cocok jadi pusat perhatian di ruang tamu.','Cahaya terang tidak langsung. Siram saat 3-4 cm tanah atas kering (sekitar 1x seminggu). Lap daun tiap 2 minggu.',40),
      P(2,'Monstera Adansonii',1,95000,30,'monstera-adansonii',false,'Monstera berdaun kecil berlubang yang cantik untuk digantung atau dirambatkan.','Cahaya terang tidak langsung. Siram 1-2x seminggu, jaga kelembapan tanah tanpa becek.',35),
      P(3,'Snake Plant',1,75000,40,'snake-plant',true,'Lidah mertua yang kuat, tahan kurang cahaya, dan dikenal membantu menyegarkan suasana ruangan.','Cahaya rendah sampai terang. Siram 2 minggu sekali, jangan sampai tergenang.',60),
      P(4,'Peace Lily',4,85000,18,'peace-lily',false,'Tanaman berbunga putih elegan yang tumbuh baik di ruangan teduh.','Cahaya rendah-sedang. Jaga tanah lembap. Daun layu tandanya butuh air.',30),
      P(5,'Calathea Orbifolia',1,120000,15,'calathea',false,'Daun lebar bergaris perak yang cantik dan menenangkan.','Hindari sinar matahari langsung. Siram dengan air bersih, jaga kelembapan udara.',25),
      P(6,'Pothos Golden',1,45000,50,'pothos',true,'Tanaman merambat yang sangat mudah dirawat, cocok untuk pemula.','Cahaya rendah-terang. Siram saat tanah mulai kering, sekitar 1x seminggu.',50),
      P(7,'ZZ Plant',1,110000,22,'zz-plant',false,'Daun hijau mengilap yang tahan lama dan sangat toleran terhadap lupa menyiram.','Cahaya rendah-sedang. Siram 2-3 minggu sekali.',20),
      P(8,'Aloe Vera',3,35000,45,'aloe-vera',true,'Sukulen berdaun tebal berisi gel yang bermanfaat untuk perawatan kulit.','Butuh cahaya terang. Siram 1-2 minggu sekali, pastikan media tanam porous.',45),
      P(9,'Echeveria',3,28000,60,'echeveria',false,'Sukulen berbentuk mawar yang mungil dan cantik untuk meja kerja.','Butuh banyak cahaya. Siram hanya saat tanah benar-benar kering.',18),
      P(10,'Aglaonema Red',1,90000,20,'aglaonema',false,'Daun merah muda kehijauan yang berwarna dan tahan di dalam ruangan.','Cahaya sedang. Siram 1x seminggu, hindari genangan air.',15),
      P(11,'Philodendron Birkin',1,135000,12,'philodendron-birkin',false,'Daun hijau tua dengan garis krem yang unik dan modern.','Cahaya terang tidak langsung. Siram saat tanah atas kering.',12),
      P(12,'Rubber Plant',2,150000,14,'rubber-plant',false,'Ficus elastica berdaun tebal mengilap yang tegak dan gagah.','Cahaya terang. Siram 1x seminggu, lap daun agar tetap mengilap.',10),
      P(13,'Ceramic Plant Pot',5,65000,35,'ceramic-plant-pot',true,'Pot keramik dengan lubang drainase, nuansa hangat dan minimalis.','Pastikan ada lubang drainase dan alas agar air tidak merusak lantai.',28),
      P(14,'Organic Plant Soil 5L',6,30000,80,'organic-plant-soil',false,'Media tanam organik gembur dengan campuran kompos dan sekam.','Gunakan sebagai media tanam utama atau campuran saat repotting.',55),
      P(15,'Plant Fertilizer',6,25000,70,'plant-fertilizer',false,'Pupuk cair seimbang untuk mendukung pertumbuhan daun yang sehat.','Larutkan sesuai petunjuk, berikan 2 minggu sekali pada musim tumbuh.',22),
      P(16,'Bougainvillea',2,65000,16,'bougainvillea',false,'Tanaman luar ruangan dengan bunga warna-warni yang tahan panas.','Butuh sinar matahari penuh. Siram 2-3x seminggu saat musim kering.',8),
      P(17,'Anthurium',4,175000,9,'anthurium',false,'Bunga merah mengilap yang tahan lama dan tampil mewah.','Cahaya terang tidak langsung. Jaga kelembapan, siram 1-2x seminggu.',5)
    ];
    const users = [
      { id:1, name:'Admin Verdé', email:'admin@verde.com', password:hash('admin123'), phone:'081200000001', address:'Jl. Kebun Raya No. 1, Bogor', role:'admin', createdAt:daysAgo(90) },
      { id:2, name:'Sari Wulandari', email:'sari@mail.com', password:hash('password123'), phone:'081234567801', address:'Jl. Pajajaran No. 12, Bogor', role:'customer', createdAt:daysAgo(60) },
      { id:3, name:'Budi Santoso', email:'budi@mail.com', password:hash('password123'), phone:'081234567802', address:'Jl. Sudirman No. 45, Jakarta', role:'customer', createdAt:daysAgo(45) },
      { id:4, name:'Dewi Anggraini', email:'dewi@mail.com', password:hash('password123'), phone:'081234567803', address:'Jl. Merdeka No. 8, Bandung', role:'customer', createdAt:daysAgo(20) }
    ];
    const byId = id => prods.find(p => p.id === id);
    const mk = (id, uid, items, status, pay, ago) => {
      const u = users.find(x => x.id === uid);
      const its = items.map(([pid, q]) => ({ productId: pid, name: byId(pid).name, price: byId(pid).price, qty: q }));
      const d = daysAgo(ago, 9 + id);
      return { id, code: 'VP-' + d.slice(0,10).replace(/-/g,'') + '-' + String(id).padStart(4,'0'), userId: uid, name: u.name, phone: u.phone, address: u.address, notes: '', method: pay, payStatus: status === 'Selesai' ? 'Lunas' : (pay === 'COD' ? 'Bayar di Tempat' : 'Menunggu Verifikasi'), items: its, total: its.reduce((s,i)=>s+i.price*i.qty,0), status, createdAt: d };
    };
    const orders = [
      mk(1,2,[[1,1],[13,1]],'Selesai','Transfer Bank',28), mk(2,3,[[3,2],[6,1]],'Selesai','QRIS',21),
      mk(3,2,[[8,2],[9,3]],'Dikirim','COD',9), mk(4,4,[[11,1],[14,2]],'Diproses','Transfer Bank',4),
      mk(5,3,[[2,1],[15,1]],'Pending','QRIS',1), mk(6,4,[[4,1]],'Dibatalkan','COD',12)
    ];
    const msgs = [
      { id:1, name:'Rina', email:'rina@mail.com', subject:'Pengiriman luar kota', message:'Apakah bisa kirim ke Surabaya? Berapa lama?', read:false, createdAt:daysAgo(2) },
      { id:2, name:'Agus', email:'agus@mail.com', subject:'Stok Monstera', message:'Kapan Monstera Variegata tersedia?', read:true, createdAt:daysAgo(6) }
    ];
    set(K.cats, cats); set(K.prods, prods); set(K.users, users); set(K.orders, orders); set(K.msgs, msgs); set(K.news, []);
    localStorage.setItem(K.seeded, '1');
  }
  seed();

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const rupiah = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
  const fdate = iso => new Date(iso).toLocaleDateString('id-ID', { day:'2-digit', month:'short', year:'numeric' });
  const root = () => document.body.dataset.root || '';
  const q = n => new URLSearchParams(location.search).get(n);

  // Toast
  function toast(msg, type = 'ok') {
    let w = document.getElementById('toasts'); if (!w) { w = document.createElement('div'); w.id = 'toasts'; document.body.appendChild(w); }
    const t = document.createElement('div'); t.className = 'toast ' + type; t.textContent = msg; w.appendChild(t);
    setTimeout(() => t.classList.add('hide'), 2600); setTimeout(() => t.remove(), 3000);
  }

  // Auth
  const session = () => get(K.session, null);
  const me = () => { const s = session(); return s ? get(K.users).find(u => u.id === s.id) || null : null; };
  function login(email, pw) {
    const u = get(K.users).find(x => x.email.toLowerCase() === String(email).trim().toLowerCase());
    if (!u || u.password !== hash(pw)) return null;
    set(K.session, { id: u.id }); return u;
  }
  function register({ name, email, phone, password }) {
    const users = get(K.users);
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) return { error: 'Email sudah terdaftar. Silakan login.' };
    const u = { id: nextId(users), name, email, phone, address: '', password: hash(password), role: 'customer', createdAt: new Date().toISOString() };
    users.push(u); set(K.users, users); set(K.session, { id: u.id }); return { user: u };
  }
  const logout = () => localStorage.removeItem(K.session);
  function requireRole(role) {
    const u = me();
    if (!u) { location.href = root() + 'login.html?next=' + encodeURIComponent(location.pathname.split('/').slice(root() ? -2 : -1).join('/')); return null; }
    if (role && u.role !== role) { toast('Akses ditolak.', 'err'); location.href = root() + (u.role === 'admin' ? 'admin/dashboard.html' : 'customer/dashboard.html'); return null; }
    return u;
  }

  // Cart: [{productId, qty}]
  const cart = {
    items: () => get(K.cart),
    count: () => get(K.cart).reduce((s, i) => s + i.qty, 0),
    add(pid, qty = 1) {
      const p = get(K.prods).find(x => x.id === pid); if (!p) return false;
      const c = get(K.cart); const it = c.find(i => i.productId === pid); const cur = it ? it.qty : 0;
      if (p.stock <= 0) { toast('Stok habis.', 'err'); return false; }
      if (cur + qty > p.stock) { toast('Jumlah melebihi stok (' + p.stock + ').', 'err'); return false; }
      if (it) it.qty += qty; else c.push({ productId: pid, qty });
      set(K.cart, c); toast(p.name + ' masuk keranjang'); VPUI.updateCartBadge(); return true;
    },
    setQty(pid, qty) { let c = get(K.cart); const p = get(K.prods).find(x => x.id === pid); qty = Math.min(qty, p ? p.stock : qty); c = c.map(i => i.productId === pid ? { ...i, qty } : i).filter(i => i.qty > 0); set(K.cart, c); },
    remove(pid) { set(K.cart, get(K.cart).filter(i => i.productId !== pid)); },
    clear() { set(K.cart, []); },
    detailed() { const ps = get(K.prods); return get(K.cart).map(i => ({ ...i, p: ps.find(x => x.id === i.productId) })).filter(i => i.p); }
  };

  // Orders
  function placeOrder(user, form) {
    const items = cart.detailed(); if (!items.length) return { error: 'Keranjang kosong.' };
    const prods = get(K.prods);
    for (const i of items) { const p = prods.find(x => x.id === i.productId); if (p.stock < i.qty) return { error: 'Stok ' + p.name + ' tidak mencukupi (sisa ' + p.stock + ').' }; }
    items.forEach(i => { prods.find(x => x.id === i.productId).stock -= i.qty; });
    const orders = get(K.orders); const id = nextId(orders); const now = new Date();
    const o = { id, code: 'VP-' + now.toISOString().slice(0,10).replace(/-/g,'') + '-' + String(id).padStart(4,'0'), userId: user.id, name: form.name, phone: form.phone, address: form.address, notes: form.notes, method: form.method,
      payStatus: form.method === 'COD' ? 'Bayar di Tempat' : 'Menunggu Verifikasi', items: items.map(i => ({ productId: i.productId, name: i.p.name, price: i.p.price, qty: i.qty })), total: items.reduce((s,i)=>s+i.p.price*i.qty,0), status: 'Pending', createdAt: now.toISOString() };
    orders.push(o); set(K.orders, orders); set(K.prods, prods); cart.clear(); return { order: o };
  }
  function setOrderStatus(id, status) {
    const orders = get(K.orders); const o = orders.find(x => x.id === id); if (!o) return false;
    if (o.status === 'Dibatalkan') return false;
    if (status === 'Dibatalkan') { const prods = get(K.prods); o.items.forEach(i => { const p = prods.find(x => x.id === i.productId); if (p) p.stock += i.qty; }); set(K.prods, prods); o.payStatus = 'Dibatalkan'; }
    if (status === 'Selesai') o.payStatus = 'Lunas';
    o.status = status; set(K.orders, orders); return true;
  }
  return { K, get, set, nextId, hash, esc, rupiah, fdate, root, q, toast, session, me, login, register, logout, requireRole, cart, placeOrder, setOrderStatus, daysAgo,
    cats: () => get(K.cats), prods: () => get(K.prods), users: () => get(K.users), orders: () => get(K.orders), msgs: () => get(K.msgs),
    resetAll() { Object.values(K).forEach(k => localStorage.removeItem(k)); } };
})();
