// Navigation for future dynamic updates
console.log("Tools Hub is ready to go!");

// Functionality like search or dynamic elements can be added here later.
// document.addEventListener("DOMContentLoaded", function () {
//     let page = window.location.pathname.split("/").pop(); // Get current page filename
//     let headerTitle = document.getElementById("header-title");
//     let headerSubtitle = document.getElementById("header-subtitle");

//     if (!headerTitle || !headerSubtitle) {
//         console.error("Error: Header elements not found.");
//         return;
//     }

//     // Change header content based on the page
//     if (page === "calculators.html") {
//         headerTitle.textContent = "Calculators";
//         headerSubtitle.textContent = "Explore a variety of calculators to suit your needs.";
//     } else if (page === "financial-tools.html") {
//         headerTitle.textContent = "Financial Tools";
//         headerSubtitle.textContent = "Manage your finances with essential tools.";
//     }
// });

// document.addEventListener("DOMContentLoaded", function () {
//     let page = window.location.href.split("/").pop(); // Get actual filename from URL
//     let headerTitle = document.getElementById("header-title");
//     let headerSubtitle = document.getElementById("header-subtitle");

//     if (!headerTitle || !headerSubtitle) {
//         console.error("Error: Header elements not found.");
//         return;
//     }

//     console.log("Current Page Detected:", page); // Debugging output in console

//     // Change header content based on the detected page
//     if (page.includes("calculators.html")) {
//         headerTitle.textContent = "Calculators";
//         headerSubtitle.textContent = "Explore a variety of calculators to suit your needs.";
//     } else if (page.includes("financial-tools.html")) {
//         headerTitle.textContent = "Financial Tools";
//         headerSubtitle.textContent = "Manage your finances with essential tools.";
//     }
// });

// fetch('/assets/includes/header.html')
//     .then(response => response.text())
//     .then(html => {
//         document.getElementById('header-container').innerHTML = html;  
//         updateDynamicHeader(); // Call function AFTER header loads
//     });

// function updateDynamicHeader() {
//     let headerTitle = document.getElementById("header-title");
//     let headerSubtitle = document.getElementById("header-subtitle");

//     console.log("Checking header elements:", document.getElementById("header-title"));
//     console.log("Checking header elements:", document.getElementById("header-subtitle"));


//     if (!headerTitle || !headerSubtitle) {
//         console.error("Error: Header elements not found.");
//         return;
//     }

//     let page = window.location.pathname.split("/").pop();

//     if (page.includes("calculators.html")) {
//         headerTitle.textContent = "Calculators";
//         headerSubtitle.textContent = "Explore a variety of calculators to suit your needs.";
//     } else if (page.includes("financial-tools.html")) {
//         headerTitle.textContent = "Financial Tools";
//         headerSubtitle.textContent = "Manage your finances with essential tools.";
//     }
// }

// document.addEventListener("DOMContentLoaded", function () {
//     let page = window.location.pathname.split("/").pop(); // Get current page filename
//     let headerTitle = document.getElementById("header-title");
//     let headerSubtitle = document.getElementById("header-subtitle");

//     if (!headerTitle || !headerSubtitle) {
//         console.error("Error: Header elements not found.");
//         return;
//     }

//     console.log("Current Page Detected:", page); // Debugging

//     // Page-specific header updates
//     const pageHeaders = {
//         "index.html": { title: "Welcome to Toolify", subtitle: "Your destination for free, easy-to-use utilities." },
//         "calculators.html": { title: "Calculators", subtitle: "Explore a variety of calculators to suit your needs." },
//         "financial-tools.html": { title: "Financial Tools", subtitle: "Manage your finances with essential tools." },
//         "date-tools.html": { title: "Date Tools", subtitle: "Find tools to simplify time management." },
//         "converters.html": { title: "Converters", subtitle: "Easily convert units with precision." },
//         "health-tools.html": { title: "Health Tools", subtitle: "Stay on top of your health with useful calculators." },
//         "contact.html": { title: "Contact Us", subtitle: "Get in touch for support or feedback." },
//         "fat.html": { title: "Fat Calculator", subtitle: "Analyze your body fat percentage effectively." },
//         "privacy-policy.html": { title: "Privacy Policy", subtitle: "Understand how your data is protected." },
//         "terms-of-service.html": { title: "Terms of Service", subtitle: "Learn about our platform's policies." }
//     };

//     // Apply new title and subtitle based on detected page
//     if (pageHeaders[page]) {
//         headerTitle.textContent = pageHeaders[page].title;
//         headerSubtitle.textContent = pageHeaders[page].subtitle;
//     }
// });

fetch('/assets/includes/header.html')
    .then(response => response.text())
    .then(html => {
        document.getElementById('header-container').innerHTML = html;  
        updateDynamicHeader(); // Call function AFTER header loads
    });

function updateDynamicHeader() {
    let headerTitle = document.getElementById("header-title");
    let headerSubtitle = document.getElementById("header-subtitle");

    console.log("Checking header elements:", headerTitle, headerSubtitle);

    if (!headerTitle || !headerSubtitle) {
        console.error("Error: Header elements not found.");
        return;
    }

    let page = window.location.pathname.split("/").pop(); // Extracts current page name

    // Define dynamic header content based on the page
    const pageHeaders = {
        "index.html": { title: "Welcome to Toolify", subtitle: "Your destination for free, easy-to-use utilities." },
        "calculators.html": { title: "Calculators", subtitle: "Explore a variety of calculators to suit your needs." },
        "financial-tools.html": { title: "Financial Tools", subtitle: "Manage your finances with essential tools." },
        "date-tools.html": { title: "Date Tools", subtitle: "Find tools to simplify time management." },
        "converters.html": { title: "Converters", subtitle: "Easily convert units with precision." },
        "health-tools.html": { title: "Health Tools", subtitle: "Stay on top of your health with useful calculators." },
        "contact.html": { title: "Contact Us", subtitle: "Get in touch for support or feedback." },
        "faq.html": { title: "Frequently Asked Questions", subtitle: "" },
        "privacy-policy.html": { title: "Privacy Policy", subtitle: "Effective Date: April 14, 2025" },
        "terms-of-service.html": { title: "Terms of Service", subtitle: "Effective Date: April 14, 2025" },
        "about-us.html": { title:"About Us", subtitle: "Bringing all your essential tools together in one place."}
    };

    // Apply the dynamic header updates if a match is found
    if (pageHeaders[page]) {
        headerTitle.textContent = pageHeaders[page].title;
        headerSubtitle.textContent = pageHeaders[page].subtitle;
    }
}

