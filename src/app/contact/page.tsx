import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import styles from './page.module.css';

export const metadata = {
  title: 'Contact Us | Ignite Academy',
  description: 'Get in touch with Ignite Academy. Enroll in our science courses today.',
};

export default function ContactPage() {
  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '80vh' }}>
      <h1 className="section-title">Contact Us</h1>
      <p className="section-subtitle">Have questions? We're here to help you ignite your potential.</p>

      <div className={styles.contactContainer}>
        {/* Contact Info */}
        <div className={styles.contactInfo}>
          <div className={styles.infoCard}>
            <div className={styles.iconBox}><MapPin /></div>
            <div>
              <h3>Visit Us</h3>
              <p>123 Education Street<br/>Kathmandu, Nepal</p>
            </div>
          </div>
          
          <div className={styles.infoCard}>
            <div className={styles.iconBox}><Phone /></div>
            <div>
              <h3>Call Us</h3>
              <p>+977 9800000000<br/>+977 1-4000000</p>
            </div>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.iconBox}><Mail /></div>
            <div>
              <h3>Email Us</h3>
              <p>info@igniteacademy.com</p>
            </div>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.iconBox}><Clock /></div>
            <div>
              <h3>Opening Hours</h3>
              <p>Sun - Fri: 6:00 AM - 6:00 PM<br/>Saturday: Closed</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className={styles.formContainer}>
          <h2>Send us a Message</h2>
          <form action="https://formsubmit.co/info@igniteacademy.com" method="POST" className={styles.contactForm}>
            {/* FormSubmit Configuration */}
            <input type="hidden" name="_subject" value="New Inquiry from Ignite Academy Website!" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_next" value="https://igniteacademy.com/contact?success=true" />

            <div className={styles.formGroup}>
              <label htmlFor="studentName">Student Name *</label>
              <input type="text" id="studentName" name="Student Name" required placeholder="John Doe" />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="parentName">Parent Name</label>
              <input type="text" id="parentName" name="Parent Name" placeholder="Jane Doe" />
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address *</label>
                <input type="email" id="email" name="email" required placeholder="john@example.com" />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="phone">Phone Number *</label>
                <input type="tel" id="phone" name="Phone Number" required placeholder="+977 98..." />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="class">Interested Class *</label>
              <select id="class" name="Class" required>
                <option value="">Select a Class</option>
                <option value="Grade 9">Grade 9 Foundation</option>
                <option value="Grade 10 SEE">Grade 10 SEE Science</option>
                <option value="NEB Class 11">NEB Class 11 Science</option>
                <option value="NEB Class 12">NEB Class 12 Science</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={5} placeholder="How can we help you?"></textarea>
            </div>

            <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
