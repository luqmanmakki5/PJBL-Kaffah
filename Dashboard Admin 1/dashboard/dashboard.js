document.querySelectorAll('[data-range]').forEach(button=>button.addEventListener('click',()=>  {
  document.querySelectorAll('[data-range]').forEach(item=>item.classList.toggle('active',item===button));showToast('Rentang grafik diubah.')
}));
document.getElementById('filterProject')?.addEventListener('click',()=>showToast('Filter proyek: Semua status dan seluruh klien.'));
