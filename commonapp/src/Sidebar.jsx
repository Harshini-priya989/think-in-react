import {NavLink} from "react-router-dom"
function Sidebar(){
    return (
        <aside>
            <ul>
               <li><NavLink to="/"
               style={({isActive})=>({fontWeight:isActive?"bold":"normal", color:isActive?"blue":"black"})}
               >Home</NavLink></li>
               <li><NavLink to="/dashboard" style={({isActive})=>({fontWeight:isActive?"bold":"normal", color:isActive?"blue":"black"})}>Dashboard</NavLink></li>
               <li><NavLink to="/profile" style={({isActive})=>({fontWeight:isActive?"bold":"normal", color:isActive?"blue":"black"})}>Profile</NavLink></li>
               <li><NavLink to="/settings" style={({isActive})=>({fontWeight:isActive?"bold":"normal", color:isActive?"blue":"black"})}>Settings</NavLink></li>
            </ul>
        </aside>
    );
}
export default Sidebar;