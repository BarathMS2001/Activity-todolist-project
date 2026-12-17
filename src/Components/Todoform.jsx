import { Activity, useState } from "react"

function Todoform(props) {
    const activityArray=props.activityArray
    const setActivityArray=props.setActivityArray

    const[newactivity,setNewactivity]=useState("")

    function Handlechange(event){
        setNewactivity(event.target.value)
    }

    function Addevent(){
        setActivityArray([...activityArray,{id:activityArray.length+1,activity:newactivity}])

    }

    return (
        <div className='flex flex-col gap-2'>
            <h1 className="text-2xl font-medium">Manage Activities</h1>
            <div>
                <input value={newactivity} onChange={Handlechange} className="border rounded border-black p-1"></input>
                <button onClick={Addevent} className="bg-black text-white p-1 px-3">Add</button>
            </div>
        </div>
    )
}

export default Todoform
