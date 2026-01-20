import React from 'react';

function Contact() {
  const contactData = [
    {
      icon: '📍',
      title: 'Location',
      info: ['12 Coffee Street', 'Downtown, City Karachi']
    },
    {
      icon: '🕒',
      title: 'Hours',
      info: ['Mon-Fri: 7AM - 8PM', 'Sat-Sun: 8AM - 9PM']
    },
    {
      icon: '📞',
      title: 'Contact',
      info: ['Phone: (+92)311-25659', 'Email: hello@aatiqacafe.com']
    },
    {
      icon: '📱',
      title: 'Social',
      info: ['Instagram: @aatiqacafe', 'Facebook: Aatiqa Cafe']
    }
        ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">📍 Visit Us</h2>
        <div className="contact-info">
          {contactData.map((item, i) => (
            <div key={i} className="info-item">
              <span className="icon">{item.icon}</span>
              <div>
                <h3>{item.title}</h3>
                <p>
                  {item.info.map((line, j) => (
                    <React.Fragment key={j}>
                      {line}
                      {j < item.info.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </p>
              
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Aatiqa Cafe. All rights reserved.</p>
      </div>
    </section>
  );
}

export default Contact;
