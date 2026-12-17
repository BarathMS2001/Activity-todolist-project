import { Link } from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Signup(props){

    const navigate=useNavigate()
    const userlist=props.userlist
    const setUserlist=props.setUserlist

    const[newuser,setNewuser]=useState()
    const[newuserpwd,setNewuserpwd]=useState()

    function Handlenewuser(event){
        setNewuser(event.target.value)
    }

     function Handlenewuserpwd(event){
        setNewuserpwd(event.target.value)
    }

    function Addnewuser(){
        setUserlist([...userlist,{username:newuser,password:newuserpwd}])
        navigate("/")
    }
    return(
        <div className="bg-black p-10">
                    <div className="bg-white" p-10>
                        <div className="p-10">
                        <h1 className="text-3xl font-medium">Hey Hi</h1>
                        <p>You can Signup here :)</p>
        
                        <div className="flex flex-col gap-2 p-1 py-2">
        
                        <input onChange={Handlenewuser} className=" border border-black bg-transparent p-1 rounded-md w-52" placeholder="Username"></input>
                        <input onChange={Handlenewuserpwd} className="border border-black bg-transparent p-1 rounded-md w-52" placeholder="Password"></input>
                        <input className="border border-black bg-transparent p-1 rounded-md w-52" placeholder="Confirm Password"></input>
                        <button onClick={Addnewuser} className="bg-orange-400 p-1 w-24 rounded">Sign Up</button>
                        <p>Already have an account ? <Link to={"/"} className="underline">Login</Link></p>
                        </div>
                        </div>
                    </div>
                </div>
    )

}
export default Signup