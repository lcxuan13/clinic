(async () => {
 const root = document.getElementById('service-list');
 if (!root) return;
 let data = [];
 const scrollToHashTarget = () => {
  const panel = document.getElementById('service-detail');
  const item = data.find(x => x.id === decodeURIComponent(window.location.hash.slice(1)));
  if (!item) { panel.hidden = true; return; }
  panel.innerHTML = `<div><h2>${item.title}</h2><p>${item.detail}</p><a class="btn btn-dark" href="appointment.html?service=${item.id}">預約${item.title}</a></div>
   <div><h3>適合這些情況</h3><ul>${item.suits.map(t => `<li>${t}</li>`).join('')}</ul><h3>看診前準備</h3><p>${item.prepare}</p></div>`;
  panel.hidden = false;
  panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
 };
 try {
  const response = await fetch('../data/services.json');
  if (!response.ok) throw new Error('資料讀取失敗');
  const services = await response.json();
  data = services;
  const filters = document.getElementById('service-filters');
  const render = category => {
   const shown = category === 'all' ? services : services.filter(item => item.category === category);
   root.innerHTML = shown.map(item => `<article class="service-list-card" id="${item.id}">
    <div class="card-top"><span>${item.number} / ${item.category}</span><span class="service-icon" aria-hidden="true">${item.icon}</span></div>
    <h2>${item.title}</h2><span class="service-en">${item.en}</span><p>${item.description}</p>
    <a href="appointment.html?service=${encodeURIComponent(item.id)}">預約此項服務 ↗</a></article>`).join('');
   // Cards are rendered asynchronously, so the browser may have attempted the
   // hash jump before the target existed. Retry after the new DOM is painted.
   };
  render('all');
  requestAnimationFrame(() => requestAnimationFrame(scrollToHashTarget));
  filters?.addEventListener('click', e => {
   const button = e.target.closest('[data-filter]'); if (!button) return;
   filters.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('is-active', b === button));
   render(button.dataset.filter);
  });
  window.addEventListener('hashchange', scrollToHashTarget);
  window.addEventListener('pageshow', scrollToHashTarget);
 } catch(error) {
  root.innerHTML = '<p class="loading-state">目前無法載入服務資訊，請確認使用 Live Server 開啟。</p>';
 }
})();
