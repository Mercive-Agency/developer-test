document.addEventListener('DOMContentLoaded', () => {
  console.log("Page loaded, JavaScript is running!");

  // Add your JS code below here
  const perPage = 10;
  let page = 1;

  const coinRows = document.getElementById("coinRows");
  const backBtn = document.getElementById("backBtn");
  const nextBtn = document.getElementById("nextBtn");

  ////////////////////////////////////////////
  async function fetchData() {
    const url = await fetch(`https://corsproxy.io/https://api.coingecko.com/api/v3/coins/markets` + `?vs_currency=usd&order=market_cap_desc&per_page=${perPage}&page=${page}` + `&sparkline=false&locale=en`);
    const data = await url.json();

    renderTable(data);
    updatedButtons(data);
  };


  ////////////////////////////////////////////
  function renderTable(data) {
    coinRows.innerHTML = data.map((c) => `
        <tr>
          <td class="row">
            <img src="${c.image}" alt="${c.name}">
            <div class="coins">
              <strong>${c.symbol.toUpperCase()}</strong>
              <p>${c.name}</p>
            </div>
          </td>

          <td class="price">
              <strong>${c.current_price.toLocaleString()}</strong>
              <span class="right">
                  <span class="high">H: ${c.high_24h.toLocaleString()}</span><span class="low">L: ${c.low_24h.toLocaleString()}</span>
              </span>
          </td>

          <td>
            <strong>
              ${c.market_cap.toLocaleString()}
            </strong>
          </td>
        </tr>
      `).join("");
  };

  ////////////////////////////////////////////
  function updatedButtons(data) {
    backBtn.style.display = page > 1 ? "inline-block" : "none";
    nextBtn.style.display = data.length === perPage ? "inline-block" : "none";
  };

  ////////////////////////////////////////////
  backBtn.addEventListener("click", () => {
    page--;
    fetchData();
  });

  ////////////////////////////////////////////
  nextBtn.addEventListener("click", () => {
    page++;
    fetchData();
  });

  fetchData();
});