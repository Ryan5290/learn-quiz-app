import { useState, useEffect } from 'react'
import {getData} from './api/getData'

import { decode } from "he"

// To Do
// logic
// selected logic
// check logic

// randomize where correct answer goes in all_answers array
// change check answers button to Play again when needed
// hide show score message
// first load inGamemenu should be true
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
          data.map((question, index) => ({
            key: index,
            questionNum: index,
            question: decode(question.question),
            correct_answer: question.correct_answer,
            all_answers: shuffleAnswers([...question.incorrect_answers.map(a=> decode(a)), decode(question.correct_answer)]),
            selected: -1,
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

  function shuffleAnswers(arr) {
    const shuffled = [...arr]
    const newIndex = Math.floor(Math.random() * arr.length)
    const temp = shuffled[3]
    shuffled[3] = shuffled[newIndex]
    shuffled[newIndex] = temp
    return shuffled
  }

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
      return (questionArray.map(({question, all_answers, correct_answer, questionNum, selected}) => {
        console.log(correct_answer)

        return (
          <article className='question' key={question}>
            <p>{question}</p>
            <button onClick={() => handleAnswerClick(0, questionNum)} className={selected === 0 ? "selected" : ""}>{all_answers[0]}</button>
            <button onClick={() => handleAnswerClick(1, questionNum)} className={selected === 1 ? "selected" : ""}>{all_answers[1]}</button>
            <button onClick={() => handleAnswerClick(2, questionNum)} className={selected === 2 ? "selected" : ""}>{all_answers[2]}</button>
            <button onClick={() => handleAnswerClick(3, questionNum)} className={selected === 3 ? "selected" : ""}>{all_answers[3]}</button>
            <hr></hr>
          </article>
        )
    }))
    }
  }

  function handleAnswerClick(index, questionNum) {
    setQuestionArray(prev => {
      return prev.map(question => {
        console.log(question.questionNum, questionNum)
        if (question.questionNum === questionNum) {
          return (
            {...question, selected: index}
          )
        } else {
          return question
        }
      })
    })
    
    // remove selected class from all answers OF THAT QUESTION
    // remove selected class from all answers
    // get question at quetionnum index change selected to index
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
