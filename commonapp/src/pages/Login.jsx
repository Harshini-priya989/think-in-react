function Login(props){
    return(
        <div>
            <h2>Login page</h2>
            <p>Please login to continue</p>
            <button onClick={props.onLogin}>Login</button>
        </div>
    );
}
export default Login;