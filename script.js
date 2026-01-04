const extensions = document.querySelector(".extensions");

fetch("data.json")
  .then((res) => {
    if (!res.ok) throw new Error("Failed to load data");
    return res.json();
  })
  .then((data) => {
    data.forEach((extension) => {
      const extensionCard = document.createElement("div");
      extensionCard.classList.add("extension-card");

      extensionCard.innerHTML = `
        <div class="extension-titles">
          <img src="${extension.logo}" alt="${extension.name}" class="ext-logo">
          <div class="title-holder">
            <h4>${extension.name}</h4>
            <p>${extension.description}</p>
          </div>
        </div>

        <div class="toggle-buttons">
          <button class="remove-btn">Remove</button>

          <div class="container">
            <label class="switch-slider">
              <input type="checkbox" class="checkbox">
              <span class="slider"></span>
            </label>
          </div>
        </div>
      `;

      extensions.appendChild(extensionCard);
    });
  })
  .catch(console.error);

const btns = document.querySelectorAll(".btns");

btns.forEach((btn) =>
  btn.addEventListener("click", () => {
    btns.forEach((button) => button.classList.remove("active"));
    btn.classList.add("active");
  })
);

const switchBtn = document.querySelector(".switch");
const main = document.querySelector(".main");

switchBtn.addEventListener("click", () => {
  switchBtn.classList.toggle("open");
  main.classList.toggle("darked");
});
