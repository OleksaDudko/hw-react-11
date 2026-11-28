import { Component } from "react";
import { Form, Input, Button } from "./ToDoEditor.styled"

class ToDoEditor extends Component{
    state = {
        textValue: "",
    }

    handleCreate = (e) => {
        e.preventDefault()
        const {textValue} = this.state
        const {onForm} = this.props
        onForm(textValue)
        
        this.setState({
            textValue: ""
        })
    }
    render(){
        const {textValue} = this.state
        return(
            <Form onSubmit={this.handleCreate}>
                <Input type="text" value={textValue} onChange={(e) => this.setState({
                    textValue: e.target.value
                })} />
                <Button type="submit">Create</Button>
            </Form>
        )
    }
}

export default ToDoEditor