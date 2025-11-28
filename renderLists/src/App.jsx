import List from "./components/List";
import ListItems from "./components/listItemsProps/ListItems";

function App(){

  const fruits = [{id:1,name:"apple",calories:95},
                  {id:2,name:"orange",calories:45},
                  {id:3,name:"banana",calories:105},
                  {id:4,name:"grapes",calories:159},
                  {id:5,name:"coconuts",calories:37}]

  const vegetable = [{id:1,name:"potatos",calories:110},
                    {id:2,name:"celery",calories:15},
                    {id:3,name:"carrots",calories:25},
                    {id:4,name:"tomato",calories:63},
                    {id:5,name:"broccoli",calories:50}]

  return(
    <>

    {/* {fruits.length>0 ? <ListItems items={fruits} category="Fruits"/> : null}
    {vegetable.length>0 ? <ListItems items={vegetable} category="Vegetables"/> : null} */}

    {/* or  */}

    {fruits.length>0 && <ListItems items={fruits} category="Fruits"/>}
    {vegetable.length>0 && <ListItems items={vegetable} category="Vegetables"/>}






    {/* <List />    This is for List */}
    </>
  );
}
export default App