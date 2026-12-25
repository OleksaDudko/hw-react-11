import { Component } from "react";
import { Text } from "./Info.styled";

class Info extends Component{
    render(){
        const {count} = this.props
        const {done} = this.props
        return(
            <>
            <Text>Кількість: {count}</Text>
            <Text>Виконано: {done}</Text>
            </>
        )
    }
}

export default Info