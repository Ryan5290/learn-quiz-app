import { useState, useEffect } from 'react'
import {getData} from './api/getData'

import { decode } from "he"

// To Do
// check answers logic
// Play again button logic

// change check answers button to Play again when needed
// hide show score message
// first load inGamemenu should be true
// adapt to screen size
// when game is over answers can still be clicked (doing nothing)

function App() {
    
  // State
  const [inGameMenu, setInGameMenu] = useState(true)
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
      return (questionArray.map((question) => {
        return (
          renderAnswers(question)
        )
    }))
    }
  }

  function renderAnswers(questionObj) {
    console.log(questionObj.correct_answer)
    const buttonArray = []
    for (let i = 0; i < questionObj.all_answers.length; i++) {
      let classes = ""
      if (!isGameOver) {
        classes = questionObj.selected === i ? "selected" : ""
      } else {
        const answer = questionObj.all_answers[i]
        const isCorrect = answer === questionObj.correct_answer
        const isPicked = i === questionObj.selected

        if (isCorrect) {
          classes = "quiz-over quiz-over-correct"
        } else if (isPicked) {
          classes = "quiz-over quiz-over-incorrect"
        } else {
          classes = "quiz-over"
        }
      }

      buttonArray.push(
        <button 
          key={questionObj.all_answers[i]}
          onClick={() => handleAnswerClick(i, questionObj.questionNum)} 
          className={classes}
        >
          {questionObj.all_answers[i]}
        </button>
      )
    }
    return (
          <article className='question' key={questionObj.question}>
            <p>{questionObj.question}</p>
            {buttonArray}
            <hr></hr>
          </article>
    )
  }

  function handleAnswerClick(index, questionNum) {
    if (!isGameOver) {
      setQuestionArray(prev => {
        return prev.map(question => {
          if (question.questionNum === questionNum) {
            return (
              {...question, selected: index}
            )
          } else {
            return question
          }
        })
      })
    }
  }

  function handleNewGame() {
      setInGameMenu(false)
  }

  function handleCheckAnswers() {
    setIsGameOver(true)

  }

  function getScore() {
    return questionArray.filter(q => {
      return q.all_answers[q.selected] === q.correct_answer
    }).length
  }

  function handlePlayAgain() {

  }

  function renderScreen() {
    return inGameMenu ? (
      <main className='menu-screen'>
        <section className='menu'>
          <h1>Quizzical</h1>
          <p>Five questions with four options</p>
          <button className='btn-progress' onClick={handleNewGame}>Start Quiz</button>
        </section>
      </main>) : 
      (<main className='quiz'>
        {renderQuizContent()}
        <div className='end-items'>
        {isGameOver ? 
            <>
            <p className='score'>You scored {getScore()}/5 correct answers</p>
            <button className='btn-progress'>Play again</button>
            </>
            : <button className='btn-progress' onClick={handleCheckAnswers}>Check answers</button>}
        </div>
    </main>)
  }

  return (
    renderScreen()
  )
}

export default App
