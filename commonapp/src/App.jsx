
import {Routes,Route,Navigate} from "react-router-dom"
import { useState ,useEffect} from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Mainplace from "./Mainplace";
import Footer from "./Footer";
import Login from "./pages/Login";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

import Cards from "./pages/dashboard/Cards";
import Stats from "./pages/dashboard/Stats";
import Protectedroute from "./Protectedroute";

function App(){
  const[isLoggedin,setloggedin]=useState(()=>{
    const savedlogin=localStorage.getItem("isLoggedin");
    return savedlogin==="true";
  });
  function handleLogin(){
    setloggedin(true);
  }
  function handleLogout(){
    setloggedin(false);
  }
  useEffect(()=>{
    localStorage.setItem("isLoggedin",isLoggedin);
  },[isLoggedin]);
  return(
    <div>
      <Navbar isLoggedin={isLoggedin} onLogout={handleLogout}/>
      <div style={{display:"flex"}}>
        <Sidebar/>
        <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login onLogin={handleLogin}/>}/>
        <Route path="/dashboard" element={<Protectedroute isLoggedin={isLoggedin}><Dashboard/></Protectedroute>}>
          <Route path="cards" element={<Cards/>}/>
          <Route path="stats" element={<Stats/>}/>
        </Route>
        <Route
  path="/profile"
  element={
    <Protectedroute isLoggedin={isLoggedin}>
      <Navigate to="/profile/me" />
    </Protectedroute>
  }
/>

        <Route path="/profile/:id" element={<Protectedroute isLoggedin={isLoggedin}><Profile/></Protectedroute>}/>
        <Route path="/settings" element={<Protectedroute isLoggedin={isLoggedin}><Settings/></Protectedroute>}/>
      </Routes>

      </div>
    </div>
  );
  
}
export default App;