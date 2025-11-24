import axios from 'axios';
import React from 'react'
import { MdModeEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import { serverUrl } from '../App';
import { useDispatch } from 'react-redux';
import { setmyshopData } from '../redux/ownerSlice';

function OwnerItemCard({data}) {
    const navigate = useNavigate()
    const disPatch = useDispatch()
    const handleDeleteItem = async(itemId)=>{
    try {
        const result = await axios.get(`${serverUrl}/api/item/delete/${data._id}`, {withCredentials: true})
        disPatch(setmyshopData(result.data))
    } catch (error) {
        console.log(error);
    }
  }
  return (
    <div className='bg-white w-full max-w-2xl flex rounded-lg shadow-md overflow-hidden border border-[#ff4d2d]'>
        <div className='w-36 flex-shrink-0 bg-gray-50'>
            <img src={data.image} alt="" className='w-full h-full object-cover'/>
        </div>
        <div className='flex flex-col justify-between p-3 flex-1'>
            <div className=''>
                <h2 className='text-base font-extrabold text-[#ff4d2d]'>{data.name}</h2>
                <p><span className='font-medium text-gray-70'>Category:</span> {data.category}</p>
                <p><span className='font-medium text-gray-70'>Food Type:</span> {data.foodType}</p>
            </div>
            <div className='flex items-center justify-between'>
                <div className='text-[#ff4d2d] font-bold'>Price: {data.price}</div>
                <div className='flex items-center gap-2'>
                    <div className='cursor-pointer p-2 rounded-full hover:bg-[#ff4d2d]/10 text-[#ff4d2d]' onClick={()=>navigate(`/edit-item/${data._id}`)}>
                        <MdModeEdit size={16}/>
                    </div>
                    <div className='cursor-pointer p-2 rounded-full hover:bg-[#ff4d2d]/10 text-[#ff4d2d]' onClick={handleDeleteItem}>
                        <MdDelete size={16}/>
                    </div>
                </div>
                
                
                
            </div>
        </div>
    </div>
  )
}

export default OwnerItemCard