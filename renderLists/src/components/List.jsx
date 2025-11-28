function List(){

    const fruits = [{id:1,name:"apple",calories:95},
                    {id:2,name:"orange",calories:45},
                    {id:3,name:"banana",calories:105},
                    {id:4,name:"grapes",calories:159},
                    {id:5,name:"coconuts",calories:37}]

    // fruits.sort((a,b)=> a.name.localeCompare(b.name));      // ALPHABETICAL ORDER

    // fruits.sort((a,b)=> b.name.localeCompare(a.name));      // REVERSE ALPHABETICAL ORDER

    // fruits.sort((a,b)=> a.calories-b.calories);             // NUMERIC ORDER

    // fruits.sort((a,b)=> b.calories-a.calories);             //REVERSE NUMERIC ORDER



    // const listItems=fruits.map(fruit=> <li key={fruit.id}>
    //                                     {fruit.name}: &nbsp; <b>{fruit.calories}</b></li>);



    // For Filering Low calories Fruits
    // const lowCalFruits=fruits.filter(fruit => fruit.calories<100)

    // const listItems=lowCalFruits.map(fruit=> <li key={fruit.id}>
    //                                          {fruit.name}: &nbsp; <b>{fruit.calories}</b></li>);

    // For Filering High calories Fruits
    const HighCalFruits=fruits.filter(fruit => fruit.calories>=100)

    const listItems=HighCalFruits.map(fruit => <li key={fruit.id}>
                                                {fruit.name}: &nbsp; <b>{fruit.calories}</b></li>);

    return (<ol>{listItems}</ol>);
}
export default List 