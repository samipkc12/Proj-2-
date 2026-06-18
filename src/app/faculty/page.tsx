export const metadata = {
  title: 'Faculty | Ignite Academy',
  description: 'Meet the expert science educators at Ignite Academy.',
};

export default function FacultyPage() {
  const faculty = [
    { name: "Teacher One", subject: "Physics", experience: "10+ Years", bio: "Expert in simplifying complex physics concepts for SEE and NEB students." },
    { name: "Teacher Two", subject: "Chemistry", experience: "8+ Years", bio: "Passionate about making organic and inorganic chemistry accessible and fun." },
    { name: "Teacher Three", subject: "Biology", experience: "12+ Years", bio: "Dedicated to helping students understand the living world with practical examples." }
  ];

  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '80vh' }}>
      <h1 className="section-title">Our Expert Faculty</h1>
      <p className="section-subtitle">Learn from the best educators who are passionate about your success.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginTop: '3rem' }}>
        {faculty.map((teacher, idx) => (
          <div key={idx} style={{ backgroundColor: 'white', borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid var(--color-border)' }}>
            <div style={{ height: '250px', backgroundColor: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
              <span>[Photo Placeholder]</span>
            </div>
            <div style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem', color: 'var(--color-primary)' }}>{teacher.name}</h3>
              <p style={{ color: 'var(--color-accent)', fontWeight: '600', marginBottom: '1rem' }}>{teacher.subject} • {teacher.experience}</p>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}>{teacher.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
