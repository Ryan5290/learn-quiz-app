import { useState } from 'react'
import dummyData from './dummyData'

// to do
// randomize where correct answer goes in all_answers array

function App() {
  const questionArray = dummyData.map(question => (
    {
      key:question.question,
      question:question.question,
      correct_answer:question.correct_answer,
      all_answers:[...question.incorrect_answers, question.correct_answer],
      selected:0 // 0, 1, 2, or 3
    }
  ))
  const questionEleArray = questionArray.map(question => (
    <article className='question'>
      <p>{question.question}</p>
      <button>{question.all_answers[1]}</button>
      <button>{question.all_answers[0]}</button>
      <button>{question.all_answers[2]}</button>
      <button>{question.all_answers[3]}</button>
    </article>
  ))

  return (
    <>
      {questionEleArray}
    </>
  )
}

export default App
