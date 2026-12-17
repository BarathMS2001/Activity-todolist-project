import Todoform from "./Todoform"
import TodoList from "./TodoList"
import { useState } from "react";
function TodoContainer(){
    const [activityArray, setActivityArray] = useState([
        {
            id: 1,
            activity: "Go for walk",
        },
        {
            id: 2,
            activity: "Swimming to improve cardio",
        },
        {
            id: 3,
            activity: "Eat healthy diet and bath",
        },
    ]);
    return(
         <div className='flex gap-6 flex-wrap'>
            <Todoform activityArray={activityArray} setActivityArray={setActivityArray}/>
        <TodoList activityArray={activityArray} setActivityArray={setActivityArray}/>
        
      </div>

    )    
}
export default TodoContainer