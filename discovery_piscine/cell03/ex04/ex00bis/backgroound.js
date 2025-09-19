// const button = document.getElementById("ButtonX");


// const colors = ["lightblue", "lightgreen", "yellow", "orange", "violet"];


// function	change_color()
// {
// 	const randomIndex = Math.floor(Math.random() * colors.length);
// 	document.body.style.backgroundColor = colors[randomIndex];
// }

// button.addEventListener("click", change_color);



$(document).ready(function() {
	const colors = ["lightblue", "lightgreen", "yellow", "orange", "violet"];

	$("#ButtonX").on("click", function() {
		const randomIndex = Math.floor(Math.random() * colors.length);
		$("body").css("background-color", colors[randomIndex]);
	});
});
