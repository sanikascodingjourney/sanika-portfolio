// ===== Smooth Scroll Effect =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ===== Change Navbar Background on Scroll =====
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.style.background = "#111";
    header.style.transition = "0.3s";
  } else {
    header.style.background = "#222";
  }
});

// ===== Typewriter Effect in Hero Section =====
const text = ["Computer Engineering Student", "Web Developer", "Tech Enthusiast"];
let i = 0;
let j = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
  const typeElement = document.querySelector(".hero-text p");

  if (i < text.length) {
    if (!isDeleting && j <= text[i].length) {
      currentText = text[i].substring(0, j++);
      typeElement.textContent = currentText;
    }

    if (isDeleting && j >= 0) {
      currentText = text[i].substring(0, j--);
      typeElement.textContent = currentText;
    }

    if (j === text[i].length + 1) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }

    if (isDeleting && j === 0) {
      isDeleting = false;
      i++;
      if (i === text.length) i = 0;
    }
  }

  setTimeout(typeEffect, isDeleting ? 50 : 120);
}

document.addEventListener("DOMContentLoaded", typeEffect);
// ===== Download Resume =====


// ===== Contact Form Submission (Formspree) =====
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

if (form) {
  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const data = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: {
          "Accept": "application/json"
        }
      });

      if (response.ok) {
        status.innerHTML = "✅ Message sent successfully!";
        status.style.color = "green";
        form.reset();
      } else {
        status.innerHTML = "❌ Failed to send message.";
        status.style.color = "red";
      }
    } catch (error) {
      status.innerHTML = "❌ Network error. Try again.";
      status.style.color = "red";
    }
  });
}
