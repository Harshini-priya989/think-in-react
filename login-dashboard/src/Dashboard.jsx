function Dashboard(props){
    return (
        <div>
            <h2>Welcome to Dashboard</h2>
            <button onClick={props.onLogout}>Logout</button>
        </div>

    );
}
export default Dashboard;