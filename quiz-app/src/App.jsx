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
  const [inGameMenu, setInGameMenu] = useState(false)
  const [loadingData, setLoadingData] = useState(true)
  const [questionArray, setQuestionArray] = useState([])
  const [dataError, setDataError] = useState({error: false, message: "no error"})

  useEffect(() => {
  let ignore = false

    async function load() {
      try {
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
      } catch {
        if (ignore) return
        setDataError({error: true, message:"Unable to fetch data"})
      } finally {
        if (ignore) return
        setLoadingData(false)
      }
    }

    load()
    return () => { ignore = true } // if compoent unmounts before call finishes
  }, [])

  function renderQuizContent() {
    if (dataError.error) {
      return (
        <>
          <p>Could not load questions</p>
          {console.error(dataError.message)}
        </>
      )
    } else if (loadingData) {
      return <p>Loading questions</p>
    } 
    else {
      return (questionArray.map(({question, all_answers}) => (
        <article className='question' key={question}>
          <p>{question}</p>
          <button>{all_answers[1]}</button>
          <button>{all_answers[0]}</button>
          <button>{all_answers[2]}</button>
          <button>{all_answers[3]}</button>
        </article>
      )))
    }
  }

  const quizContent = renderQuizContent()

  return (
    <>
      {quizContent}
      {false ?<p>You scored 3/5 correct answers</p>: null}
      {true ?<button>Check answers</button>: <button>Play again</button>}
    </>
  )
}

export default App
