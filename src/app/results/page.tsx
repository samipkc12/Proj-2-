export const metadata = {
  title: 'Results & Testimonials | Ignite Academy',
  description: 'See the success stories of Ignite Academy students.',
};

export default function ResultsPage() {
  const testimonials = [
    { name: "Student A", grade: "A+ in SEE", text: "Ignite Academy changed my perspective on Science. The concepts became so clear!" },
    { name: "Student B", grade: "A in NEB", text: "The weekly tests and expert guidance helped me secure a top grade in my boards." },
    { name: "Parent C", role: "Parent", text: "My child's confidence in Science has grown tremendously since joining Ignite Academy." }
  ];

  return (
    <div style={{ backgroundColor: 'var(--color-bg)', minHeight: '80vh' }}>
      <div className="container" style={{ padding: '4rem 1.5rem' }}>
        <h1 className="section-title">Student Success Stories</h1>
        <p className="section-subtitle">Don't just take our word for it. Hear from our successful students and proud parents.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
          <div style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '3rem', borderRadius: '1rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '0.5rem', color: 'white' }}>98%</h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--color-primary-light)' }}>Pass Rate in SEE</p>
          </div>
          <div style={{ backgroundColor: 'var(--color-accent)', color: 'white', padding: '3rem', borderRadius: '1rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '0.5rem', color: 'white' }}>500+</h2>
            <p style={{ fontSize: '1.25rem', opacity: '0.9' }}>A+ Grades Achieved</p>
          </div>
          <div style={{ backgroundColor: 'white', color: 'var(--color-primary)', padding: '3rem', borderRadius: '1rem', textAlign: 'center', border: '1px solid var(--color-border)' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>1000+</h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)' }}>Happy Students</p>
          </div>
        </div>

        <h2 style={{ textAlign: 'center', marginTop: '5rem', marginBottom: '3rem', color: 'var(--color-primary)' }}>What They Say</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {testimonials.map((testimonial, idx) => (
            <div key={idx} style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid var(--color-border)' }}>
              <p style={{ fontStyle: 'italic', color: 'var(--color-text-muted)', marginBottom: '1.5rem', lineHeight: '1.6' }}>"{testimonial.text}"</p>
              <div>
                <h4 style={{ color: 'var(--color-text)', marginBottom: '0.25rem' }}>{testimonial.name}</h4>
                <p style={{ color: 'var(--color-accent)', fontSize: '0.875rem', fontWeight: '600' }}>{testimonial.grade || testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
