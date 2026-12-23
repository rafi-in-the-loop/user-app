import { useState, useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

function UserList() {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [name, setName] = useState("");
    const [city, setCity] = useState("");
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        async function loadUsers() {
            try {
                setError("");
                const response = await fetch(`${API_URL}/users`)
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

        if (cleanName === "" || cleanCity === "") return;

        if (editingId !== null) {
            setError("")
            try {
                const response = await fetch(`${API_URL}/users/${editingId}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name: cleanName, city: cleanCity }),
                })

                if (!response.ok) throw new Error(`Request failed - ${response.status}`);

                const updated = await response.json()
                setUsers(users.map((u) => u.id === editingId ? updated : u))
                setEditingId(null)
                setName("")
                setCity("")
            } catch (err) {
                setError(err.message)
            }
            return;
        }

        try {
            setError("");
            const response = await fetch(`${API_URL}/users`, {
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
            const response = await fetch(`${API_URL}/users/${id}`, {
                method: "DELETE"
            });
            if (!response.ok) throw new Error(`Request failed - ${response.status}`)

            setUsers(users.filter((user) => user.id !== id));

            if (editingId === id) {
                handleCancel();
            }
        } catch (err) {
            setError(err.message);
        }
    }

    function handleEdit(user) {
        setEditingId(user.id);
        setName(user.name);
        setCity(user.city);
    }

    function handleCancel() {
        setEditingId(null);
        setName("");
        setCity("");
        setError("");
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
                <button type="submit">{editingId !== null ? "Save" : "Add"}</button>

                {editingId !== null && (
                    <button type="button" className="secondary" onClick={handleCancel}>
                        Cancel
                    </button>
                )}
            </form>

            {error && <p>{error}</p>}
            {loading && <p>Loading users... (first load may take up to a minute)</p>}
            {!loading && !error && users.length === 0 && <p>No users found</p>}

            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        <span>{user.name} - {user.city}</span>
                        <button type="button" className="danger" onClick={() => handleDelete(user.id)}>Delete</button>
                        <button type="button" className="secondary" onClick={() => handleEdit(user)}>Edit</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default UserList;