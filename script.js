

// لتصغير الناف عند الscroll
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function() {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});










// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// نموذج الترجمة
const translations = {
    en:{
        english : "English" ,
        arabic : "Arabic" ,
        home: "Home",
        projects: "Projects",
        about: "About",
        skills: "Skills",
        contact: "Contact",
        heroTitleFirst: { html: "Building ideas<br>into real"},
        heroTitleHighlight: " experiences.",
        heroDescription: "A developer focused on building practical web applications..",
        exploreProjects: "Explore My Projects",
        aboutMe: "About Me",
        projectName : "KnowMe" ,
        projectTagline : "• Quiz • Compare • Connect" ,
        projectStatus : "Live Project" ,
        quizOptionOne : "Pizza 🍕",
        quizOptionTwo : "Burger 🍔",
        quizOptionThree : "Pasta 🍝" ,
        featuredProject: {
            html: 'Featured Project <i class="bi bi-star-fill"></i>'
        },
        knowmeDescription: "An interactive platform that challenges friends to discover how well they know each other.",
        liveDemo: "Live Demo",
        sourceCode: "Source Code",
        watchDemo: "Watch Demo",

        weatherTitle: "Weather API",
        weatherDescription: "An API that provides weather information for different locations.",

        chatTitle: "Real-Time Chat",
        chatDescription: "A real-time messaging application that allows users to communicate instantly.",

        authTitle: "Authentication System",
        authDescription: "A secure authentication system that allows users to register, log in, and manage their personal book collections.",

        crudTitle: "CRUD Operations API",
        crudDescription: "An API that demonstrates the core CRUD operations, allowing users to create, retrieve, update, and delete data..",


    },
    ar:{
        english : "الانجليزية" ,
        arabic : "العربية" ,
        home: "الرئيسية",
        projects: "المشاريع",
        about: "من نحن",
        skills: "المهارات",
        contact: "تواصل معي",
        heroTitleFirst: "أحوّل الأفكار إلى",
        heroTitleHighlight: " تجارب واقعية.",
        heroDescription: "مطور يركز على بناء تطبيقات ويب عملية..",
        exploreProjects: "استكشف مشاريعي",
        aboutMe: "نبذة عني",
        projectName : "اعرفني" ,
        projectStatus : "مشروع مباشر" ,
        projectTagline : " • اختبر • قارن • تواصل" ,
        quizOptionOne : "🍕 بيتزا",
        quizOptionTwo : "🍔برجر",
        quizOptionThree : "🍝مكرونة " ,
                featuredProject: {
            html:  'مشروع مميز <i class="bi bi-star-fill"></i>'
        },
        knowmeDescription: "منصة تفاعلية بتتيح للأصدقاء اختبار مدى معرفتهم ببعضهم من خلال مجموعة من التحديات والأسئلة.",
        liveDemo: "جرّب المشروع",
        sourceCode: "الكود المصدري",
        watchDemo: "مشاهدة العرض",
        
        weatherTitle: "واجهة الطقس",
        weatherDescription: "واجهة برمجية توفر معلومات الطقس لمواقع مختلفة.",

        chatTitle: "محادثة فورية",
        chatDescription: "تطبيق محادثات يتيح للمستخدمين التواصل وتبادل الرسائل بشكل فوري.",

        authTitle: "نظام المصادقة",
        authDescription: "نظام آمن لإنشاء حسابات المستخدمين وتسجيل الدخول، مع إمكانية إدارة مكتبة الكتب الخاصة بكل مستخدم.",
        crudTitle: "واجهة عمليات CRUD",
        crudDescription:" واجهة برمجية توضح العمليات الأساسية لإدارة البيانات، من خلال الإضافة والعرض والتعديل والحذف.",

    }

    
}

// اختيار وتطبيق اللغة
function setLanguage(lang) {

    document.documentElement.lang = lang;

    if (lang === "ar") {
        document.documentElement.dir = "rtl";
    } else {
        document.documentElement.dir = "ltr";
    }

    localStorage.setItem("language", lang);

    document.querySelectorAll("[data-key]").forEach(el => {

        const key = el.getAttribute("data-key");
        const translation = translations[lang][key];

        if (translation) {
            if (typeof translation === 'object' && translation.html) {
                el.innerHTML = translation.html;
            } else if (el.tagName === "OPTION") {
                el.innerText = translation;
            } else {
                el.innerHTML = translation;
            }
        }

    });

    document.getElementById("currentLanguage").innerText =
        lang === "ar" ? "العربية" : "English";

}


const languageBtn = document.getElementById("languageBtn");
const languageMenu = document.getElementById("languageMenu");

languageBtn.addEventListener("click", function() {
    languageMenu.classList.toggle("show");
});

const savedLanguage = localStorage.getItem("language") || "en";

setLanguage(savedLanguage);


// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>




// لتطبيق الثيم
const themeToggle = document.getElementById("themeToggle");
const themeToggleMoon = document.getElementById("themeToggleMoon");



function setTheme(theme) {

    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem("theme", theme);

    if (theme === "dark") {
        themeToggleMoon.classList.add("active");
        themeToggle.classList.remove("active");
    } else {
        themeToggle.classList.add("active");
        themeToggleMoon.classList.remove("active");
    }
        updateKnowmeImage();
}



themeToggle.addEventListener("click", function() {
    setTheme("light");
});

themeToggleMoon.addEventListener("click", function() {
    setTheme("dark");
});

const savedTheme = localStorage.getItem("theme") || "dark";

setTheme(savedTheme);

// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// للتحكم في ظهور القايمة المنسدلة المحتوية علي اللينكات في الشاشات الصغيرة 

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const menuIcon = menuToggle.querySelector("i");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("show");

    

    menuIcon.classList.toggle("bi-list");
    menuIcon.classList.toggle("bi-x-lg");

});



const navItems = navLinks.querySelectorAll("a");

navItems.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show");


        menuIcon.classList.remove("bi-x-lg");
        menuIcon.classList.add("bi-list");

    });

});


// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



const screenWidth = document.documentElement.clientWidth;

[...document.querySelectorAll("body *")]
    .filter(element => {
        const rect = element.getBoundingClientRect();
        return rect.right > screenWidth + 1 || rect.left < -1;
    })
    .forEach(element => {
        const rect = element.getBoundingClientRect();

        console.log({
            element,
            class: element.className,
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width)
        });
    });

// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


// تغيير صورة موقع اعرفني حسب الثيم
    // Update KnowMe Image Based on Theme
function updateKnowmeImage() {

    const knowmeImage = document.getElementById("knowmeImage");

    const currentTheme = localStorage.getItem("theme") || "dark";

    if (currentTheme === "light") {
        knowmeImage.src = "Images/مسابقة مرحة مع الأصدقاء.png";
    } else {
        knowmeImage.src = "Images/ليلة المسابقة الرقمية مع الأصدقاء.png";
    }

}
updateKnowmeImage();

// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// حاص باظهار واخفاء موديل ال بنحط فيه الفيديو او الكود

// Project Modal Elements
const projectModal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal"); 




// Open Modal
function openModal() {
    projectModal.classList.remove("active");
    projectModal.classList.add("active");

}

// Close Modal
function hideModal() {

    projectModal.classList.remove("active");

    modalBody.innerHTML = "";

}

// Close Button
closeModal.addEventListener("click", hideModal);

 // Close when clicking outside the modal
projectModal.addEventListener("click", function(event) {

    if (event.target === projectModal) {
        hideModal();
    }

});

// Close with Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        hideModal();
    }

});




// هنخزن الفيديوز والكود هنا .. وننفذه حسب الفانكشن
// Projects Data

const projectsData = {
    knowme: {
        githubUrl: "https://github.com/bntarek44/KnowMe-Backend.git",
        liveUrl: "https://know-me-frontend-swart.vercel.app"
    },
    weather: {
        titleKey: "weatherTitle",
        videoUrl: "https://res.cloudinary.com/uwyfgs0p/video/upload/v1796767606/weather_pro.mp4",
        githubUrl: "https://github.com/bntarek44/Weather_App.git"
    },

    chat: {
        titleKey: "chatTitle",
        videoUrl: "https://res.cloudinary.com/uwyfgs0p/video/upload/v1796767534/chattng.mp4",
        githubUrl: "https://github.com/bntarek44/Chatting-Pro.git"
    },

    auth: {
        titleKey: "authTitle",
        videoUrl: "https://res.cloudinary.com/uwyfgs0p/video/upload/v1796767929/USER_pro.mp4",
        githubUrl: "https://github.com/bntarek44/Auth-pro.git"
    },

    crud: {
        titleKey: "crudTitle",
        videoUrl: "https://res.cloudinary.com/uwyfgs0p/video/upload/v1796767859/CRUDs.mp4",
        githubUrl: "https://github.com/bntarek44/CRUD-pro.git"
    }
};

const videoButtons = document.querySelectorAll(".project-video-btn");

// Video Butons
videoButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const projectName = button.dataset.project;

        const project = projectsData[projectName];

        modalTitle.setAttribute("data-key", project.titleKey);

        setLanguage(localStorage.getItem("language") || "en");

        modalBody.innerHTML = `
            <video controls>
                <source src="${project.videoUrl}" type="video/mp4">
                Your browser does not support video playback.
            </video>
        `;


        openModal();


    });

});

// Live Demo Buttons
const liveButtons = document.querySelectorAll(".project-live-btn");

liveButtons.forEach(function(button) {

    const projectName = button.dataset.project;
    const project = projectsData[projectName];

    if (project && project.liveUrl) {
        button.href = project.liveUrl;
    }

});

const githubButtons = document.querySelectorAll(".project-github-btn");

// GitHub Buttons

githubButtons.forEach(function(button) {

    const projectName = button.dataset.project;
    const project = projectsData[projectName];

    if (project && project.githubUrl) {
        button.href = project.githubUrl;
    }

});

