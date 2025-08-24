import React from 'react';

const Careers = () => {
  const jobOpenings = [
    {
      title: "Truck Driver",
      location: "Multiple Locations",
      type: "Full-time",
      description: "Experienced drivers needed for long-haul and local deliveries. CDL license required."
    },
    {
      title: "Warehouse Manager",
      location: "Main Facility",
      type: "Full-time",
      description: "Oversee warehouse operations, inventory management, and team coordination."
    },
    {
      title: "Logistics Coordinator",
      location: "Head Office",
      type: "Full-time",
      description: "Coordinate shipments, manage client relationships, and optimize delivery routes."
    },
    {
      title: "Customer Service Representative",
      location: "Head Office",
      type: "Full-time",
      description: "Handle customer inquiries, track shipments, and provide exceptional service."
    }
  ];

  return (
    <section id="careers" className="section careers">
      <div className="container">
        <h2 className="section-title">Join Our Team</h2>
        <p className="section-subtitle">
          Be part of a dynamic team that's moving the industry forward
        </p>
        
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '3rem' }}>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem', color: 'var(--white)' }}>
            At ANG Logistics, we're always looking for talented individuals who share our passion 
            for excellence and customer service. We offer competitive salaries, comprehensive benefits, 
            and opportunities for career growth.
          </p>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {jobOpenings.map((job, index) => (
            <div key={index} style={{ 
              background: 'var(--white)', 
              padding: '2rem', 
              borderRadius: '10px',
              color: 'var(--dark-grey)',
              textAlign: 'left'
            }}>
              <h3 style={{ color: 'var(--primary-blue)', marginBottom: '0.5rem' }}>
                {job.title}
              </h3>
              <p style={{ color: 'var(--accent-orange)', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                {job.location} • {job.type}
              </p>
              <p style={{ color: 'var(--grey)', lineHeight: '1.6' }}>
                {job.description}
              </p>
            </div>
          ))}
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--white)' }}>
            Ready to start your career with us?
          </p>
          <a href="mailto:careers@anglogistics.com" className="btn-secondary">
            Apply Now
          </a>
        </div>
        
        <div style={{ 
          marginTop: '3rem', 
          padding: '2rem', 
          background: 'rgba(255,255,255,0.1)', 
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <h3 style={{ color: 'var(--white)', marginBottom: '1rem' }}>Why Work With Us?</h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '1rem',
            color: 'var(--white)'
          }}>
            <div>
              <h4 style={{ color: 'var(--accent-orange)' }}>Competitive Benefits</h4>
              <p>Health insurance, retirement plans, and paid time off</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--accent-orange)' }}>Growth Opportunities</h4>
              <p>Career advancement and professional development programs</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--accent-orange)' }}>Team Environment</h4>
              <p>Collaborative workplace with supportive colleagues</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--accent-orange)' }}>Job Security</h4>
              <p>Stable employment with a growing company</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Careers;
