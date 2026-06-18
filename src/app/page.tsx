import Link from 'next/link';
import { BookOpen, Award, Users, Lightbulb, ArrowRight, CheckCircle2 } from 'lucide-react';
import styles from './page.module.css';

export default function Home() {
  const features = [
    {
      icon: <Award className={styles.featureIcon} />,
      title: "Expert Teaching",
      description: "Learn from highly experienced faculty dedicated to your success."
    },
    {
      icon: <Lightbulb className={styles.featureIcon} />,
      title: "Easy Concept Explanation",
      description: "Complex scientific concepts broken down into easy-to-understand parts."
    },
    {
      icon: <BookOpen className={styles.featureIcon} />,
      title: "Exam-Focused Preparation",
      description: "Strategic study plans specifically designed for SEE & NEB exams."
    },
    {
      icon: <Users className={styles.featureIcon} />,
      title: "Regular Tests & Practice",
      description: "Weekly assessments and mock exams to track your progress."
    }
  ];

  const popularCourses = [
    {
      title: "Grade 10 SEE Science",
      badge: "Most Popular",
      features: ["Complete Syllabus", "Chapter-wise Notes", "Past Paper Solutions", "Doubt Clearing"],
      link: "/courses"
    },
    {
      title: "NEB Science Prep",
      badge: "Advanced",
      features: ["In-depth Concepts", "Practical Theory", "Entrance Prep Intro", "Weekly Tests"],
      link: "/courses"
    },
    {
      title: "Grade 9 Foundation",
      badge: "Base Builder",
      features: ["Core Concepts", "Interactive Learning", "Basic Formulas", "Monthly Assessment"],
      link: "/courses"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={`container ${styles.heroContent}`}>
          <h1 className={styles.heroTitle}>
            Master Science with <span className={styles.textGradient}>Concept-Based</span> Learning
          </h1>
          <p className={styles.heroSubtitle}>
            Complete SEE & NEB Science preparation with expert guidance. Join Ignite Academy and secure your future.
          </p>
          <div className={styles.heroButtons}>
            <Link href="/contact" className="btn btn-primary">
              Join Now
            </Link>
            <Link href="/about" className="btn btn-secondary" style={{ backgroundColor: 'white' }}>
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="container">
          <h2 className="section-title">Why Choose Ignite Academy?</h2>
          <p className="section-subtitle">We don't just teach; we ensure you understand, apply, and excel.</p>
          
          <div className={styles.featuresGrid}>
            {features.map((feature, index) => (
              <div key={index} className={styles.featureCard}>
                <div className={styles.iconWrapper}>{feature.icon}</div>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureDesc}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Courses Section */}
      <section className="section" style={{ backgroundColor: 'white' }}>
        <div className="container">
          <div className={styles.coursesHeader}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>Our Premium Courses</h2>
              <p className="section-subtitle" style={{ textAlign: 'left', margin: '0' }}>Tailored programs for every level of your high school science journey.</p>
            </div>
            <Link href="/courses" className={styles.viewAllBtn}>
              View All Courses <ArrowRight size={16} />
            </Link>
          </div>

          <div className={styles.coursesGrid}>
            {popularCourses.map((course, index) => (
              <div key={index} className={styles.courseCard}>
                <div className={styles.courseBadge}>{course.badge}</div>
                <h3 className={styles.courseTitle}>{course.title}</h3>
                <ul className={styles.courseFeatures}>
                  {course.features.map((feat, i) => (
                    <li key={i}>
                      <CheckCircle2 size={16} className={styles.checkIcon} />
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link href={course.link} className={`btn btn-secondary ${styles.courseBtn}`}>
                  Explore Course
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaContent}>
            <h2>Ready to Ignite Your Potential?</h2>
            <p>Enroll today and take the first step towards academic excellence in Science.</p>
            <div className={styles.ctaButtons}>
              <Link href="/contact" className="btn btn-primary" style={{ backgroundColor: 'white', color: 'var(--color-primary)' }}>
                Contact Us Today
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
