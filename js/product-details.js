document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach(button => {
    button.addEventListener("click", () => {
      // Remove active class from all
      tabButtons.forEach(btn => btn.classList.remove("active"));
      tabContents.forEach(content => content.classList.remove("active"));

      // Add active to clicked button
      button.classList.add("active");

      // Show corresponding content
      const target = document.getElementById(button.dataset.tab);
      if (target) {
        target.classList.add("active");
      }
    });
  });

  // Show first tab by default
  if (tabButtons[0]) tabButtons[0].click();
});
