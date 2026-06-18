import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Courses | Ignite Academy',
  description: 'Explore our comprehensive science courses for SEE and NEB students.',
};

export default function CoursesPage() {
  const allCourses = [
    { title: "Grade 10 SEE Science (Full Year)", price: "Rs. 5000", duration: "1 Year" },
    { title: "Grade 10 SEE Crash Course", price: "Rs. 2500", duration: "3 Months" },
    { title: "Grade 9 Science Foundation", price: "Rs. 4500", duration: "1 Year" },
    { title: "NEB Class 11 Science", price: "Rs. 6000", duration: "1 Year" },
    { title: "NEB Class 12 Science", price: "Rs. 6000", duration: "1 Year" },
  ];

  return (
    <div style={{ backgroundColor: 'var(--color-bg)', minHeight: '80vh' }}>
      <div className="container" style={{ padding: '4rem 1.5rem' }}>
        <h1 className="section-title">Our Courses</h1>
        <p className="section-subtitle">Structured, concept-driven courses designed for maximum exam success.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
          {allCourses.map((course, idx) => (
            <div key={idx} style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '2rem', border: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>{course.title}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                <span><strong>Duration:</strong> {course.duration}</span>
                <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>{course.price}</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem', flexGrow: 1, color: 'var(--color-text-muted)' }}>
                <li style={{ marginBottom: '0.5rem' }}>✓ Complete Video Lectures</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ Comprehensive PDF Notes</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ Weekly Mock Tests</li>
                <li style={{ marginBottom: '0.5rem' }}>✓ 24/7 Doubt Resolution</li>
              </ul>
              <Link href="/contact" className="btn btn-primary" style={{ width: '100%' }}>
                Enroll Now <ArrowRight size={16} style={{ marginLeft: '0.5rem' }} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
