import { useLocation } from "react-router-dom"
import '../App.css';
import Header from "../Components/Header"
import Card from '../Components/Card';
import TodoContainer from '../Components/TodoContainer';

function Landing(){
    const data=useLocation()
    return(      

        <div className="bg-black p-10">
      <div className='bg-white p-14 border rounded-md'>
        <Header name={data.state.user}/>
    
      <div className='flex mx-2 my-5 gap-6 flex-wrap'>
      <Card bgcolor={"#21BCFF"} title={"23"} subtitle={"Chennai"}/>
      <Card bgcolor={"#F5B027"} title={"December 20"} subtitle={"12:48:42"}/>
      <Card bgcolor={"#FF637E"} title={"Build Using"} subtitle={"React App"}/>
      </div>

      <TodoContainer/>

      
      </div>

     
    </div>
    )

}
export default Landing