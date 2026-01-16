function Card(props){
    return(
        <div
        onClick={props.onClick}
        style={{border:"1px solid black",padding:"10px",margin:"10px"}}>
            <h3>{props.title}</h3>
            <p>{props.description}</p>
        </div>
    );
}
export default Card;