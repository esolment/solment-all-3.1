let cmdInstallOpenPosition = 1; // if start position is 1 programm close.
document.addEventListener('keydown', function(cmdStartStSeJtProgram) {
    if (cmdStartStSeJtProgram.shiftKey && cmdStartStSeJtProgram.code == 'F10') {
        setTimeout(() => {
            if (cmdInstallOpenPosition === 2) {

            } else {
                cmdInstallOpenPosition = 2;
                document.getElementById("containerStarter-cmd-SolmentAll").innerHTML = "<link rel='stylesheet' href='StSeJt/Starter-Breaker/cmd-startPosition.css'>";
                document.getElementById("cmd-SolmentAll").setAttribute("class", "cmd-SolmentAll-startPosition");
            }
        }, 500);
    }
});



function closeCmd() {
    document.getElementById("containerStarter-cmd-SolmentAll").innerHTML = "<link rel='stylesheet' href='SystemAll3/SisAsa/cmdS - 12.10.2023/Starter-Breaker/cmd-stopPosition.css'>";
    document.getElementById("cmd-SolmentAll").setAttribute("class", "cmd-SolmentAll-stopPosition");

    document.getElementById("cmdConsole").innerHTML = "Solment Bros Solment All [Version 3.2.36827.1429]<br>(c) Solment Bros Corporation. All rights reserved.<br><br>A:\\\Solment All\\\SystemAll3>";
    cmdInstallOpenPosition = 1;
    captureScreen(); 
}

function fullscreenCmd() {
    document.getElementById("cmd-SolmentAll").style.width = "100%";
    document.getElementById("cmd-SolmentAll").style.height = "100%";
    document.getElementById("cmd-SolmentAll").style.top = "0";
    document.getElementById("cmd-SolmentAll").style.left = "0";
    document.getElementById("cmd-SolmentAllheader-fullscreen-SolmentAll-container-to-false").innerHTML = "<div id='cmd-SolmentAllheader-fullscreen-SolmentAll' onclick='fullscreenFalseCmd()'><img src='sources/icosLogs/fullscreen/@fullscreen-image-theme-dark.png' id='cmd-SolmentAllheader-fullscreen-image-SolmentAll' onclick='fullscreenFalseCmd()'></div>";
}
function fullscreenFalseCmd() {
    document.getElementById("cmd-SolmentAll").style.width = "1181px";
    document.getElementById("cmd-SolmentAll").style.height = "650px";
    document.getElementById("cmd-SolmentAllheader-fullscreen-SolmentAll-container-to-false").innerHTML = "<div id='cmd-SolmentAllheader-fullscreen-SolmentAll' onclick='fullscreenCmd()'><img src='sources/icosLogs/fullscreen/@fullscreen-image-theme-dark.png' id='cmd-SolmentAllheader-fullscreen-image-SolmentAll' onclick='fullscreenCmd()'></div>";
}