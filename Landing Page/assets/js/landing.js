function ambilElemen(namaId) {
  return document.getElementById(namaId);
}

function tampilkanPesan(teksPesan) {
  const kotakPesan = ambilElemen("toast");

  if (!kotakPesan) {
    return;
  }

  kotakPesan.textContent = teksPesan;
  kotakPesan.classList.add("show");
  clearTimeout(timerPesan);

  timerPesan = setTimeout(function () {
    kotakPesan.classList.remove("show");
  }, 3500);
}

let timerPesan;

const tombolMenu = ambilElemen("menuToggle");
const daftarMenu = ambilElemen("siteNav");

if (tombolMenu && daftarMenu) {
  tombolMenu.addEventListener("click", function () {
    const menuSedangTerbuka =
      tombolMenu.getAttribute("aria-expanded") === "true";

    if (menuSedangTerbuka) {
      daftarMenu.classList.remove("is-open");
      tombolMenu.setAttribute("aria-expanded", "false");
      tombolMenu.setAttribute("aria-label", "Buka menu");
      tombolMenu.innerHTML =
        '<svg class="icon"><use href="#i-menu"></use></svg>';
    } else {
      daftarMenu.classList.add("is-open");
      tombolMenu.setAttribute("aria-expanded", "true");
      tombolMenu.setAttribute("aria-label", "Tutup menu");
      tombolMenu.innerHTML =
        '<svg class="icon"><use href="#i-close"></use></svg>';
    }
  });
}

const linkMenu = document.querySelectorAll(".site-nav a");

linkMenu.forEach(function (link) {
  link.addEventListener("click", function () {
    if (daftarMenu) {
      daftarMenu.classList.remove("is-open");
    }

    if (tombolMenu) {
      tombolMenu.setAttribute("aria-expanded", "false");
      tombolMenu.setAttribute("aria-label", "Buka menu");
      tombolMenu.innerHTML =
        '<svg class="icon"><use href="#i-menu"></use></svg>';
    }
  });
});

document.querySelectorAll('a[href="#top"]').forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});

function ubahMenuAktif() {
  const header = ambilElemen("top");
  const batasAktif = header
    ? header.getBoundingClientRect().bottom + 24
    : 120;

  let menuAktif = linkMenu[0];
  let posisiMenuAktif = -Infinity;

  linkMenu.forEach(function (link) {
    const alamatTujuan = link.getAttribute("href");

    if (
      !alamatTujuan ||
      !alamatTujuan.startsWith("#") ||
      alamatTujuan === "#top"
    ) {
      return;
    }

    const namaBagian = alamatTujuan.slice(1);
    const bagian = ambilElemen(namaBagian);

    if (!bagian) {
      return;
    }

    const posisiBagian = bagian.getBoundingClientRect().top;

    if (
      posisiBagian <= batasAktif &&
      posisiBagian > posisiMenuAktif
    ) {
      posisiMenuAktif = posisiBagian;
      menuAktif = link;
    }
  });

  linkMenu.forEach(function (link) {
    if (link === menuAktif) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

window.addEventListener("scroll", ubahMenuAktif, {
  passive: true
});

window.addEventListener("resize", ubahMenuAktif);
window.addEventListener("hashchange", ubahMenuAktif);

ubahMenuAktif();

const kartuLayanan = document.querySelectorAll("[data-service]");

kartuLayanan.forEach(function (kartu) {
  kartu.addEventListener("click", function () {
    const kotakPesan = document.querySelector(
      'textarea[name="message"]'
    );

    const namaLayanan = kartu.getAttribute("data-service");

    if (kotakPesan && kotakPesan.value.trim() === "") {
      kotakPesan.value =
        "Saya ingin bertanya tentang layanan " +
        namaLayanan +
        ".";
    }
  });
});

const daftarTestimoni = [
  {
    pesan:
      "Hasil pekerjaannya rapi dan sesuai permintaan. Timnya ramah dan mudah diajak bicara.",
    nama: "Budi Santoso",
    pekerjaan: "Pemilik Rumah"
  },
  {
    pesan:
      "Pekerjaan berjalan dengan baik. Tim memberi penjelasan yang mudah dimengerti.",
    nama: "Andi Pratama",
    pekerjaan: "Pelanggan Kanopi"
  },
  {
    pesan:
      "Hasil pagar kuat dan sesuai dengan contoh desain yang kami pilih.",
    nama: "Citra Lestari",
    pekerjaan: "Pelanggan Pagar"
  }
];

let nomorTestimoni = 0;

function tampilkanTestimoni() {
  const testimoni = daftarTestimoni[nomorTestimoni];

  const kutipan = ambilElemen("testimonialQuote");
  const nama = ambilElemen("testimonialName");
  const pekerjaan = ambilElemen("testimonialRole");

  if (kutipan) {
    kutipan.textContent = "“" + testimoni.pesan + "”";
  }

  if (nama) {
    nama.textContent = testimoni.nama;
  }

  if (pekerjaan) {
    pekerjaan.textContent = testimoni.pekerjaan;
  }
}

const tombolSebelumnya = ambilElemen("testimonialPrev");

if (tombolSebelumnya) {
  tombolSebelumnya.addEventListener("click", function () {
    nomorTestimoni = nomorTestimoni - 1;

    if (nomorTestimoni < 0) {
      nomorTestimoni = daftarTestimoni.length - 1;
    }

    tampilkanTestimoni();
  });
}

const tombolBerikutnya = ambilElemen("testimonialNext");

if (tombolBerikutnya) {
  tombolBerikutnya.addEventListener("click", function () {
    nomorTestimoni = nomorTestimoni + 1;

    if (nomorTestimoni >= daftarTestimoni.length) {
      nomorTestimoni = 0;
    }

    tampilkanTestimoni();
  });
}

function bukaWhatsApp(pesan) {
  const nomorWhatsApp =
    window.KAFFAH_CONFIG?.whatsappNumber || "";

  const nomorBersih = nomorWhatsApp.replace(/[^0-9]/g, "");

  if (nomorBersih === "") {
    tampilkanPesan(
      "Nomor WhatsApp belum diisi. Cek file config.js."
    );
    return false;
  }

  const pesanSiapKirim = encodeURIComponent(pesan);

  const alamatWhatsApp =
    "https://wa.me/" +
    nomorBersih +
    "?text=" +
    pesanSiapKirim;

  window.open(alamatWhatsApp, "_blank");

  return true;
}

const tombolWhatsApp = ambilElemen("directWhatsapp");

if (tombolWhatsApp) {
  tombolWhatsApp.addEventListener("click", function (event) {
    event.preventDefault();

    const pesan =
      "Halo Kaffah Welding, saya ingin bertanya tentang layanan pagar, kanopi, atau konstruksi baja.";

    bukaWhatsApp(pesan);
  });
}

const formKonsultasi = ambilElemen("consultationForm");

if (formKonsultasi) {
  formKonsultasi.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!formKonsultasi.reportValidity()) {
      return;
    }

    const nama = formKonsultasi.elements["name"].value;
    const nomorTelepon = formKonsultasi.elements["phone"].value;
    const jenisProyek = formKonsultasi.elements["project"].value;
    const kebutuhan = formKonsultasi.elements["message"].value;

    const pesan =
      "Halo Kaffah Welding, saya ingin konsultasi.\n\n" +
      "Nama: " + nama + "\n" +
      "Nomor WhatsApp: " + nomorTelepon + "\n" +
      "Jenis pekerjaan dan lokasi: " + jenisProyek + "\n\n" +
      "Kebutuhan saya: " + kebutuhan;

    const dataKonsultasi = {
      nama: nama,
      nomorTelepon: nomorTelepon,
      jenisProyek: jenisProyek,
      kebutuhan: kebutuhan,
      tanggal: new Date().toLocaleString("id-ID")
    };

    try {
      localStorage.setItem(
        "kaffah_konsultasi_demo",
        JSON.stringify(dataKonsultasi)
      );
    } catch (error) {
      console.log("Data tidak dapat disimpan di browser.");
    }

    const berhasilDibuka = bukaWhatsApp(pesan);

    if (berhasilDibuka) {
      tampilkanPesan(
        "Pesan sudah disiapkan. Tekan Kirim di WhatsApp untuk mengirimnya."
      );

      formKonsultasi.reset();
    }
  });
}