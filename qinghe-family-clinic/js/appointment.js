(() => {
 const form = document.getElementById('appointment-form'); if (!form) return;
 const date = document.getElementById('appointment-date');
 const today = new Date(); const localToday = new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
 date.min = localToday;
 const feedback = document.getElementById('form-feedback');
 // Carry the selected service from the service-card CTA into the demo form.
 const serviceParam = new URLSearchParams(window.location.search).get('service');
 const serviceNames = {general:'一般疾病門診', chronic:'慢性病照護', prevention:'成人預防保健', vaccination:'疫苗接種諮詢', lifestyle:'健康生活諮詢', integrated:'整合性健康照護'};
 if (serviceParam && serviceNames[serviceParam]) {
  const serviceSelect = form.elements.service;
  const matchingOption = [...serviceSelect.options].find(option => option.textContent.trim() === serviceNames[serviceParam]);
  if (matchingOption) serviceSelect.value = matchingOption.value;
 }
 const phonePattern = /^(09\d{2}-?\d{3}-?\d{3}|09\d{8}|0\d{1,2}-?\d{6,8}|\+886-?9\d{8})$/;
 const clearErrors = () => form.querySelectorAll('.field-error').forEach(el => el.textContent='');
 const showError = (field,message) => { const error=field.closest('.form-field')?.querySelector('.field-error') || form.querySelector('.consent-error'); if(error)error.textContent=message; field.setAttribute('aria-invalid','true'); };
 form.addEventListener('submit', e => {
  e.preventDefault(); clearErrors(); form.querySelectorAll('[aria-invalid=true]').forEach(el=>el.removeAttribute('aria-invalid')); feedback.className='form-feedback'; feedback.textContent='';
  let valid=true;
  const name=form.elements.name, phone=form.elements.phone, service=form.elements.service, dateField=form.elements.date, consent=form.elements.consent;
  if(name.value.trim().length<2){showError(name,'請輸入至少 2 個字元的稱呼。');valid=false;}
  if(!phonePattern.test(phone.value.trim().replace(/\s/g,''))){showError(phone,'請輸入有效電話，例如 0912-345-678。');valid=false;}
  if(!service.value){showError(service,'請選擇預約服務類型。');valid=false;}
  if(!dateField.value || dateField.value<localToday){showError(dateField,'請選擇今天或之後的日期。');valid=false;}
  const slot=form.elements.slot, day=dateField.value?new Date(dateField.value+'T00:00').getDay():null;
  if(day===0){showError(dateField,'週日休診，請選擇週一至週六。');valid=false;}
  if(!slot.value){showError(slot,'請選擇時段。');valid=false;}
  else if(day===6 && slot.value.startsWith('下午')){showError(slot,'週六僅上午看診。');valid=false;}
  else if(dateField.value===localToday && new Date().getHours()>=(slot.value.startsWith('上午')?12:18)){showError(slot,'今天這個時段已結束，請改選其他時間。');valid=false;}
  if(!consent.checked){showError(consent,'請先確認表單資料使用說明。');valid=false;}
  if(!valid){feedback.className='form-feedback error';feedback.textContent='請檢查標示欄位後再試一次。';form.querySelector('[aria-invalid=true]')?.focus();return;}
  feedback.className='form-feedback success';
  feedback.textContent=`示範送出成功：${service.value}，${dateField.value} ${slot.value}。這是前端互動展示，資料並未傳送或保存，也不代表已完成實際預約。`;
  form.reset(); date.min=localToday;
 });
 form.elements.consent.addEventListener('change',()=>{form.querySelector('.consent-error').textContent='';});
 form.querySelectorAll('input,select,textarea').forEach(field=>field.addEventListener('input',()=>{field.removeAttribute('aria-invalid');const err=field.closest('.form-field')?.querySelector('.field-error');if(err)err.textContent='';}));
})();
