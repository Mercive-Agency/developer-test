document.addEventListener('DOMContentLoaded', () => {
  console.log("Page loaded, JavaScript is running!");

  // Add your JS code below here
  const tableBody = document.querySelector('#crypto-table tbody');
  const backButton = document.getElementById('back-button');
  const nextButton = document.getElementById('next-button');

  let currentPage = 1;
  const totalPages = 10;

  function fetchCryptoData(page) {
    const apiUrl = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=${page}&sparkline=false&locale=en`;
    const proxyUrl = `https://corsproxy.io/?url=${encodeURIComponent(apiUrl)}`;
  
    fetch(proxyUrl)
      .then(response => response.json())
      .then(data => {
        renderTable(data);
        updateButtons();
      })
      .catch(error => {
        console.error("Fejl ved hentning af data:", error);
      });
  }
  
  function renderTable(data) {
    tableBody.innerHTML = '';
    data.forEach(coin => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td class="coin-cell">
          <img src="${coin.image}" alt="${coin.name}" width="24">
          <div class="coin-text">
            <span class="coin-symbol">${coin.symbol.toUpperCase()}</span>
            <span class="coin-name">${coin.name}</span>
          </div>
        </td>
        <td>
         <div class="price-container">
          <div class="price-main">${coin.current_price.toFixed(2)}</div>
          <div class="price-change">
            <span class="high">H: ${coin.high_24h?.toFixed(2)}</span>
            <span class="low">L: ${coin.low_24h?.toFixed(2)}</span>
          </div>
        </div>
        </td>
        <td>${coin.market_cap.toLocaleString()}</td>
      `;
      tableBody.appendChild(row);
    });
  }
  

  const updateButtons = () => {
    backButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === totalPages;
  };

  backButton.addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage--;
      updateButtons();        // <- flyttet her
      fetchCryptoData(currentPage);
    }
  });
  
  nextButton.addEventListener('click', () => {
    if (currentPage < totalPages) {
      currentPage++;
      updateButtons();        // <- flyttet her
      fetchCryptoData(currentPage);
    }
  });
  

  fetchCryptoData(currentPage);
});
