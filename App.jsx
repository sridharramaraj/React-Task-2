// App.jsx - Parent Component with Flex Layout & Gradient UI

import React from "react";
import Child from "./Child";

function App() {
  // Updated names as requested
  const users = [
    { id: 1, name: "Sridhar", email: "sridhar@gmail.com", role: "Frontend Developer" },
    { id: 2, name: "Gokul", email: "gokul@gmail.com", role: "Backend Developer" },
    { id: 3, name: "Geofrey", email: "geofrey@gmail.com", role: "UI/UX Designer" },
    { id: 4, name: "Raghav", email: "raghav@gmail.com", role: "Full Stack Developer" },
    { id: 5, name: "Karthick", email: "karthick@gmail.com", role: "Tester" }
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Trainee Details</h1>

      {/* Flex container */}
      <div style={styles.flexContainer}>
        {users.map((user) => (
          <Child
            key={user.id}
            name={user.name}
            email={user.email}
            role={user.role}
          />
        ))}
      </div>
    </div>
  );
}

// Styles
const styles = {
  container: {
    minHeight: "100vh",
    padding: "20px",
    textAlign: "center",
    background: "linear-gradient(135deg, #6a11cb, #2575fc)", // Violet gradient
  },
  heading: {
    color: "#fff",
    marginBottom: "30px",
  },
  flexContainer: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "20px",
  },
};

export default App;
