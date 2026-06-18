import React from "react";
import Profile from "./Profile";

export function Gallery() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Profile Gallery</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap"
        }}
      >
        <Profile />
        <Profile />
        <Profile />
      </div>
    </div>
  );
}