"use client";

import Link from "next/link";
import { useState } from "react";
import { getMediaUrl } from "@/services/akademikService";

const navLinks = [
  { label: "Beranda", href: "/" },
  { label: "Berita", href: "/berita" },
  { label: "Ekstrakurikuler", href: "/ekstrakurikuler" },
  { label: "Kontak", href: "/kontak" },
];

export default function Navbar({ sekolah }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header className="navbar">
        <div className="container navbar-container">
          <button
            type="button"
            className="nav-hamburger"
            onClick={toggleMobileMenu}
            aria-label="Buka menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>

          <Link href="/" className="navbar-brand">
            {sekolah?.logo ? (
              <img
                src={getMediaUrl(sekolah.logo)}
                alt={`Logo ${sekolah.nama_sekolah}`}
                className="brand-image"
              />
            ) : (
              <div className="brand-logo">S</div>
            )}

            <div className="brand-text">
              <strong>
                {sekolah?.nama_sekolah || "Website Sekolah"}
              </strong>
              <span>
                {sekolah?.nama_singkat || "Portal Informasi Sekolah"}
              </span>
            </div>
          </Link>

          <nav className="nav-links">
            <Link href="/" className="nav-link" onClick={closeMobileMenu}>
              Beranda
            </Link>

            <div className="nav-dropdown">
              <button type="button" className="nav-dropdown-toggle">
                Profil
                <span className="arrow">▼</span>
              </button>

              <div className="nav-dropdown-menu">
                <Link href="/profil" className="dropdown-link" onClick={closeMobileMenu}>
                  Profil Sekolah
                </Link>

                <Link href="/guru" className="dropdown-link" onClick={closeMobileMenu}>
                  Guru dan Tenaga Pendidik
                </Link>
              </div>
            </div>

            {navLinks
              .filter((l) => l.label !== "Beranda")
              .map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="nav-link"
                  onClick={closeMobileMenu}
                >
                  {link.label}
                </Link>
              ))}
          </nav>
        </div>
      </header>

      {/* MOBILE SIDEBAR */}
      <div
        className={`mobile-sidebar-overlay ${isMobileMenuOpen ? "open" : ""}`}
        onClick={closeMobileMenu}
      ></div>

      <aside
        className={`mobile-sidebar ${isMobileMenuOpen ? "open" : ""}`}
      >
        <div className="mobile-sidebar-header">
          <Link href="/" className="mobile-brand" onClick={closeMobileMenu}>
            {sekolah?.nama_sekolah || "Website Sekolah"}
          </Link>
          <button
            type="button"
            className="mobile-sidebar-close"
            onClick={closeMobileMenu}
            aria-label="Tutup menu"
          >
            ✕
          </button>
        </div>

        <nav className="mobile-nav-links">
          <Link href="/" className="mobile-nav-link" onClick={closeMobileMenu}>
            Beranda
          </Link>

          <Link href="/profil" className="mobile-nav-link" onClick={closeMobileMenu}>
            Profil Sekolah
          </Link>

          <Link href="/guru" className="mobile-nav-link" onClick={closeMobileMenu}>
            Guru dan Tenaga Pendidik
          </Link>

          {navLinks
            .filter((l) => l.label !== "Beranda")
            .map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="mobile-nav-link"
                onClick={closeMobileMenu}
              >
                {link.label}
              </Link>
            ))}
        </nav>
      </aside>
    </>
  );
}
