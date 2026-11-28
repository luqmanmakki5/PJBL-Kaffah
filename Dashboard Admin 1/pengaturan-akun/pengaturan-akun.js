document.getElementById('saveAccount')?.addEventListener('click',()=>  {
  const form=document.getElementById('profileForm');const invalid=[...form.querySelectorAll('input')].find(field=>!field.checkValidity());if(invalid)  {
    invalid.setAttribute('aria-invalid','true');invalid.focus();showToast('Periksa kembali informasi profil.');return;
  }
  form.querySelectorAll('input').forEach(field=>field.removeAttribute('aria-invalid'));showToast('Perubahan profil berhasil disimpan.');
});
document.getElementById('changePhoto')?.addEventListener('click',()=>showToast('Fitur ubah foto siap dihubungkan ke penyimpanan akun.'));
