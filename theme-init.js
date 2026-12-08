(function () {
  var t = localStorage.getItem("ji_theme");
  if (t === "dark" || t === "light") {
    document.documentElement.dataset.theme = t;
  }
})();
