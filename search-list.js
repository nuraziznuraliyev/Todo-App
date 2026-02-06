import SearchItem from '../search-list-item/search-list-item'
import React from 'react'

class  SearchList extends React.Component{
   
    render() {
        const { data, onDelete  } = this.props
        return(
        <div>
        { data.map(item => (
            <SearchItem onDelete={() => onDelete(item.id)}
            name = {item.name}
            key={item.id}
            />
          ))}
        </div>
        )
    }
}
export default SearchList