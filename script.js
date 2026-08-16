/* =========================
   NAVIGATION
========================= */

function scrollToSection(id) {

  const section = document.getElementById(id);

  if (!section) return;

  section.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

}


/* =========================
   MOBILE MENU
========================= */

const menuButton =
  document.getElementById("menuButton");

const navLinks =
  document.getElementById("navLinks");

menuButton.addEventListener("click", () => {

  navLinks.classList.toggle("show");

  const icon =
    menuButton.querySelector("i");

  if (navLinks.classList.contains("show")) {

    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");

  } else {

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  }

});


/* =========================
   CLOSE MOBILE MENU
========================= */

document
  .querySelectorAll(".nav-links a")
  .forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("show");

      const icon =
        menuButton.querySelector("i");

      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");

    });

  });


/* =========================
   ACTIVE NAVIGATION
========================= */

const sections =
  document.querySelectorAll("section[id]");

const navItems =
  document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop =
      section.offsetTop - 180;

    const sectionHeight =
      section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY <
      sectionTop + sectionHeight
    ) {

      current =
        section.getAttribute("id");

    }

  });


  navItems.forEach(link => {

    link.classList.remove("active");

    if (
      link.getAttribute("href") ===
      `#${current}`
    ) {

      link.classList.add("active");

    }

  });

});


/* =========================
   DEMO SIMULATION
========================= */

const simulateButton =
  document.getElementById("simulateButton");

const simulation =
  document.querySelector(".simulation");

const simulationStatus =
  document.getElementById("simulationStatus");


simulateButton.addEventListener("click", () => {

  if (simulation.classList.contains("active")) {
    return;
  }


  simulation.classList.add("active");

  simulationStatus.textContent =
    "Emergency packet transmitting...";


  simulateButton.innerHTML =
    `<i class="fa-solid fa-spinner fa-spin"></i>
     Transmitting...`;


  setTimeout(() => {

    simulation.classList.add("alerting");

    simulationStatus.textContent =
      "Emergency alert received — LED + Buzzer activated";


    simulateButton.innerHTML =
      `<i class="fa-solid fa-check"></i>
       Alert Received`;


  }, 2300);


  setTimeout(() => {

    simulation.classList.remove("active");
    simulation.classList.remove("alerting");


    simulationStatus.textContent =
      "System ready for simulation";


    simulateButton.innerHTML =
      `<i class="fa-solid fa-triangle-exclamation"></i>
       Simulate Emergency Alert`;

  }, 5500);

});


/* =========================
   GALLERY LIGHT EFFECT
========================= */

const galleryCards =
  document.querySelectorAll(".gallery-card");

galleryCards.forEach(card => {

  card.addEventListener("mousemove", event => {

    const rect =
      card.getBoundingClientRect();

    const x =
      event.clientX - rect.left;

    const y =
      event.clientY - rect.top;


    card.style.setProperty(
      "--mouse-x",
      `${x}px`
    );

    card.style.setProperty(
      "--mouse-y",
      `${y}px`
    );

  });

});


/* =========================
   HARDWARE PARALLAX
========================= */

const hardware =
  document.querySelector(".hardware-card");

const heroVisual =
  document.querySelector(".hero-right");

if (heroVisual && hardware) {

  heroVisual.addEventListener(
    "mousemove",
    event => {

      const rect =
        heroVisual.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) /
        rect.width -
        0.5;

      const y =
        (event.clientY - rect.top) /
        rect.height -
        0.5;


      hardware.style.transform =
        `
        perspective(900px)
        rotateY(${x * -12 - 8}deg)
        rotateX(${y * 8 + 3}deg)
        translateY(-5px)
        `;

    }
  );


  heroVisual.addEventListener(
    "mouseleave",
    () => {

      hardware.style.transform =
        `
        perspective(900px)
        rotateY(-8deg)
        rotateX(3deg)
        `;

    }
  );

}


/* =========================
   REVEAL ANIMATION
========================= */

const revealElements =
  document.querySelectorAll(
    ".info-card, .large-feature, .architecture-node, .demo-step, .gallery-card, .contact-box"
  );


const revealObserver =
  new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          revealObserver.unobserve(
            entry.target
          );

        }

      });

    },
    {
      threshold: 0.12
    }
  );


revealElements.forEach(element => {

  element.classList.add("reveal");

  revealObserver.observe(element);

});
/* ================= CONTACT FORM ================= */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (event) {

  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !subject || !message) {

    formStatus.textContent =
      "Please fill in all the fields.";

    return;
  }

  const mailSubject =
    encodeURIComponent(
      `LoRa Project Inquiry: ${subject}`
    );

  const mailBody =
    encodeURIComponent(
      `Name: ${name}\n` +
      `Email: ${email}\n\n` +
      `Message:\n${message}`
    );

  const mailURL =
    `mailto:yourmail@gmail.com?subject=${mailSubject}&body=${mailBody}`;

  window.location.href = mailURL;

  formStatus.textContent =
    "Opening your email client...";

});