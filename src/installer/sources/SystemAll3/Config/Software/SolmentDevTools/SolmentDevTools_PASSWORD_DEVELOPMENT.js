/*
document.getElementById("SolmentDevTools_password_input_development").addEventListener('keydown', function(event) {
    if (event.code == 'Enter') {
      alert('Отменить!')
    }
  });

function SolmentDevToolsPassword_P_INPUT() {
    let SolmentDevToolsPassword_ROOT_P = document.getElementById("SolmentDevTools_password_input_development").value;
    let SolmentDevToolsPassword_ROOT_PASSWORD = "82902394"; // Do not spread!
    if (SolmentDevToolsPassword_ROOT_P == SolmentDevToolsPassword_ROOT_PASSWORD) {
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
    } else {

    }
} */

function SolmentDevToolsHandleCommandSubmission() {
    // Read the command from the input field
    let SolmentDevToolsPassword_ROOT_PASSWORD = "8290239"; // Do not spread!
    var SolmentDevToolsCommand = readFromSolmentDevTools();

    // Clear the input field
    clearInputFieldSolmentDevTools();

    // Execute the command
    if (SolmentDevToolsCommand === SolmentDevToolsPassword_ROOT_PASSWORD) {
        // start cmd.nie
        document.getElementById("containerStarter-cmd-SolmentAll").innerHTML = "<link rel='stylesheet' href='SystemAll3/SisAsa/cmdS - 12.10.2023/Starter-Breaker/cmd-startPosition.css'>";
        document.getElementById("cmd-SolmentAll").setAttribute("class", "cmd-SolmentAll-startPosition");

        // stop SolmentDevTools.nie
        document.getElementById("containerStarter-SolmentDevTools-SolmentAll").innerHTML = " <link rel='stylesheet' href='SystemAll3/SisAsa/SolmentDevToolsS - 13.10.2023/Starter-Breaker/SolmentDevTools-stopPosition.css'>";
        document.getElementById("SolmentDevTools-SolmentAll").setAttribute("class", "SolmentDevTools-SolmentAll-stopPosition");
    } else {
        writeOnSolmentDevTools("Unknown command: " + SolmentDevToolsCommand);
    }
}