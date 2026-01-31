
const BASE_URL = 'https://api.coingecko.com/api/v3'
const API_KEY = 'CG-cHw6x9K2rVkEPjmj9GB3ca11'

const getCoinList = (page, currency) =>
    (`${BASE_URL}/coins/markets?vs_currency=${currency}&ids=&per_page=20&page=${page}&x_cg_demo_api_key=${API_KEY}`)


const searchCoin = (query) =>
    (`${BASE_URL}/search?query=${query} &x_cg_demo_api_key=${API_KEY} `)

const marketChart = coin => `${BASE_URL}/coins/${coin}/market_chart?vs_currency=usd&days=7`

export { getCoinList, searchCoin, marketChart }

//برای تمیزکردن کدها این فایل را ایجاد میکنیم چون چند تا آدرس داریم و اون قسمت هایی از آدرس که مشترک است متغیرهای جدا ایجاد میکنیم
