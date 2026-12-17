import ReactDOM from "react-dom/client"
import { BrowserRouter,Routes,Route} from "react-router-dom";
import Header from "./Components/Header"
import Card from './Components/Card';
import TodoContainer from './Components/TodoContainer';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import Landing from './Pages/Landing';
import { useState } from 'react';

function App(){

  const[userlist,setUserlist]=useState([
          {
              username:"M S Barath",
              password:"1234"
          },
          {
              username:"Swathi",
              password:"123"
          }
      ])
  return (
  <>
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Login userlist={userlist} setUserlist={setUserlist}/>}></Route>
    <Route path="/signup" element={<Signup userlist={userlist} setUserlist={setUserlist}/>}></Route>
    <Route path="/landing" element={<Landing/>}></Route>
    </Routes>
    </BrowserRouter>
  </>
)
}
export default App;