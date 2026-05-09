import { useEffect, useState} from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../../redux/userSlice";
import axios from "axios";
import serverUrl from "../utils/serverUrl";

const useCurrentUser = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);
    const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const res = await axios.get(`${serverUrl}/api/user/current`, { withCredentials: true });
        dispatch(setUserData(res.data.user));
      } catch (err) {
        if(err.response && err.response.status === 401) {
            dispatch(setUserData(null));}
            else{
        console.error("Error fetching current user:", err);
            }
      }
   finally {
        setLoading(false);
      }
    };
    if (!userData) {
      fetchCurrentUser();
    } else {
      setLoading(false);
    }
  }, [userData, dispatch]);
  return loading;
};

export default useCurrentUser;