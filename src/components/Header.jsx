import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';

export default function Header() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  };

  return (
    <header className={`header ${theme}`}>
      <div className="container">
        <h1>My SPA</h1>
        <p>Created with React & Vite</p>
        <button onClick={toggleTheme}>
          <i className={theme === 'light' ? 'Dark' : 'Light'}></i>
        </button>
      </div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}
