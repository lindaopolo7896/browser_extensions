import { useState, useEffect } from "react";
import ExtensionCard from "./components/ExtensionCard";
import { IoSunnyOutline } from "react-icons/io5";
import { IoMoonOutline } from "react-icons/io5";
import Logo from "../src/assets/images/logo.svg";

import "./App.css";

function App() {
  const [isDark, setIsDark] = useState(false);
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState("all");

  function handleDelete(name) {
    setData((prevData) =>
      prevData.filter((extension) => extension.name !== name),
    );
  }

  const filteredData = data
    .filter((extension) => {
      if (filter === "all") return true;
      if (filter === "active") return extension.isActive;
      if (filter === "inactive") return !extension.isActive;
    })
    .map((extension) => (
      <ExtensionCard
        key={extension.name}
        logo={extension.logo}
        name={extension.name}
        description={extension.description}
        isActive={extension.isActive}
        handleDelete={() => handleDelete(extension.name)}
      />
    ));

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/data.json");
        const fetchedData = await response.json();

        setData(fetchedData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    }

    fetchData();
  }, []);

  function handleToggle() {
    setIsDark((prev) => !prev);
  }
  return (
    <div className={`main ${isDark === true ? "dark" : ""}`}>
      <div className="heading">
        <div className="browserLogo">
          <img src={Logo} alt="logo" />
        </div>
        <button className="toggle" onClick={handleToggle}>
          {isDark === true ? (
            <IoSunnyOutline className="sun" />
          ) : (
            <IoMoonOutline className="moon" />
          )}
        </button>
      </div>

      <div className="nav">
        <h1>Extensions List</h1>
        <ul className="navList">
          <li
            onClick={() => setFilter("all")}
            className={filter === "all" ? "active" : ""}
          >
            All
          </li>
          <li
            onClick={() => setFilter("active")}
            className={filter === "active" ? "active" : ""}
          >
            Active
          </li>
          <li
            onClick={() => setFilter("inactive")}
            className={filter === "inactive" ? "active" : ""}
          >
            Inactive
          </li>
        </ul>
      </div>

      <div className="extensionCards">{filteredData}</div>
      <div class="attribution">
        Challenge by
        <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">
          Frontend Mentor
        </a>
        . Coded by <a href="https://linda-opolo.vercel.app/">Eleanor Opolo</a>.
      </div>
    </div>
  );
}

export default App;
