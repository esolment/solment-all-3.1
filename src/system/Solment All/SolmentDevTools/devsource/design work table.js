// ©Solment Bros Corporation. All rights reserved.

setTimeout (() => {
    document.getElementById("contianerBreakerStarterDesktop-SolmentAll").innerHTML = "<link rel='stylesheet' href='SystemAll3/SysRoot96/-rd-desktop-sol-desV-2.0.css'>";
    document.getElementById("container-to-stoped-getstarted-stylesheets-installer").innerHTML = "";
    document.getElementById("container-to-stoped-StSeJt-Sytles-commonCss").innerHTML = "";
    document.getElementById("container-rd-d-e-conect-hotkeys").innerHTML = "<script src='SystemAll3/pg start/run.js'></script>";

    document.getElementById("taskbar-container").innerHTML = "<div id='taskbar-ani-start'></div>";
}, 100);
setTimeout (() => {
    document.getElementById("taskbar-container").innerHTML = "";
    document.getElementById("taskbar").style.display = "flex";
}, 1100);
var startMenuButton = document.getElementById("start-menu-taskbar-button-start");
startMenuButton.addEventListener("mousedown", function() {
  startMenuButton.style.transform = "scale(0.8)";
});
startMenuButton.addEventListener("mouseup", function() {
    startMenuButton.style.transform = "scale(1)";
});