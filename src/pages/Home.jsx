import { useState, useEffect } from 'react';

export default function Home() {
  const [count, setCount] = useState(0);
  const [secret, setSecret] = useState('');

  useEffect(() => {
    // Fetch data when component mounts
    setTimeout('welcome to SPA development!', 1000);
  }, []);

  return (
    <main className="home-page">
      <h2>greetings!</h2>
      <p>This is our initial!</p>
      <button onClick={() => setCount(count + 1)}>
        Click Me ({count})
      </button>

      <section className="features">
        <h3>SPA Features Demonstrated:</h3>
        <ul>
          <li>Client-side routing (no page reload)</li>
          <li>State management with hooks</li>
          <li>Reusable Functionality</li>
          <li>Hot Module Replacement (HMR)</li>
        </ul>
      </section>
    </main>
  );
}
