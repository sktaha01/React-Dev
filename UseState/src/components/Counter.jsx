import {useState} from 'react'; 
function Counter(){

    const [num,setNum] = useState(0);

    const incrementNum = () => {
        setNum(num+1)
    }

    const decrementNum = () => {
        setNum(num-1)
    }

    const resetNum = () => {
        setNum(0)
    }

    return (<>

                <div className='counter'>
                    <h3>{num}</h3>
                    <button className='Btn' onClick={incrementNum}>Increment</button>
                    <button className='Btn' onClick={resetNum}>Reset</button>
                    <button className='Btn' onClick={decrementNum}>decrement</button>
                </div>

            </>);

}
export default Counter