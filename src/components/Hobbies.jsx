import React from 'react';
import '../styles/Hobbies.css';

class Hobbies extends React.Component {
  constructor(props) {
    super(props);
    this.hobbies = [
      'Reading',
      'Coding',
      'Gaming',
      'Watching movies',
      'Traveling',
      'Cooking',
      'listening to music',
      'Basketball',
      'Photography',
      'Hiking'
    ];
  }

  isTopThree = (index) => {
    return index < 3;
  };

  render() {
    return (
      <div className="hobbies-container">
        <h2>My Top Hobbies</h2>
        <ul className="hobbies-list">
          {this.hobbies.map((hobby, index) => (
            <li
              key={index}
              className={`hobby-item ${this.isTopThree(index) ? 'top-three' : ''}`}
            >
              {hobby}
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default Hobbies;
