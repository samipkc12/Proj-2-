import Link from 'next/link';

export const metadata = {
  title: 'Blog & Resources | Ignite Academy',
  description: 'Free science notes, study materials, and exam tips.',
};

export default function BlogPage() {
  const resources = [
    { title: "SEE Science Most Important Questions 2081", category: "Exam Tips", date: "April 10, 2026" },
    { title: "How to Memorize Chemistry Formulas Easily", category: "Study Techniques", date: "March 25, 2026" },
    { title: "Physics Numerical Tricks for NEB", category: "Physics", date: "March 15, 2026" },
    { title: "Biology Diagram Drawing Guide", category: "Biology", date: "March 02, 2026" },
  ];

  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '80vh' }}>
      <h1 className="section-title">Blog & Study Resources</h1>
      <p className="section-subtitle">Access free notes, exam tips, and study materials curated by our experts.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
        {resources.map((resource, idx) => (
          <article key={idx} style={{ backgroundColor: 'white', borderRadius: '1rem', overflow: 'hidden', border: '1px solid var(--color-border)', transition: 'transform 0.2s ease', cursor: 'pointer' }}>
            <div style={{ height: '200px', backgroundColor: 'var(--color-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)' }}>
              [Image Placeholder]
            </div>
            <div style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.875rem', fontWeight: '600' }}>
                  {resource.category}
                </span>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>{resource.date}</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--color-text)', lineHeight: '1.4' }}>{resource.title}</h3>
              <Link href="#" style={{ color: 'var(--color-accent)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Read More →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
