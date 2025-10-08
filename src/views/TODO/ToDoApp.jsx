import React from "react";
import AddToDo from "./AddToDo";
import { toast } from 'react-toastify';

class ToDoApp extends React.Component {
    state = {
        list: [
            { id: 1, title: "Task 1", completed: false },
            { id: 2, title: "Task 2", completed: true }
        ],
        editTodo: {}
    }

    addList = (item) => {
        this.setState({
            list: [...this.state.list, item]
        })
        toast.success("Add success!")
    }
    deleteList = (todo) => {
        let currentList = this.state.list;
        currentList = currentList.filter((item) => item.id != todo.id)
        this.setState({
            list: currentList
        })
        toast.success("Delete success!")
    }
    editList = (todo) => {
        let {editTodo} = this.state;
        let isEmpty= Object.keys(editTodo).length === 0;
        //save
        if (!isEmpty && editTodo.id === todo.id) {
            let listCopy = [...this.state.list];
            let objIndex = listCopy.findIndex((item => item.id == todo.id));
            listCopy[objIndex].title = editTodo.title;
            this.setState({
                list: listCopy,
                editTodo: {}
            })
            toast.success("Update success!")
            return;
        }

        //edit
        this.setState({
            editTodo: todo
        })
    }
    handleEditList = (event) => {
        let {editTodo} = this.state;
        editTodo.title = event.target.value;
        this.setState({
            editTodo: editTodo
        })
    }

    render() {
        // let listToDo = [...this.state.list]; clone array
        let { list } = this.state; //destructuring
        let { editTodo } = this.state;
        return (
            <>
                <div className="todo-container">

                    <div className="todo-content">
                        <AddToDo addList={this.addList} />
                        {list && list.length > 0 && list.map((item, index) => {
                            return (

                                <div className="todo-child" key={item.id}>
                                    {Object.keys(editTodo).length === 0 ?
                                        <span>{index + 1} - {item.title}</span>
                                        :
                                        <>
                                            {editTodo.id === item.id ?
                                            <input value={item.title} onChange={(event)=> this.handleEditList(event)}></input>
                                            :
                                            <span>{index + 1} - {item.title}</span>
                                            }
                                        </>
                                    }

                                    <span><button className="delete" onClick={() => this.deleteList(item)}>Delete</button></span>
                                    <span><button className="edit" onClick={() => this.editList(item)}>
                                        {Object.keys(editTodo).length != 0 && item.id == editTodo.id? 'Save' :'Edit' }
                                        </button>
                                        
                                        </span>
                        
                                </div>

                            )
                        })}

                    </div>
                </div>
            </>
        )
    }
}
export default ToDoApp;