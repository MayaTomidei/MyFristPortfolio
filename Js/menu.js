// MENU HAMBURGUESA
function toggleMenu() {
    const menu = document.getElementById("menu");

    if (menu.style.display === "flex") {
        menu.style.display = "none";
    } else {
        menu.style.display = "flex";
    }
}

// ABOUT ME
function openAbout() {
    document.getElementById("about").style.display = "flex";
}

function closeAbout() {
    document.getElementById("about").style.display = "none";
}

// CONTACT MESSAGE POPUP
function sendMessage(event) {
    event.preventDefault(); // no recargar página
    document.getElementById("messageBox").style.display = "flex";
}

function closeMessage() {
    document.getElementById("messageBox").style.display = "none";
}