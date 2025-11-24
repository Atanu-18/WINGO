import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { serverUrl } from '../App'
import { useSelector } from "react-redux";
import { useDispatch } from 'react-redux'
import { setShopsInMyCity, setUserData } from '../redux/userSlice';

function useGetShopByCity() {
  
  const disPatch = useDispatch()

  const {currentCity} = useSelector(state => state.user)
  useEffect(()=>{
    const fetchShops = async() => {
        try {
            const result = await axios.get(`${serverUrl}/api/shop/get-by-city/${currentCity}`, {withCredentials: true})
            // console.log(result); 
            disPatch(setShopsInMyCity(result.data))
            console.log(result.data);   
        } catch (error) {
            console.log(error);
        }
        
    }
    fetchShops()
  },[currentCity, disPatch])
}

export default useGetShopByCity