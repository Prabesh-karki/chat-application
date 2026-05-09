import React from 'react'
import dp from '../assets/dp.png'
import { IoCameraOutline } from "react-icons/io5"
import { IoIosArrowBack } from "react-icons/io";
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setUserData} from '../../redux/userSlice'
import axios from 'axios'
import serverUrl from "../utils/serverUrl";

function Profile() {
  const { userData } = useSelector(state => state.user);
  let dispatch=useDispatch();
  let navigate = useNavigate();

  let [name,setName]=React.useState(userData?.name || "" )
  let [frontendImage,setFrontendImage]=React.useState(userData?.image || dp)
  let [backendImage,setBackendImage]=React.useState(null)
  let Image=React.useRef();
  let [saving,setSaving]=React.useState(false);

    React.useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const res = await axios.get(`${serverUrl}/api/user/current`, { withCredentials: true });
        dispatch(setUserData(res.data.user));
      } catch (err) {
        console.error("Error fetching current user:", err);
      }
    };
    fetchCurrentUser();
  }, [dispatch]);

  React.useEffect(() => {
    setName(userData?.name || "");
    setFrontendImage(userData?.image || dp);
  }, [userData]);


  const handleImageChange=(e)=>{
    let file=e.target.files[0];
    if(file){
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
    }
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      let formData = new FormData();
      formData.append("name", name);
      if (backendImage) {
        formData.append("image", backendImage);
      }
      let res = await axios.put(`${serverUrl}/api/user/profile`, formData, { withCredentials: true });
      setSaving(false);
      dispatch(setUserData(res.data.user));
      alert(res.data.message);
      navigate("/");
    } catch (err) {
      setSaving(false);
      alert("Error updating profile", err);
    }
  };

  return (
    <div className='w-full min-h-screen bg-slate-200 p-4'>
      <div className='fixed top-[20px] left-[20px] w-[50px] h-[50px] cursor-pointer' onClick={()=>navigate("/")}><IoIosArrowBack className='w-[50px] h-[50px] text-gray-600'/></div>
      <div className='max-w-[600px] mx-auto'>
       <div className='bg-white rounded-lg shadow-lg p-6 mb-6 relative'>
  {/* Profile Image Section */}
  <div className='relative w-[150px] mx-auto mb-6 flex justify-center items-center'>
    <img 
      src={frontendImage} 
      alt="Profile" 
      className='w-[150px] h-[150px] rounded-full border-4 border-[#6abfdb]' 
    />
    <div
      className='absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-lg cursor-pointer'
      onClick={() => Image.current.click()}
    >
      <IoCameraOutline size={24} className='text-[#6abfdb]'/>
    </div>
  </div>
</div>

          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Profile</h2>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className='flex flex-col gap-4'>
              <input type="file" accept='image/*' ref={Image} hidden onChange={handleImageChange}/>
              <input 
                type="text" 
                placeholder="Enter your name..." 
                className='w-full border-2 border-gray-300 rounded-lg p-3 
                          outline-none focus:border-[#6abfdb] shadow-sm
                          transition duration-300'onChange={(e)=>setName(e.target.value)} value={name}
              />
              <input 
                type="text" 
                readOnly 
                className='w-full border-2 border-gray-300 rounded-lg p-3 
                          outline-none bg-gray-50 shadow-sm text-gray-400' value={userData?.username}
              />
              <input 
                type="email" 
                readOnly 
                className='w-full border-2 border-gray-300 rounded-lg p-3 
                          outline-none bg-gray-50 shadow-sm text-gray-400' value={userData?.email}
              />
            </div>
            
            <button 
              type="submit"
              className='w-full py-3 bg-[#6abfdb] text-white font-bold 
                        rounded-xl shadow-lg hover:bg-[#5a9bcf] 
                        transition-all duration-300'disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>
      </div>
    
  )
}

export default Profile