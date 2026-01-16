import { useState } from "react";

function Login(props){
    const [username,setUsername]=useState("");
    const[password,setPassword]=useState("");
    const[error,setError]=useState("");
    function handleusername(event){
        setUsername(event.target.value);
    }
    function handlepassword(event){
        setPassword(event.target.value);
    }
    function handlelogin(){
        if(username==="admin" && password==="1234"){
            setError("");
            props.onLogin();
        }
        else{
            setError("Invalid credentials");
        }
    }
    return(
        <div>
            <h2>Login</h2>
            <input type="text" placeholder="Username" value={username} onChange={handleusername} />
            <br />
            <input type="password" placeholder="Password"
            value={password}
            onChange={handlepassword} />
            <br />
            {error && <p style={{color:"red"}}>{error}</p>}
            <button onClick={handlelogin}>Login</button>
        </div>


    );
}
export default Login;