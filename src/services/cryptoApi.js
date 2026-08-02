const BASE_URL = "https://api.coingecko.com/api/v3";
const API_KEY = "CG-NSHMnStSAiPnWsx3YLyemcfd";

const getCoinList = (page, currency) =>
  `${BASE_URL}/coins/markets?vs_currency=${currency}&price_change_percentage=1h&per_page=20&page=${page}&order=market_cap_desc&x-cg-demo-api-key=${API_KEY}`;

const searchCoin = (query) =>
  `${BASE_URL}/search?query=${query}&x-cg-demo-api-key=${API_KEY}`;

const marketChart = (id) =>
  `${BASE_URL}/coins/${id}/market_chart?vs_currency=usd&days=7&x-cg-demo-api-key=${API_KEY}`;

export { getCoinList, searchCoin, marketChart };
