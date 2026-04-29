import React from 'react';

// Header component receives author object as props and displays blog header information
function Header({ author }) {
  return (
    <header className="blog-header">
      <div className="header-content">
        <h1>{author.name}</h1>
        <p className="tagline">{author.title}</p>
        <p className="location">{author.location}</p>
      </div>
    </header>
  );
}

export default Header;
