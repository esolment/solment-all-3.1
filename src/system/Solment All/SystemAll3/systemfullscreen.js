function launchFullScreen() {
  const element = document.documentElement;
  if (element.requestFullscreen) {
      element.requestFullscreen();
  } else if (element.mozRequestFullScreen) { // Для Firefox
      element.mozRequestFullScreen();
  } else if (element.webkitRequestFullscreen) { // Для Chrome, Safari, Opera, Vivaldi
      element.webkitRequestFullscreen();
  } else if (element.msRequestFullscreen) { // Для IE/Edge
      element.msRequestFullscreen();
  }
}

setTimeout(launchFullScreen, 1000);
setTimeout(launchFullScreen, 2000);