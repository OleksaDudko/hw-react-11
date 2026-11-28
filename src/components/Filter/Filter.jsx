import { Component } from "react";
import { Input } from "./Filter.styled"
class Filter extends Component{
    render(){
        const {onFilter} = this.props
        return(
            <Input type="text" onChange={(e) => onFilter(e.target.value)}/>
        )
    }
}

export default Filter