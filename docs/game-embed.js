const gameButton = document.querySelector(".game");

gameButton.addEventListener("click", () => {
	const gameFrame = document.createElement("iframe");
	gameFrame.className = "game-frame";
	gameFrame.src = "placeholder";
	gameFrame.title = "Fraction Fling game";
	gameFrame.width = "1156";
	gameFrame.height = "647";
	gameFrame.allowFullscreen = true;

	gameButton.closest("section").replaceChildren(gameFrame);
});