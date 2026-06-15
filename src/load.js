const contentDiv = document.querySelector("#content");

const heroDiv = document.createElement("div");
heroDiv.classList.add("hero");
const heroImg = document.createElement("img");
heroImg.src = './images/madeline-liu-5mhiG8VQEqc-unsplash.jpg';
heroImg.alt = 'Fine dining dish decorated with edible flowers on a white, leaf-shaped plate';
const heroImgCredit = document.createElement("p");
heroImgCredit.classList.add("credit");
heroDiv.append(heroImg, heroImgCredit);

const menuDiv = document.createElement("div");
menuDiv.classList.add("menu");
const menuTitle = document.createElement("h1");
const menuDesc = document.createElement("p");
const weeklyTitle = document.createElement("h2");

menuDiv.append(menuTitle, menuDesc, weeklyTitle);

const currentMenuDiv = document.createElement("div");
currentMenuDiv.classList.add("current-menu");
const names = ["sunTitle", "seaTitle", "soilTitle"];
for (let i = 0; i < names.length; i++) {
    if (i % 2) {
        currentMenuDiv.append(document.createElement("h3"));
    } else {
        currentMenuDiv.append(document.createElement("p"));
    }
}
menuDiv.appendChild(currentMenuDiv);