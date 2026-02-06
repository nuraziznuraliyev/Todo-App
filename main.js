import { Component } from "react";
import Info from '../info/info'
import SearchInput from '../search/search'
import SearchList from '../search-list/search-list'
import { v4 as uuidv4 } from 'uuid';
// import SearchItem from '../search-list-item/search-list-item'

class Main extends Component {
    constructor(props) {
        super(props)
        this.state = {
            data: [
                {name: 'Learning Tailwind Today', id: 1},
                {name: 'Cleaning my room', id: 2},
                {name: 'Typing execise', id: 3}
            ]
        }
    }
//   inputValue = (e, item) => {
//     e.preventDefault()
//     this.setState(({ data }) => {
//       const newArr = [...data, {...item, id: uuidv4()}]
//       return {
//         data: newArr
//       }
//     })
//   }
  onDelete = id => {
    this.setState(({data}) => ({
        data: data.filter(c => c.id !== id)
    }))
  }
  addForm = (item) => {
    this.setState(({ data }) => {
    const newArr = [...data, {...item, id: uuidv4()}]
        return {
            data: newArr
        }
    })
  }
    render() {
        const { data } = this.state
      
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="size-140 p-10 bg-gray-200 block  shadow-md ">
                     <Info />
                     <SearchInput addForm={this.addForm}  />
                    <div>
                        <SearchList onDelete={this.onDelete} inputValue={this.inputValue} data={data} /> 
                    </div>
                </div>
            </div>
        )
    }
}
export default Main