// Website load hone par message
window.addEventListener("load", function () {
    console.log("Welcome to Tulja Bhavani Mandir Website!");
});

// Menu links smooth scrolling
document.querySelectorAll("nav a").forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Menu clicked: " + link.textContent);
    });
});