(() =>  {
  const body = document.body;
  const menuButton = document.querySelector('[data-menu-toggle]');
  const backdrop = document.querySelector('.mobile-backdrop');
  const toast = document.querySelector('.toast');
  let toastTimer;
  window.showToast = (message) =>  {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  };
  const notificationButton = document.querySelector('[data-notification-toggle]');
  const notificationPopover = document.querySelector('[data-notification-popover]');
  const closeNotifications = () =>  {
    if (!notificationButton || !notificationPopover) return;
    notificationPopover.hidden = true;
    notificationButton.setAttribute('aria-expanded', 'false');
  };
  notificationButton?.addEventListener('click', (event) =>  {
    event.stopPropagation();
    const willOpen = notificationPopover?.hidden;
    if (!notificationPopover) return;
    notificationPopover.hidden = !willOpen;
    notificationButton.setAttribute('aria-expanded', String(Boolean(willOpen)));
  });
  document.addEventListener('click', (event) =>  {
    if (!event.target.closest('.notification-area')) closeNotifications();
  });
  document.addEventListener('keydown', (event) =>  {
    if (event.key === 'Escape') closeNotifications();
  });
  menuButton?.addEventListener('click', () => body.classList.toggle('sidebar-open'));
  backdrop?.addEventListener('click', () => body.classList.remove('sidebar-open'));
  document.querySelectorAll('.nav-link').forEach(link =>  {
    if (link.classList.contains('active')) link.setAttribute('aria-current', 'page');
  });
 
  document.querySelectorAll('dialog').forEach(dialog =>  {
    dialog.addEventListener('click', event =>  {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () =>  {
      const focused = document.activeElement;
      if (focused && focused.tagName === 'DIALOG') document.body.focus();
    });
  });
  document.querySelectorAll('[data-open-dialog]').forEach(button =>  {
    button.addEventListener('click', () =>  {
      const dialog = document.getElementById(button.dataset.openDialog);
      if (dialog?.showModal) dialog.showModal();
    });
  });
  document.querySelectorAll('[data-close-dialog]').forEach(button =>  {
    button.addEventListener('click', () => button.closest('dialog')?.close());
  });
  document.querySelectorAll('[data-toggle]').forEach(button =>  {
    button.addEventListener('click', () =>  {
      const next = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(next));
      showToast(next ? 'Pengaturan diaktifkan.' : 'Pengaturan dinonaktifkan.');
    });
  });
  document.querySelectorAll('[data-search]').forEach(input =>  {
    input.addEventListener('input', () =>  {
      const target = document.querySelector(input.dataset.search);
      if (!target) return;
      const query = input.value.trim().toLowerCase();
      target.querySelectorAll('[data-search-item]').forEach(item =>  {
        item.hidden = !item.textContent.toLowerCase().includes(query);
      });
    });
  });
  document.querySelectorAll('[data-tab-group]').forEach(group =>  {
    const buttons = group.querySelectorAll('[data-tab]');
    buttons.forEach(button => button.addEventListener('click', () =>  {
      buttons.forEach(tab =>  {
        tab.classList.toggle('active', tab === button);
        tab.setAttribute('aria-selected', String(tab === button));
      });
      const targetName = button.dataset.tab;
      group.parentElement?.querySelectorAll('[data-tab-panel]').forEach(panel =>  {
        panel.hidden = panel.dataset.tabPanel !== targetName;
      });
    }));
  });
  document.querySelectorAll('form[data-demo-form]').forEach(form =>  {
    form.addEventListener('submit', event =>  {
      event.preventDefault();
      const invalid = [...form.querySelectorAll('input,select,textarea')].find(field => !field.checkValidity());
      form.querySelectorAll('input,select,textarea').forEach(field =>  {
        if (!field.checkValidity()) field.setAttribute('aria-invalid', 'true');
        else field.removeAttribute('aria-invalid');
      });
      if (invalid)  {
        showToast('Periksa kembali kolom yang wajib diisi.');
        invalid.focus();
        return;
      }
      showToast(form.dataset.success || 'Perubahan berhasil disimpan.');
      form.closest('dialog')?.close();
      if (form.dataset.reset !== 'false') form.reset();
    });
  });
})();
