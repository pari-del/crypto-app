import { RotatingLines } from 'react-loader-spinner'
import ChartUp from '../../assets/chart-up.svg'
import ChartDown from '../../assets/chart-down.svg'
import styles from './TableCoin.module.css'
import { marketChart } from '../../services/cryptoApi';


function TableCoin({ coins, isLoading, currency, setChart }) {
  const { 
    id, name, image, symbol, total_volume, current_price, 
    price_change_percentage_24h: price_change } = coins;
  return (
    <div className={styles.container}>
      {isLoading ? (<RotatingLines strokeColor='#3874ff' strokeWidth='2' />
      ) : (

        <table className={styles.table}>
          <thead>
            <tr>
              <th>coins</th>
              <th>Name</th>
              <th>Price</th>
              <th>24h</th>
              <th>Total Volume</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {coins.map((coin) => (<TableRow coin={coin} key={coin.id} currency={currency} setChart={setChart} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TableCoin;


const TableRow = ({ coin: { name, image, symbol, current_price, price_change_percentage_24h: price_change, total_volume, id }, currency, setChart }) => {

  const symbols = { usd: "$", eur: "€", jpy: "¥", };

  const showHandler = async () => {
    try {
      const res = await fetch(marketChart(id))
      const json = await res.json()
      console.log(json);
      setChart(json)

    } catch (error) {
      setChart(null)
    }

  }

  return (

    <tr>
      <td>
        <div className={styles.symbol} onClick={showHandler}>
          <img src={image} />
          <span>{symbol.toUpperCase()}</span>
        </div>
      </td>
      <td>{name}</td>
      <td> {symbols[currency]} {current_price.toLocaleString()}</td>
      <td className={price_change > 0 ? styles.success : styles.error}>{price_change}%</td>
      {/* .toFixed(2) */}
      {/* <td>{price_change}%</td> */}
      <td>{total_volume.toLocaleString()}</td>
      <td><img src={price_change > 0 ? ChartUp : ChartDown} alt={name} /></td>
    </tr>
  )
}