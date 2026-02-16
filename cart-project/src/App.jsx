import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./cartSlice";
import { auth, signInWithEmailAndPassword, signOut } from "./firebase";
import "./App.css";

const products = [
  { id: 1, name: "Laptop" },
  { id: 2, name: "Mobile" },
  { id: 3, name: "Headphones" },
];

function App() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      setUser(res.user);
    } catch (err) {
      setError("Login failed. Check email/password.");
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };

  return (
    <div className="container">
      <h2>Products</h2>

      {!user ? (
        <form onSubmit={handleLogin} className="section">
          <h3>Login</h3>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
          {error && <div style={{ color: "red" }}>{error}</div>}
        </form>
      ) : (
        <div className="section">
          <h3>Welcome, {user.email}</h3>
          <button onClick={handleLogout}>Logout</button>

          <div className="section">
            <h3>Products</h3>
            {products.map((p) => (
              <div className="product" key={p.id}>
                <span>{p.name}</span>
                <button onClick={() => dispatch(addItem(p))}>Add</button>
              </div>
            ))}
          </div>

          <div className="section">
            <h3>Cart</h3>
            <div className="total">Total Items: {cartItems.length}</div>
            {cartItems.map((item, index) => (
              <div className="cart-item" key={index}>
                <span>{item.name}</span>
                <button onClick={() => dispatch(removeItem(index))}>
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;


