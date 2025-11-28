import PropTypes from 'prop-types'

function UserGreeting({isLoggedIn=false,name="Guest"}){

    // if(props.isLoggedIn){
    //     return <h1 className="welcomeMsg">Welcome {props.name}</h1>
    // }
    // else{
    //     return <h1 className="loginAlert">Please Log In To Continue</h1>
    // }

    // OR
   

    return(isLoggedIn ? <h1 className="welcomeMsg">Welcome {name}</h1> : <h1 className="loginAlert">Please Log In To Continue</h1>)

    // OR

    // const welcomeMsg= <h1 className="welcomeMsg">
    //                   Welcome {props.name}
    //                   </h1>

    // const loginAlert= <h1 className="loginAlert">
    //                   Please Log In To Continue
    //                   </h1>

    // return(props.isLoggedIn ? welcomeMsg : loginAlert)

   

}

UserGreeting.propTypes = {
  isLoggedIn: PropTypes.bool,
  name: PropTypes.string,
};


// Default Props are no longer used after react 18
UserGreeting.defaultProps = {
  name: "Guest",
  isLoggedIn: false,
};


export default UserGreeting