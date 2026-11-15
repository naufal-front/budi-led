
// =========================================
// BUDI LED — WEBSITE INTERACTIONS
// =========================================


// =========================================
// ELEMENT SELECTORS
// =========================================

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const backToTop = document.querySelector(".back-to-top");
const header = document.querySelector(".site-header");


// =========================================
// DARK MODE & LIGHT MODE
// =========================================

const themeToggle = document.querySelector("#theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

const THEME_STORAGE_KEY = "budi-led-theme";

// Membaca tema dengan aman
function getSavedTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    // Hanya menerima nilai yang valid
    return savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : null;

  } catch (error) {
    return null;
  }
}


// Membaca preferensi tema perangkat
function getSystemTheme() {
  try {
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";

  } catch (error) {
    return "dark";
  }
}


// Prioritas tema:
// 1. Pilihan manual yang tersimpan.
// 2. Preferensi perangkat.
const initialTheme = getSavedTheme() || getSystemTheme();


// Menerapkan tema
function applyTheme(theme) {

  const validTheme =
    theme === "light" ? "light" : "dark";

  const isLight = validTheme === "light";

  document.body.classList.toggle("light-mode", isLight);

  if (themeToggle) {
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Aktifkan mode gelap" : "Aktifkan mode terang"
    );

    themeToggle.setAttribute(
      "aria-pressed",
      String(isLight)
    );
  }

  // Menyesuaikan warna browser mobile
  if (themeMeta) {
    themeMeta.setAttribute(
      "content",
      isLight ? "#f3f3f0" : "#142337"
    );
  }

}


// Menerapkan tema awal
applyTheme(initialTheme);


// Tombol pergantian tema
themeToggle?.addEventListener("click", () => {

  const isCurrentlyLight =
    document.body.classList.contains("light-mode");

  const newTheme = isCurrentlyLight ? "dark" : "light";

  applyTheme(newTheme);

  // Simpan pilihan tema secara aman
  try {
    localStorage.setItem(THEME_STORAGE_KEY, newTheme);
  } catch (error) {
    // Website tetap berfungsi meskipun penyimpanan gagal.
  }

});


// =========================================
// NAVIGATION
// =========================================

// Fungsi scroll ke section
function scrollToSection(target) {

  if (!target) return;

  const headerHeight = header ? header.offsetHeight : 0;

  const targetPosition =
    target.getBoundingClientRect().top +
    window.scrollY -
    headerHeight;

  window.scrollTo({
    top: targetPosition,
    behavior: "smooth"
  });

}


// Fungsi menutup menu mobile
function closeMobileMenu() {

  navMenu?.classList.remove("open");

  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Buka menu");

}


// Navigasi navbar
navLinks.forEach((link) => {

  link.addEventListener("click", (event) => {

    const targetId = link.getAttribute("href");

    if (!targetId || !targetId.startsWith("#")) return;

    const target = document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();

    scrollToSection(target);

    closeMobileMenu();

    // Perbarui URL tanpa reload halaman
    history.pushState(null, "", targetId);

  });

});


// =========================================
// MOBILE NAVIGATION
// =========================================

if (menuToggle && navMenu) {

  // Tombol buka/tutup menu
  menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Tutup menu" : "Buka menu"
    );

  });


  // Tutup menu ketika klik di luar navigasi
  document.addEventListener("click", (event) => {

    if (
      !navMenu.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMobileMenu();
    }

  });

}


// =========================================
// SCROLL REVEAL ANIMATION
// =========================================

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );


  revealItems.forEach((item) => {
    revealObserver.observe(item);
  });

} else {

  // Fallback browser lama
  revealItems.forEach((item) => {
    item.classList.add("is-visible");
  });

}


// =========================================
// BACK TO TOP BUTTON
// =========================================

// Tampilkan tombol ketika halaman di-scroll
window.addEventListener(
  "scroll",
  () => {

    backToTop?.classList.toggle(
      "visible",
      window.scrollY > 500
    );

  },
  {
    passive: true
  }
);


// Kembali ke bagian paling atas
backToTop?.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// =========================================
// ACTIVE NAVIGATION ON SCROLL
// =========================================

const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {

  const sectionObserver = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          navLinks.forEach((link) => {

            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );

          });

        }

      });

    },
    {
      rootMargin: "-20% 0px -65% 0px"
    }
  );


  sections.forEach((section) => {
    sectionObserver.observe(section);
  });

}


// =========================================
// AUTOMATIC COPYRIGHT YEAR
// =========================================

const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// =========================================
// BUDI LED — CONSULTATION FORM
// =========================================

const consultationForm = document.querySelector("#consultation-form");

if (consultationForm) {

  consultationForm.addEventListener("submit", (event) => {

    event.preventDefault();


    // Ambil data form
    const nama =
      consultationForm.querySelector("#nama")?.value.trim() || "";

    const whatsapp =
      consultationForm.querySelector("#whatsapp")?.value.trim() || "";

    const produk =
      consultationForm.querySelector('[name="produk"]')?.value.trim() || "";

    const lokasi =
      consultationForm.querySelector("#lokasi")?.value.trim() || "";

    const pesan =
      consultationForm.querySelector("#pesan")?.value.trim() || "";


    // Validasi nama
    if (!nama || nama.length > 100) {

      alert("Nama harus diisi dan maksimal 100 karakter.");

      return;

    }


    // Bersihkan nomor dari karakter selain angka
    const nomorBersih = whatsapp.replace(/\D/g, "");


    // Validasi panjang nomor WhatsApp
    if (nomorBersih.length < 8 || nomorBersih.length > 15) {

      alert("Silakan masukkan nomor WhatsApp dengan 8–15 digit.");

      return;

    }



    // Validasi produk
    const produkValid = [
      "Running Text",
      "Videotron",
      "Lainnya / Belum Menentukan"
    ];

    if (!produkValid.includes(produk)) {

      alert("Silakan pilih produk yang tersedia.");

      return;

    }



    // Validasi panjang lokasi dan pesan
    if (lokasi.length > 120) {

      alert("Lokasi proyek maksimal 120 karakter.");

      return;

    }

    if (pesan.length > 1000) {

      alert("Pesan maksimal 1000 karakter.");

      return;

    }


    // Susun pesan konsultasi
    const pesanWhatsApp = `
Halo Budi LED, saya ingin melakukan konsultasi.

Nama: ${nama}
Nomor WhatsApp: ${whatsapp}
Produk yang diminati: ${produk}
Lokasi proyek: ${lokasi || "-"}

Kebutuhan:
${pesan || "Belum ada keterangan tambahan."}

Terima kasih.
    `.trim();


    // Nomor WhatsApp tujuan Budi LED
    const nomorWhatsAppTujuan = "6283899372591";


    // Buat URL WhatsApp
    const urlWhatsApp =
      `https://wa.me/${nomorWhatsAppTujuan}?text=${encodeURIComponent(pesanWhatsApp)}`;


    // Buka WhatsApp
    window.open(
      urlWhatsApp,
      "_blank",
      "noopener,noreferrer"
    );

  });

}


/* =========================================
   BUDI LED — PROJECT GALLERY
========================================= */


// =========================================
// FILTER GALERI
// =========================================

const galleryFilters = document.querySelectorAll(".gallery-filter");
const galleryItems = document.querySelectorAll(".project-gallery-item");

galleryFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const selectedCategory = filter.dataset.filter;

    // Perbarui tombol filter aktif
    galleryFilters.forEach((item) => {
      item.classList.remove("active");
    });

    filter.classList.add("active");

    // Tampilkan item sesuai kategori
    galleryItems.forEach((item) => {
      const itemCategory = item.dataset.category;

      const matches =
        selectedCategory === "all" ||
        itemCategory === selectedCategory;

      item.classList.toggle("hidden", !matches);
    });
  });
});



// =========================================
// LIGHTBOX FOTO DAN VIDEO
// =========================================

const galleryLightbox = document.querySelector("#gallery-lightbox");
const galleryLightboxMedia = document.querySelector("#gallery-lightbox-media");
const galleryLightboxTitle = document.querySelector("#gallery-lightbox-title");
const galleryClose = document.querySelector(".gallery-lightbox-close");

const galleryOpenButtons = document.querySelectorAll(".project-gallery-open");

// Menyimpan tombol galeri yang terakhir diklik
let lastFocusedGalleryButton = null;


// =========================================
// BUKA LIGHTBOX
// =========================================

galleryOpenButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const type = button.dataset.type;
    const source = button.dataset.src;
    const title = button.dataset.title;

    // Simpan tombol pemicu Lightbox
    lastFocusedGalleryButton = button;

    // Bersihkan media sebelumnya
    galleryLightboxMedia.innerHTML = "";

    if (type === "video") {
      const video = document.createElement("video");

      video.src = source;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = "metadata";

      galleryLightboxMedia.appendChild(video);

      video.play().catch(() => {
        // Pengunjung tetap dapat menekan tombol play.
      });

    } else {
      const image = document.createElement("img");

      image.src = source;
      image.alt = title;

      galleryLightboxMedia.appendChild(image);
    }

    galleryLightboxTitle.textContent = title;

    galleryLightbox.classList.add("open");
    galleryLightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    // Pindahkan fokus ke tombol close
    galleryClose.focus();
  });
});


// =========================================
// TUTUP LIGHTBOX
// =========================================

function closeGalleryLightbox() {
  // Kembalikan fokus sebelum Lightbox disembunyikan
  if (lastFocusedGalleryButton) {
    lastFocusedGalleryButton.focus();
  }

  galleryLightbox.classList.remove("open");
  galleryLightbox.setAttribute("aria-hidden", "true");

  const video = galleryLightboxMedia.querySelector("video");

  if (video) {
    video.pause();
    video.removeAttribute("src");
    video.load();
  }

  galleryLightboxMedia.innerHTML = "";

  document.body.style.overflow = "";
}


// =========================================
// TOMBOL CLOSE
// =========================================

galleryClose.addEventListener("click", closeGalleryLightbox);


// =========================================
// KLIK AREA LUAR LIGHTBOX
// =========================================

galleryLightbox.addEventListener("click", (event) => {
  if (event.target === galleryLightbox) {
    closeGalleryLightbox();
  }
});


// =========================================
// TOMBOL ESCAPE
// =========================================

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    galleryLightbox.classList.contains("open")
  ) {
    closeGalleryLightbox();
  }
});


