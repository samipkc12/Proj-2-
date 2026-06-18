"use client";

import Link from 'next/link';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { useState } from 'react';
import styles from './Header.module.css';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Courses', path: '/courses' },
    { name: 'Faculty', path: '/faculty' },
    { name: 'Results', path: '/results' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={styles.header}>
      {/* Top Bar for quick contact */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarContent}`}>
          <div className={styles.contactInfo}>
            <a href="tel:+977000000000"><Phone size={14} /> +977 9800000000</a>
            <a href="mailto:info@igniteacademy.com"><Mail size={14} /> info@igniteacademy.com</a>
          </div>
          <div className={styles.socialInfo}>
            {/* Social links can go here */}
            <span>Igniting Knowledge, Inspiring Success</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`container ${styles.navbar}`}>
        <Link href="/" className={styles.logo}>
          <div className={styles.logoPlaceholder}>IA</div>
          <span>Ignite Academy</span>
        </Link>

        {/* Desktop Menu */}
        <div className={styles.desktopMenu}>
          {navLinks.map((link) => (
            <Link key={link.name} href={link.path} className={styles.navLink}>
              {link.name}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-primary">
            Join Now
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={styles.mobileMenuToggle}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className={styles.mobileMenu}>
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.path} 
              className={styles.mobileNavLink}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/contact" className={`btn btn-primary ${styles.mobileBtn}`} onClick={() => setIsMobileMenuOpen(false)}>
            Join Now
          </Link>
        </div>
      )}
    </header>
  );
}
