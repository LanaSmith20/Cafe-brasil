// ==========================
// NAVBAR SCROLL + BACK TO TOP
// ==========================

const navbar = document.querySelector(".navbar");
const backToTopButton = document.querySelector("#back-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    navbar.classList.add("navbar-scroll");
  } else {
    navbar.classList.remove("navbar-scroll");
  }

  if (window.scrollY > 300) {
    backToTopButton.classList.add("show");
  } else {
    backToTopButton.classList.remove("show");
  }
});

backToTopButton.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ==========================
// MOBILE MENU
// ==========================

const menuButton = document.querySelector(".menu-toggle");
const menuLinks = document.querySelector(".right");

menuButton.addEventListener("click", function () {
  menuLinks.classList.toggle("active");
});

// ==========================
// OPEN / CLOSED STATUS
// ==========================

const openStatus = document.querySelector("#open-status");

const now = new Date();
const day = now.getDay();
const hour = now.getHours();

let isOpen = false;

if (day >= 1 && day <= 5) {
  isOpen = hour >= 7 && hour < 20;
} else {
  isOpen = hour >= 7 && hour < 21;
}

if (isOpen) {
  openStatus.textContent = "Open☕";
  openStatus.classList.add("open");
  openStatus.classList.remove("closed");
} else {
  openStatus.textContent = "Closed";
  openStatus.classList.add("closed");
  openStatus.classList.remove("open");
}

// ==========================
// CONTACT FORM
// ==========================

const contactForm = document.querySelector(".contact-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");

const formMessage = document.querySelector("#form-message");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let isValid = true;

  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const messageValue = messageInput.value.trim();

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  formMessage.textContent = "";

  nameInput.classList.remove("input-error", "input-success");
  emailInput.classList.remove("input-error", "input-success");
  messageInput.classList.remove("input-error", "input-success");

  if (nameValue === "") {
    nameError.textContent = "Please enter your name.";
    nameInput.classList.add("input-error");
    isValid = false;
  } else {
    nameInput.classList.add("input-success");
  }

  if (emailValue === "") {
    emailError.textContent = "Please enter your email.";
    emailInput.classList.add("input-error");
    isValid = false;
  } else if (!emailValue.includes("@")) {
    emailError.textContent = "Please enter a valid email.";
    emailInput.classList.add("input-error");
    isValid = false;
  } else {
    emailInput.classList.add("input-success");
  }

  if (messageValue === "") {
    messageError.textContent = "Please write a message.";
    messageInput.classList.add("input-error");
    isValid = false;
  } else {
    messageInput.classList.add("input-success");
  }

  if (isValid) {
    formMessage.textContent = "Message sent successfully!";
    formMessage.style.color = "green";

    contactForm.reset();

    nameInput.classList.remove("input-success");
    emailInput.classList.remove("input-success");
    messageInput.classList.remove("input-success");
  }
});

// ==========================
// MENU FILTER
// ==========================

const filterButtons = document.querySelectorAll(".menu-filter button");
const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const filterValue = button.getAttribute("data-filter");

    menuItems.forEach(function (item) {
      const itemCategory = item.getAttribute("data-category");

      if (filterValue === "all" || filterValue === itemCategory) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });

    filterButtons.forEach(function (button) {
      button.classList.remove("active");
    });

    button.classList.add("active");
  });
});

// ==========================
// GALLERY LIGHTBOX
// ==========================

const galleryImages = document.querySelectorAll(".gallery-container img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeLightbox = document.querySelector(".close-lightbox");

galleryImages.forEach(function (image) {
  image.addEventListener("click", function () {
    lightbox.classList.add("active");
    lightboxImg.src = image.src;
  });
});

closeLightbox.addEventListener("click", function () {
  lightbox.classList.remove("active");
});

lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) {
    lightbox.classList.remove("active");
  }
});

// ==========================
// DARK MODE
// ==========================

const darkToggle = document.querySelector(".dark-toggle");

darkToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    darkToggle.textContent = "☀️";
  } else {
    darkToggle.textContent = "🌙";
  }
});
