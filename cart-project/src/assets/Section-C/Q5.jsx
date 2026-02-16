import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";
function Login() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [user, setUser] = useState(null);
const handleLogin = () => {
signInWithEmailAndPassword(auth, email, password);
setUser("Logged In");
};
return (
<div>
<input type="email" onChange={e => setEmail(e.target.value)} />
<input type="password" onChange={e => setPassword(e.target.value)} />
<button onClick={handleLogin}>Login</button>
<p>{user}</p>
</div>
);
}
export default Login;