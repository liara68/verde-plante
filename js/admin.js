/* Layout admin: guard + sidebar */
const ADM = (() => {
  const user = VP.requireRole('admin');
  function mount(active, title) {
    if (!user) return false;
    const items = [['dashboard','Dashboard','fa-gauge'],['products','Produk','fa-seedling'],['categories','Kategori','fa-tags'],['orders','Pesanan','fa-receipt'],['customers','Pelanggan','fa-users'],['messages','Pesan Masuk','fa-envelope'],['reports','Laporan Penjualan','fa-chart-line']];
    const unread = VP.msgs().filter(m => !m.read).length;
    document.getElementById('sidebar').innerHTML = `<div class="sb-logo"><i class="fa-solid fa-leaf"></i> VERDÉ PLANTÉ<small>Admin Panel</small></div>
      <nav>${items.map(([k,l,i]) => `<a href="${k}.html" class="${active === k ? 'on' : ''}"><i class="fa-solid ${i}"></i> ${l}${k === 'messages' && unread ? `<span class="sb-badge">${unread}</span>` : ''}</a>`).join('')}
      <a href="../index.html" target="_blank"><i class="fa-solid fa-arrow-up-right-from-square"></i> Lihat Website</a><a href="#" id="admLogout"><i class="fa-solid fa-right-from-bracket"></i> Logout</a></nav>`;
    document.getElementById('admLogout').onclick = e => { e.preventDefault(); VP.logout(); location.href = '../login.html'; };
    document.getElementById('topbar').innerHTML = `<button class="burger" id="sbToggle"><i class="fa-solid fa-bars"></i></button><h1>${title}</h1><span class="who"><i class="fa-regular fa-user"></i> ${VP.esc(user.name)}</span>`;
    document.getElementById('sbToggle').onclick = () => document.getElementById('sidebar').classList.toggle('open');
    return true;
  }
  const modal = (id, show) => document.getElementById(id).classList.toggle('show', show);
  return { user, mount, modal };
})();
