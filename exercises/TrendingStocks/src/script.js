document.addEventListener('DOMContentLoaded', () => {
  console.log("Page loaded, JavaScript is running!");

  // Add your JS code below here
    async function trendingStocks(n) {
      if (n === 0) return [];
  
      const proxyUrl = 'https://corsproxy.io/?url=';
      const apiUrlSymbols = 'https://api.frontendexpert.io/api/fe/stock-symbols';
      const apiUrlMarketCaps = 'https://api.frontendexpert.io/api/fe/stock-market-caps';
      
      const [symbolsRes, marketCapsRes] = await Promise.all([
        fetch(proxyUrl + apiUrlSymbols),
        fetch(proxyUrl + apiUrlMarketCaps)
      ]);
      
      
  
      const [symbolsData, marketCapsData] = await Promise.all([
        symbolsRes.json(),
        marketCapsRes.json()
      ]);
  
      const nameMap = {};
      symbolsData.forEach(({ symbol, name }) => nameMap[symbol] = name);
  
      const marketCapMap = {};
      marketCapsData.forEach(({ symbol, 'market-cap': cap }) => marketCapMap[symbol] = cap);
  
      const topSymbols = marketCapsData
        .sort((a, b) => b['market-cap'] - a['market-cap'])
        .slice(0, n)
        .map(stock => stock.symbol);
  
        const pricesRealRes = await fetch(
          proxyUrl + encodeURIComponent(`https://api.frontendexpert.io/api/fe/stock-prices?symbols=${JSON.stringify(topSymbols)}`)
        );
        
      const pricesData = await pricesRealRes.json();
  
      const priceMap = {};
      pricesData.forEach(data => priceMap[data.symbol] = data);
  
      return topSymbols.map(symbol => ({
        name: nameMap[symbol],
        symbol,
        price: priceMap[symbol].price,
        'market-cap': marketCapMap[symbol],
        '52-week-high': priceMap[symbol]['52-week-high'],
        '52-week-low': priceMap[symbol]['52-week-low'],
      }));
    }
  
    async function renderStockList(n) {
      const stockList = await trendingStocks(n);
  
      const stockListElement = document.getElementById('stock-list');
      stockListElement.innerHTML = '';
      
      const heading = document.createElement('h2');
      heading.textContent = `Top ${n} Trending Stocks`;
      heading.style.textAlign = 'center';
      heading.style.marginBottom = '20px';
      stockListElement.appendChild(heading);

      stockList.forEach(stock => {
        const stockElement = document.createElement('div');
        stockElement.classList.add('stock-item');
  
        stockElement.innerHTML = `
          <h2>${stock.name} (${stock.symbol})</h2>
          <p><strong>Price:</strong> $${stock.price.toFixed(2)}</p>
          <p><strong>Market Cap:</strong> $${(stock['market-cap'] / 1e9).toFixed(2)} Billion</p>
          <p><strong>52-Week High:</strong> $${stock['52-week-high'].toFixed(2)}</p>
          <p><strong>52-Week Low:</strong> $${stock['52-week-low'].toFixed(2)}</p>
        `;
  
        stockListElement.appendChild(stockElement);
      });
    }
    trendingStocks(5).then(console.log);
    trendingStocks(0).then(console.log);
    
    renderStockList(5);
  });
  
