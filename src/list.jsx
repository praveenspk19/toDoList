import PropTypes from "prop-types"
function List(props){
    const itemList=props.items;
    const type=props.title;
    const listItems=itemList.map(item=> <li key={item.id}>{item.name}: &nbsp; <b>{item.rev}</b></li>)
    return (<><h3>{type}</h3><ol>{listItems}</ol></>);
}
export default List;