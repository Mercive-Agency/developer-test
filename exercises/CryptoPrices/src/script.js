document.addEventListener('DOMContentLoaded', () => {
  console.log("Page loaded, JavaScript is running!");

  // Add your JS code below here

  let currentPage = 1;

  const backButton = document.querySelector('#back-btn');
  const nextButton = document.querySelector('#next-btn');

  function fetchCoins(page) {

    document.querySelector('#coin-tbody').innerHTML = '';

    fetch(`https://corsproxy.io/?url=https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=${page}&sparkline=false&locale=en`)
      .then(response => response.json())
      .then(data => {
        const coinTable = document.createDocumentFragment();
        const template = document.querySelector('#table-body');

        
        data.forEach(coin => {
          const row = template.content.cloneNode(true);
          
          row.querySelector('.coin-img').src = coin.image;
          row.querySelector('.coin-img').alt = coin.name || 'Coin icon';
          
          row.querySelector('.coin-title').innerText = coin.name;
          row.querySelector('.coin-symbol').innerText = coin.symbol.toUpperCase();

          row.querySelector('.coin-price').innerText = `${coin.current_price.toLocaleString()}`;
          row.querySelector('.coin-high').innerText = `H: ${coin.high_24h.toLocaleString()}`;
          row.querySelector('.coin-low').innerText = `L: ${coin.low_24h.toLocaleString()}`;

          row.querySelector('.coin-market-cap').innerText = `${coin.market_cap.toLocaleString()}`;
          
          coinTable.appendChild(row);
        });
        
        document.querySelector('#coin-tbody').appendChild(coinTable);
        
        updateButtons();
      })
  }

  function updateButtons() {
    if (currentPage === 1) {
      backButton.classList.add('hidden');
    } else {
      backButton.classList.remove('hidden');
    }
  }

  backButton.addEventListener('click', (event) => {
    event.preventDefault();
    if (currentPage > 1) {
      currentPage--;
      fetchCoins(currentPage);
    }
  });

  nextButton.addEventListener('click', (event) => {
    event.preventDefault();
    currentPage++;
    fetchCoins(currentPage);
  });

  fetchCoins(currentPage);

});