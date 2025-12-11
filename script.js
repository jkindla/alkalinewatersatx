// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Close menu on link click (mobile)
  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName.toLowerCase() === "a") {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Simple active link highlight based on scroll position
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a[href^='#']");

const setActiveNavLink = () => {
  let currentId = "";
  const scrollPos = window.scrollY + 120; // offset for sticky nav

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    if (scrollPos >= top && scrollPos < top + height) {
      currentId = section.getAttribute("id");
    }
  });

  navAnchors.forEach((anchor) => {
    const targetId = anchor.getAttribute("href").replace("#", "");
    if (targetId === currentId) {
      anchor.classList.add("active");
    } else {
      anchor.classList.remove("active");
    }
  });
};

const initHoursWidgets = () => {
  const widgets = document.querySelectorAll(".hours-widget");
  if (!widgets.length) return;

  const now = new Date();
  const todayIndex = now.getDay(); // 0 = Sun, 1 = Mon, ... 6 = Sat

  widgets.forEach((widget) => {
    const todayRow = widget.querySelector(`.hours-row[data-day="${todayIndex}"]`);
    const statusLabelEl = widget.querySelector(".hours-status-label");
    const statusTimeEl = widget.querySelector("[data-hours-today]");

    if (todayRow && statusLabelEl && statusTimeEl) {
      const text = todayRow.textContent.trim();
      if (text.toLowerCase().includes("closed")) {
        statusLabelEl.textContent = "Closed today";
        statusTimeEl.textContent = "See weekly hours";
      } else {
        // Extract everything after the first colon (e.g., "Mon: 10:00 am – 6:00 pm" -> "10:00 am – 6:00 pm")
        const parts = text.split(":");
        const timePart = parts.slice(1).join(":").trim();
        statusLabelEl.textContent = "Open today";
        statusTimeEl.textContent = timePart;
      }
    }

    const toggle = widget.querySelector(".hours-toggle");
    const panel = widget.querySelector(".hours-panel");
    if (toggle && panel) {
      toggle.addEventListener("click", () => {
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        const next = !expanded;
        toggle.setAttribute("aria-expanded", next ? "true" : "false");
        panel.hidden = !next;
      });
    }
  });
};

window.addEventListener("scroll", setActiveNavLink);
window.addEventListener("load", () => {
  setActiveNavLink();
  initHoursWidgets();
});

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}