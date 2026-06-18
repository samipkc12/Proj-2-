import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.footerSection}>
          <Link href="/" className={styles.logo}>
            <div className={styles.logoPlaceholder}>IA</div>
            <span>Ignite Academy</span>
          </Link>
          <p className={styles.description}>
            Igniting Knowledge, Inspiring Success. The premier science education platform for Grade 10 SEE and NEB students in Nepal.
          </p>
          <div className={styles.socialLinks}>
            <a href="https://www.facebook.com/igniteacademysci/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              Fb
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              Yt
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              Ig
            </a>
          </div>
        </div>

        <div className={styles.footerSection}>
          <h3 className={styles.sectionTitle}>Quick Links</h3>
          <ul className={styles.linkList}>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/courses">Our Courses</Link></li>
            <li><Link href="/faculty">Expert Faculty</Link></li>
            <li><Link href="/results">Student Results</Link></li>
            <li><Link href="/blog">Study Materials</Link></li>
          </ul>
        </div>

        <div className={styles.footerSection}>
          <h3 className={styles.sectionTitle}>Our Courses</h3>
          <ul className={styles.linkList}>
            <li><Link href="/courses">Grade 10 SEE Science</Link></li>
            <li><Link href="/courses">Grade 9 Foundation</Link></li>
            <li><Link href="/courses">NEB Science Prep</Link></li>
            <li><Link href="/courses">Online Classes</Link></li>
          </ul>
        </div>

        <div className={styles.footerSection}>
          <h3 className={styles.sectionTitle}>Contact Us</h3>
          <ul className={styles.contactList}>
            <li>
              <MapPin size={18} className={styles.contactIcon} />
              <span>Kathmandu, Nepal</span>
            </li>
            <li>
              <Phone size={18} className={styles.contactIcon} />
              <span>+977 9800000000</span>
            </li>
            <li>
              <Mail size={18} className={styles.contactIcon} />
              <a href="mailto:info@igniteacademy.com">info@igniteacademy.com</a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className={styles.footerBottom}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Ignite Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
