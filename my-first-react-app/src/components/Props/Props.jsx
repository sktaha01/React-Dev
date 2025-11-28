import PropTypes from 'prop-types'

function Props(props){

return(
    <div className="student">
        <p>Name: {props.name}</p>
        <p>Age: {props.age}</p>
        <p>Student: {props.isStudent ? "Yes!" : "No!"}</p>
    </div>
);

}

// If We give any props value other than the discribe datatype than the code will execute but it will give warning in the console
Props.PropTypes={
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool,
}

Props.defaultProps={
    name:"Guest",
    age: 0,
    isStudent:false,
}

export default Props

