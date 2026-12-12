import { useState, useEffect } from 'react'
import {getData} from './api/getData'


// make a data folder for data.js (dummy) and api folder for getData (api call)
// right now getData just gets data.js but later fetches

// do css
// in game selected answer
// post game right answer
//    (op) wrong answer
//    other answers

// to do
// randomize where correct answer goes in all_answers array
// change check answers button to Play again when needed
// hide show score message
// first load inGamemenu should be true
// key should be id from api call

function App() {
    
  // State
  const [questionArray, setQuestionArray] = useState([])
  const [inGameMenu, setInGameMenu] = useState(false)

  useEffect(() => {
  let ignore = false

  async function load() {
    const data = await getData()
    if (ignore) return
    setQuestionArray(
      data.map(question => ({
        key: question.question,
        question: question.question,
        correct_answer: question.correct_answer,
        all_answers: [...question.incorrect_answers, question.correct_answer],
        selected: 0,
      }))
    )
  }

  load()
  return () => { ignore = true } // if compoent unmounts before call finishes
}, [])


  const questionEleArray = questionArray.map(({question, all_answers}) => (
    <article className='question' key={question}>
      <p>{question}</p>
      <button>{all_answers[1]}</button>
      <button>{all_answers[0]}</button>
      <button>{all_answers[2]}</button>
      <button>{all_answers[3]}</button>
    </article>
  ))

  return (
    <>
      {questionEleArray}
      {false ?<p>You scored 3/5 correct answers</p>: null}
      {true ?<button>Check answers</button>: <button>Play again</button>}
    </>
  )
}

export default App
