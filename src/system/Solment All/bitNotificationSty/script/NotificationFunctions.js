function buttonCloseNotificationWelcomeToSolmentAll() {
    document.getElementById("notification-Welcome-To-Solment-All-container").innerHTML = "<div id='notification-Welcome-To-Solment-All-stop'><img src='SystemAll3/Solment All 3.1 Present.png' id='img-solment-all-in-notification-Welcome-To-Solment-All'></img><b id='text-solment-all-in-notification-Welcome-To-Solment-All'>Solment All</b><img onclick='buttonCloseNotificationWelcomeToSolmentAll()' src='System-log/close/@close-image-theme-light.png' id='img-close-in-notification-Welcome-To-Solment-All'></img><i id='text-point-point-point-in-notification-Welcome-To-Solment-All'>. . .</i><p id='text-Welcome-to-Solment-All-p-in-h2-in-notification-Welcome-to-Solment-All'>Welcome to Solment All</p><p id='text-description-Welcome-to-your-new-OS-Solment-All-three-and-continue-in-notification-Welcome-to-Solment-All'>Welcome to your new OS, Solment All 3, we have a lot of a<br>changes and the new features! So, let's get started!</p></div>";

    setTimeout(() => {
        document.getElementById("notification-Welcome-To-Solment-All-container").innerHTML = "";
    }, 700);
}