import React ,{useEffect} from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import useCurrentUser from './customHooks/getCurrentUser'
import {useSelector } from 'react-redux'
import Profile from './pages/Profile'
import Home from './pages/Home' // <-- Add this line
import useOtherUsers from './customHooks/getOtherUser';
// ...existing imports...

function App() {
  const loading = useCurrentUser();
  useOtherUsers(); // This will fetch other users

  let { userData } = useSelector((state) => state.user);

  useEffect(() => {
    console.log("App mounted, fetching other users");
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-100">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={userData ? <Home /> : <Navigate to="/login" replace />} />
      <Route path="/login" element={!userData ? <Login /> : <Navigate to="/" replace />} />
      <Route path="/signup" element={!userData ? <Signup /> : <Navigate to="/" replace />} />
      <Route path="/profile" element={userData ? <Profile /> : <Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;