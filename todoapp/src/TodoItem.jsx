function TodoItem(props){
    const {task,index,onToggle,onDelete}=props;
    return(
       
            <li  style={{textDecoration:task.completed?"line-through":"none"}}>
    <input type="checkbox" 
    checked={task.completed}
    onChange={function(){
      onToggle(index);
    }} />
    {task.text}
    <button onClick={function(){onDelete(index)}}>❌</button>
  </li>
       
    );
}
export default TodoItem;
