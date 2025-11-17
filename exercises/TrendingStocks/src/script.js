document.addEventListener('DOMContentLoaded', () => {
  console.log("Page loaded, JavaScript is running!");

  // Add your JS code below here
  async function trendingStocks(n) {
    if (n === 0) return [];

    ////////////////////////////////////////////
    // Hent symbols og marketCaps samtidigt 
    const [symbols, marketCaps] = await Promise.all([
      fetch("https://corsproxy.io/https://api.frontendexpert.io/api/fe/stock-symbols").then(r => r.json()),
      fetch("https://corsproxy.io/https://api.frontendexpert.io/api/fe/stock-market-caps").then(r => r.json()),
    ]);

    ////////////////////////////////////////////
    // lav opslagstabeller
    const symbolList = symbols.map(s => s.symbol);
    const marketCapMap = new Map(marketCaps.map(c => [c.symbol, c["market-cap"]]));

    ////////////////////////////////////////////
    // Hent alle priser i en request
    const priceUrl = "https://corsproxy.io/https://api.frontendexpert.io/api/fe/stock-prices?symbols=" + encodeURIComponent(JSON.stringify(symbolList));
    let prices = await fetch(priceUrl).then(r => r.json()); 

    ////////////////////////////////////////////
    // Slår priser op via symbol
    const priceMap = new Map(prices.map(p => [p.symbol, p]));

    const merged = symbols.filter(s => marketCapMap.has(s.symbol)).map(s => {
        const p = priceMap.get(s.symbol);

        return {
          name: s.name,
          symbol: s.symbol,
          price: p?.price ?? "N/A",
          "52-week-high": p?.["52-week-high"] ?? "N/A",
          "52-week-low": p?.["52-week-low"] ?? "N/A",
          "market-cap": marketCapMap.get(s.symbol),
        };
      });

    // Den sorterer merged fra størst → mindst baseret på "market-cap".
    merged.sort((a, b) => b["market-cap"] - a["market-cap"]);
    return merged.slice(0, n);
  }


  ////////////////////////////////////////////
  // Render into <main>
  async function renderStocks() {
    const main = document.getElementById("output");
  
    try {
      const data = await trendingStocks(4);
      main.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
    } catch (err) {
      main.textContent = "Fejl: " + err.message;
    }
  }
  
  renderStocks();
});