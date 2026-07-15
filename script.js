// ==========================================
// WIN OPTIMIZE HUB
// Main JavaScript
// Author : Shiva Raj
// ==========================================

// ==========================================
// SCROLL TO TOP
// ==========================================

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", () => {

        topBtn.style.display = window.scrollY > 300
            ? "block"
            : "none";

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

// ==========================================
// TOAST
// ==========================================

const toast = document.getElementById("toast");

function showToast(message) {

    if (!toast) return;

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}

// ==========================================
// BUTTON STATE
// ==========================================

function setButtonState(button, text, disabled) {

    button.textContent = text;

    button.disabled = disabled;

}

// ================== part 2=====================//

// ==========================================
// DOWNLOAD DATA
// ==========================================

const optimizers = [

    {
        name: "Gaming Optimizer",
        description: "Boost FPS and reduce input lag.",
        size: "2.1 MB",
        file: "gaming.ps1"
    },

    {
        name: "Emulator Optimizer",
        description: "Best settings for MSI App Player.",
        size: "1.8 MB",
        file: "emulator.ps1"
    },

    {
        name: "RAM Optimizer",
        description: "Free unused RAM.",
        size: "950 KB",
        file: "ram.ps1"
    },

    {
        name: "Network Optimizer",
        description: "Reduce Ping.",
        size: "1.2 MB",
        file: "network.ps1"
    },

    {
        name: "Windows Booster",
        description: "Boost Windows Performance.",
        size: "2.5 MB",
        file: "windows.ps1"
    },

    {
        name: "Junk Cleaner",
        description: "Clean Temporary Files.",
        size: "850 KB",
        file: "junk.ps1"
    }

];

// ==========================================
// DOWNLOAD PAGE
// ==========================================

const container = document.querySelector(".download-container");
const searchInput = document.querySelector("#searchInput");

if (container) {

    displayCards(optimizers);

}

if (searchInput) {

    searchInput.addEventListener("input", () => {

        const value = searchInput.value.toLowerCase();

        const filtered = optimizers.filter((optimizer) => {

            return (

                optimizer.name.toLowerCase().includes(value) ||

                optimizer.description.toLowerCase().includes(value)

            );

        });

        displayCards(filtered);

    });

}

// ==========================================
// CREATE CARDS
// ==========================================

function displayCards(data) {

    if (!container) return;

    container.innerHTML = "";

    if (data.length === 0) {

        container.innerHTML = `

            <h2 style="text-align:center;padding:40px;">
                No Optimizer Found
            </h2>

        `;

        return;

    }

    data.forEach((optimizer) => {

        const card = document.createElement("div");

        card.className = "download-card";

        card.innerHTML = `

            <h3>${optimizer.name}</h3>

            <p>${optimizer.description}</p>

            <div class="download-footer">

                <span class="file-size">${optimizer.size}</span>

                <button
                    class="download-btn"
                    data-file="${optimizer.file}"
                >

                    Download

                </button>

            </div>

        `;

        container.appendChild(card);

    });

    setupDownloadButtons();

}

// ==========================================
// BUTTON EVENTS
// ==========================================

function setupDownloadButtons() {

    const buttons = document.querySelectorAll(".download-btn");

    buttons.forEach((button) => {

        button.addEventListener("click", () => {

            downloadFile(button);

        });

    });

}

const pageButtons = document.querySelectorAll(".dbtn");

pageButtons.forEach((button) => {

    button.addEventListener("click", () => {

        downloadFile(button);

    });

});

// ==========================================
// DOWNLOAD FUNCTION
// ==========================================

function downloadFile(button) {

    const file = button.dataset.file;

    const originalText = button.textContent;

    setButtonState(button, "Preparing...", true);

    fetch(file)

        .then((response) => {

            if (!response.ok) {

                throw new Error("File Missing");

            }

            return response.blob();

        })

        .then(() => {

            const link = document.createElement("a");

            link.href = file;

            link.download = "";

            document.body.appendChild(link);

            link.click();

            document.body.removeChild(link);

            setButtonState(button, "Downloaded ✓", true);

            showToast(`✅ ${file} Download Started`);

            updateDownloadCount(file);

            setTimeout(() => {

                setButtonState(button, originalText, false);

            }, 2000);

        })

        .catch(() => {

            showToast("❌ File Not Found");

            setButtonState(button, originalText, false);

        });

}

// ==========================================
// DOWNLOAD COUNTER
// ==========================================

function updateDownloadCount(file) {

    const key = file + "_count";

    let count = Number(localStorage.getItem(key)) || 0;

    count++;

    localStorage.setItem(key, count);

}

// ============= part3 ============== /

// ==========================================
// ACTIVE NAVBAR
// ==========================================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {

    const currentPage = window.location.pathname.split("/").pop();
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {

        link.classList.add("active");

    }

});

// ==========================================
// DOWNLOAD COUNTS DISPLAY
// ==========================================

const counts = {

    "gaming.ps1": "gamingCount",
    "emulator.ps1": "emulatorCount",
    "ram.ps1": "ramCount",
    "network.ps1": "networkCount",
    "windows.ps1": "windowsCount",
    "junk.ps1": "junkCount"

};

Object.keys(counts).forEach((file) => {

    const element = document.getElementById(counts[file]);

    if (element) {

        element.textContent =
            localStorage.getItem(file + "_count") || 0;

    }

});

// ==========================================
// AUTO FOOTER YEAR
// ==========================================

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}

// ==========================================
// CARD REVEAL ANIMATION
// ==========================================

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show-card");

            }

        });

    },

    {

        threshold: 0.2

    }

);

document.querySelectorAll(".download-card").forEach((card) => {

    observer.observe(card);

});

// ==========================================
// PAGE LOADED
// ==========================================

window.addEventListener("load", () => {

    console.log("✅ Win Optimize Hub Loaded Successfully");

});

