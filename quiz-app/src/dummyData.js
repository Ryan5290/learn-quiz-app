const dummyData = [
    {
        "category": "General Knowledge",
        "type": "multiple",
        "difficulty": "easy",
        "question": "one plus two",
        "correct_answer": "three",
        "incorrect_answers": [
            "one",
            "two",
            "four"
        ]
    },
    {
        "category": "General Knowledge",
        "type": "multiple",
        "difficulty": "easy",
        "question": "frog how many leg",
        "correct_answer": "4",
        "incorrect_answers": [
            "one",
            "two",
            "five"
        ]
    },
    {
        "category": "General Knowledge",
        "type": "multiple",
        "difficulty": "easy",
        "question": "fish how many times",
        "correct_answer": "what",
        "incorrect_answers": [
            "could be",
            "why not",
            "fish?"
        ]
    },
    {
        "category": "General Knowledge",
        "type": "multiple",
        "difficulty": "easy",
        "question": "fgdfgdfg arsgsg sgdsa stest esttsefsdt g st astgdfdfg sfsdfsdf sdfsetgsgsdf sdfsdf",
        "correct_answer": "this one",
        "incorrect_answers": [
            "rwer",
            "trw",
            "fiy"
        ]
    },
    {
        "category": "General Knowledge",
        "type": "multiple",
        "difficulty": "easy",
        "question": "question?",
        "correct_answer": "correct",
        "incorrect_answers": [
            "wrong one",
            "wrong two",
            "wrong three"
        ]
    }
]

export default dummyData

// import { useState, useEffect } from "react"
// import { getItems } from "./api/items"

// export default function App() {
//     const [items, setItems] = useState([])

//     useEffect(() => {
//         async function load() {
//             setItems(await getItems())
//         }
//         load()
//     }, [])

//     return (
//         <main>
//             {items.map(item => <p key={item.id}>{item.title}</p>)}
//         </main>
//     )
// }