import React, { useState } from "react";
import "./App.css";

function App() {
  // 1. State Setup
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 2. Toggle Handler
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // 6. Data Array
  const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" },
    { id: 4, name: "David" },
  ];

  // 10. Filtering Before Mapping
  const scores = [10, 55, 90, 30];
  const highScores = scores.filter((score) => score > 50);

  // 3. Conditional if/else
  if (!isMenuOpen) {
    return (
      <div className="container">
        <h2>Menu is Closed</h2>

        {/* 4. Ternary Text */}
        <button onClick={toggleMenu}>
          {isMenuOpen ? "Hide Menu" : "Show Menu"}
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      {/* 4. Ternary Text */}
      <button onClick={toggleMenu}>
        {isMenuOpen ? "Hide Menu" : "Show Menu"}
      </button>

      {/* 5. Logical AND */}
      {isMenuOpen && (
        <nav className="menu">
          <p>🏠 Home</p>
          <p>📘 About</p>
          <p>📞 Contact</p>
        </nav>
      )}

      {/* 7,8,9 Mapping */}
      <h3>User List</h3>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.id % 2 === 0
              ? user.name.toUpperCase()
              : user.name}
          </li>
        ))}
      </ul>

      {/* 10 High Scores */}
      <h3>High Scores</h3>
      <ul>
        {highScores.map((score, index) => (
          <li key={index}>{score}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;