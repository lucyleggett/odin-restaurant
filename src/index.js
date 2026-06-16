import "./styles.css";
import { loadContent, homeDiv, } from "./load.js";

loadContent();

const homeBtn = document.querySelector("button.home");
const aboutDiv = document.querySelector("#about");
const aboutBtn = document.querySelector("button.about");
const eventsDiv = document.querySelector("#events");
const eventsBtn = document.querySelector("button.events");

homeBtn.addEventListener("click", (event) => {
    homeDiv.classList.toggle("disabled");
    if (aboutDiv.classList.contains("disabled")) {
    } else aboutDiv.classList.add("disabled");
    if (eventsDiv.classList.contains("disabled")) {
    } else eventsDiv.classList.add("disabled");
});

aboutBtn.addEventListener("click", (event) => {
    aboutDiv.classList.toggle("disabled");
    if (homeDiv.classList.contains("disabled")) {
    } else homeDiv.classList.add("disabled");
    if (eventsDiv.classList.contains("disabled")) {
    } else eventsDiv.classList.add("disabled");
});

eventsBtn.addEventListener("click", (event) => {
    eventsDiv.classList.toggle("disabled");
    if (homeDiv.classList.contains("disabled")) {
    } else homeDiv.classList.add("disabled");
    if (aboutDiv.classList.contains("disabled")) {
    } else aboutDiv.classList.add("disabled");
});
