(() => {
  const books = [
    "The Midnight Archive by Eliza Hart - Fantasy",
    "Atomic Habits by James Clear - Self-Help",
    "The Silent Witness by Mira Rao - Mystery",
    "Deep Work by Cal Newport - Business",
    "Starlit Engines by Owen Vale - Science Fiction",
    "Letters From June by Amara West - Romance",
    "Paper Cities by Nisha Sen - Non-Fiction",
    "The Orchard Code by Leo Marr - Thriller",
    "Moonlight for Mina by Sara Bell - Children's Books",
    "The Glass Kingdom by Eliza Hart - Fantasy"
  ];

  const search = document.querySelector("#bookSearch");
  const suggestions = document.querySelector("#suggestions");

  document.querySelector(".book-search")?.addEventListener("submit", (event) => {
    event.preventDefault();
  });

  const filterBooks = (query) => {
    document.querySelectorAll("[data-book-scope] .book-card").forEach((card) => {
      const haystack = (card.dataset.title || card.textContent).toLowerCase();
      card.classList.toggle("hidden", query && !haystack.includes(query));
    });
  };

  const renderSuggestions = (query) => {
    if (!suggestions) return;
    suggestions.innerHTML = "";
    if (!query) {
      suggestions.style.display = "none";
      return;
    }
    const matches = books.filter((item) => item.toLowerCase().includes(query)).slice(0, 5);
    matches.forEach((match) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = match;
      button.addEventListener("click", () => {
        search.value = match.split(" by ")[0];
        suggestions.style.display = "none";
        filterBooks(search.value.toLowerCase());
      });
      suggestions.append(button);
    });
    suggestions.style.display = matches.length ? "block" : "none";
  };

  search?.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    filterBooks(query);
    renderSuggestions(query);
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".book-search") && suggestions) {
      suggestions.style.display = "none";
    }
  });

  const themeToggle = document.querySelector(".theme-toggle");
  const savedTheme = localStorage.getItem("chapter-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    if (themeToggle) themeToggle.textContent = "Light";
  }
  themeToggle?.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeToggle.textContent = isDark ? "Light" : "Dark";
    localStorage.setItem("chapter-theme", isDark ? "dark" : "light");
  });

  document.querySelectorAll(".wish").forEach((button) => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");
      button.textContent = button.classList.contains("active") ? "♥" : "♡";
    });
  });

  document.querySelectorAll(".add-cart").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".cart-count").forEach((count) => {
        count.textContent = String(Number(count.textContent || 0) + 1);
      });
      button.textContent = "Added";
      window.setTimeout(() => {
        button.textContent = "Add to Cart";
      }, 1100);
    });
  });

  const countdown = document.querySelector("[data-book-countdown]");
  if (countdown) {
    const deadline = new Date(Date.now() + 27 * 60 * 60 * 1000 + 34 * 60 * 1000 + 19 * 1000);
    const update = () => {
      const diff = Math.max(0, deadline - new Date());
      const hours = Math.floor(diff / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      countdown.querySelector("[data-hours]").textContent = String(hours).padStart(2, "0");
      countdown.querySelector("[data-minutes]").textContent = String(minutes).padStart(2, "0");
      countdown.querySelector("[data-seconds]").textContent = String(seconds).padStart(2, "0");
    };
    update();
    window.setInterval(update, 1000);
  }

  document.querySelector(".newsletter-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = event.currentTarget.querySelector("button");
    button.textContent = "Subscribed";
    event.currentTarget.reset();
    window.setTimeout(() => {
      button.textContent = "Subscribe";
    }, 1400);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.animate(
          [
            { opacity: 0, transform: "translateY(18px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          { duration: 420, easing: "ease-out", fill: "both" }
        );
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".book-card, .category-shelf article, .author-grid article, .review-grid article, .rec-grid article, .release-list article").forEach((item) => {
    observer.observe(item);
  });
})();
