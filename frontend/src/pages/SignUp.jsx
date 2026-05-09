import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import serverUrl from '../utils/serverUrl'
import axios from 'axios'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'
import { setUserData } from '../../redux/userSlice'

function Signup() {
  let navigate = useNavigate();
  let [showPassword, setShowPassword] = React.useState(false);
  let [username,setUsername]=useState("");
  let [email,setEmail]=useState("");
  let [password,setPassword]=useState("");
  let [loading,setLoading]=useState(false);
  let [error, setError] = useState(null);
  let dispatch = useDispatch();
  let {userData} = useSelector((state) => state.user);
  console.log("User Data:", userData);

  // ...existing code...
// ...existing imports...
const handleSignUp = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError(null);

  try {
    const res = await axios.post(`${serverUrl}/api/auth/signup`, { username, email, password }, { withCredentials: true });

    // accept HTTP 201 or explicit success flag
    if (res.status === 201 || res.data?.success) {
      dispatch(setUserData(res.data.user));
      setUsername("");
      setEmail("");
      setPassword("");
      setLoading(false);
      navigate("/login");
      return;
    }

    // show backend message if any
    setLoading(false);
    setError(res.data?.message || "Something went wrong. Please try again.");
  } catch (err) {
    setLoading(false);
    const msg = err.response?.data?.message || "Something went wrong. Please try again.";
    setError(msg);
  }
};

return (
    <div className='w-full h-[100vh] bg-slate-300 flex items-center justify-center'>
      <div className='w-full max-w-[500px] h-[600px] bg-white rounded-lg shadow-gray-400 shadow-lg flex flex-col gap-[10px]'>
        <div className='w-full h-[200px] bg-[#6abfdb] rounded-b-[30%] shadow-gray-400 shadow-lg flex items-center justify-center'>
          <h1 className='text-gray-600 font-bold text-[40px]'>Welcome to <span className='text-white'>HelloChat</span></h1>
        </div>
        <form className="w-full flex flex-col gap-[20px] px-4" onSubmit={handleSignUp}>
          <div className='w-full flex flex-col items-center justify-center gap-[15px]'>
            <input 
              type="text"
              name="username" 
              placeholder='Username' 
              className='w-[80%] h-[50px] border-2 border-gray-300 rounded-lg p-2 outline-none focus:border-[#6abfdb] py-[10px] shadow-gray-400 shadow mb-[10px]' onChange={(e)=>setUsername(e.target.value)} value={username}
            />
            <input 
              type="email"
              name="email" 
              placeholder='Email' 
              className='w-[80%] h-[50px] border-2 border-gray-300 rounded-lg p-2 outline-none focus:border-[#6abfdb] mb-[10px]' onChange={(e)=>setEmail(e.target.value)} value={email}
            />
            <div className='w-[80%] h-[50px] border-gray-300 overflow-hidden rounded-lg shadow-gray-400 shadow-lg relative'>
            <input 
              type={showPassword ? "text" : "password"} 
              name="password"
              placeholder='Password' 
              className='w-full h-full p-2 border-2 outline-none focus:border-[#6abfdb]  mb-[20px] rounded-lg' onChange={(e)=>setPassword(e.target.value)} value={password}
            /><span 
                className='absolute right-3 top-[50%] transform -translate-y-[50%] text-gray-500 cursor-pointer hover:text-gray-700'
                onClick={() => setShowPassword(!showPassword)}
              >
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
              </span>
            </div>
            {error && <p className='text-red-500'>{error}</p>}
            <button 
              className='w-[50%] h-[50px] bg-[#6abfdb] text-white font-bold rounded-2xl shadow-gray-400 shadow-lg hover:bg-[#5a9bcf] transition-all duration-300' disabled={loading}>
              {loading?"Loading...":"Signup"}
            </button>
            <p className='cursor-pointer' onClick={()=>navigate("/login")}>Already Have An Account ? <span className='text-[#20c7ff] text-[bold]'>Login</span></p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Signup