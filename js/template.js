
      // template loading //
  document.addEventListener("DOMContentLoaded", () => {
    function loadHTML(file, elementId) {
      fetch(file)
        .then(res => res.text())
        .then(html => {
          const el = document.getElementById(elementId);
          if (el) el.innerHTML = html;
        })
        .catch(err => console.error(`Error loading ${file}`, err));
    }

    loadHTML('navbar.html', 'navbar');
    loadHTML('footer.html', 'footer');
    loadHTML('navigation.html', 'navigation-image');
  });