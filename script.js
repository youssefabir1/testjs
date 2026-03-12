let ageInput = document.getElementById("age");
let submitButton = document.getElementById("submit");
let resultParagraph = document.getElementById("result");

submitButton.addEventListener("click", function () {
    let age = parseInt(ageInput.value);
    if (age) {
        resultParagraph.textContent = `You are ${age} years old.`;
    }
    else if (age < 0) {
        resultParagraph.textContent = "Age cannot be negative.";
    }
    else if (age <= 0) {
        resultParagraph.textContent = "Age cannot be zero.";
    }
    else {
        resultParagraph.textContent = "Please enter a valid age.";
    }
});


// Changer de texte en cliquant sur le bouton

let element = document.getElementById("message");

function changerTexte() {
    let element = document.getElementById("message");
    element.textContent = "Le texte a changé !";
    element.style.color = "blue";
}
 
// Selection texte

let textElement = document.getElementsByTagName("p");  
console.log(textElement[0]); // Affiche le texte contenu dans l'élément
console.log(textElement[1]); // Affiche le texte contenu dans l'élément
console.log(textElement[2]); // Affiche le texte contenu dans l'élément

// compteur de clics

let number = 0;
let add = document.querySelector(".add");
let reset = document.querySelector(".reset");

add.addEventListener("click", function () {
    number++;
    document.querySelector(".number").textContent = number;
});


reset.addEventListener("click", function () {
    number = 0;
    document.querySelector(".number").textContent = number;
}); 


