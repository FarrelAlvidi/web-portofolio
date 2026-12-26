import type Lenis from "lenis";

// Satu instance Lenis untuk seluruh halaman, dipasang oleh <SmoothScroll />.
// Nilainya null saat pengguna memilih reduced motion.
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  // Pindahkan fokus supaya pengguna keyboard melanjutkan dari section tujuan.
  target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });

  if (instance) {
    // Lenis tidak membaca scroll-margin-top, jadi nilainya diteruskan sebagai offset.
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    instance.scrollTo(target, { duration: 1.4, offset: -margin });
  } else {
    target.scrollIntoView();
  }
}

export function lockScroll() {
  instance?.stop();
}

export function unlockScroll() {
  instance?.start();
}
