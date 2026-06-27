const svodScript = document.createElement("script");
svodScript.src = "/assets/js/svod-data.js";
document.head.appendChild(svodScript);

fetch("/header.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("header").innerHTML = data;
    setActiveLink();
  });

function setActiveLink() {
  const path = window.location.pathname;

  let section = "home";

  if (path.startsWith("/test")) section = "test";
  else if (path.startsWith("/dictionary")) section = "dictionary";
  else if (path.startsWith("/svod")) section = "svod";
  else if (path.startsWith("/articles")) section = "articles";

  const activeLink = document.querySelector(`[data-link="${section}"]`);
  if (activeLink) activeLink.classList.add("active");
}

// Load dictionary sidebar if placeholder exists
if (document.getElementById("sidebar")) {
  fetch("/dictionary/sidebar.html")
    .then(response => response.text())
    .then(data => {
      document.getElementById("sidebar").innerHTML = data;
      highlightSidebar();
    });
}

if (document.getElementById("svod-sidebar")) {

  svodScript.onload = () => {

    let html = '<aside class="sidebar"><nav>';

    for (const key in svodStructure) {

      const section = svodStructure[key];

      html += `
        <div class="svod-section">

          <button class="svod-part">
             <span class="arrow">▸</span>
             ${section.title}
          </button>

          <ul class="svod-chapters">
      `;

      section.chapters.forEach(chapter => {
        html += `
          <li>
            <a href="${chapter.url}">
              ${chapter.title}
            </a>
          </li>
        `;
      });

      html += `
          </ul>

        </div>
      `;
    }

    html += '</nav></aside>';

    document.getElementById("svod-sidebar").innerHTML = html;

    setupSvodCollapsibles();

    highlightSidebar();
  };
}

function setupSvodCollapsibles() {

  const parts = document.querySelectorAll(".svod-part");

  parts.forEach(part => {

    part.addEventListener("click", () => {

      const chapters = part.nextElementSibling;
      const arrow = part.querySelector(".arrow");

      chapters.classList.toggle("open");

      if (chapters.classList.contains("open")) {
        arrow.textContent = "▾";
      } else {
        arrow.textContent = "▸";
      }
    });
  });
}

function highlightSidebar() {
  const links = document.querySelectorAll(".sidebar a");
  const current = window.location.pathname;

  links.forEach(link => {
    if (link.getAttribute("href") === current) {
      link.classList.add("active");

      const chapters = link.closest(".svod-chapters");
      if (chapters) {
        chapters.classList.add("open");

        const part = chapters.previousElementSibling;
        const arrow = part?.querySelector(".arrow");
        if (arrow) arrow.textContent = "▾";
      }
    }
  });
}
