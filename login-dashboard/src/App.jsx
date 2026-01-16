import { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";


function App(){
 const[isLoggedIn,setLoggedIn] =useState(false);
 function handlelogin(){
  setLoggedIn(true);
 }
 function handlelogout(){
    setLoggedIn(false);
 }
 return (
    <div>
      {isLoggedIn?(<Dashboard onLogout={handlelogout}/>):(<Login onLogin={handlelogin}/>)}
    </div>


 );
}

export default App;