import {useRef} from "react"
import Advantages from "./components/Advantages/Advantages"
import {Header} from "./components/Header/Header"
import "./styles/global.scss"
export default function App() {
  const advant = useRef(null)
  const heroRef = useRef(null)
  return (
    <div className="app">
      <Header heroRef={heroRef} advant={advant} />
      <Advantages heroRef={heroRef} advant={advant} />
    </div>
  )
}
