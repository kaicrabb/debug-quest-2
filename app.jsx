import { useState, useEffect } from 'preact/hooks'
import './app.css'
import Confetti from "react-confetti";




export function App() {
  // list of challenges with expected passcodes
  const challenges = [
    { id: 1, passcode: "BEARCATS", hint: "Onto debugging program 2...",
      prompt: "Solved the first one did ya? Don't get too confident yet... enter the passcode below!"
     },
    { id: 2, passcode: "NWMSU", hint: "3's the charm",
      prompt: "Maybe you're a bit better at debugging than I thought... enter the next passcode below!"
     },
    { id: 3, passcode: "LILPUNCH", hint: "four for four is the best wendys item",
      prompt: "You're on a roll... keep it going! Enter the next passcode below!"
     },
     { id: 4, passcode: "CASINO", hint: "you are onto something...",
      prompt: "You're almost to the end... keep debugging... you know the drill by now..."
     },
     { id: 5, passcode: "CANESSAUCE", hint: "Canes is mid",
      prompt: "You're harnessing your inner LeBron right now HOLY"
     },
     { id: 6, passcode: "GOSIXERS", hint: "i love embiid",
      prompt: "A couple more to go!"
     },
     { id: 7, passcode: "NACHOFRIES", hint: "One more!",
      prompt: "In the homestretch!"
     },
     { id: 8, passcode: "BOBANDALICE", hint: "Congrats! You have completed ACM Bug Hunt!",
      prompt: ""
     }
  ]

  const [current, setCurrent] = useState(0)   // which challenge we’re on
  const [input, setInput] = useState("")      // what student types
  const [feedback, setFeedback] = useState("") // message to show

  const finished = current >= challenges.length

  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })

useEffect(() => {
  setWindowSize({ width: window.innerWidth, height: window.innerHeight })
  const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight })
  window.addEventListener("resize", handleResize)
  return () => window.removeEventListener("resize", handleResize)
}, [])


  function checkPasscode() {
    if (input.trim().toUpperCase() === challenges[current].passcode) {
      setFeedback("YOU GOT IT!!! BRING THE BOOM!!!")
      setTimeout(() => {
        setCurrent(current + 1)
        setInput("")
        setFeedback("")
      }, 1000)
    } else {
      setFeedback("Wrong passcode, go back to your code and try again! Keep debugging away!")
    }
  }

  if (finished) {
    return (
      <>
        <h1>Congratulations! YOU are the ultimate debugger!!</h1>
        <Confetti width={windowSize.width} height={windowSize.height} />
      </>
    )
  }

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h1>NWMSU ACM Bug Hunt 2</h1>
      <h2>BUG {challenges[current].id}</h2>
      <p>{challenges[current].prompt}</p>
      <input
        type="text"
        value={input}
        onInput={(e) => setInput(e.target.value)}
        style={{ width: "100%", marginBottom: "10px", fontFamily: "" }}
      />
      <button onClick={checkPasscode}>Submit</button>
      <p>{feedback}</p>
      {feedback === "YOU GOT IT!!" && <p>{challenges[current].hint}</p>}
    </div>
  )
}
