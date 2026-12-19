import { useState } from "react";

function Greeting() {
    const [name, setName] = useState("");

    return (
        <div>
            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <button onClick={() => setName("")}>মুছুন</button>
            <p>{name.trim() === "" ? "Write your name" : `Welcome, ${name}!`}</p>
            <p>Number of characters: {name.length}</p>
        </div>
    );
}

export default Greeting;