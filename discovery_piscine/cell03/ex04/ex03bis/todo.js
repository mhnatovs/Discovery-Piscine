// function save() {
// 	const todos = [];
// 	document.querySelectorAll('#ft_list div').forEach(d => todos.push(d.textContent));
// 	document.cookie = "todos=" + encodeURIComponent(JSON.stringify(todos));
//   }	

  
//   function load() {
// 	const c = document.cookie.split("; ").find(x => x.startsWith("todos="));
// 	if (c) JSON.parse(decodeURIComponent(c.split("=")[1])).forEach(t => add(t));
//   }	


//   function add(text) {
// 	const d = document.createElement("div");
// 	d.textContent = text;
// 	d.onclick = () => { if (confirm("Delete?")) { d.remove(); save(); } };
// 	ft_list.insertBefore(d, ft_list.firstChild);
// 	save();
//   }	


//   function newTodo() {
// 	const t = prompt("New task:");
// 	if (t && t.trim())
// 		add(t.trim());
//   }


//   function clearTodos() {
// document.cookie = "todos=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
// document.getElementById("ft_list").innerHTML = "";
//   }

// load();



$(document).ready(function() {

function save() {
const todos = [];
$("#ft_list div").each(function() {
todos.push($(this).text());
});
document.cookie = "todos=" + encodeURIComponent(JSON.stringify(todos)) + "; path=/";
}

function load() {
	const c = document.cookie.split("; ").find(x => x.startsWith("todos="));
	if (c) {
	  const todos = JSON.parse(decodeURIComponent(c.split("=")[1]));
	  $.each(todos, function(_, t) { add(t); });
	}
  }

  function add(text) {
	const $div = $("<div>").text(text);
	$div.on("click", function() {
	  if (confirm("Delete?")) {
		$div.remove();
		save();
	  }
	});
	$("#ft_list").prepend($div);
	save();
  }

  function newTodo() {
	const t = prompt("New task:");
	if (t && t.trim()) add(t.trim());
  }

  function clearTodos() {
	document.cookie = "todos=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
	$("#ft_list").empty();
  }

$("#newBtn").on("click", newTodo);
$("#clearBtn").on("click", clearTodos);

load();

});