import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/auth';


const Login = () => {
  const [user, setUser] = useState({
    email: "",
    password: ""
  });
  const Navigate = useNavigate();
  const { storeTokenInLS } = useAuth();

  const handleInput = (e) => {
    const { name, value } = e.target;
    setUser({
      ...user,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
      });
      
      if (response.ok) {
        const data = await response.json();
        // console.log("Login successful", data);
        storeTokenInLS(data.token);
        Navigate('/');
        setUser({
          email: "",
          password: ""
        });
          
      } else {
        console.error("Login failed");
      }
    } catch (error) {
      console.error("Error during login", error);
    }
  };


  return (
    <div className="flex justify-center items-center py-20">
      <form className="bg-white shadow-lg rounded-lg p-8 w-96"  onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Login</h2>
        <input
          type="email"
          placeholder="Email"
          name="email"
          className="w-full px-4 py-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={user.email} onChange={handleInput} required 
        />
        <input
          type="password"
          placeholder="Password"
          name="password"
          className="w-full px-4 py-2 mb-6 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={user.password} onChange={handleInput} required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
