"use strict";

document.addEventListener("DOMContentLoaded", () => {
  console.log("Page loaded, JavaScript is running!");

  // Add your JS code below here
  let currentPage = 1;

  const cryptoData = document.querySelector(".crypto-data");
  const nextBtn = document.querySelector(".next-btn");
  const backBtn = document.querySelector(".back-btn");

  /* Fetching and dispalying the data*/
  function fetchData(currentPage) {
    let apiUrl = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=${currentPage}&sparkline=false&locale=en`;

    fetch(`https://corsproxy.io/?url=${encodeURIComponent(apiUrl)}`)
      .then((response) => response.json())
      .then((data) => {
        cryptoData.innerHTML = "";

        data.forEach((e) => {
          cryptoData.innerHTML += `
            <tr>
              <td class="coin-col">
                <img src="${e.image}" alt="Coin Symbol"> 
                <div class="coin-txt">
                  <span><b>${e.symbol}</b></span>
                  <span>${e.name}</span>
                </div>
              </td>
              <td class="price-col">
                <span><b>${e.current_price.toFixed(2)}</b></span>
                <span>H: ${e.high_24h.toFixed(2)}</span>
                <span>L: ${e.low_24h.toFixed(2)}</span>
              </td>
              <td>
                <b>${Intl.NumberFormat("en-US").format(e.market_cap)}</b>
              </td>
            </tr>
          `;
        });
      })
      .catch((error) => console.error("Error fetching data:", error));
  }

  fetchData(currentPage);

  /* Remove/Add button disabled */
  function btnStatus() {
    if (currentPage <= 1) {
      backBtn.classList.add("disabled");
    } else {
      backBtn.classList.remove("disabled");
    }

    if (currentPage > 3) {
      nextBtn.classList.add("disabled");
    } else {
      nextBtn.classList.remove("disabled");
    }
  }

  /* Button click events */
  nextBtn.addEventListener("click", () => {
    currentPage++;
    fetchData(currentPage);

    btnStatus();
  });

  backBtn.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      fetchData(currentPage);

      btnStatus();
    }
  });
});
