import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function Login(props){

    const navigate=useNavigate()
    const userlist=props.userlist    

    const[eusername,setEusername]=useState()
    const[epassword,setEpassword]=useState()
    const[reguser,setReguser]=useState(true)

    function HandleEusername(event){
        setEusername(event.target.value)

    }
    function HandleEpassword(event){
        setEpassword(event.target.value)

    }

    var userfound=false;

    function Checkuser(){
        userlist.forEach(function(item){
            if(item.password===epassword & item.username===eusername){
                 userfound=true;
                console.log("login successful")
                navigate("/landing",{state:{user:eusername}})
               
                
            }
        })
        if(userfound===false)
        {
            console.log("login failed")
            setReguser(false)
        }

    }

    
    return(
        <div className="bg-black p-10">
            <div className="bg-white" p-10>
                <div className="p-10">
                <h1 className="text-3xl font-medium">Hey Hi</h1>
                {reguser?<p>I help you manage your activities after you login :)</p>:<p className="text-red-500">please sign in before login</p>}
                

                <div className="flex flex-col gap-2 p-1 py-2">

                <input onChange={HandleEusername} className=" border border-black bg-transparent p-1 rounded-md w-52" placeholder="Username"></input>
                <input onChange={HandleEpassword} className="border border-black bg-transparent p-1 rounded-md w-52" placeholder="Password"></input>
                <button onClick={Checkuser} className="bg-purple-300 p-1 w-24 rounded">Login</button>
                <p>Don't have an account ? <Link to={"/Signup"} className="underline">Signup</Link></p>
                </div>
                </div>
            </div>
        </div>

    )
}

export default Login;