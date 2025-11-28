import { useState } from "react";
function MyComponent(){

    const [name,setName]=useState("Guest");
    const [age, setAge]=useState(0);
    const [isEmnployee,setIsEmployee]=useState(false)

    const changeName = () =>{
        setName("Taha")
    }

    const increment = () =>{
        setAge(age+1);
    }

    const toggleStatus = () =>{
        setIsEmployee(!isEmnployee)
    }

    return(<>
            <div>
                <p>Name: {name}</p>
                <button onClick={changeName}>Change Name</button>
            </div>
            <div>
                <p>Age: {age}</p>
                <button onClick={increment}>Increment</button>
            </div>
            <div>
                <p>Employee Status: {isEmnployee ? "Yes" : "No"}</p>
                <button onClick={toggleStatus}>Toggle Status</button>
            </div>
            </>);


}
export default MyComponent