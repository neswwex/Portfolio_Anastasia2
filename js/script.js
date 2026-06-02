const menuBtn = document.getElementById("menuBtn");
const menuWindow = document.getElementById("menuWindow");
const closeBtn = document.getElementById("closeBtn");

menuBtn.addEventListener("click", () => {
	menuWindow.classList.add("active");
});

closeBtn.addEventListener("click", () => {
	menuWindow.classList.remove("active");
});

const links = document.querySelectorAll(".menu-link");

links.forEach(link => {
	link.addEventListener("click", () => {
		menuWindow.classList.remove("active");
	});
});