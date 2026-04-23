import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [token, setToken] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [title, setTitle] = useState("");
  const [data, setData] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const register = async () => {
    try {
      await axios.post("http://localhost:5000/api/register", form);
      alert("Registered successfully");
      setIsLogin(true);
    } catch {
      alert("Register failed");
    }
  };

  const login = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/login", form);
      setToken(res.data.token);
    } catch {
      alert("Login failed");
    }
  };

  const logout = () => {
    setToken("");
    setData([]);
  };

  const addGrievance = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/grievances",
        { title },
        { headers: { Authorization: token } }
      );
      setTitle("");
      getAll();
    } catch {
      alert("Error adding grievance");
    }
  };

  const getAll = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/grievances",
      { headers: { Authorization: token } }
    );
    setData(res.data);
  };

  const deleteGrievance = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/grievances/${id}`,
      { headers: { Authorization: token } }
    );
    getAll();
  };

  return (
    <div className="container">
      <h1 className="title">Grievance System</h1>

      {!token ? (
        <div className="card">
          <h2>{isLogin ? "Login" : "Register"}</h2>

          {!isLogin && (
            <input
              name="name"
              placeholder="Name"
              onChange={handleChange}
              className="input"
            />
          )}

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="input"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="input"
          />

          {isLogin ? (
            <button onClick={login} className="btn-primary">
              Login
            </button>
          ) : (
            <button onClick={register} className="btn-primary">
              Register
            </button>
          )}

          <p onClick={() => setIsLogin(!isLogin)} className="link">
            {isLogin ? "Create account" : "Already have account?"}
          </p>
        </div>
      ) : (
        <div className="dashboard">
          <div className="header">
            <h2>Dashboard</h2>
            <button onClick={logout} className="logout">
              Logout
            </button>
          </div>

          <div className="addBox">
            <input
              placeholder="Enter grievance"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input"
            />
            <button onClick={addGrievance} className="btn-primary">
              Add
            </button>
            <button onClick={getAll} className="btn-secondary">
              Refresh
            </button>
          </div>

          <div className="list">
            {data.map((item) => (
              <div key={item._id} className="list-item">
                <span>{item.title}</span>
                <button
                  onClick={() => deleteGrievance(item._id)}
                  className="delete"
                >
                  Delete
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