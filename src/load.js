import img from "./images/madeline-liu-5mhiG8VQEqc-unsplash.jpg";
import img2 from "./images/freddie-collins-A4sUasaE_VU-unsplash.jpg";
import imgRestaurant from "./images/darko-pribeg-vHHWs06SiPk-unsplash.jpg";
import imgForaging from "./images/annie-spratt-htGAp5LIBhI-unsplash.jpg";
import imgChef from "./images/rc-cf-FMh5o5m5N9E-unsplash.jpg";

function loadContent() {
    const homeDiv = document.querySelector("#home");

    const heroDiv = document.createElement("div");
    heroDiv.classList.add("hero");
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
    menuTitle.textContent = "Our Menu";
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

    const aboutDiv = document.querySelector("#about");
    
    const imgIntroDiv = document.createElement("div");
    imgIntroDiv.classList.add("img-intro");

    const imgWrapper = document.createElement("div");
    imgWrapper.classList.add("img-wrapper");
    const imgFounders = document.createElement("img");
    imgFounders.src = img2;
    imgFounders.alt = "Two chefs smiling, one black and femme with orange hair, and the other white and androgynous with black hair";
    const foundersImgCredit = document.createElement("p");
    foundersImgCredit.classList.add("credit");
    foundersImgCredit.innerHTML = 'Photo by <a href="https://unsplash.com/@visuals_by_fred?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Freddie Collins</a> on <a href="https://unsplash.com/photos/a-couple-of-women-in-uniform-A4sUasaE_VU?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a>';
    imgWrapper.append(imgFounders, foundersImgCredit);

    const name1 = document.createElement("p");
    name1.textContent = "Olu";
    name1.classList.add("olu-name");
    const name2 = document.createElement("p");
    name2.textContent = "Aisling";
    name2.classList.add("aisling-name");
    imgIntroDiv.append(name1, imgWrapper, name2);
    
    const introText = document.createElement("p");
    introText.classList.add("intro");
    introText.innerHTML = "Cove was born in 2018, the brain child of Olu and Aisling, who met while in the same cohort at Le Cordon Bleu.<br>Cove'\u0027's philosophy is simple: nature is not something other, something apart. Cove endeavours to break down the barrier between inside and outside, to remind you that behind every plate are myriad tales of growth, symbiosis and sacrifice.<br>At Cove more than anywhere, entering the restaurant doesn't mean leaving the natural world at the door. Expect to connect with the ecosytem using every sense.";
    
    aboutDiv.appendChild(imgIntroDiv, introText);
}

export { loadContent };