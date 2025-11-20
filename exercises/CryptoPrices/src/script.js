document.addEventListener('DOMContentLoaded', () => {
  const BASE_URL = "https://api.coingecko.com/api/v3/coins/markets";
  const CORS = "https://corsproxy.io/?";
  const PER_PAGE = 10;

  let page = 1;

  const tableBody = document.getElementById("tableBody");
  const template = document.getElementById("cryptoTemplate");
  const backBtn = document.getElementById("back");
  const nextBtn = document.getElementById("next");

  function buildUrl(pageNum) {
    return (
      CORS +
      `${BASE_URL}?vs_currency=usd&order=market_cap_desc&per_page=${PER_PAGE}&page=${pageNum}&sparkline=false&locale=en`
    );
  }

  function formatPrice(num) {
    return Number(num).toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });
  }

  function formatNumber(num) {
    return Number(num).toLocaleString("en-US");
  }

  async function loadPage(pageNum) {
    tableBody.innerText = "Loading...";

    try {
      const res = await fetch(buildUrl(pageNum));
      const data = await res.json();

      tableBody.innerText = "";

      data.forEach((coin) => {
        const row = template.content.cloneNode(true);

        row.querySelector(".coin-img").src = coin.image;
        row.querySelector(".coin-img").alt = coin.name + " logo";

        row.querySelector(".coin-symbol").innerText = coin.symbol.toUpperCase();
        row.querySelector(".coin-name").innerText = coin.name;

        row.querySelector(".current-price").innerText = formatPrice(coin.current_price);
        row.querySelector(".price-high").innerText = "H: " + formatPrice(coin.high_24h);
        row.querySelector(".price-low").innerText = "L: " + formatPrice(coin.low_24h);

        row.querySelector(".market-cap").innerText = formatNumber(coin.market_cap);

        tableBody.appendChild(row);
      });


      backBtn.disabled = pageNum === 1;
      nextBtn.disabled = data.length < PER_PAGE;

    } catch (error) {
      tableBody.innerText = "Error loading data.";
    }
  }


  backBtn.addEventListener("click", () => {
    if (page > 1) {
      page--;
      loadPage(page);
    }
  });

  nextBtn.addEventListener("click", () => {
    page++;
    loadPage(page);
  });


  loadPage(page);
});
