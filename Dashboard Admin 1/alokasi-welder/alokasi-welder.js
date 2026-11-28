document.querySelectorAll('.allocation-controls [data-tab]').forEach(button=>button.addEventListener('click',()=>  {
  const state=button.dataset.tab;document.querySelectorAll('#welderRows [data-search-item]').forEach(row=>row.hidden=state!=='all'&&row.dataset.state!==state);
}));
document.querySelectorAll('[data-welder]').forEach(button=>button.addEventListener('click',()=>  {
  const name=button.dataset.welder;showToast(`${name} dipilih untuk melihat atau membuat alokasi.`);const dialog=document.getElementById('assignDialog');if(dialog&&!dialog.open)dialog.showModal();
}));
document.getElementById('advancedFilter')?.addEventListener('click',()=>showToast('Filter lanjutan: Keahlian, tim, status, dan jadwal.'));
document.querySelector('.schedule-card .btn')?.addEventListener('click',()=>showToast('Menampilkan jadwal minggu 23–28 November 2026.'));
const welderChecks = [...document.querySelectorAll('[data-welder-check]')];
const selectedWelderCount = document.querySelector('.selected-welder-count');
function updateWelderCount()  {
  const count = welderChecks.filter(input => input.checked).length;
  if (selectedWelderCount) selectedWelderCount.textContent = `${count} welder dipilih`;
}
welderChecks.forEach(input => input.addEventListener('change', updateWelderCount));
updateWelderCount();
