import img3 from "./images/darko-pribeg-vHHWs06SiPk-unsplash.jpg";
import img4 from "./images/annie-spratt-htGAp5LIBhI-unsplash.jpg";
import img5 from "./images/rc-cf-FMh5o5m5N9E-unsplash.jpg";

export function loadEvents() {
        const eventsDiv = document.querySelector("#events");
    const imageInfo = [
        {
            class: "restaurant",
            source: img3,
            credit: 'Photo by <a href="https://unsplash.com/@dpribeg?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Darko Pribeg</a> on <a href="https://unsplash.com/photos/people-are-dining-outside-a-restaurant-vHHWs06SiPk?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a>',
            heading: "Large parties",
            body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec non blandit est, in rutrum erat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec dapibus eros at tortor pharetra, non gravida ligula malesuada. Integer viverra magna quis massa vestibulum, efficitur convallis mauris pellentesque. Etiam lectus dui.",
        },
        {
            class: "forage",
            source: img4,
            credit: 'Photo by <a href="https://unsplash.com/@anniespratt?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Annie Spratt</a> on <a href="https://unsplash.com/photos/brown-mushroom-on-white-paper-htGAp5LIBhI?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a>',
            heading: "Forage with us",
            body: "Morbi viverra et velit at dignissim. Nulla varius auctor neque, sed suscipit magna sagittis at. Pellentesque quis nibh eros. Praesent et eleifend felis, vitae sagittis turpis. Quisque scelerisque auctor felis, eu maximus mauris tempor ac. Aenean vehicula sollicitudin nibh. Maecenas eleifend nec magna ac lacinia. Quisque auctor lobortis ligula, a.",
        },
        {
            class: "chef",
            source: img5,
            credit: 'Photo by <a href="https://unsplash.com/@rccf?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Rc Cf</a> on <a href="https://unsplash.com/photos/man-in-white-button-up-shirt-and-black-vest-FMh5o5m5N9E?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a>',
            heading: "Andy Ng residency 14-28 Nov",
            body: "Donec laoreet massa faucibus, tempor magna et, luctus est. Ut non nunc feugiat, pharetra enim id, pretium elit. Nam sagittis malesuada est, a feugiat quam rhoncus vel. Sed eu metus pretium, fermentum lorem in, consequat urna. Praesent elementum urna vitae sagittis posuere. Ut finibus sodales dui consequat porttitor. Sed turpis.",
        }
    ]

    for (let i = 0; i < imageInfo.length; i++) {
        const newDiv = document.createElement("div");
        const newFlexCont = document.createElement("div");
        newFlexCont.classList.add("flex-container");
        const newWrapper = document.createElement("div");
        newWrapper.classList.add("img-wrapper", imageInfo[i].class);
        const newImg = document.createElement("img");
        newImg.src = imageInfo[i].source;
        const newCredit = document.createElement("p");
        newCredit.classList.add("credit");
        newCredit.innerHTML = imageInfo[i].credit;
        const newFlexText = document.createElement("div");
        newFlexText.classList.add("flex-text");
        const newH2 = document.createElement("h2");
        newH2.textContent = imageInfo[i].heading;
        const newBodyText = document.createElement("p");
        newBodyText.textContent = imageInfo[i].body;

        newFlexText.append(newH2, newBodyText);
        newWrapper.append(newImg, newCredit);
        newFlexCont.append(newWrapper, newFlexText);
        newDiv.append(newFlexCont);
        eventsDiv.append(newDiv);
    }
}