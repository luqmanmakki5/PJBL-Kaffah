
const archiveItems = Array.from(document.querySelectorAll('.archive-item'));
const monthFilter = document.getElementById('archiveMonthFilter');
const yearFilter = document.getElementById('archiveYearFilter');
const searchInput = document.getElementById('archiveSearch');
const revenueElement = document.getElementById('monthlyRevenue');
const revenueNote = document.getElementById('revenuePeriodNote');
const archiveListCount = document.getElementById('archiveListCount');

let activeCategory = 'all';

const formatRupiah = value => new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0
}).format(value);

const getPeriodItems = () => archiveItems.filter(item => {
  const [year, month] = item.dataset.date.split('-');

  const monthMatch = monthFilter.value === 'all' || month === monthFilter.value;
  const yearMatch = yearFilter.value === 'all' || year === yearFilter.value;

  return monthMatch && yearMatch;
});

const selectArchiveItem = item => {
  archiveItems.forEach(row => {
    row.classList.toggle('selected', row === item);
  });

  const title = document.getElementById('archiveDetailTitle');

  if (title) {
    title.textContent = item.dataset.archiveTitle;
  }

  showToast(`Arsip ${item.dataset.archiveTitle} dipilih.`);
};

const updateArchiveView = () => {
  const periodItems = getPeriodItems();
  const query = searchInput.value.trim().toLocaleLowerCase('id-ID');

  let visibleCount = 0;

  archiveItems.forEach(item => {
    const categoryMatch = activeCategory === 'all' || item.dataset.category === activeCategory;

    const searchMatch = !query || `${item.dataset.archiveTitle} ${item.dataset.client}`
      .toLocaleLowerCase('id-ID')
      .includes(query);

    const periodMatch = periodItems.includes(item);
    const isVisible = categoryMatch && searchMatch && periodMatch;

    item.hidden = !isVisible;

    if (isVisible) {
      visibleCount += 1;
    }
  });

  const revenue = periodItems.reduce((total, item) => {
    return total + Number(item.dataset.value || 0);
  }, 0);

  revenueElement.textContent = formatRupiah(revenue);

  const monthName = monthFilter.options[monthFilter.selectedIndex].text;
  const yearName = yearFilter.value === 'all' ? 'semua tahun' : yearFilter.value;
  const periodName = monthFilter.value === 'all' ? yearName : `${monthName} ${yearName}`;

  revenueNote.textContent = `${periodItems.length} proyek pada ${periodName} dari ${archiveItems.length} proyek yang tercantum`;

  archiveListCount.textContent = `Menampilkan ${visibleCount} dari ${archiveItems.length} proyek pada periode terpilih`;

  const selectedItem = document.querySelector('.archive-item.selected');

  if (selectedItem && selectedItem.hidden) {
    const firstVisibleItem = archiveItems.find(item => !item.hidden);

    if (firstVisibleItem) {
      selectArchiveItem(firstVisibleItem);
    }
  }
};

archiveItems.forEach(item => {
  item.addEventListener('click', () => {
    selectArchiveItem(item);
  });
});

document.querySelectorAll('.archive-section-head [data-tab]').forEach(button => {
  button.addEventListener('click', () => {
    activeCategory = button.dataset.tab === 'other' ? 'lainnya' : button.dataset.tab;

    document.querySelectorAll('.archive-section-head [data-tab]').forEach(tab => {
      tab.classList.toggle('active', tab === button);
    });

    updateArchiveView();
  });
});

monthFilter?.addEventListener('change', updateArchiveView);
yearFilter?.addEventListener('change', updateArchiveView);
searchInput?.addEventListener('input', updateArchiveView);

document.getElementById('exportArchive')?.addEventListener('click', () => {
  const rows = archiveItems.filter(item => !item.hidden);

  const csvRows = [
    ['Proyek', 'Klien', 'Tanggal Selesai', 'Nilai Proyek'],
    ...rows.map(item => [
      item.dataset.archiveTitle,
      item.dataset.client,
      item.dataset.date,
      item.dataset.value
    ])
  ];

  const csv = csvRows.map(row => {
    return row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(',');
  }).join('\n');

  const blob = new Blob(['\uFEFF', csv], {
    type: 'text/csv;charset=utf-8;'
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = 'arsip-kaffah-welding.csv';

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);

  showToast('Laporan arsip berhasil diekspor.');
});

document.getElementById('downloadArchiveDocs')?.addEventListener('click', () => {
  showToast('Dokumen arsip siap diunduh setelah data terhubung.');
});

updateArchiveView();
