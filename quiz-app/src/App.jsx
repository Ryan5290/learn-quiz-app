import { useState, useEffect } from 'react'
import {getData} from './api/getData'

import { decode } from "he"

// To Do
// fetch
// logic

// in fetch throw 2 errors (plus 1 auto) make sure to set error message to them
// randomize where correct answer goes in all_answers array
// change check answers button to Play again when needed
// hide show score message
// first load inGamemenu should be true
// key should be id from api call
// adapt to screen size

function App() {
    
  // State
  const [inGameMenu, setInGameMenu] = useState(false)
  const [loadingData, setLoadingData] = useState(true)
  const [questionArray, setQuestionArray] = useState([])
  const [dataError, setDataError] = useState({error: false, message: "no error"})
  const [isGameOver, setIsGameOver] = useState(false)

  useEffect(() => {
  let ignore = false // for cleanup callback

    async function load() {
      try {
        const data = await getData()
        if (ignore) return // await came back to a unmounted component
        setQuestionArray(
          data.map(question => ({
            key: question.question,
            question: decode(question.question),
            correct_answer: question.correct_answer,
            all_answers: [...question.incorrect_answers.map(a=> decode(a)), decode(question.correct_answer)],
            selected: 0,
          }))
        )
      } catch {
        if (ignore) return // no need to set error if the component is gone
        setDataError({error: true, message:"Unable to fetch data"})
      } finally {
        if (ignore) return // same as above
        setLoadingData(false)
      }
    }

    load()
    return () => { ignore = true } // if compoent unmounts before call finishes
  }, [])

  console.log(decode(questionArray[0].question))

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
          <button className='selected'>{all_answers[1]}</button>
          <button className='quiz-over'>{all_answers[0]}</button>
          <button className='quiz-over quiz-over-correct'>{all_answers[2]}</button>
          <button className='quiz-over quiz-over-incorrect'>{all_answers[3]}</button>
          <hr></hr>
        </article>
      )))
    }
  }

  function renderScreen() {
    return inGameMenu ? (
      <main className='menu-screen'>
        <section className='menu'>
          <h1>Quizzical</h1>
          <p>Five questions with four options</p>
          <button className='btn-progress'>Start Quiz</button>
        </section>
      </main>) : 
      (<main className='quiz'>
        {renderQuizContent()}
        <div className='end-items'>
        {isGameOver ? 
            <>
            <p className='score'>You scored 3/5 correct answers</p>
            <button className='btn-progress'>Play again</button>
            </>
            : <button className='btn-progress'>Check answers</button>}
        </div>
    </main>)
  }

  return (
    renderScreen()
  )
}

export default App
