// ===== LE DRAMA BOX — Public Domain Catalog =====

const dramas = [
  {
    title: "Night of the Living Dead",
    year: "1968",
    runtime: "96 min",
    tags: ["Horror", "Drama"],
    emoji: "🧟",
    desc: "A group barricades themselves in a farmhouse as the dead rise. Landmark public domain horror.",
    link: "https://archive.org/details/Night.Of.The.Living.Dead_1080p",
    type: "film"
  },
  {
    title: "Sita Sings the Blues",
    year: "2008",
    runtime: "82 min",
    tags: ["Animation", "Drama"],
    emoji: "🎵",
    desc: "Nina Paley's animated retelling of the Ramayana. Dedicated to the public domain (CC0).",
    link: "https://archive.org/details/Sita_Sings_the_Blues",
    type: "film"
  },
  {
    title: "Nosferatu",
    year: "1922",
    runtime: "94 min",
    tags: ["Horror", "Silent"],
    emoji: "🧛",
    desc: "F.W. Murnau's unauthorized Dracula adaptation. Silent-era masterpiece, fully public domain.",
    link: "https://archive.org/details/Nosferatu_1922",
    type: "film"
  },
  {
    title: "Metropolis",
    year: "1927",
    runtime: "153 min",
    tags: ["Sci-Fi", "Silent", "Drama"],
    emoji: "🏙️",
    desc: "Fritz Lang's visionary science-fiction epic about class, technology, and rebellion.",
    link: "https://archive.org/details/Metropolis1927RestoredVersion",
    type: "film"
  },
  {
    title: "The Phantom of the Opera",
    year: "1925",
    runtime: "93 min",
    tags: ["Horror", "Drama", "Silent"],
    emoji: "🎭",
    desc: "Lon Chaney's iconic performance in the classic Universal silent horror.",
    link: "https://archive.org/details/ThePhantomOfTheOpera1925",
    type: "film"
  },
  {
    title: "Carnival of Souls",
    year: "1962",
    runtime: "78 min",
    tags: ["Horror", "Drama"],
    emoji: "👻",
    desc: "A church organist is haunted after a car accident. Atmospheric independent classic.",
    link: "https://archive.org/details/CarnivalofSouls",
    type: "film"
  },
  {
    title: "The Stranger",
    year: "1946",
    runtime: "94 min",
    tags: ["Drama", "Thriller"],
    emoji: "🕵️",
    desc: "Orson Welles directs and stars as a Nazi war criminal hiding in a small town.",
    link: "https://archive.org/details/TheStranger1946",
    type: "film"
  },
  {
    title: "House on Haunted Hill",
    year: "1959",
    runtime: "75 min",
    tags: ["Horror"],
    emoji: "🏚️",
    desc: "Vincent Price offers $10,000 to anyone who can survive a night in a haunted house.",
    link: "https://archive.org/details/HouseOnHauntedHill",
    type: "film"
  },
  {
    title: "The Cabinet of Dr. Caligari",
    year: "1920",
    runtime: "67 min",
    tags: ["Horror", "Silent", "Drama"],
    emoji: "🎪",
    desc: "German Expressionist landmark. A hypnotist uses a somnambulist to commit murders.",
    link: "https://archive.org/details/TheCabinetOfDr.Caligari",
    type: "film"
  },
  {
    title: "White Zombie",
    year: "1932",
    runtime: "67 min",
    tags: ["Horror"],
    emoji: "🧟‍♂️",
    desc: "Bela Lugosi stars in the first feature-length zombie film. Voodoo and the living dead.",
    link: "https://archive.org/details/WhiteZombie",
    type: "film"
  },
  {
    title: "Detour",
    year: "1945",
    runtime: "68 min",
    tags: ["Drama", "Thriller"],
    emoji: "🚗",
    desc: "Ultra-low-budget film noir classic. Fate, bad luck, and one very wrong turn.",
    link: "https://archive.org/details/Detour_1945",
    type: "film"
  },
  {
    title: "The Little Shop of Horrors",
    year: "1960",
    runtime: "72 min",
    tags: ["Horror", "Comedy"],
    emoji: "🌱",
    desc: "Roger Corman's cult classic about a man-eating plant. Shot in two days.",
    link: "https://archive.org/details/TheLittleShopOfHorrors",
    type: "film"
  },
  {
    title: "The Brain That Wouldn't Die",
    year: "1962",
    runtime: "82 min",
    tags: ["Horror", "Sci-Fi"],
    emoji: "🧠",
    desc: "A surgeon keeps his fiancée's severed head alive while searching for a new body.",
    link: "https://archive.org/details/TheBrainThatWouldntDie",
    type: "film"
  },
  {
    title: "Dementia 13",
    year: "1963",
    runtime: "75 min",
    tags: ["Horror", "Thriller"],
    emoji: "🪓",
    desc: "Francis Ford Coppola's debut feature. A family is stalked by an axe murderer.",
    link: "https://archive.org/details/Dementia13",
    type: "film"
  },
  {
    title: "Battleship Potemkin",
    year: "1925",
    runtime: "75 min",
    tags: ["Drama", "Silent"],
    emoji: "⚓",
    desc: "Sergei Eisenstein's revolutionary silent classic about a naval mutiny.",
    link: "https://archive.org/details/BattleshipPotemkin",
    type: "film"
  },
  {
    title: "The Golem",
    year: "1920",
    runtime: "91 min",
    tags: ["Horror", "Silent", "Fantasy"],
    emoji: "🗿",
    desc: "German silent about a clay giant brought to life to protect a Jewish community.",
    link: "https://archive.org/details/TheGolem1920",
    type: "film"
  }
];

const seriesList = [
  {
    title: "One Step Beyond",
    year: "1959–1961",
    episodes: "97 eps",
    tags: ["Anthology", "Drama", "Horror"],
    emoji: "👁️",
    desc: "John Newland guides you into true stories of the supernatural. Many episodes public domain.",
    link: "https://archive.org/details/one-step-beyond-collection",
    type: "series"
  },
  {
    title: "Tales of Tomorrow",
    year: "1951–1953",
    episodes: "85 eps",
    tags: ["Anthology", "Sci-Fi"],
    emoji: "📡",
    desc: "Live sci-fi anthology series. Early television experiments with the future.",
    link: "https://archive.org/details/TalesOfTomorrow",
    type: "series"
  },
  {
    title: "The Veil",
    year: "1958",
    episodes: "11 eps",
    tags: ["Anthology", "Horror"],
    emoji: "🌑",
    desc: "Boris Karloff hosts this short-lived supernatural anthology series.",
    link: "https://archive.org/search?query=The+Veil+Karloff",
    type: "series"
  },
  {
    title: "Medic",
    year: "1954–1956",
    episodes: "59 eps",
    tags: ["Drama", "Anthology"],
    emoji: "🏥",
    desc: "Medical drama anthology that paved the way for later hospital shows.",
    link: "https://archive.org/search?query=Medic+1954",
    type: "series"
  }
];

function createCard(item) {
  const card = document.createElement("article");
  card.className = "drama-card";
  card.dataset.tags = item.tags.join(" ").toLowerCase();
  card.dataset.title = item.title.toLowerCase();

  const tagsHtml = item.tags.map(t => `<span class="drama-tag">${t}</span>`).join("");

  card.innerHTML = `
    <div class="drama-poster">
      <span class="pd-tag">PUBLIC DOMAIN</span>
      <span>${item.emoji}</span>
    </div>
    <div class="drama-info">
      <h3>${item.title}</h3>
      <div class="drama-meta">
        <span>${item.year}</span>
        <span>•</span>
        <span>${item.runtime || item.episodes}</span>
      </div>
      <div>${tagsHtml}</div>
      <p class="drama-desc">${item.desc}</p>
      <button class="watch-btn" data-link="${item.link}" data-title="${item.title}" data-desc="${item.desc}">
        ▶ Watch Free
      </button>
    </div>
  `;
  return card;
}

const dramaGrid = document.getElementById("dramaGrid");
const seriesGrid = document.getElementById("seriesGrid");

dramas.forEach(d => dramaGrid.appendChild(createCard(d)));
seriesList.forEach(s => seriesGrid.appendChild(createCard(s)));

const modal = document.getElementById("playerModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalWatch = document.getElementById("modalWatch");
const modalClose = document.getElementById("modalClose");
const modalCloseBtn = document.getElementById("modalCloseBtn");

function openModal(title, desc, link) {
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  modalWatch.href = link;
  modal.classList.add("open");
}

function closeModal() {
  modal.classList.remove("open");
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".watch-btn");
  if (btn) {
    openModal(btn.dataset.title, btn.dataset.desc, btn.dataset.link);
  }
});

modalClose.addEventListener("click", closeModal);
modalCloseBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

mobileMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => mobileMenu.classList.remove("open"));
});

const searchInput = document.getElementById("searchInput");
const chips = document.querySelectorAll(".chip");
let currentFilter = "all";

function applyFilters() {
  const query = searchInput.value.toLowerCase().trim();
  const cards = document.querySelectorAll(".drama-card");

  cards.forEach(card => {
    const title = card.dataset.title || "";
    const tags = card.dataset.tags || "";
    const matchesSearch = !query || title.includes(query) || tags.includes(query);
    const matchesFilter = currentFilter === "all" || tags.includes(currentFilter.toLowerCase());
    card.style.display = matchesSearch && matchesFilter ? "" : "none";
  });
}

searchInput.addEventListener("input", applyFilters);

chips.forEach(chip => {
  chip.addEventListener("click", () => {
    chips.forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    currentFilter = chip.dataset.filter;
    applyFilters();
  });
});

document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    const cat = card.dataset.cat;
    chips.forEach(c => {
      c.classList.toggle("active", c.dataset.filter === cat);
    });
    currentFilter = cat;
    applyFilters();
    document.getElementById("featured").scrollIntoView({ behavior: "smooth" });
  });
});
