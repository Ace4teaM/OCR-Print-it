const slides = [
	{
		"image": "slide1.jpg",
		"tagLine": "Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image": "slide2.jpg",
		"tagLine": "Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image": "slide3.jpg",
		"tagLine": "Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image": "slide4.png",
		"tagLine": "Autocollants <span>avec découpe laser sur mesure</span>"
	}
]

const leftArrow = document.querySelector(".arrow_left");
const rightArrow = document.querySelector(".arrow_right");
const bannerImg = document.querySelector(".banner-img");
const bannerText = document.querySelector("#banner p");

// initialise les points du carousel
for (let i = 0; i < slides.length; i++) {
	const dotContainer = document.querySelector(".dots");
	const dot = document.createElement("span");
	dot.classList.add("dot");
	dotContainer.appendChild(dot);
}

document.querySelector(".dot:first-child").classList.add("dot_selected");

// clic sur la fleche gauche du carousel
leftArrow.addEventListener("click", function () {
	let parent = document.querySelector(".dots");

	// obtient l'index de l'element selectionné
	let selIndex = -1;
	for (let i = 0; i < parent.children.length; i++) {
		if (parent.children[i].classList.contains("dot_selected")) {
			selIndex = i;
			break;
		}
	}

	// choix du prochain index
	if (selIndex < 0) {
		selIndex = 0;
	}
	else {
		parent.children[selIndex].classList.remove("dot_selected");

		if (selIndex - 1 >= 0) {
			selIndex--;
		}
		else {
			// nous sommes à la fin du carousel, retour à la fin
			selIndex = parent.children.length - 1;
		}

		parent.children[selIndex].classList.add("dot_selected");
	}

	bannerImg.src = "./assets/images/slideshow/" + slides[selIndex].image;
	bannerText.innerHTML = slides[selIndex].tagLine;
});

// clic sur la fleche droite du carousel
rightArrow.addEventListener("click", function () {
	let parent = document.querySelector(".dots");

	// obtient l'index de l'element selectionné
	let selIndex = -1;
	for (let i = 0; i < parent.children.length; i++) {
		if (parent.children[i].classList.contains("dot_selected")) {
			selIndex = i;
			break;
		}
	}

	// choix du prochain index
	if (selIndex < 0) {
		selIndex = 0;
	}
	else {
		parent.children[selIndex].classList.remove("dot_selected");

		if (selIndex + 1 < parent.children.length) {
			selIndex++;
		}
		else {
			// nous sommes à la fin du carousel, retour au debut
			selIndex = 0;
		}

		parent.children[selIndex].classList.add("dot_selected");
	}

	bannerImg.src = "./assets/images/slideshow/" + slides[selIndex].image;
	bannerText.innerHTML = slides[selIndex].tagLine;
});
