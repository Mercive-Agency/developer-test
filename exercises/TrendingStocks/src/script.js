document.addEventListener("DOMContentLoaded", () => {
  console.log("Page loaded, JavaScript is running!");

  // Add your JS code below here
  topStockSymbols = [];

  async function trendingStocks() {
    let apiUrl1 = "https://api.frontendexpert.io/api/fe/stock-symbols";
    let apiUrl2 = "https://api.frontendexpert.io/api/fe/stock-prices";
    let apiUrl3 = "https://api.frontendexpert.io/api/fe/stock-market-caps";

    const allApiUrls = [`https://corsproxy.io/?url=${encodeURIComponent(apiUrl1)}`, `https://corsproxy.io/?url=${encodeURIComponent(apiUrl2)}`, `https://corsproxy.io/?url=${encodeURIComponent(apiUrl3)}`];

    for (oneApiUrl of allApiUrls) {
      await fetch(oneApiUrl)
        .then((response) => response.json())
        .then((data) => {
          console.log("Data received from API:", data);

          if (Array.isArray(data)) {
            data.forEach((e) => {
              console.log("Individual stock object:", e);
              let stockSymbol = {
                name: e.name || null,
                symbol: e.symbol || null,
                price: e.price || null,
                marketCap: null,
                weekHigh: null,
                weekLow: null,
              };
              topStockSymbols.push(stockSymbol);
            });
          } else {
            console.log("Not the expected structure:", data);
          }
        });
    }

    console.log(topStockSymbols);
  }

  trendingStocks();
});
