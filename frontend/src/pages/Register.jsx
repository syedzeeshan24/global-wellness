import React, { useState } from "react";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Registering ${name}`);
  };

  return (
    <div style={{ padding:"2rem" }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", width:"300px" }}>
        <input type="text" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} style={{ marginBottom:"1rem" }}/>
        <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} style={{ marginBottom:"1rem" }}/>
        <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} style={{ marginBottom:"1rem" }}/>
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
