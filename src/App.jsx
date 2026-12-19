// import Quote from "./Quote";
// import Greeting from "./Greeting";
import UserList from "../UserList";

function App() {
    const name = "User";

    return (
        <div>
            <h1>Hello, {name}</h1>
            {/* <Quote text="It is better to be feared than loved if you cannot both" author="Aamon" />
            <Quote text="Words are meaningless. Now, talk with your fists." author="Aldous" />
            <Quote text="Rin, pyo, toh, sha, kai, jin, retsu, zai, zen." author="Hanzo" />

            <Greeting /> */}

            <UserList />
        </div>
    );
}

export default App;