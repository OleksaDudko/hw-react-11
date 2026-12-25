import { Component } from "react";
import { List, Item, Text, Button } from "./ToDoList.styled"

class ToDoList extends Component{
    render(){
        const {todos, onDelete, handleCompletedToDo} = this.props
        return(
            <>
            <List>{todos.map(({id, text, completed}) => {
                return(
                    <Item key={id}>
                        <input type="checkbox" checked={completed} onChange={() => handleCompletedToDo(id)} readOnly/>
                        <Text>{text}</Text>
                        <Button type="button" onClick={() => onDelete(id)}>Delete</Button>
                    </Item>
                )
            })}</List>
            </>
        )
    }
}

export default ToDoList




