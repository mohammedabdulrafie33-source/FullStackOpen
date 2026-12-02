import { useState } from 'react'

const Button = (prop) => {
  return (
    <button onClick={prop.OnClick} >
      {prop.text}
    </button>
  )
}

const StatisticLine = (prop) => {
  return (
    <tr>
      <td style={{ width: '10%' }}>{prop.type}</td>
      <td style={{ width: '100%' }}>
        {prop.value}{prop.type === 'positive' ? '%' : ''}
      </td>
    </tr>
  )
}

const Statistics = ({ Good, Bad, Neutral, All, Avg }) => {
  if (All === 0) {
    return (
      <div>
        <h1>Statistics</h1>
        <p>No feedback given</p>
      </div>
    )
  }
  return (
    <div>
      <h1>Statistics</h1>
      <table style={{ width: '100%', tableLayout: 'fixed' }}>
        <StatisticLine type='good' value={Good}></StatisticLine>
        <StatisticLine type='neutral' value={Neutral}></StatisticLine>
        <StatisticLine type='bad' value={Bad}></StatisticLine>
        <StatisticLine type='all' value={All}></StatisticLine>
        <StatisticLine type='average' value={Avg}></StatisticLine>
        <StatisticLine type='positive' value={(Good / All) * 100}></StatisticLine>
      </table>
    </div>
  )
}

const App = () => {
  const [Good, setGood] = useState(0)
  const [Bad, setBad] = useState(0)
  const [Neutral, setNeutral] = useState(0)
  const [All, setAll] = useState(0)
  const [Avg, setAvg] = useState(0)

  const handlegood = () => {
    const newGood = Good + 1
    setGood(newGood)
    setAll(All + 1)
    setAvg((newGood - Bad) / (All + 1))

  }

  const handlebad = () => {
    const newBad = Bad + 1
    setBad(newBad)
    setAll(All + 1)
    setAvg((Good - newBad) / (All + 1))
  }

  const handleneutral = () => {
    const newNeutral = Neutral + 1
    setNeutral(newNeutral)
    setAll(All + 1)
    setAvg((Good - Bad) / (All + 1))
  }

  return (
    <div>
      <h1>give feedback</h1>
      <Button OnClick={handlegood} text='good'></Button>
      <Button OnClick={handleneutral} text='neutral'></Button>
      <Button OnClick={handlebad} text='bad'></Button>
      <Statistics Good={Good} Bad={Bad} Neutral={Neutral} All={All} Avg={Avg}></Statistics>
    </div>
  )
}

export default App