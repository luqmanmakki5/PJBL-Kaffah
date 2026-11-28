function filterNotifications(state)  {
  document.querySelectorAll('.notification-item[data-notif-state]').forEach(item=>item.hidden=state!=='all'&&item.dataset.notifState!==state);
}
document.querySelectorAll('.notification-tabs [data-tab]').forEach(button=>button.addEventListener('click',()=>filterNotifications(button.dataset.tab==='unread'?'unread':button.dataset.tab==='read'?'read':'all')));
document.querySelectorAll('.unread-mark').forEach(button=>button.addEventListener('click',()=>  {
  const item=button.closest('.notification-item');item.classList.remove('unread');item.dataset.notifState='read';button.className='read-mark';button.textContent='✓';button.setAttribute('aria-label','Sudah dibaca');showToast('Notifikasi ditandai sudah dibaca.');
}));
document.getElementById('markAllRead')?.addEventListener('click',()=>  {
  document.querySelectorAll('.notification-item.unread').forEach(item=>  {
    item.classList.remove('unread');item.dataset.notifState='read';const button=item.querySelector('button');if(button)  {
      button.className='read-mark';button.textContent='✓';
    }
  });showToast('Semua notifikasi ditandai sudah dibaca.');
});
document.getElementById('notificationFilter')?.addEventListener('click',()=>showToast('Filter kategori: Progres, QC, Welder, RAB, dan Jadwal.'));
