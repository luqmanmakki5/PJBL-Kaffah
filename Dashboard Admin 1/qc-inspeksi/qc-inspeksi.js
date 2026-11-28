let qcStarted=false;
document.querySelectorAll('.queue-item').forEach(item=>item.addEventListener('click',()=>  {
  document.querySelectorAll('.queue-item').forEach(row=>row.classList.toggle('active',row===item));document.getElementById('qcProjectName').textContent=item.dataset.qcProject;document.getElementById('qcProjectCode').textContent=item.dataset.qcCode+' · Malang';document.getElementById('qcSchedule').textContent=item.dataset.qcDate;showToast('Antrean pemeriksaan dipilih.');
}));
document.querySelectorAll('.check-row input').forEach(input=>input.addEventListener('change',()=>  {
  const row=input.closest('.check-row');row.classList.toggle('checked',input.checked);row.querySelector('em').textContent=input.checked?'Sudah dicek':'Belum dicek';const count=document.querySelectorAll('.check-row input:checked').length;document.getElementById('saveQC').disabled=!qcStarted||count!==4;
}));
document.getElementById('startInspection')?.addEventListener('click',()=>  {
  qcStarted=true;document.getElementById('qcStatus').textContent='Sedang Diperiksa';document.getElementById('startInspection').textContent='Pemeriksaan Berjalan';document.getElementById('startInspection').disabled=true;document.getElementById('saveQC').disabled=document.querySelectorAll('.check-row input:checked').length!==4;showToast('Pemeriksaan dimulai. Lengkapi semua checklist.');
});
document.getElementById('saveQC')?.addEventListener('click',()=>  {
  if(document.querySelectorAll('.check-row input:checked').length!==4)return;document.getElementById('qcResult').textContent='✓ Pemeriksaan selesai — Lolos QC';document.getElementById('qcStatus').textContent='Lolos QC';showToast('Hasil QC berhasil disimpan.');document.getElementById('saveQC').disabled=true;
});
document.getElementById('qcPhotoUpload')?.addEventListener('change',e=>  {
  if(e.target.files.length)showToast(`${e.target.files.length} foto pemeriksaan dipilih.`)
});
document.querySelectorAll('.qc-tabs [data-tab]').forEach(button=>button.addEventListener('click',()=>  {
  const state=button.dataset.tab;document.querySelectorAll('.queue-item').forEach(item=>item.hidden=state!=='all'&&item.dataset.state!==state);
}));
document.querySelector('.qc-lower-grid .btn')?.addEventListener('click',()=>showToast('Riwayat pemeriksaan lengkap ditampilkan.'));
