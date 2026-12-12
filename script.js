
// University Club Portal - simple front-end interactions
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) toggle.addEventListener("click", () => links.classList.toggle("open"));

  // Highlight the current page in the shared navigation.
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === current) link.classList.add("active");
  });

  // Event search: filters cards by title, category and description.
  const search = document.querySelector("#eventSearch");
  if (search) {
    search.addEventListener("input", () => {
      const term = search.value.trim().toLowerCase();
      document.querySelectorAll("[data-event]").forEach(item => {
        item.hidden = !item.textContent.toLowerCase().includes(term);
      });
    });
  }

  // Front-end form validation and success feedback. No server is required.
  document.querySelectorAll("form[data-local-form]").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const message = form.querySelector(".message");
      if (message) {
        message.textContent = form.dataset.success || "Your submission was received successfully.";
        message.classList.add("show");
      }
      form.reset();
    });
  });

  // FAQ accordion uses native details/summary; no extra JavaScript needed.
});
