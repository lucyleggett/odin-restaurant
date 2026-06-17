import img2 from "./images/freddie-collins-A4sUasaE_VU-unsplash.jpg";

export function loadAbout() {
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
        introText.innerHTML = "Cove was born in 2018, the brain child of Olu and Aisling, who met while in the same cohort at Le Cordon Bleu.<br>Cove's philosophy is simple: nature is not something other, something apart. Cove endeavours to break down the barrier between inside and outside, to remind you that behind every plate are myriad tales of growth, symbiosis and sacrifice.<br>At Cove more than anywhere, entering the restaurant doesn't mean leaving the natural world at the door. Expect to connect with the ecosytem using every sense.";
        
        aboutDiv.append(imgIntroDiv, introText);
}