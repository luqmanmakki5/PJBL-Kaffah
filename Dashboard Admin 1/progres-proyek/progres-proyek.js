const projectDetails=  {
  pagar:  {
    title:'Pagar Besi Hollow 4x4 Minimalis',
    meta:'PT. Indah Jaya · Proyek #KW-024',
    percent:'92%',
    status:'Finishing',
    width:'92%'
  },
  kanopi:  {
    title:'Rangka Kanopi Baja WF 150',
    meta:'CV. Maju Bersama · Proyek #KW-023',
    percent:'67%',
    status:'Fabrikasi',
    width:'67%'
  },
  tangki:  {
    title:'Tangki Tekan Pressure Vessel',
    meta:'PT. Tirta Abadi · Proyek #KW-022',
    percent:'40%',
    status:'Persiapan',
    width:'40%'
  },
  railing:  {
    title:'Railing Tangga Spiral Stainless',
    meta:'Universitas Negeri · Proyek #KW-021',
    percent:'100%',
    status:'Selesai',
    width:'100%'
  }
};
document.querySelectorAll('[data-project-select]').forEach(button=>button.addEventListener('click',()=>  {
  const id=button.dataset.projectSelect;const data=projectDetails[id];document.querySelectorAll('.project-row').forEach(row=>row.classList.toggle('selected',row.dataset.project===id));document.getElementById('detailTitle').textContent=data.title;document.getElementById('detailMeta').textContent=data.meta;document.getElementById('detailPercent').textContent=data.percent;document.getElementById('detailStatus').textContent=data.status;document.getElementById('detailBar').style.width=data.width;document.getElementById('stageProjectName').textContent=data.title;showToast('Detail proyek diperbarui.')
}));
document.querySelectorAll('.project-controls [data-tab]').forEach(button=>button.addEventListener('click',()=>  {
  const stage=button.dataset.tab;document.querySelectorAll('.project-row').forEach(row=>  {
    row.hidden=stage!=='all'&&row.dataset.stage!==stage;
  });
}));
document.getElementById('docUpload')?.addEventListener('change',e=>  {
  if(e.target.files.length)showToast(`${e.target.files.length} dokumentasi dipilih.`)
});
document.getElementById('changeHistory')?.addEventListener('click',e=>  {
  e.preventDefault();showToast('Riwayat perubahan proyek ditampilkan.')
}
);
document.getElementById('sortProjects')?.addEventListener('change',()=>showToast('Urutan daftar proyek diperbarui.'));
document.querySelector('.detail-card .icon-button')?.addEventListener('click',()=>showToast('Menu detail proyek: ubah informasi atau lihat riwayat.'));
const editProjectButton = document.querySelector('[data-edit-project]');
const detailProjectDialog = document.getElementById('detailProjectDialog');
let detailEditMode = false;
let detailEditFields = [];

function setProjectEditMode(enabled) {
  if (!detailProjectDialog || !editProjectButton) return;
  detailEditMode = enabled;
  detailEditFields = Array.from(detailProjectDialog.querySelectorAll('.detail-modal-title h2, .modal-info-grid b'));
  detailEditFields.forEach(field => {
    if (enabled) {
      field.dataset.originalValue = field.textContent.trim();
      field.contentEditable = 'true';
      field.setAttribute('role', 'textbox');
      field.classList.add('editable-project-field');
    } else {
      if (field.dataset.originalValue !== undefined) {
        if (!field.dataset.savedValue) field.textContent = field.dataset.originalValue;
        delete field.dataset.originalValue;
        delete field.dataset.savedValue;
      }
      field.contentEditable = 'false';
      field.removeAttribute('role');
      field.classList.remove('editable-project-field');
    }
  });
  editProjectButton.textContent = enabled ? 'Simpan Perubahan' : 'Edit Proyek';
  editProjectButton.setAttribute('aria-pressed', String(enabled));
  document.querySelector('[data-cancel-project-edit]')?.remove();
  if (enabled) {
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'btn btn-small';
    cancel.dataset.cancelProjectEdit = '';
    cancel.textContent = 'Batal';
    cancel.addEventListener('click', () => setProjectEditMode(false));
    editProjectButton.before(cancel);
  }
}

editProjectButton?.addEventListener('click', () => {
  if (!detailEditMode) {
    setProjectEditMode(true);
    return;
  }
  detailEditFields.forEach(field => {
    field.textContent = field.textContent.trim();
    field.dataset.savedValue = 'true';
  });
  const title = detailProjectDialog.querySelector('.detail-modal-title h2');
  const summaryTitle = document.getElementById('detailTitle');
  if (title && summaryTitle) summaryTitle.textContent = title.textContent;
  setProjectEditMode(false);
  showToast('Perubahan informasi proyek disimpan.');
});
document.querySelector('[data-detail-upload]')?.addEventListener('change', event =>  {
  if (event.target.files.length) showToast(`${event.target.files.length} foto dipilih untuk dokumentasi proyek.`);
});

