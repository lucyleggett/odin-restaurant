import "./styles.css";
import { loadContent } from "./load.js";

loadContent();

const tabs = document.querySelectorAll('.tab-btn');
const indicator = document.querySelector('.tab-indicator');
const pages = document.querySelectorAll('.page');

const showOnly = (activeId) => {
    pages.forEach(page => {
        if (page.id === activeId) {
            page.classList.remove("disabled");
            page.classList.add("active");
        } else {
            page.classList.remove("active");
            page.classList.add("disabled");
        }
    });
};

function updateIndicator(activeTab) {
    if (!activeTab) return;
    indicator.style.width = `${activeTab.offsetWidth}px`;
    indicator.style.transform = `translateX(${activeTab.offsetLeft}px)`;
}

function initTabs() {
    const initialActive = document.querySelector('.tab-btn.active');
    
    setTimeout(() => {
        updateIndicator(initialActive);
    }, 0);

    tabs.forEach(tab => {
        tab.addEventListener("click", (e) => {
            tabs.forEach(tab => tab.classList.remove("active"));
            tab.classList.add("active");

            updateIndicator(tab);

            const targetId = tab.classList[1];
            showOnly(targetId);
        });
    });
}

initTabs();

window.addEventListener('resize', () => {
    const currentActive = document.querySelector('.tab-btn.active');
    updateIndicator(currentActive);
});
