document.addEventListener('DOMContentLoaded', function () {
  const sidebar = document.querySelector('.sidebar');
  const menuToggle = document.querySelector('.menu-toggle');
  const notificationButton = document.querySelector('.notification-button');
  const notificationDropdown = document.querySelector('.notification-dropdown');

  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', function () {
      const mainArea = document.querySelector('.main-area');
      if (window.matchMedia('(max-width: 800px)').matches) {
        sidebar.classList.toggle('open');
      } else {
        sidebar.classList.toggle('collapsed');
        if (mainArea) mainArea.classList.toggle('expanded');
      }
    });
  }

  if (notificationButton && notificationDropdown) {
    notificationButton.addEventListener('click', function (event) {
      event.stopPropagation();
      notificationDropdown.classList.toggle('open');
    });
    notificationDropdown.addEventListener('click', function (event) {
      event.stopPropagation();
    });
  }

  document.addEventListener('click', function (event) {
    if (
      notificationDropdown &&
      !event.target.closest('.notification-dropdown') &&
      !event.target.closest('.notification-button')
    ) {
      notificationDropdown.classList.remove('open');
    }
    if (
      sidebar &&
      sidebar.classList.contains('open') &&
      !event.target.closest('.sidebar') &&
      !event.target.closest('.menu-toggle')
    ) {
      sidebar.classList.remove('open');
    }
  });

  document.querySelectorAll('[data-modal]').forEach(function (button) {
    button.addEventListener('click', function () {
      const modal = document.getElementById(button.dataset.modal);
      if (modal) modal.classList.add('show');
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(function (button) {
    button.addEventListener('click', function () {
      const modal = button.closest('.modal-backdrop');
      if (modal) modal.classList.remove('show');
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
    backdrop.addEventListener('click', function (event) {
      if (event.target === backdrop) backdrop.classList.remove('show');
    });
  });

  document.querySelectorAll('.tab-button').forEach(function (button) {
    button.addEventListener('click', function () {
      const group = button.closest('[data-tab-group]');
      if (!group) return;
      const tabName = button.dataset.tab;
      group.querySelectorAll('.tab-button').forEach(function (tab) {
        tab.classList.toggle('active', tab === button);
      });
      group.querySelectorAll('.tab-panel').forEach(function (panel) {
        panel.hidden = panel.dataset.panel !== tabName;
      });
    });
  });

  document.querySelectorAll('[data-copy]').forEach(function (button) {
    button.addEventListener('click', async function () {
      const value = button.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        const oldText = button.textContent;
        button.textContent = 'Tersalin';
        setTimeout(function () { button.textContent = oldText; }, 1400);
      } catch (error) {
        alert('Nomor Virtual Account: ' + value);
      }
    });
  });

  document.querySelectorAll('[data-mark-read]').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('.notice-item.unread').forEach(function (item) {
        item.classList.remove('unread');
        item.dataset.noticeStatus = 'read';
        const state = item.querySelector('.notice-state');
        if (state) state.innerHTML = 'SUDAH DIBACA';
      });
      const count = document.querySelector('.unread-count');
      if (count) count.textContent = '0 belum dibaca';
    });
  });

  const searchInput = document.querySelector('[data-project-search]');
  if (searchInput) {
    const project = document.querySelector('[data-project-card]');
    const statusFilter = document.querySelector('[data-project-status]');
    function filterProject() {
      if (!project) return;
      const query = searchInput.value.toLowerCase();
      const status = statusFilter ? statusFilter.value : 'all';
      const text = project.textContent.toLowerCase();
      const matchQuery = text.includes(query);
      const matchStatus =
        status === 'all' ||
        (status === 'running' && text.includes('berjalan')) ||
        (status === 'finished' && text.includes('selesai'));
      project.hidden = !(matchQuery && matchStatus);
    }
    searchInput.addEventListener('input', filterProject);
    if (statusFilter) statusFilter.addEventListener('change', filterProject);
  }

  document.querySelectorAll('[data-notice-filter]').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('[data-notice-filter]').forEach(function (item) {
        item.classList.toggle('active', item === button);
      });
      const filter = button.dataset.noticeFilter;
      document.querySelectorAll('[data-notice-status]').forEach(function (notice) {
        const status = notice.dataset.noticeStatus;
        notice.hidden = filter !== 'all' && status !== filter;
      });
    });
  });

  document.querySelectorAll('[data-filter-doc]').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('[data-filter-doc]').forEach(function (item) {
        item.classList.toggle('active', item === button);
      });
      const filter = button.dataset.filterDoc;
      document.querySelectorAll('[data-doc-type]').forEach(function (card) {
        card.hidden = filter !== 'all' && card.dataset.docType !== filter;
      });
    });
  });

  const revisionForm = document.querySelector('#revision-form');
  if (revisionForm) {
    revisionForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const note = revisionForm.querySelector('textarea').value.trim();
      if (!note) return alert('Tuliskan catatan revisi terlebih dahulu.');
      const history = document.querySelector('#revision-history');
      if (history) {
        history.innerHTML =
          '<div class="activity-item"><span class="activity-icon">✎</span>' +
          '<div><strong>Permintaan revisi dikirim</strong><small>Baru saja · ' +
          note.replace(/[<>]/g, '') +
          '</small></div></div>';
      }
      revisionForm.closest('.modal-backdrop').classList.remove('show');
      revisionForm.reset();
      alert('Permintaan revisi berhasil dikirim.');
    });
  }

  document.querySelectorAll('[data-approve-photo]').forEach(function (button) {
    button.addEventListener('click', function () {
      const card = button.closest('.document-card');
      const status = card && card.querySelector('.photo-status');
      if (status) {
        status.className = 'badge green photo-status';
        status.textContent = 'SUDAH DISETUJUI';
      }
      button.disabled = true;
      button.textContent = 'Disetujui';
      const approved = document.querySelectorAll('.photo-status.green').length;
      const progress = document.querySelector('#approved-progress');
      if (progress) progress.style.width = (approved / 3 * 100) + '%';
      const summary = document.querySelector('.doc-layout aside .card .card-title .badge');
      if (summary) summary.textContent = approved + ' / 3 Disetujui';
      const total = document.querySelector('.doc-layout aside .card strong[style*="font-size:20px"]');
      if (total) total.textContent = approved + ' dari 3 foto';
    });
  });

  const profileForm = document.querySelector('#profile-form');
  if (profileForm) {
    profileForm.addEventListener('submit', function (event) {
      event.preventDefault();
      alert('Informasi profil berhasil disimpan.');
    });
  }

  const transferForm = document.querySelector('#transfer-form');
  if (transferForm) {
    transferForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const file = transferForm.querySelector('input[type="file"]');
      if (!file.files.length) return alert('Pilih file bukti transfer terlebih dahulu.');
      if (file.files[0].size > 5 * 1024 * 1024) return alert('Ukuran file maksimal 5 MB.');
      alert('Bukti transfer berhasil dikirim.');
      transferForm.reset();
    });
  }

  const passwordForm = document.querySelector('#password-form');
  if (passwordForm) {
    passwordForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const fields = passwordForm.querySelectorAll('input[type="password"]');
      if (fields[1].value !== fields[2].value) return alert('Ulangi kata sandi baru dengan benar.');
      alert('Kata sandi berhasil diperbarui.');
      passwordForm.closest('.modal-backdrop').classList.remove('show');
      passwordForm.reset();
    });
  }
});
