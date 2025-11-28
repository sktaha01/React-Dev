import PropTypes from 'prop-types'
function ListItems({category="Category",items=[],}){

    const Category=category;
    const Listitems=items;

    const Items= Listitems.map(items=> <li key={items.id}>
                                        {items.name}: &nbsp; <b>{items.calories}</b></li>)


    return(
        <>
        <h3 className="list-category">{Category}</h3>
        <ul className="list-items">{Items}</ul>
        </>
    );

}

ListItems.PropTypes={
    category:PropTypes.string,
    items:PropTypes.arrayOf(PropTypes.shape({id:PropTypes.number,
                                            name:PropTypes.string,
                                            calories:PropTypes.number,
    }))
}

export default ListItems