import { useContext } from "react"
import { abc } from "./Atest"


const Btest = () => {
    let recive = useContext(abc)
  return (
   <>
   <h1>use Context {recive}</h1>
   </>
  )
}

export default Btest