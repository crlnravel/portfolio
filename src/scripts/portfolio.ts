const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'));
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
const header = document.querySelector<HTMLElement>('[data-header]');
const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-button]');
const mobileMenu = document.querySelector<HTMLElement>('[data-mobile-menu]');
const mobileLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-mobile-link]'));

function setActiveSection(id: string) {
	navLinks.forEach((link) => {
		const active = link.dataset.navLink === id;
		link.classList.toggle('active', active);
		if (active) link.setAttribute('aria-current', 'location');
		else link.removeAttribute('aria-current');
	});
}

const sectionObserver = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) setActiveSection(entry.target.id);
		});
	},
	{ rootMargin: '-35% 0px -55%', threshold: 0 },
);
sections.forEach((section) => sectionObserver.observe(section));

function updateScrollState() {
	header?.classList.toggle('scrolled', window.scrollY > 20);
}

// Direction-aware: scrolling down hides the bar, any scroll up brings it straight back.
let lastScrollY = window.scrollY;
let travel = 0;

function updateHeaderVisibility() {
	if (!header) return;
	const y = window.scrollY;
	const delta = y - lastScrollY;
	lastScrollY = y;
	const menuOpen = menuButton?.dataset.open === 'true';
	if (y < 80 || menuOpen || header.matches(':focus-within')) {
		travel = 0;
		header.classList.remove('is-hidden');
		return;
	}
	if (delta === 0) return;
	// reset the running total whenever the direction changes
	travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
	if (travel > 10) header.classList.add('is-hidden');
	else if (travel < -4) header.classList.remove('is-hidden');
}
header?.addEventListener('focusin', () => header?.classList.remove('is-hidden'));

function handleScroll() {
	updateScrollState();
	updateHeaderVisibility();
}
handleScroll();
window.addEventListener('scroll', handleScroll, { passive: true });
window.addEventListener('resize', updateScrollState, { passive: true });

function setMenu(open: boolean) {
	if (!menuButton || !mobileMenu) return;
	menuButton.dataset.open = String(open);
	menuButton.setAttribute('aria-expanded', String(open));
	menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
	mobileMenu.dataset.open = String(open);
	mobileMenu.setAttribute('aria-hidden', String(!open));
	mobileMenu.toggleAttribute('inert', !open);
	document.body.classList.toggle('menu-open', open);
	document.querySelector('main')?.toggleAttribute('inert', open);
	document.querySelector('footer')?.toggleAttribute('inert', open);
	const wordmark = document.querySelector<HTMLAnchorElement>('.wordmark');
	if (wordmark) wordmark.tabIndex = open ? -1 : 0;
	if (open) mobileLinks[0]?.focus();
}

menuButton?.addEventListener('click', () => setMenu(menuButton.dataset.open !== 'true'));
mobileLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));
window.addEventListener('keydown', (event) => {
	if (event.key === 'Escape' && menuButton?.dataset.open === 'true') {
		setMenu(false);
		menuButton.focus();
	}
});

const revealObserver = new IntersectionObserver(
	(entries, observer) => {
		entries.forEach((entry) => {
			if (!entry.isIntersecting) return;
			entry.target.classList.add('revealed');
			observer.unobserve(entry.target);
		});
	},
	{ rootMargin: '0px 0px -8%', threshold: 0.08 },
);
document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => revealObserver.observe(element));

// Tool tooltips: hover and focus show them on desktop, a click or tap toggles them (for touch screens).
const techButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-tech]'));
function closeTechTips(except?: HTMLButtonElement) {
	techButtons.forEach((button) => {
		if (button === except) return;
		button.classList.remove('is-open');
		button.setAttribute('aria-expanded', 'false');
	});
}
techButtons.forEach((button) => {
	button.addEventListener('click', (event) => {
		event.stopPropagation();
		const open = !button.classList.contains('is-open');
		closeTechTips(button);
		button.classList.toggle('is-open', open);
		button.setAttribute('aria-expanded', String(open));
	});
});
document.addEventListener('click', () => closeTechTips());
window.addEventListener('keydown', (event) => {
	if (event.key === 'Escape') closeTechTips();
});
