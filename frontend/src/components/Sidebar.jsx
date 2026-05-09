import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import dp from '../assets/dp.png'
import { CiSearch } from "react-icons/ci"
import { BiLogOutCircle } from "react-icons/bi"
import serverUrl from '../utils/serverUrl'
import useOtherUsers from '../customHooks/getOtherUser'
import { setUserData } from '../../redux/userSlice'
import { setOtherUsers } from '../../redux/userSlice'

function Sidebar() {
  useOtherUsers();
 const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userData, otherUsers } = useSelector(state => state.user);
  const [search, setSearch] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filteredUsers, setFilteredUsers] = useState([]);

  useEffect(() => {
    setFilteredUsers(otherUsers);
  }, [otherUsers]);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchText.trim()) {
      setFilteredUsers(otherUsers);
      return;
    }
    setFilteredUsers(
      otherUsers.filter(
        user =>
          (user.name || user.username || '')
            .toLowerCase()
            .includes(searchText.toLowerCase())
      )
    );
  };

  // Logout handler
  const handleLogout = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
      dispatch(setUserData(null));
      dispatch(setOtherUsers([]));
      alert('Logged out!');
      navigate("/login");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="lg:w-[22%] w-full h-full bg-slate-200 flex flex-col">
      <div className="w-full min-h-[320px] bg-gradient-to-br from-[#6abfdb] to-[#3a8dbe] rounded-b-[30%] shadow-lg flex flex-col gap-4 relative px-6 pt-8 pb-6">
        {/* Search */}
        {!search ? (
          <div className="absolute top-8 right-8">
            <button
              className="w-[40px] h-[40px] rounded-full flex justify-center items-center bg-white shadow-lg hover:bg-slate-100 transition cursor-pointer"
              aria-label="Search"
              onClick={() => setSearch(true)}
            >
              <CiSearch size={24} className="text-[#6abfdb]" />
            </button>
          </div>
        ) : (
          <form
            className="absolute top-8 right-8 w-[220px] h-[40px] bg-white shadow-gray-500 shadow-lg flex items-center gap-2 rounded-full px-4"
            onSubmit={handleSearch}
          >
            <button
              type="submit"
              className="cursor-pointer flex items-center justify-center"
              aria-label="Search"
            >
              <CiSearch className="w-[22px] h-[22px] text-[#6abfdb]" />
            </button>
            <input
              type="text"
              placeholder="Search users..."
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              className="w-full h-full p-2 outline-none border-none bg-transparent text-gray-700 cursor-text"
              autoFocus
            />
            <button
              type="button"
              className="ml-2 text-[#6abfdb] font-bold cursor-pointer hover:text-blue-600"
              onClick={() => {
                setSearch(false);
                setSearchText('');
                setFilteredUsers(otherUsers);
              }}
            >
              ✕
            </button>
          </form>
        )}

        {/* App Title */}
        <h1 className="text-white font-bold text-2xl text-center mb-4 tracking-wide drop-shadow">HelloChat</h1>

        {/* Current User Profile & Logout */}
        <div className="flex items-center gap-3 mb-5 justify-between">
          <div className="flex items-center gap-3">
            <div className="w-[52px] h-[52px] rounded-full overflow-hidden shadow-lg bg-white flex-shrink-0 border-2 border-white">
              <img src={userData?.image || dp} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
              <h2 className="text-white font-semibold text-base">{userData?.name || "Guest"}</h2>
              <p className="text-blue-100 text-xs">{userData?.email || ""}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 rounded-full bg-white shadow hover:bg-blue-100 transition cursor-pointer flex items-center justify-center"
            title="Logout"
          >
            <BiLogOutCircle size={26} className="text-[#3a8dbe]" />
          </button>
        </div>

        {/* Other Users - Horizontal Scroll */}
        <div className="w-full">
          <h3 className="text-white font-semibold text-sm mb-2">Other Users</h3>
          <div
            className="relative"
            style={{ maxWidth: '100%', width: '100%' }}
          >
            <div
              className="flex gap-3 overflow-x-auto pb-2"
              style={{
                maxWidth: '100%',
                scrollbarWidth: 'thin',
                scrollbarColor: '#bae6fd #e0f2fe'
              }}
            >
              {Array.isArray(filteredUsers) && filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <div
                    key={user._id}
                    className="w-[44px] h-[44px] rounded-full overflow-hidden shadow bg-white flex-shrink-0 border border-blue-200 hover:border-blue-500 transition-all cursor-pointer flex flex-col items-center justify-center"
                    title={user.name || user.username}
                  >
                    <img
                      src={user.image || dp}
                      alt={user.name || user.username}
                      className="w-full h-full object-cover"
                    />
                    <span className="text-[10px] text-blue-700 font-medium mt-1 truncate w-full text-center">
                      {user.name || user.username}
                    </span>
                  </div>
                ))
              ) : (
                <span className="text-blue-100 text-xs">No other users found.</span>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* You can add chat list or navigation below */}
      <div className="flex-1 px-6 py-6 overflow-y-auto">
        {/* Example: Add chat list or navigation here */}
      </div>
    </div>
  )
}

export default Sidebar