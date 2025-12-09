import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import SignUp from './components/Auth/SignUp'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {

  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData, SetUserData] = useContext(AuthContext)

  const [showSignUp, setShowSignUp] = useState(false)

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')

    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUserData(userData.data)
    }
  }, [])


 const handleLogin = (email, password) => {

  // ---- ADMIN LOGIN ----
  if (email === 'admin@me.com' && password === '123') {
    setUser('admin')
    localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
    return     // 💥 VERY IMPORTANT
  }

  // ---- EMPLOYEE LOGIN ----
 // ---- EMPLOYEE LOGIN ----
const employees = JSON.parse(localStorage.getItem("employees")) || [];

const employee = employees.find(
  (e) => email === e.email && e.password === password
);

if (employee) {
  setUser("employee");
  setLoggedInUserData(employee);

  localStorage.setItem(
    "loggedInUser",
    JSON.stringify({ role: "employee", data: employee })
  );
  return;
}


  // ---- IF NO MATCH ----
  alert("Invalid Credentials")
}

  return (
    <>
      {!user ? (
        showSignUp ? (
          <SignUp switchToLogin={() => setShowSignUp(false)} />
        ) : (
          <Login handleLogin={handleLogin} />
        )
      ) : null}

      {!user && !showSignUp && (
        <div className="text-center ">
          <p>
            Don't have an account?{" "}
            <span
              className="text-emerald-600 cursor-pointer"
              onClick={() => setShowSignUp(true)}
            >
              Sign Up
            </span>
          </p>
        </div>
      )}

      {user === "admin" && <AdminDashboard changeUser={setUser} />}

      {user === "employee" && (
        <EmployeeDashboard changeUser={setUser} data={loggedInUserData} />
      )}
    </>
  )
}

export default App
