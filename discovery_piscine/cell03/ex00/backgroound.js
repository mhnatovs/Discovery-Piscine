const button = document.getElementById("ButtonX");


const colors = ["lightblue", "lightgreen", "yellow", "orange", "violet"];


function	change_color()
{
	const randomIndex = Math.floor(Math.random() * colors.length);
	document.body.style.backgroundColor = colors[randomIndex];
}

button.addEventListener("click", change_color);
