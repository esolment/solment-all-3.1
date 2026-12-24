function launchFullScreen099888282000089() {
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