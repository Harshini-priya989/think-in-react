import { Navigate } from "react-router-dom"; 
function Protectedroute(props){
    if(!props.isLoggedin){
        return <Navigate to="/login"/>
    }
    return props.children;
}
export default Protectedroute;