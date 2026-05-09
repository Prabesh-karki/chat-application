import React from 'react'
import axios from 'axios'
import serverUrl from '../utils/serverUrl'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'
import { useDispatch } from 'react-redux'
import { setUserData } from '../../redux/userSlice'

function Login() {
let navigate = useNavigate();
  let [showPassword, setShowPassword] = React.useState(false);
    let [email,setEmail]=useState("");
    let [password,setPassword]=useState("");
    let[loading,setLoading]=useState(false);
    let [error, setError] = useState(null);
    let dispatch = useDispatch();
    
   const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let res = await axios.post(`${serverUrl}/api/auth/login`, {
        email,
        password,
      }, { withCredentials: true });
      dispatch(setUserData(res.data.user));
      setEmail("");
      setPassword("");
      setLoading(false);
      setError(null);
      alert("Login successful! Redirecting to home...");
      navigate("/");
    } catch (err) {
      setLoading(false);
      if (err.response) {
        console.error("Response Error:", err.response.data);
        setError(`Error: ${err.response.data.message}`);
      } else if (err.request) {
        console.error("Request Error:", err.request);
        setError("Error: No response from server. Please try again later.");
      } else {
        console.error("Error:", err.message);
        setError(`Error: ${err.message}`);
      }
    }
  };
  return (
    <div className='w-full h-[100vh] bg-slate-300 flex items-center justify-center'>
      <div className='w-full max-w-[500px] h-[600px] bg-white rounded-lg shadow-gray-400 shadow-lg flex flex-col gap-[10px]'>
        <div className='w-full h-[200px] bg-[#6abfdb] rounded-b-[30%] shadow-gray-400 shadow-lg flex items-center justify-center'>
          <h1 className='text-gray-600 font-bold text-[40px]'>Login to <span className='text-white'>HelloChat</span></h1>
        </div>
        <form className="w-full flex flex-col gap-[20px] px-4" onSubmit={handleLogin}>
          <div className='w-full flex flex-col items-center justify-center gap-[15px]'>
            <input 
              type="email" 
              placeholder='Email' 
              className='w-[80%] h-[50px] border-2 border-gray-300 rounded-lg p-2 outline-none focus:border-[#6abfdb] mb-[10px]' onChange={(e)=>setEmail(e.target.value)} value={email}
            />
            <div className='w-[80%] h-[50px] border-gray-300 overflow-hidden rounded-lg shadow-gray-400 shadow-lg relative'>
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder='Password' 
              className='w-full h-full p-2 border-2 outline-none focus:border-[#6abfdb]  mb-[20px] rounded-lg' onChange={e=>setPassword(e.target.value)} value={password}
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
              {loading ? "Loading..." : "Login"}
            </button>
            <p className='cursor-pointer' onClick={()=>navigate("/signup")}>Create An Account ? <span className='text-[#20c7ff] text-[bold]'>Signup</span></p>
          </div>
        </form>
      </div>
    </div>
  )
}


export default Login