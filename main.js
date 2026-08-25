document.addEventListener("DOMContentLoaded", () => {
	const backgroundMusic = document.getElementById("backgroundMusic");
	if (backgroundMusic) {
		const startMusic = () => {
			backgroundMusic.play().catch(() => {
				// Browsers may require a user interaction before audible playback.
			});
		};

		startMusic();
		document.addEventListener("pointerdown", startMusic, { once: true });
		document.addEventListener("keydown", startMusic, { once: true });
	}

	// Add a small back-to-top control without requiring any HTML changes.
	const topButton = document.createElement("button");
	topButton.type = "button";
	topButton.textContent = "↑";
	topButton.setAttribute("aria-label", "Back to top");
	Object.assign(topButton.style, {
		position: "fixed",
		right: "1rem",
		bottom: "1rem",
		display: "none",
		padding: ".6rem .8rem",
		border: "0",
		borderRadius: "50%",
		cursor: "pointer",
		zIndex: "1000"
	});
	document.body.appendChild(topButton);

	const updateTopButton = () => {
		topButton.style.display = window.scrollY > 300 ? "block" : "none";
	};
	window.addEventListener("scroll", updateTopButton, { passive: true });
	topButton.addEventListener("click", () =>
		window.scrollTo({ top: 0, behavior: "smooth" })
	);
	updateTopButton();

	// Smoothly scroll to internal links.
	document.querySelectorAll('a[href^="#"]').forEach((link) => {
		link.addEventListener("click", (event) => {
			const target = document.querySelector(link.getAttribute("href"));
			if (!target) return;
			event.preventDefault();
			target.scrollIntoView({ behavior: "smooth", block: "start" });
		});
	});

	// Give buttons and submit controls immediate visual feedback.
	document.querySelectorAll("button, input[type=submit]").forEach((control) => {
		control.addEventListener("click", () => {
			control.style.transform = "scale(.97)";
			setTimeout(() => (control.style.transform = ""), 120);
		});
	});
});
