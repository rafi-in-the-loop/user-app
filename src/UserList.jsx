import { useState, useEffect } from "react";

function UserList() {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [name, setName] = useState("");
    const [city, setCity] = useState("");

    useEffect(() => {
        async function loadUsers() {
            try {
                setError("");
                const response = await fetch("http://localhost:3000/users")
                if (!response.ok) throw new Error(`Request failed - ${response.status}`);

                const data = await response.json()
                setUsers(data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadUsers();
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();
        const cleanName = name.trim();
        const cleanCity = city.trim();

        if (cleanName == "" || cleanCity == "") return;

        try {
            setError("");
            const response = await fetch("http://localhost:3000/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: cleanName, city: cleanCity }),
            });

            if (!response.ok) throw new Error(`Request failed - ${response.status}`);

            const newUser = await response.json();
            setUsers([...users, newUser]);
            setName("");
            setCity("");
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleDelete(id) {
        try {
            setError("");
            const response = await fetch(`http://localhost:3000/users/${id}`, {
                method: "DELETE"
            });
            if (!response.ok) throw new Error(`Request failed - ${response.status}`)

            setUsers(users.filter((user) => user.id !== id));
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div>
            <h2>User list</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />
                <button type="submit">Add</button>
            </form>

            {error && <p>{error}</p>}
            {loading && <p>Loading...</p>}
            {!loading && !error && users.length === 0 && <p>No users found</p>}

            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        {user.name} - {user.city}
                        <button type="button" onClick={() => handleDelete(user.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default UserList;