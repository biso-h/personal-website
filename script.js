// Projects data
const projectsData = [
  {
    title: "Site Immobiliere",
    description:
      "Une plateforme immobiliere complète développée avec HTML, CSS et JavaScript. Inclus une interface utilisateur interactive pour la gestion des annonces, la gestion des utilisateurs, la gestion des produits, et interface de paiement. Le site est entièrement responsive et optimisé pour tous les appareils.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    link: "#",
    image: "/ecommerce-website-homepage.png",
  },
  {
    title: "YOOL Dashboard Analytique",
    description:
      "Un tableau de bord interactif pour visualiser des données en temps réel. Utilise des graphiques dynamiques, des cartes interactives et des animations pour présenter les statistiques de manière claire et engageante.",
    technologies: ["JavaScript", "HTML", "CSS", "PHP", "MySQL"],
    link: "#",
    image: "/analytics-dashboard.png",
  },
  {
    title: "Application Mobile/Web",
    description:
      "Une application mobile responsive des romans et livres. Permet de créer, modifier et supprimer des livres avec un systeme de recherche, recommendations et de notifications. Design moderne et intuitif. Inclut une interface utilisateur intuitive pour les utilisateurs, un chatbot, playlists et des fonctionnalités avancées.",
    technologies: ["Flutter", "HTML", "CSS", "JavaScript", "php", "mysql"],
    link: "#",
    image: "/mobile-task-app.jpg",
  },
  {
    title: "fluppy bird game",
    description:
      "The usual one .",
    technologies: ["Java"],
    link: "#",
    image: "/blog-platform.png",
  },
]

// Navigation scroll effect
const header = document.getElementById("header")
const navLinks = document.querySelectorAll(".nav-link")

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled")
  } else {
    header.classList.remove("scrolled")
  }

  // Update active nav link based on scroll position
  let current = ""
  const sections = document.querySelectorAll("section")

  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.clientHeight
    if (window.scrollY >= sectionTop - 100) {
      current = section.getAttribute("id")
    }
  })

  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active")
    }
  })
})

// Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle")
const navList = document.querySelector(".nav-list")

menuToggle.addEventListener("click", () => {
  navList.classList.toggle("active")
  menuToggle.classList.toggle("active")
})

// Close mobile menu when clicking on a link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navList.classList.remove("active")
    menuToggle.classList.remove("active")
  })
})

// Animate skills progress bars when in viewport
const observerOptions = {
  threshold: 0.5,
  rootMargin: "0px",
}

const skillsObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const progressBars = entry.target.querySelectorAll(".skill-progress")
      progressBars.forEach((bar) => {
        const progress = bar.getAttribute("data-progress")
        bar.style.setProperty("--progress-width", `${progress}%`)
        bar.classList.add("animated")
      })
      skillsObserver.unobserve(entry.target)
    }
  })
}, observerOptions)

const skillsSection = document.querySelector(".skills")
if (skillsSection) {
  skillsObserver.observe(skillsSection)
}

// Animate about section on scroll
const aboutObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = "running"
    }
  })
}, observerOptions)

const aboutTexts = document.querySelectorAll(".about-text")
aboutTexts.forEach((text) => {
  aboutObserver.observe(text)
})

// Projects modal functionality
const modal = document.getElementById("project-modal")
const modalTitle = document.getElementById("modal-title")
const modalImage = document.getElementById("modal-image")
const modalDescription = document.getElementById("modal-description")
const modalTechnologies = document.getElementById("modal-technologies")
const modalLink = document.getElementById("modal-link")
const modalClose = document.querySelector(".modal-close")

// Open modal when clicking on project details button
document.querySelectorAll(".project-details-btn").forEach((btn, index) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation()
    openProjectModal(index)
  })
})

function openProjectModal(index) {
  const project = projectsData[index]

  modalTitle.textContent = project.title
  modalImage.src = project.image
  modalImage.alt = project.title
  modalDescription.textContent = project.description
  modalLink.href = project.link

  // Clear and populate technologies
  modalTechnologies.innerHTML = ""
  project.technologies.forEach((tech) => {
    const tag = document.createElement("span")
    tag.className = "tech-tag"
    tag.textContent = tech
    modalTechnologies.appendChild(tag)
  })

  modal.classList.add("active")
  document.body.style.overflow = "hidden"
}

// Close modal
modalClose.addEventListener("click", closeModal)

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal()
  }
})

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    closeModal()
  }
})

function closeModal() {
  modal.classList.remove("active")
  document.body.style.overflow = "auto"
}

// Contact form validation and submission
const contactForm = document.getElementById("contact-form")
const formSuccess = document.getElementById("form-success")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Reset previous errors
  document.querySelectorAll(".error-message").forEach((error) => {
    error.classList.remove("active")
  })
  document.querySelectorAll("input, textarea").forEach((input) => {
    input.classList.remove("error")
  })

  let isValid = true

  // Validate name
  const name = document.getElementById("name")
  if (name.value.trim() === "") {
    showError(name, "Le nom est requis")
    isValid = false
  }

  // Validate email
  const email = document.getElementById("email")
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (email.value.trim() === "") {
    showError(email, "L'email est requis")
    isValid = false
  } else if (!emailRegex.test(email.value)) {
    showError(email, "L'email n'est pas valide")
    isValid = false
  }

  // Validate message
  const message = document.getElementById("message")
  if (message.value.trim() === "") {
    showError(message, "Le message est requis")
    isValid = false
  } else if (message.value.trim().length < 10) {
    showError(message, "Le message doit contenir au moins 10 caractères")
    isValid = false
  }

  // If form is valid, show success message
  if (isValid) {
    formSuccess.classList.add("active")
    contactForm.reset()

    // Hide success message after 5 seconds
    setTimeout(() => {
      formSuccess.classList.remove("active")
    }, 5000)

    // Scroll to success message
    formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" })
  }
})

function showError(input, message) {
  input.classList.add("error")
  const errorElement = input.parentElement.querySelector(".error-message")
  errorElement.textContent = message
  errorElement.classList.add("active")
}

// Remove error on input
document.querySelectorAll("input, textarea").forEach((input) => {
  input.addEventListener("input", () => {
    input.classList.remove("error")
    const errorElement = input.parentElement.querySelector(".error-message")
    errorElement.classList.remove("active")
  })
})

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const offsetTop = target.offsetTop - 80 // Account for fixed header
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  })
})

// Footer animation on scroll
const footerObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = "running"
      }
    })
  },
  { threshold: 0.1 },
)

const footer = document.querySelector(".footer")
if (footer) {
  footerObserver.observe(footer)
}

console.log("[v0] Site personnel académique chargé avec succès!")
