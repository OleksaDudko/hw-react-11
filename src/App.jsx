import './App.css'
import { Component } from 'react'
import ToDoList from './components/ToDoList/ToDoList'
import initialTodos from "./todo.json"
import Info from './components/Info/Info'
import ToDoEditor from './components/ToDoEditor/ToDoEditor'
import Filter from './components/Filter/Filter'
import { nanoid } from 'nanoid'
import { GlobalStyle } from './GlobalStyle'

class App extends Component{
  state={
    todos: initialTodos,
    filter: '',
  }

  handleDelete = (id) => {
    this.setState(prev => ({
      todos: prev.todos.filter(todo => todo.id !== id)
    }))
  }

  handleAppCreate = (text) => {
    const data = {
      id: nanoid,
      text: text,
      completed: false
    }
    this.setState(prev => ({
      todos: [...prev.todos, data]
    }))
  }

  handleFilter = (text) => {
    this.setState({
      filter: text
    })
  }

  handleCompleted = (id) => {
    this.setState((prev) => ({
      todos: prev.todos.map(todo => todo.id === id ? {...todo, completed : !todo.completed} : todo)
    }))
  }

  render(){
    const {todos, filter} = this.state
    const filteredToDo = todos.filter((todo) => todo.text.toLowerCase().includes(filter.toLowerCase()))
    const count = todos.length
    const done = todos.filter((todo) => todo.completed).length
    return(
      <>
      <GlobalStyle/>
      <Info count={count} done={done}/>
      <ToDoEditor onForm={this.handleAppCreate}/>
      <Filter onFilter={this.handleFilter}/>
      <ToDoList todos={filteredToDo} onDelete={this.handleDelete} handleCompletedToDo={this.handleCompleted}/>
      </>
    )
  }
}

export default App
