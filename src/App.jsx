import Greeting from './components/Greeting';
import Message from './components/Message';
import Button from './components/Button';
import './App.css'
const name = "Ivan"
const greet = "Hello,"
const biografy = "Tell me something about you))"
const btn = "To tell about yourself"
function App() {

   return (
    <>
   <Greeting text={greet} name={name}/>
   <Message text={biografy}/>
   <Button buttonText={btn}/>   
     
     </>
  )
}

export default App
