import { createContext } from "react"
import Btest from "./Btest";

export const abc = createContext();
export const name = createContext();
const Atest = () => {
  return (
   
    <>
    <abc.Provider value={20}>
        <h2>create context {abc}</h2>
        <Btest />
    </abc.Provider>
    <name.Provider value={'Prasun'}>
        <h1>name: {name}</h1>
    </name.Provider>
    </>
  )
}

export default Atest