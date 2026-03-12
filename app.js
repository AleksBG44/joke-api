const path = require('path')
const express = require('express')
const app = express()
const port = 3000

const root = path.join(__dirname, 'public')

app.use(express.json())
app.use(express.static('public'))

const jokes = [
    {
        id: 1,
        joke: "Why did the computer go to therapy?",
        punchline: "Because it had too many unresolved issues."
    },
    {
        id: 2,
        joke: "Why do programmers prefer dark mode?",
        punchline: "Because the light attracts bugs."
    },
    {
        id: 3,
        joke: "Why did the JavaScript developer leave the restaurant?",
        punchline: "Because there were no callbacks."
    },
    {
        id: 4,
        joke: "Why did the database administrator break up with the table?",
        punchline: "Because it had too many relationships."
    },
    {
        id: 5,
        joke: "Why did the developer go broke?",
        punchline: "Because he used up all his cache."
    },
    {
        id: 6,
        joke: "Why did the computer catch a cold?",
        punchline: "Because it left its Windows open."
    },
    {
        id: 7,
        joke: "Why do programmers hate nature?",
        punchline: "Because there are too many bugs."
    },
    {
        id: 8,
        joke: "Why did the programmer quit his job?",
        punchline: "Because he didn’t get arrays."
    },
    {
        id: 9,
        joke: "Why was the computer tired?",
        punchline: "Because it had too many tabs open."
    },
    {
        id: 10,
        joke: "Why did the keyboard go to sleep?",
        punchline: "Because it lost its control."
    }
]

app.get('/', (request, response) => {
    response.sendFile('index.html', {root})
})

app.get('/api/v1/random-joke', (request, response) => {
    const r =  Math.floor(Math.random() * jokes.length)
    response.send(jokes[r])
})

app.listen(port, () => console.log(`http://localhost:${port}`))