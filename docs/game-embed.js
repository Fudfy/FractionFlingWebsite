const gameButton = document.querySelector(".game");

gameButton.addEventListener("click", () => {
	const gameFrame = document.createElement("iframe");
	gameFrame.className = "game-frame";
	gameFrame.src = "GameBuild/Fraction_Fling_web.html";
	gameFrame.title = "Fraction Fling game";
	gameFrame.width = "100%";
	gameFrame.height = "100%";
	gameFrame.allowFullscreen = true;

	gameButton.closest("section").replaceChildren(gameFrame);
});