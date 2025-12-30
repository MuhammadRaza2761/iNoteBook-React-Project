import React, { useContext, useState } from 'react'
import noteContext from '../context/noteContext';
import Alert from "./Alert";


const AddNote = (props) => {

     const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })

     setTimeout(() => {
            setAlert(null)
        }, 2000);
    }

    const context = useContext(noteContext);
    const { addNote } = context;

    const [note, setNote] = useState({ title: "", description: "", tag: "" })

    const handleClick = (e) => {
        e.preventDefault();
        addNote(note.title, note.description, note.tag);
        setNote({ title: "", description: "", tag: " " });

        showAlert("Added successfully", "success");
    }

    const onChange = (e) => {

        setNote({ ...note, [e.target.name]: e.target.value });

    }

    return (

        <div className="my-3" >
            <Alert alert = {alert}/>
            <h2> Add a Note</h2>
            <form>
                <div className="mb-3">
                    <label htmlFor="title" className="form-label">Title</label>
                    <input type="text" className="form-control" id="title" name="title" aria-describedby="emailHelp" value = {note.title} onChange={onChange} minLength={5} required/>
                </div>
                <div className="mb-3">
                    <label htmlFor="description" className="form-label">Description</label>
                    <input type="text" className="form-control" id="description" name="description" value = {note.description} onChange={onChange} minLength={5} required/>
                </div>
                <div className="mb-3">
                    <label htmlFor="tag" className="form-label">Tag</label>
                    <input type="text" className="form-control" id="tag" name="tag" value={note.tag} onChange={onChange} />
                </div>
                {/* <div className="mb-3 form-check">
                    <input type="checkbox" className="form-check-input" id="exampleCheck1" onChange={onChange} />
                    <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
                </div> */}
                <button disabled={note.title.length< 3|| note.description.length<5} type="button" className="btn btn-success" onClick={handleClick} >Add Note</button>
            </form>
        </div>

    )
}

export default AddNote
