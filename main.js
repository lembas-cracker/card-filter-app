const TAG_COLORS = {
  Marketing: "rgba(3, 206, 164, 1)",
  Management: "rgba(90, 135, 252, 1)",
  "HR & Recruiting": "rgba(248, 152, 40, 1)",
  Design: "rgba(245, 47, 110, 1)",
  Development: "rgba(119, 114, 241, 1)",
};

const CARDS_PER_PAGE = 9;
let currentLoadedPages = 1;
let currentTag = "All";
let currentSearchTerm = "";

const updateVisibleCards = () => {
  const allCards = [...document.querySelectorAll(".card")];

  const filteredCards = allCards
    .filter(
      (card) => card.querySelector(".card__badge").getAttribute("data-tag") === currentTag || currentTag === "All"
    )
    .filter((card) =>
      card.querySelector(".card__title").innerText.toLowerCase().includes(currentSearchTerm.toLowerCase())
    );

  const listToShow = filteredCards.slice(0, CARDS_PER_PAGE * currentLoadedPages);

  allCards.forEach((card) => {
    if (listToShow.includes(card)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });

  if (filteredCards.length > CARDS_PER_PAGE * currentLoadedPages) {
    document.querySelector(".load-more").style.display = "";
  } else {
    document.querySelector(".load-more").style.display = "none";
  }
};

document.addEventListener("DOMContentLoaded", () => {
  for (const card of window.cardList) {
    const templateHtml = document.querySelector("#card").innerHTML;

    const filledOutHtml = templateHtml
      .replaceAll("{tag}", card.tag)
      .replaceAll("{tagColor}", TAG_COLORS[card.tag])
      .replaceAll("{title}", card.title)
      .replaceAll("{price}", card.price)
      .replaceAll("{imageUrl}", card.imageUrl)
      .replaceAll("{author}", card.author);

    const cardElement = document.createElement("div");
    cardElement.classList.add("card");
    cardElement.innerHTML = filledOutHtml;

    document.querySelector(".card-list").appendChild(cardElement);
    updateVisibleCards();
  }

  document.querySelector(".filter-nav__input").addEventListener("input", (event) => {
    currentSearchTerm = event.target.value;
    currentLoadedPages = 1;
    updateVisibleCards();
  });

  // filtering + adding card counts to filter buttons

  const tagCounts = window.cardList.reduce((acc, card) => {
    acc[card.tag] = (acc[card.tag] || 0) + 1;
    acc["All"] = (acc["All"] || 0) + 1;
    return acc;
  }, {});

  document.querySelectorAll(".filter-nav__button").forEach((button) => {
    const tag = button.firstChild.textContent.trim();
    const count = tagCounts[tag] || 0;
    const countSpan = button.querySelector(".filter-nav__count");
    if (countSpan) {
      countSpan.innerText = count;
    }
  });

  document.body.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-nav__button");
    if (!button) return;

    document.querySelectorAll(".filter-nav__button").forEach((b) => b.classList.remove("filter-nav__button--active"));
    button.classList.add("filter-nav__button--active");

    const newTag = button.getAttribute("data-tag");
    if (newTag !== currentTag) {
      currentTag = newTag;
      currentLoadedPages = 1;
      updateVisibleCards();
    }
  });

  document.querySelector(".load-more__button").addEventListener("click", () => {
    currentLoadedPages += 1;
    updateVisibleCards();
  });
});
