(async () => {
 const grid = document.getElementById('article-grid'); if (!grid) return;
 const filters = document.getElementById('article-filters');
 const search = document.getElementById('article-search');
 const count = document.getElementById('article-count');
 const params = new URLSearchParams(window.location.search);
 const requestedCategory = params.get('category');
 const validCategories = ['預防保健', '慢性病管理', '生活健康'];
 let category = validCategories.includes(requestedCategory) ? requestedCategory : 'all';
 try {
  const response = await fetch('../data/articles.json');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const articles = await response.json();
  const safe = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const render = () => {
   const term = (search?.value || '').trim().toLocaleLowerCase('zh-Hant');
   const list = articles.filter(a => (category === 'all' || a.category === category) && `${a.title} ${a.excerpt} ${a.category}`.toLocaleLowerCase('zh-Hant').includes(term));
   count.textContent = `共 ${list.length} 篇文章`;
   grid.innerHTML = list.length ? list.map(a => `<a class="article-card" href="article.html?slug=${encodeURIComponent(a.slug)}">
    <div class="article-card-image"><img src="${safe(a.image)}" alt="${safe(a.alt)}" loading="lazy"></div>
    <div class="article-meta"><span>${safe(a.category)}</span><span>${safe(a.date)}</span><span>${safe(a.read)}</span></div>
    <h2>${safe(a.title)}</h2><p>${safe(a.excerpt)}</p><b>閱讀文章 ↗</b></a>`).join('') : '<p class="loading-state">找不到符合條件的文章，試試其他關鍵字或分類。</p>';
  };
  filters?.querySelectorAll('[data-filter]').forEach(button => {
   const active = button.dataset.filter === category;
   button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active));
  });
  filters?.addEventListener('click', event => {
   const button = event.target.closest('[data-filter]'); if (!button) return;
   category = button.dataset.filter;
   filters.querySelectorAll('[data-filter]').forEach(item => {
    const active = item === button; item.classList.toggle('is-active', active); item.setAttribute('aria-pressed', String(active));
   });
   const url = new URL(window.location.href);
   if (category === 'all') url.searchParams.delete('category'); else url.searchParams.set('category', category);
   window.history.replaceState({}, '', url);
   render();
  });
  search?.addEventListener('input', render); render();
  if (requestedCategory) filters?.scrollIntoView({ block: 'start' });
 } catch (error) {
  grid.innerHTML = '<p class="loading-state">目前無法載入文章，請確認使用 Live Server 或網站伺服器開啟。</p>';
  if (count) count.textContent = '文章載入失敗';
 }
})();
