function Button() {

    let Count=0;
    const handleClick=()=>{              
        console.log("Ouch!")                //Simple arrow function 
    }

    const handleClick2 = (name) =>{
        console.log(`${name} Stop Clicking Me !!!!`)
    }

    const handleClick3 = (name) =>{
        if(Count<3){
            Count++;
            console.log(`${name} Clicked Me ${Count} Times!`);
        }
        else{
            console.log(`${name} Stop Clicking Me!!!!`);
        }
    };

    const handleClick4 = (e) => {
        e.target.textContent="OUCH !"
    }


    //return (<button onClick={handleClick2("Taha")}>Click Me</button>);   //If we write like this the function is directly get called without event occured
 
    // return (<button onClick={()=>handleClick2("Taha")}>Click Me</button>);

    // return (<button onClick={()=>handleClick3("Taha")}>Click Me</button>);

    return (<button onClick={(e)=>handleClick4(e)}>Click Me</button>);

}
export default Button