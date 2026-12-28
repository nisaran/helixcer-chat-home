(function () {
  fetch("/index.html")
    .then(function (response) {
      if (!response.ok) throw new Error("Homepage could not be loaded.");
      return response.text();
    })
    .then(function (html) {
      document.open();
      document.write(html);
      document.close();
    })
    .catch(function () {
      location.replace("/");
    });
})();
