import React from "react";

function Profile() {
  const cardStyle = {
    border: "1px solid #ccc",
    padding: "15px",
    margin: "10px",
    width: "250px",
    textAlign: "center"
  };

  return (
    <div style={cardStyle}>
      <h2>John Doe</h2>
      <img
        src="https://via.placeholder.com/150"
        alt="Person"
        style={{ borderRadius: "10px" }}
      />
      <p>
        John is a software developer who loves building web applications and
        learning new technologies.
      </p>
    </div>
  );
}

export default Profile;