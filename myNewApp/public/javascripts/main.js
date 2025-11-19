document.addEventListener("DOMContentLoaded", () => {
  const options = Array.from(document.querySelectorAll(".cta-option"));

  const activateOption = (element) => {
    options.forEach((option) => option.classList.remove("is-active"));
    element.classList.add("is-active");
  };

  options.forEach((option) => {
    option.addEventListener("click", () => activateOption(option));
    option.addEventListener("keydown", (event) => {     
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activateOption(option);
      }
    });
  });
});

