// Navigation
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

if (navToggle) {
	navToggle.addEventListener('click', () => {
		navMenu.classList.add('show-menu');
	});
}

if (navClose) {
	navClose.addEventListener('click', () => {
		navMenu.classList.remove('show-menu');
	});
}

const navLinks = document.querySelectorAll('.nav__link');

function linkAction() {
	navMenu.classList.remove('show-menu');
}

navLinks.forEach((link) => link.addEventListener('click', linkAction));

// Skills Accordion
const skillsContent = document.getElementsByClassName('skills__content');
const skillsHeader = document.querySelectorAll('.skills__header');

function toggleSkills() {
	const itemClass = this.parentNode.className;

	for (let i = 0; i < skillsContent.length; i += 1) {
		skillsContent[i].className = 'skills__content skills__close';
	}

	if (itemClass === 'skills__content skills__close') {
		this.parentNode.className = 'skills__content skills__open';
	}
}

skillsHeader.forEach((header) => header.addEventListener('click', toggleSkills));

// Services Modal
const modalViews = document.querySelectorAll('.services__modal');
const modalBtns = document.querySelectorAll('.services__button');
const modalCloses = document.querySelectorAll('.services__modal-close');

let modal = function modalOpen(modalClick) {
	modalViews[modalClick].classList.add('active-modal');
};

modalBtns.forEach((btn, i) => {
	btn.addEventListener('click', () => modal(i));
});

modalCloses.forEach((close) => {
	close.addEventListener('click', () => {
		modalViews.forEach((view) => view.classList.remove('active-modal'));
	});
});

// Swiper Portfolio
const swiperPortfolio = new Swiper('.portfolio__container', {
	cssMode: true,
	loop: true,
	navigation: {
		nextEl: '.swiper-button-next',
		prevEl: '.swiper-button-prev',
	},
	pagination: {
		el: '.swiper-pagination',
		clickable: true,
	},
});

// Scroll Active Navigation
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
	const scrollY = window.pageYOffset;

	sections.forEach((current) => {
		const sectionHeight = current.offsetHeight;
		const sectionTop = current.offsetTop - 50;
		const sectionId = current.getAttribute('id');
		const navLink = document.querySelector(`.nav__menu a[href*=${sectionId}]`);

		if (navLink) {
			if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
				navLink.classList.add('active-link');
			} else {
				navLink.classList.remove('active-link');
			}
		}
	});
}

window.addEventListener('scroll', scrollActive);

// Scroll Header
function scrollHeader() {
	const header = document.getElementById('header');
	if (this.scrollY >= 80) header.classList.add('scroll-header');
	else header.classList.remove('scroll-header');
}

window.addEventListener('scroll', scrollHeader);

// Scroll Up Button
function scrollUp() {
	const scrollUpButton = document.getElementById('scroll-up');
	if (this.scrollY >= 560) scrollUpButton.classList.add('show-scroll');
	else scrollUpButton.classList.remove('show-scroll');
}

window.addEventListener('scroll', scrollUp);

// Theme Switcher
const themeButton = document.getElementById('theme-button');
const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');

const getCurrentTheme = () => (document.body.dataset.theme === 'dark' ? 'dark' : 'light');
const getCurrentIcon = () => (themeButton.classList.contains('bx-sun') ? 'bx-sun' : 'bx-moon');

if (selectedTheme) {
	document.body.dataset.theme = selectedTheme;
	if (selectedTheme === 'dark') {
		themeButton.classList.replace('bx-moon', 'bx-sun');
	}
}

if (selectedIcon) {
	themeButton.classList.remove('bx-moon', 'bx-sun');
	themeButton.classList.add(selectedIcon);
}

themeButton.addEventListener('click', () => {
	if (document.body.dataset.theme === 'dark') {
		document.body.dataset.theme = 'light';
		themeButton.classList.replace('bx-sun', 'bx-moon');
	} else {
		document.body.dataset.theme = 'dark';
		themeButton.classList.replace('bx-moon', 'bx-sun');
	}

	localStorage.setItem('selected-theme', getCurrentTheme());
	localStorage.setItem('selected-icon', getCurrentIcon());
});

// GSAP Scroll Animations
window.addEventListener('load', () => {
	gsap.registerPlugin(ScrollTrigger);

	// Animate sections on scroll
	const allSections = document.querySelectorAll('section');

	allSections.forEach((section, index) => {
		if (index === 0) return; // Skip home section
		
		gsap.fromTo(section, 
			{ 
				opacity: 0, 
				y: 100 
			},
			{
				opacity: 1,
				y: 0,
				duration: 1,
				ease: "power3.out",
				scrollTrigger: {
					trigger: section,
					start: "top 80%",
					toggleActions: "play none none reverse",
					markers: false
				}
			}
		);
	});

	// Animate portfolio items
	gsap.fromTo(".portfolio__content",
		{ opacity: 0, y: 80, scale: 0.9 },
		{
			opacity: 1,
			y: 0,
			scale: 1,
			duration: 1,
			stagger: 0.3,
			ease: "back.out(1.7)",
			scrollTrigger: {
				trigger: ".portfolio__container",
				start: "top 80%",
				toggleActions: "play none none reverse"
			}
		}
	);

	// Animate services cards
	gsap.fromTo(".services__content",
		{ opacity: 0, y: 60 },
		{
			opacity: 1,
			y: 0,
			duration: 1.2,
			stagger: 0.2,
			ease: "power3.out",
			scrollTrigger: {
				trigger: ".services__container",
				start: "top 75%",
				toggleActions: "play none none reverse"
			}
		}
	);

	// Animate contact form
	gsap.fromTo(".contact__form",
		{ opacity: 0, x: 100 },
		{
			opacity: 1,
			x: 0,
			duration: 1,
			ease: "power2.out",
			scrollTrigger: {
				trigger: ".contact__container",
				start: "top 80%",
				toggleActions: "play none none reverse"
			}
		}
	);

	// Animate contact information
	gsap.fromTo(".contact__information",
		{ opacity: 0, x: -100 },
		{
			opacity: 1,
			x: 0,
			duration: 1,
			stagger: 0.2,
			ease: "power2.out",
			scrollTrigger: {
				trigger: ".contact__container",
				start: "top 80%",
				toggleActions: "play none none reverse"
			}
		}
	);
});