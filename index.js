// File: index.js
let first_name
let second_name
const btn = document.getElementById('btn');
btn.addEventListener("click", () => {
    alert(`My name is ${first_name } ${second_name}`);
});

const firstNameElement = document.getElementById('first_name');
firstNameElement.addEventListener('input', (event) => {
    first_name =event.target.value
});

const secondNameElement = document.getElementById('second_name');
secondNameElement.addEventListener('input', (event) => {
    second_name = event.target.value
});