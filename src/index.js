import "./styles.css";
import { preloadCriticalAsset, loadContent } from "./load.js";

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

    tabs.forEach(currentTab => {
        currentTab.addEventListener("click", (e) => {
            tabs.forEach(t => t.classList.remove("active"));
            currentTab.classList.add("active");
            updateIndicator(currentTab);
            const targetId = currentTab.classList[1];
            showOnly(targetId);
        });
    });
}

initTabs();

window.addEventListener('resize', () => {
    const currentActive = document.querySelector('.tab-btn.active');
    updateIndicator(currentActive);
});
