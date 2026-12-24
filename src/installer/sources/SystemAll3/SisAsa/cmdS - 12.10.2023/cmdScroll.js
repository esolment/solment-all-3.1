var cmdScrollTimer;
var cmdScrollIsPaused = false;

document.getElementById('cmdConsole').addEventListener('wheel', function() {
    cmdScrollIsPaused = true;
    clearTimeout(cmdScrollTimer);
    cmdScrollTimer = setTimeout(function() {
        cmdScrollIsPaused = false;
    }, 1000);
});

setInterval(function() {
    if (!cmdScrollIsPaused) {
        window.scrollTo(0, document.body.scrollHeight);
    }
}, 500);
