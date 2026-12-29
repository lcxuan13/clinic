(async () => {
  const root = document.getElementById('doctor-list');
  if (!root) return;
  const lines = items => items.map(t => `<p>${t}</p>`).join('');
  try {
    const response = await fetch('../data/doctors.json');
    if (!response.ok) throw new Error();
    const doctors = await response.json();
    root.innerHTML = doctors.map(d => `<article class="doc-row" id="${d.id}">
      <figure><img src="${d.image}" alt="${d.name}醫師照片預留位置"><figcaption>家庭醫學科／${d.name} 醫師</figcaption></figure>
      <dl>
        <dt>教育背景</dt><dd>${lines([d.education])}</dd>
        <dt>臨床經歷</dt><dd>${lines(d.experience)}</dd>
        <dt>看診專長</dt><dd>${lines([d.focus.join('、')])}</dd>
        <dt>學會會員</dt><dd>${lines([d.member])}</dd>
      </dl>
    </article>`).join('');
    // 內容是非同步產生的，網址帶 #id 時需在產生後再捲動一次
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  } catch {
    root.innerHTML = '<p>目前無法載入醫師資料，請用 Live Server 開啟。</p>';
  }
})();
