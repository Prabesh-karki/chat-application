import { useEffect } from 'react'
import { useDispatch ,useSelector} from 'react-redux'
import axios from 'axios'
import { setOtherUsers } from '../../redux/userSlice'
import serverUrl from '../utils/serverUrl'


const useOtherUsers = () => {
  const dispatch = useDispatch();
const { userData } = useSelector(state => state.user);
  useEffect(() => {
    if(!userData){
      dispatch(setOtherUsers([]));
      return;
    }
    const fetchUsers = async () => {
      try {
        const response = await axios.get(`${serverUrl}/api/user/others`, {
          withCredentials: true,
          headers: {
            'Content-Type': 'application/json'
          }
        });
        console.log("Fetched users:", response.data);
        dispatch(setOtherUsers(response.data.users));
      } catch (error) {
        console.error("Error fetching users:", error);
        dispatch(setOtherUsers([]));
      }
    };

    fetchUsers();
  }, [userData,dispatch]);
};

export default useOtherUsers;