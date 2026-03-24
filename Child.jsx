// Child.jsx - Child Component with Hover Effect

import React from "react";

function Child(props) {
  return (
    <div
      style={styles.card}
      className="card"
    >
      <h2 style={styles.name}>{props.name}</h2>
      <p><strong>Email:</strong> {props.email}</p>
      <p><strong>Role:</strong> {props.role}</p>
    </div>
  );
}

const styles = {
  card: {
    background: "#ffffff",
    padding: "20px",
    width: "250px",
    borderRadius: "12px",
    transition: "0.3s",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
  },
  name: {
    color: "#6a11cb",
  },
};

export default Child;
