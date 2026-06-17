import img from "./images/madeline-liu-5mhiG8VQEqc-unsplash.jpg";
import img2 from "./images/freddie-collins-A4sUasaE_VU-unsplash.jpg";
import img3 from "./images/darko-pribeg-vHHWs06SiPk-unsplash.jpg";
import img4 from "./images/annie-spratt-htGAp5LIBhI-unsplash.jpg";
import img5 from "./images/rc-cf-FMh5o5m5N9E-unsplash.jpg";
import { loadHome } from "./home.js";
import { loadAbout } from "./about.js";
import { loadEvents } from "./events.js";

function preloadCriticalAsset(url) {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = url;
    document.head.appendChild(link);
};

function loadContent() {
    preloadCriticalAsset(img);
    loadHome();
    loadAbout();
    loadEvents();
};

export { loadContent };