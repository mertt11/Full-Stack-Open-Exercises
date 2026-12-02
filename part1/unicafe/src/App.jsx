import { useState } from 'react'

const Statistics = ({good,bad,neutral}) => {

  const calculateAverage = () => { 
    let all = bad + good + neutral
    if (all===0) {
      return 0
    }
    return ((good-bad)/all)
  }

    const calculatePositive = () => { 
      let all = bad + good + neutral
      if (all===0) {
        return 0
      }
    return ((good)/all)
    }
  
  if (good+bad+neutral!==0) {
    return (
    <div>  
      <h1>statistics</h1>
        <table>
          <tbody>
            <tr>
              <td>good</td>
              <td>{good}</td> 
            </tr>
            <tr>
              <td>neutral</td> 
              <td>{neutral}</td>
              </tr>
            <tr>
              <td>bad</td> 
              <td>{bad}</td> 
            </tr>
            <tr>
              <td>all</td> 
              <td>{bad + good + neutral}</td> 
            </tr>
            <tr>
              <td>average</td> 
              <td>{calculateAverage()}</td> 
            </tr>
            <tr>
              <td>positive</td> 
              <td>{calculatePositive()*100} %</td> 
            </tr>
          </tbody>
        </table>
      </div>
    )
  }  
  return <div>
    <h1>statistics</h1>
    No feedback given
    </div>
  
  
}

const App = () => {

  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const handleGoodClick = () => { 
    setGood(good + 1)
  }
  const handleBadlick = () => { 
    setBad(bad + 1)
  }
  const handleNeutralClick = () => { 
    setNeutral(neutral + 1)
  }


  return (
    <div>
      <h1>give feedback</h1>
      <button onClick={handleGoodClick}>good</button>
      <button onClick={handleNeutralClick}>neutral</button>
      <button onClick={handleBadlick}>bad</button>
      <Statistics good={good} bad={bad} neutral={neutral} />
    </div>
  )
}

export default App