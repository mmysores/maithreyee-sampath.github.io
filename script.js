(function () {
	const navToggle = document.querySelector('.nav-toggle');
	const navMenu = document.getElementById('nav-menu');
	const themeToggle = document.getElementById('theme-toggle');
	const year = document.getElementById('year');

	if (year) year.textContent = new Date().getFullYear().toString();

	if (navToggle && navMenu) {
		navToggle.addEventListener('click', () => {
			const expanded = navToggle.getAttribute('aria-expanded') === 'true';
			navToggle.setAttribute('aria-expanded', String(!expanded));
			navMenu.classList.toggle('open');
		});
	}

	// Theme
	const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
	const savedTheme = localStorage.getItem('theme');
	const isDark = savedTheme ? savedTheme === 'dark' : prefersDark;
	setTheme(isDark ? 'dark' : 'light');
	if (themeToggle) {
		themeToggle.addEventListener('click', () => {
			const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
			setTheme(next);
		});
	}

	function setTheme(mode) {
		document.documentElement.dataset.theme = mode;
		if (mode === 'dark') {
			localStorage.setItem('theme', 'dark');
			themeToggle && (themeToggle.textContent = '🌙');
		} else {
			localStorage.setItem('theme', 'light');
			themeToggle && (themeToggle.textContent = '☀️');
		}
	}

	// Optional: Smooth close menu on nav click (mobile)
	document.querySelectorAll('#nav-menu a').forEach((a) => {
		a.addEventListener('click', () => {
			navMenu && navMenu.classList.remove('open');
			navToggle && navToggle.setAttribute('aria-expanded', 'false');
		});
	});
})();
