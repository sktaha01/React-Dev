import Props from './components/Props/Props.jsx'
import UserGreeting from './components/ConditionalRendering/UserGreeting.jsx'
function App() {

  return (
    <>
      {/* Props Componet */}
      {/* <Props name="Taha" age={21} isStudent={true} />
  <Props name="Rohan" age={20} isStudent={false} />
  <Props name="Shreya" age={22} isStudent={true} />
  <Props name="Rohit" age={21} isStudent={false} />
  <Props name="Chetan" age={20} isStudent={true} />
  <Props name="Prajesh"/>  */}



      {/* Conditional Rendering */}

      <UserGreeting />
      {/* // Output: Please Log In To Continue */}

      <UserGreeting isLoggedIn={true} />
      {/* // Output: Welcome Guest */}

      <UserGreeting isLoggedIn={true} name="Taha" />
      {/* // Output: Welcome Taha */}


    </>
  );

}

export default App


