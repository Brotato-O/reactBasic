import React from "react";
import { toast } from 'react-toastify';

class AddToDo extends React.Component {
    state = {
        title: ''
    }
    handleAdd = (event) => {
        event.preventDefault()
        if (!this.state.title) {
            toast.error("Missing title!")
            return;
        }
        const item= {
            id: Math.floor(Math.random() * 1001),
            title: this.state.title,
            completed: false
        }
        this.props.addList(item )
    }
    handleChange = (event) => {
        this.setState({
            title: event.target.value,
        })
    }
    render() {

        return (
            <>
                <div className="add-todo">
                    <input type="text" onChange={(event) => this.handleChange(event)} value= {this.state.title}></input>
                    <button className="add" onClick={(event) => this.handleAdd(event)}>Add</button>
                </div>
            </>
        )
    }
}
export default AddToDo;