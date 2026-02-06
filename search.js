import React from "react";


class SearchInput extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            name: ''
        }
    }
    addFormHandler = e => {
        e.preventDefault()
        this.props.addForm({name: this.state.name})
        this.setState({
            name: ''
        })
    }
    changeHandler = e => {
        this.setState({
            [e.target.name]: e.target.value
        })
    }
    render() {
        const { name } = this.state
        return(
            <form className="flex" onSubmit={this.addFormHandler}>
                <input required type="text" onChange={this.changeHandler} className="border-solid border border-gray-700 p-2 rounded-md w-120 mr-5"  name='name' value={name}  placeholder="Enter a new Todo" />
                <button type="submit" className="rounded-md p-2 w-20  bg-green-500 text-white">Add</button>
            </form>
        )
    }
}
export default SearchInput