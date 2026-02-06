import React from "react";
import '../search-list-item/search-list-item.css'

class SearchItem extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            line: false
        }
    }
    onLine = () => {
        this.setState({
            line:  !this.state.line
        })
    }
    render() {
        const { line } = this.state
        const { name, onDelete } = this.props
        return(
            <div  className={`flex mt-6 box-item ${line && 'line'}`}>
                <input onChange={this.onLine} type="checkbox"  className="mr-2 mt-1 size-5" />
                <span  className="w-200 box-label font-normal text-md">{name}</span>
                <div className="flex ml-70">
                    <button onClick={onDelete} className="p-2 flex justify-end bg-red-600 rounded-md text-white">Delete</button>
                </div>
            </div>
        )
    }
}
export default SearchItem