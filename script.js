var words = ["cool", "leva", "a sammyuri glazer"];
var e = document.getElementById("cycledText");

let i=0, c=0, d=false;
function type() {
	let word = words[i%3];
	if (d) {
		e.textContent=word.substring(0, c-1);
		c--;
	} else {
		e.textContent=word.substring(0, c+1);
		c++;
	}   
	typespeed = d ?  Math.random() * (70 - 60) + 60 : Math.random() * (100 - 90) + 90;
	if (d && c==0) {
		typespeed = 400;
		d=false;
		i++;
	} else if (!d && c==word.length) {
		typespeed = 1500;
		d=true;
	}

	setTimeout(type, typespeed);
}

document.addEventListener("DOMContentLoaded", type);

function showButton() {
	const e = document.getElementById("secretSection");
	e.textContent = e.textContent + "🍪";
}

function changePerson() {
	const e = document.getElementById("people");
	if (e.value == "leva") {
		words = ["cool", "leva", "a sammyuri glazer"];
	} else if (e.value == "joshey25") {
		words = ["the aura demon", "jos25", "the rizzler"];
	}
}