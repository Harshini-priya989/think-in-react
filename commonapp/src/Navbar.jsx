import { Link } from "react-router-dom";
function Navbar({isLoggedin,onLogout}){
    return(
        <nav>
            <Link to="/">Home</Link>{"|"}
            {isLoggedin?(<>
                <Link to="/dashboard">Dashboard</Link>{"|"}
                <button onClick={onLogout}>Logout</button>
            </>):(<Link to="/login">Login</Link>)}
            <h2>My Dashboard</h2>
        </nav>
    );
}
export default Navbar;