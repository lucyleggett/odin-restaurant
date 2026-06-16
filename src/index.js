import "./styles.css";
import { loadContent, } from "./load.js";

loadContent();

const homeBtn = document.querySelector("button.home");
const homeDiv = document.querySelector("#home");
const aboutDiv = document.querySelector("#about");
const aboutBtn = document.querySelector("button.about");
const eventsDiv = document.querySelector("#events");
const eventsBtn = document.querySelector("button.events");

const showOnly = (activeDiv) => {
    [homeDiv, aboutDiv, eventsDiv].forEach(div => div.classList.add("disabled"));
    activeDiv.classList.remove("disabled");
};

homeBtn.addEventListener("click", () => showOnly(homeDiv));
aboutBtn.addEventListener("click", () => showOnly(aboutDiv));
eventsBtn.addEventListener("click", () => showOnly(eventsDiv));