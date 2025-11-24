import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { serverUrl } from '../App'
import { useSelector } from "react-redux";
import { useDispatch } from 'react-redux'
import { setitemsInMyCity, setUserData } from '../redux/userSlice';

function useGetItemsByCity() {
  
  const disPatch = useDispatch()

  const {currentCity} = useSelector(state => state.user)
  useEffect(()=>{
    const fetchItems = async() => {
        try {
            const result = await axios.get(`${serverUrl}/api/item/get-by-city/${currentCity}`, {withCredentials: true})
            // console.log(result); 
            disPatch(setitemsInMyCity(result.data))
            console.log(result.data);   
        } catch (error) {
            console.log(error);
        }
        
    }
    fetchItems()
  },[currentCity, disPatch])
}

export default useGetItemsByCity