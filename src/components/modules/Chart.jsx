import { useState } from "react";
import { convertData } from '../../helpers/ConvertData';
import styles from './Chart.module.css'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, YAxis, XAxis, Tooltip } from "recharts";


function Chart({ chart, setChart }) {
  const [type, setType] = useState('prices')   //میخواهیم بطور دیفالت دیتایی که نمایش داده میشه برای دیتای پرایسز باشه

  console.log(convertData(chart, type));


  return (
    <div className={styles.container}>
      <span onClick={() => setChart(null)} className={styles.cross}>X</span>
      <div className={styles.chart}>
        <div className={styles.graph}>
          <ChartComponent data ={convertData(chart, type)} type={type}/>
        </div>
      </div>
    </div>
  )
}

export default Chart

const ChartComponent = ({ data, type }) => {
  return (

    <ResponsiveContainer width='100%' height='100%'>
      <LineChart width={400} height={400} data={data}>
      <Line type='monotone' dataKey={type} stroke='#3874ff' strokeWidth='2px' />
      <CartesianGrid stroke = "#404042"  />
        
        
        <YAxis dataKey={type} domain={['auto', 'auto']} />
        <XAxis dataKey='date' hide />
        <Legend />
        <Tooltip />
      </LineChart>
    </ResponsiveContainer>
  )
}
