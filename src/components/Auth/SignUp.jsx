import React, { useState } from "react";
import { getLocalStorage } from "../../utils/localStorage"; // path adjust karo

const SignUp = ({ switchToLogin }) => {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = (e) => {
    e.preventDefault();

    let { employees } = getLocalStorage();

    // check if email already exists
    const userExists = employees.find((emp) => emp.email === email);
    if (userExists) {
      alert("Email already registered!");
      return;
    }

    const newEmployee = {
      id: employees.length + 1,
      firstName,
      email,
      password,
      taskCounts: { active: 0, newTask: 0, completed: 0, failed: 0 },
      tasks: []
    };

    employees.push(newEmployee);
    localStorage.setItem("employees", JSON.stringify(employees));
    alert("Sign Up successful! You can now login.");

    // switch to login page
    switchToLogin();
  };

  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 rounded-xl border-emerald-600 p-20'>
        <form onSubmit={handleSignUp} className='flex flex-col items-center justify-center'>
          <input
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
            className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400'
            type="text"
            placeholder='Enter your name'
          />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full mt-3 placeholder:text-gray-400'
            type="email"
            placeholder='Enter your email'
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full mt-3 placeholder:text-gray-400'
            type="password"
            placeholder='Enter password'
          />
          <button className='mt-7 text-white border-none outline-none hover:bg-emerald-700 font-semibold bg-emerald-600 text-lg py-2 px-8 w-full rounded-full'>Sign Up</button>
          <p className="mt-3 text-sm text-gray-600">
            Already have an account? <span onClick={switchToLogin} className="text-emerald-600 cursor-pointer">Login</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
