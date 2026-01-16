import { Link,Outlet } from "react-router-dom";
function Dashboard() {
  return (
    <div>
      <h2>DASHBOARD</h2>
      <nav>
        <Link to="cards">Cards</Link><br />
        <Link to="stats">Stats</Link>
      </nav>
      <hr />
      <Outlet/>
    </div>
  );
  }
  
  export default Dashboard;
  