import React from "react";
import { useState } from "react";

function ExtensionCard({ logo, name, description, isActive, handleDelete }) {
  const [checked, setChecked] = useState(isActive);

  function handleCheck() {
    setChecked((prev) => !prev);
  }

  return (
    <div className="extensionCard">
      <div className="extensionDetails">
        <img src={logo} alt={name} className="extensionLogo" />
        <div className="extensionDescription">
          <h3>{name}</h3>
          <p>{description}</p>
        </div>
      </div>

      <div className="setters">
        <button className="removeBtn" onClick={handleDelete}>
          Remove
        </button>

        <label className={`switch ${checked ? "active" : ""}`}>
          <input type="checkbox" checked={checked} onChange={handleCheck} />
          <span className="slider"></span>
        </label>
      </div>
    </div>
  );
}

export default ExtensionCard;
