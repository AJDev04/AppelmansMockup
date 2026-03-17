console.log("Script loaded successfully!");

// Navbar scroll effect
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
	if (window.scrollY > 50) {
		navbar.classList.add("scrolled");
	} else {
		navbar.classList.remove("scrolled");
	}
});

// Mobile menu
const navToggle = document.getElementById("navToggle");
const mobileMenu = document.getElementById("mobileMenu");
const mobileOverlay = document.getElementById("mobileOverlay");
const mobileClose = document.getElementById("mobileClose");
const mobileLinks = document.querySelectorAll(".mobile-menu-links a");

function openMobileMenu() {
	mobileMenu.classList.add("active");
	mobileOverlay.classList.add("active");
	document.body.style.overflow = "hidden";
}

function closeMobileMenu() {
	mobileMenu.classList.remove("active");
	mobileOverlay.classList.remove("active");
	document.body.style.overflow = "";
}

navToggle.addEventListener("click", openMobileMenu);
mobileClose.addEventListener("click", closeMobileMenu);
mobileOverlay.addEventListener("click", closeMobileMenu);
mobileLinks.forEach((link) => link.addEventListener("click", closeMobileMenu));

// Projects carousel
const carousel = document.getElementById("projectsCarousel");
const prevBtn = document.getElementById("prevProject");
const nextBtn = document.getElementById("nextProject");
const cardWidth = 420;

prevBtn.addEventListener("click", () => {
	carousel.scrollBy({ left: -cardWidth, behavior: "smooth" });
});

nextBtn.addEventListener("click", () => {
	carousel.scrollBy({ left: cardWidth, behavior: "smooth" });
});

// Machine filters
const filterBtns = document.querySelectorAll(".filter-btn");
const machineCards = document.querySelectorAll(".machine-card");

filterBtns.forEach((btn) => {
	btn.addEventListener("click", () => {
		filterBtns.forEach((b) => b.classList.remove("active"));
		btn.classList.add("active");

		const filter = btn.dataset.filter;

		machineCards.forEach((card) => {
			if (filter === "all" || card.dataset.category === filter) {
				card.style.display = "block";
			} else {
				card.style.display = "none";
			}
		});
	});
});

// Stats counter animation
const statNumbers = document.querySelectorAll(".stat-number");
const statsSection = document.querySelector(".stats");
let animated = false;

function animateCounters() {
	statNumbers.forEach((stat) => {
		const target = parseInt(stat.dataset.target);
		const duration = 2000;
		const step = target / (duration / 16);
		let current = 0;

		const counter = setInterval(() => {
			current += step;
			if (current >= target) {
				stat.textContent = target + (stat.dataset.target === "100" ? "%" : "+");
				clearInterval(counter);
			} else {
				stat.textContent = Math.floor(current);
			}
		}, 16);
	});
}

const observer = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting && !animated) {
				animated = true;
				animateCounters();
			}
		});
	},
	{ threshold: 0.5 },
);

observer.observe(statsSection);

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
	anchor.addEventListener("click", function (e) {
		e.preventDefault();
		const target = document.querySelector(this.getAttribute("href"));
		if (target) {
			target.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	});
});

// Form submission
document.getElementById("contactForm").addEventListener("submit", function (e) {
	e.preventDefault();
	// Add your form submission logic here
	alert(
		"Bedankt voor uw aanvraag! We nemen zo snel mogelijk contact met u op.",
	);
	this.reset();
});
