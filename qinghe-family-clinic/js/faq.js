(() => {
 const list = document.getElementById('faq-list'); if (!list) return;
 list.querySelectorAll('details').forEach(item => item.addEventListener('toggle', () => {
   if (item.open) list.querySelectorAll('details').forEach(other => { if (other !== item) other.open = false; });
 }));
})();
