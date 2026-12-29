(async () => {
 const root=document.getElementById('article-content'); if(!root)return;
 try{
  const response=await fetch('../data/articles.json');if(!response.ok)throw new Error();
  const articles=await response.json();const slug=new URLSearchParams(location.search).get('slug');
  const article=slug?articles.find(a=>a.slug===slug):articles[0];
  if(!article){root.innerHTML='<p class="loading-state">找不到這篇文章。<a href="health.html">回到健康衛教列表</a></p>';return;}
  document.title=`青禾家醫｜${article.title}`;
  root.innerHTML=`<div class="article-content"><span class="article-category">${article.category}　/　健康衛教</span><h1>${article.title}</h1><p class="article-date">${article.date}　·　閱讀時間 ${article.read}</p><img class="article-hero-image" src="${article.image}" alt="${article.alt}"><div class="article-body">${article.body.map(p=>`<p>${p}</p>`).join('')}<div class="article-notice">健康提醒：本文為一般健康資訊整理，不能取代醫師診斷、個別醫療建議或緊急醫療服務。如有健康疑慮，請洽詢合格醫療專業人員。</div></div></div>`;
  const related=articles.filter(a=>a.slug!==article.slug).slice(0,2);
  document.getElementById('related-articles').innerHTML=related.map(a=>`<a class="article-card" href="article.html?slug=${encodeURIComponent(a.slug)}"><div class="article-card-image"><img src="${a.image}" alt="${a.alt}" loading="lazy"></div><div class="article-meta"><span>${a.category}</span><span>${a.date}</span></div><h2>${a.title}</h2><b>閱讀文章 ↗</b></a>`).join('');
 }catch{root.innerHTML='<p class="loading-state">文章暫時無法載入，請確認使用 Live Server 開啟。</p>';}
})();
