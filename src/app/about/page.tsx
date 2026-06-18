export const metadata = {
  title: 'About Us | Ignite Academy',
  description: 'Learn about Ignite Academy, our mission, vision, and teaching philosophy.',
};

export default function AboutPage() {
  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '80vh' }}>
      <h1 className="section-title">About Ignite Academy</h1>
      <p className="section-subtitle">Dedicated to transforming science education in Nepal.</p>

      <div style={{ display: 'grid', gap: '3rem', marginTop: '3rem' }}>
        <section style={{ backgroundColor: 'white', padding: '3rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
          <h2 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>Our Mission</h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.125rem' }}>
            To provide accessible, high-quality science education that focuses on conceptual clarity rather than rote memorization, empowering students to achieve their academic goals and excel in their future careers.
          </p>
        </section>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <section style={{ backgroundColor: 'var(--color-primary-light)', padding: '2.5rem', borderRadius: '1rem' }}>
            <h2 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>Our Vision</h2>
            <p style={{ color: 'var(--color-text)' }}>
              To be the leading online and physical educational institution in Nepal, recognized for producing top-tier students who are critical thinkers and innovators in the field of science.
            </p>
          </section>

          <section style={{ backgroundColor: '#fff1f2', padding: '2.5rem', borderRadius: '1rem' }}>
            <h2 style={{ color: 'var(--color-accent)', marginBottom: '1rem' }}>Our Philosophy</h2>
            <p style={{ color: 'var(--color-text)' }}>
              We believe that every student has the potential to excel in science if taught the right way. We focus on building a strong foundation, encouraging curiosity, and applying concepts to real-world scenarios.
            </p>
          </section>
        </div>

        <section style={{ marginTop: '2rem' }}>
          <h2 style={{ color: 'var(--color-primary)', marginBottom: '1.5rem', textAlign: 'center' }}>Message from the Founder</h2>
          <div style={{ backgroundColor: 'white', padding: '3rem', borderRadius: '1rem', border: '1px solid var(--color-border)', display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ width: '150px', height: '150px', backgroundColor: 'var(--color-border)', borderRadius: '50%', flexShrink: 0 }}></div>
            <div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Founder Name</h3>
              <p style={{ color: 'var(--color-accent)', fontWeight: '600', marginBottom: '1rem' }}>Lead Science Educator</p>
              <p style={{ color: 'var(--color-text-muted)' }}>
                "Welcome to Ignite Academy. Our goal is to ignite the spark of curiosity in every student. Science is not just about passing exams; it's about understanding the world around us. Join us, and let's make learning an exciting journey."
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
