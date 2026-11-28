document.getElementById('downloadRAB')?.addEventListener('click',()=>  {
  showToast('Gunakan opsi Save as PDF pada dialog cetak browser.');window.print();
});
document.getElementById('rabProject')?.addEventListener('change',()=>showToast('Ringkasan proyek dipilih.'));
document.querySelector('[data-rab-draft]')?.addEventListener('click', () =>  {
  showToast('RAB disimpan sebagai draft.');
  document.getElementById('rabDialog')?.close();
});
document.querySelector('[data-record-payment]')?.addEventListener('click', () =>  {
  showToast('Form pencatatan pembayaran siap dibuka.');
  document.getElementById('paymentDialog')?.close();
});
document.querySelector('[data-add-rab-row]')?.addEventListener('click', () =>  {
  const body = document.querySelector('.rab-items tbody');
  if (!body) return;
  const row = document.createElement('tr');
  row.innerHTML = '<td><b>Item baru</b></td><td>1</td><td>Unit</td><td>Rp0</td>';
  body.append(row);
  showToast('Baris item baru ditambahkan.');
});
