import React from 'react';

// About component receives author object as props and displays author biography
function About({ author }) {
  return (
    <section className="about-section">
      <h2>About the author</h2>
      <p>{author.bio}</p>
      <div className="contacts">
        <h3>Connect with me</h3>
        <ul>
          {author.contacts.map((contact) => (
            <li key={contact.id}>
              <a href={contact.href} target="_blank" rel="noreferrer">
                {contact.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default About;
