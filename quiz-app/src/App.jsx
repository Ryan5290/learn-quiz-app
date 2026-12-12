import { useState } from 'react'
import dummyData from './dummyData'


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

function App() {
  // State
  const [questionArray, setQuestionArray] = useState(dummyData.map(question => (
    {
      key:question.question,
      question:question.question,
      correct_answer:question.correct_answer,
      all_answers:[...question.incorrect_answers, question.correct_answer],
      selected:0 // 0, 1, 2, or 3
    }
  )))
  const [inGameMenu, setInGameMenu] = useState(false)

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
