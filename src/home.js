import img from "./images/madeline-liu-5mhiG8VQEqc-unsplash.jpg";

export function loadHome() {
    const homeDiv = document.querySelector("#home");

    const heroDiv = document.createElement("div");
    heroDiv.classList.add("img-wrapper");
    const heroImg = document.createElement("img");
    heroImg.src = img;
    heroImg.alt = 'Fine dining dish decorated with edible flowers on a white, leaf-shaped plate';
    heroImg.classList.add("hero");
    const heroImgCredit = document.createElement("p");
    heroImgCredit.classList.add("credit");
    heroImgCredit.innerHTML = "Photo by <a href='https://unsplash.com/@madeline_sd?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText'>Madeline Liu</a> on <a href='https://unsplash.com/photos/gourmet-appetizer-on-a-leaf-shaped-plate-5mhiG8VQEqc?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText'>Unsplash</a>";
    heroDiv.append(heroImg, heroImgCredit);

    const menuDiv = document.createElement("div");
    menuDiv.classList.add("menu");
    const menuTitle = document.createElement("h1");
    menuTitle.textContent = "Menu";
    const menuDesc = document.createElement("p");
    menuDesc.innerHTML = "Crafted to excite, to challenge, to explore. <br>A connection between foraged ingredients, local growers and a sustainable outlook."
    const weeklyTitle = document.createElement("h2");
    weeklyTitle.textContent = "Sample menu w/c 15th June:"

    menuDiv.append(menuTitle, menuDesc, weeklyTitle);

    const currentMenuDiv = document.createElement("div");
    currentMenuDiv.classList.add("current-menu");
    const content = ["Sun", "Heirloom tomatoes, butterbeans, ancient seeds", "Sea", "Laver, miso, cucumber", "Soil", "Squash, quail egg, gremolata"];
    for (let i = 0; i < content.length; i++) {
        let newEle;
        if (i % 2 === 0) {
            newEle = document.createElement("h3");
        } else {
            newEle = document.createElement("p");
        }
        newEle.textContent = content[i];
        currentMenuDiv.appendChild(newEle);    
    }
    menuDiv.appendChild(currentMenuDiv);
    homeDiv.append(heroDiv, menuDiv);
}