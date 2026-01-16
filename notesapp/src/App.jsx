import { useState ,useEffect} from "react";

function App(){
  const [notes,setNotes]=useState(function(){
    const savedNotes=localStorage.getItem("notes");
    return savedNotes? JSON.parse(savedNotes):[];
  });
  const [text,setText]=useState("");
  function handleChange(e){
    setText(e.target.value);
  }
  function handleSubmit(e){
    e.preventDefault();
    if(text===""){
      return ;
    }
    setNotes(prevNotes => [...prevNotes,text]);
    setText("");
  }
  useEffect(function(){
    localStorage.setItem("notes",JSON.stringify(notes));
  },[notes]);
  return (
    <div>
      <h1>
        Notes App
      </h1>
      <form onSubmit={handleSubmit}>
      <textarea placeholder="Write a note...."
      value={text}
      onChange={handleChange}/>

      <br />
      <button type="submit">Add Note</button>
      </form>
      <ul>
        {notes.map(
          (note,index)=>(
            <li key={index}>{note}</li>
          )
        )}
      </ul>

    </div>
  );
}
export default App;