// The A scrolls active 
var linkHome = document.getElementById("home-link");
var linkAbout = document.getElementById("about-link");
var linkBusiness = document.getElementById("business-link");
var linkContact = document.getElementById("contact-link");

var allLinks = [linkHome, linkAbout, linkBusiness, linkContact];

allLinks.forEach(function(e) {
    e.addEventListener("click", function() {
        allLinks.forEach(function(nav) {
            nav.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// Change BG color
const themeBtn = document.querySelector(".btn-theme");
const moonIcon = document.querySelector(".moon");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        moonIcon.classList.replace("fa-sun", "fa-moon");
        localStorage.setItem("theme", "light");
    } else {
        moonIcon.classList.replace("fa-moon", "fa-sun");
        localStorage.setItem("theme", "dark");
    }
});

window.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        moonIcon.classList.replace("fa-sun", "fa-moon");
    }
});

// ===========The inputs condition
var userName = document.getElementById("userName");
var userEmail = document.getElementById("userEmail");
var userPhone = document.getElementById("userPhone");
var projectDetails = document.getElementById("projectDetails");
var projectType = document.getElementById("projectType");
var projectBudget = document.getElementById("projectBudget");

var nameError = document.getElementById("nameError");
var emailError = document.getElementById("emailError");
var phoneError = document.getElementById("phoneError");

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const regex = {
        userName: /^[a-zA-Z ]{3,20}$/,
        userEmail: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
        egyptPhone: /^(?:\+20|0)?1[0125]\d{8}$/
    };

    nameError.style.display = "none";
    emailError.style.display = "none";
    phoneError.style.display = "none";

    userPhone.classList.remove("error");

    let isValid = true;

    if (!regex.userName.test(userName.value.trim())) {
        nameError.style.display = "block";
        isValid = false;
    }

    if (!regex.userEmail.test(userEmail.value.trim())) {
        emailError.style.display = "block";
        isValid = false;
    }

    if (!regex.egyptPhone.test(userPhone.value.trim())) {
        phoneError.style.display = "block";
        userPhone.classList.add("error");
        isValid = false;
    }

    if (isValid) {
        Swal.fire({
            title: "Success!",
            text: "Your information has been sent successfully",
            icon: "success",
            background: "#1e293b",
            color: "#fff",
            confirmButtonColor: "#3b82f6"
        });

        clearInputs();
    }
});

function clearInputs() {
    userName.value = "";
    userEmail.value = "";
    userPhone.value = "";
    projectDetails.value = "";
    projectType.selectedIndex = 0;
    projectBudget.selectedIndex = 0;
}

// ============= The Images tap
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');
            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');

                if (filterValue === 'all' || filterValue === itemCategory) {
                    item.classList.remove('hide');
                    item.classList.add('show');
                } else {
                    item.classList.add('hide');
                    item.classList.remove('show');
                }
            });
        });
    });
});
// ========== The rocket scroll

const btn = document.getElementById("scrollToTop");

window.addEventListener("scroll", () => {
    btn.style.display = window.scrollY > 300 ? "flex" : "none";
});

btn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// =================================
document.addEventListener('DOMContentLoaded', function() {
    const track = document.getElementById('sliderTrack');
    const items = document.querySelectorAll('.testimonial-item');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const dotsContainer = document.getElementById('dotsContainer');

    let currentIndex = 0;

    function getItemsPerView() {
        if (window.innerWidth >= 992) return 3;
        if (window.innerWidth >= 768) return 2;
        return 1;
    }


    function setupDots() {
        dotsContainer.innerHTML = '';
        const itemsPerView = getItemsPerView();
        const dotsCount = Math.max(0, items.length - itemsPerView + 1);

        for (let i = 0; i < dotsCount; i++) {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    function updateSlider() {
        const itemWidth = items[0].offsetWidth;

        const moveAmount = currentIndex * itemWidth;
        track.style.transform = `translateX(${moveAmount}px)`;

        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    function goToSlide(index) {
        const itemsPerView = getItemsPerView();
        const maxIndex = items.length - itemsPerView;

        if (index > maxIndex) {
            currentIndex = 0;
        } else if (index < 0) {
            currentIndex = maxIndex;
        } else {
            currentIndex = index;
        }
        updateSlider();
    }

    nextBtn.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
    });

    prevBtn.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
    });

    window.addEventListener('resize', () => {
        setupDots();
        updateSlider();
    });
    setupDots();
    updateSlider();
});
// ==========
document.addEventListener("DOMContentLoaded", function() {
    const settingsTrigger = document.getElementById("settingsTrigger");
    const settingsSidebar = document.getElementById("settingsSidebar");
    const closeSettings = document.getElementById("closeSettings");
    const settingsOverlay = document.getElementById("settingsOverlay");
    const fontOptions = document.querySelectorAll(".font-option");
    const colorOptions = document.querySelectorAll(".color-btn");
    const resetBtn = document.getElementById("resetTheme");

    const themes = {
        "#00d2ff": {
            primary: "#00d2ff",
            secondary: "#3a7bd5",
            highlight: "#38bdf8"
        },
        "#00b894": {
            primary: "#00b894",
            secondary: "#006266",
            highlight: "#55efc4"
        },
        "#ff9f43": {
            primary: "#ff9f43",
            secondary: "#e67e22",
            highlight: "#ffcd99"
        },
        "#6c5ce7": {
            primary: "#6c5ce7",
            secondary: "#4834d4",
            highlight: "#a29bfe"
        },
        "#ff5f56": {
            primary: "#ff5f56",
            secondary: "#c0392b",
            highlight: "#ff847c"
        },
        "#ff79c6": {
            primary: "#ff79c6",
            secondary: "#bd528d",
            highlight: "#ff92d0"
        }
    };

    function openSidebar() {
        if (settingsSidebar) settingsSidebar.classList.add("open");
        if (settingsOverlay) settingsOverlay.classList.add("active");
    }

    function closeSidebar() {
        if (settingsSidebar) settingsSidebar.classList.remove("open");
        if (settingsOverlay) settingsOverlay.classList.remove("active");
    }

    if (settingsTrigger) settingsTrigger.addEventListener("click", openSidebar);
    if (closeSettings) closeSettings.addEventListener("click", closeSidebar);
    if (settingsOverlay) settingsOverlay.addEventListener("click", closeSidebar);

    fontOptions.forEach(option => {
        option.addEventListener("click", function() {
            fontOptions.forEach(opt => opt.classList.remove("active"));
            this.classList.add("active");

            const selectedFont = this.getAttribute("data-font");
            document.documentElement.style.setProperty("--main-font", selectedFont);
            document.body.style.fontFamily = selectedFont;
            localStorage.setItem("userFont", selectedFont);
        });
    });

    colorOptions.forEach(option => {
        option.addEventListener("click", function() {
            colorOptions.forEach(opt => opt.classList.remove("active"));
            this.classList.add("active");
            const colorKey = this.getAttribute("data-color");
            const theme = themes[colorKey];

            if (theme) {
                const root = document.documentElement;

                root.style.setProperty("--primary-cyan", theme.primary);
                root.style.setProperty("--primary-blue", theme.secondary);
                root.style.setProperty("--cyan", theme.highlight);
                root.style.setProperty("--accent-blue", theme.primary);
                root.style.setProperty("--blue", theme.secondary);
                localStorage.setItem("userColor", colorKey);
            }
        });
    });

    if (resetBtn) {
        resetBtn.addEventListener("click", function() {
            const defaultFont = "'Tajawal', sans-serif";
            const defaultColor = "#00d2ff";
            const root = document.documentElement;
            root.style.setProperty("--primary-cyan", "#00d2ff");
            root.style.setProperty("--primary-blue", "#3a7bd5");
            root.style.setProperty("--cyan", "#38bdf8");
            root.style.setProperty("--accent-blue", "#00d2ff");
            root.style.setProperty("--blue", "#2563eb");

            document.body.style.fontFamily = defaultFont;

            fontOptions.forEach(opt => opt.classList.remove("active"));
            colorOptions.forEach(opt => opt.classList.remove("active"));

            const defFontBtn = document.querySelector(`[data-font="${defaultFont}"]`);
            const defColorBtn = document.querySelector(`[data-color="${defaultColor}"]`);
            if (defFontBtn) defFontBtn.classList.add("active");
            if (defColorBtn) defColorBtn.classList.add("active");

            localStorage.removeItem("userFont");
            localStorage.removeItem("userColor");
        });
    }

    function loadSettings() {
        const savedFont = localStorage.getItem("userFont");
        const savedColor = localStorage.getItem("userColor");

        if (savedFont) {
            document.body.style.fontFamily = savedFont;
            fontOptions.forEach(opt => opt.classList.remove("active"));
            const activeFontBtn = document.querySelector(`[data-font="${savedFont}"]`);
            if (activeFontBtn) activeFontBtn.classList.add("active");
        }

        if (savedColor && themes[savedColor]) {
            const theme = themes[savedColor];
            const root = document.documentElement;

            root.style.setProperty("--primary-cyan", theme.primary);
            root.style.setProperty("--primary-blue", theme.secondary);
            root.style.setProperty("--cyan", theme.highlight);
            root.style.setProperty("--accent-blue", theme.primary);
            root.style.setProperty("--blue", theme.secondary);

            colorOptions.forEach(opt => opt.classList.remove("active"));
            const activeColorBtn = document.querySelector(`[data-color="${savedColor}"]`);
            if (activeColorBtn) activeColorBtn.classList.add("active");
        }
    }
    loadSettings();
});