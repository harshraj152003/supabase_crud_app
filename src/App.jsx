import React, { useState, useEffect } from "react";
import { supabase } from "./CreateClient";
import "./App.css";

const App = () => {
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState({
    id: null,
    name: "",
    age: "",
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    const { data, error } = await supabase.from("users").select("*").order('id', { ascending: true });
    if (error) console.error("Error fetching users:", error);
    setUsers(data || []);
  }

  function handleChange(e) {
    setUser((prevFormData) => {
      return {
        ...prevFormData,
        [e.target.name]: e.target.value,
      };
    });
  }

  function editUserSetup(selectedUser) {
    setUser({
      id: selectedUser.id,
      name: selectedUser.name,
      age: selectedUser.age,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const ageValue = parseInt(user.age);

    if (!user.name || isNaN(ageValue) || ageValue <= 0) {
      alert("Please ensure 'Full name' is filled and 'Age' is a valid number.");
      return;
    }

    let error;

    if (user.id) {
      const result = await supabase
        .from("users")
        .update({ name: user.name, age: ageValue })
        .eq("id", user.id); 
      error = result.error;
    } else {
      const result = await supabase
        .from("users")
        .insert({ name: user.name, age: ageValue });
      error = result.error;
    }
    
    if (error) {
      console.error("Supabase operation error:", error);
      alert(`Error ${user.id ? 'updating' : 'creating'} user. Check console/connection.`);
    } else {
      await fetchUsers();
      setUser({ id: null, name: "", age: "" }); 
    }
  }

  async function deleteRecord(userId) {
    const { error } = await supabase.from("users").delete().eq("id", userId);
    
    if (error) {
      console.error("Supabase delete error:", error);
    } else {
      await fetchUsers();
    }
  }

  return (
    <div className="table-container">
      <h1>Supabase CRUD Demo</h1>
      
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full name"
          name="name"
          onChange={handleChange}
          value={user.name}
        />
        <input
          type="number"
          placeholder="Age"
          name="age"
          onChange={handleChange}
          value={user.age}
        />
        <button type="submit">
          {user.id ? 'Update Record' : 'Create'}
        </button>
      </form>
      
      <h2>User Records</h2>

      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((record) => (
            <tr key={record.id}>
              <td>{record.id}</td>
              <td>{record.name}</td>
              <td>{record.age}</td>
              <td className="action-cell">
                <button
                  onClick={() => editUserSetup(record)} 
                  className="update-button icon-button"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pencil"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
                </button>
                <button
                  onClick={() => deleteRecord(record.id)}
                  className="delete-button icon-button"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash-2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;