import React, { useEffect, useState } from 'react'
import { IoArrowBack } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { FaUtensils } from "react-icons/fa";
import { useRef } from 'react';
import axios from "axios"
import { serverUrl } from '../App';
import { setmyshopData } from '../redux/ownerSlice';
import { ClipLoader } from 'react-spinners';



function EditItem() {
    const navigate = useNavigate()
    const myshopData = useSelector(state => state.owner.myshopData)
    const {itemId} = useParams()
    const [currentItem, setCurrentItem] = useState(null)

    const [name, setName] = useState("")
    const [price, setPrice] = useState(0)
    const [foodType, setFoodType] = useState("")
    const [category, setCategory] = useState("")

    const [loading, setLoading] = useState(false)

    const categories = [
        "Snacks",
        "Main Course",
        "Desserts",
        "Pizza",
        "Burgers",
        "Sandwiches",
        "South Indian",
        "North Indian",
        "Chinese",
        "Fast Food",
        "Others"
    ]

    const [frontendImage, setFrontendImage] = useState("")
    const [backendImage, setBackendImage] = useState(null)
    const dispatch = useDispatch()

    const handleImage = (e) => {
        const file = e.target.files[0]
        setBackendImage(file)
        setFrontendImage(URL.createObjectURL(file))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()  // not refresh
        setLoading(true)
        try {
            const formData = new FormData()
            formData.append("name", name) // ei name form send korbo
            formData.append("category", category)
            formData.append("foodType", foodType)
            formData.append("price", price)

            if (backendImage) {
                formData.append("image", backendImage)
            }
            const result = await axios.post(`${serverUrl}/api/item/edit-item/${itemId}`, formData, { withCredentials: true });
            dispatch(setmyshopData(result.data))
            // console.log(result.data);
            setLoading(false)
            navigate("/")
        } catch (error) {
            console.log(error);
            setLoading(false)
        }
    }

    useEffect(()=>{
        const handleGetItemById = async()=>{
            try {
                const result = await axios.get(`${serverUrl}/api/item/get-by-id/${itemId}`,{withCredentials: true})
                setCurrentItem(result.data)
            } catch (error) {
                console.log(error);
            }
        }
        handleGetItemById()
    },[itemId])

    useEffect(()=>{
        setName(currentItem?.name || "")
        setFrontendImage(currentItem?.image || "")
        setPrice(currentItem?.price || 0)
        setFoodType(currentItem?.foodType || "")
        setCategory(currentItem?.category || "")
    },[currentItem])

    return (
        <div className='flex justify-center flex-col items-center p-6 bg-gradient-to-br from-orange-50 relative to-white min-h-screen'>
            <div className='absolute top-[20px] left-[20px] z-[10] mb-[10px]'>
                <IoArrowBack size={35} className='text-[#ff4d2d] cursor-pointer' onClick={() => navigate("/")} />
            </div>

            <div className='max-w-lg w-full bg-white shadow-2xl rounded-2xl p-8 border border-orange-100'>
                <div className='flex flex-col items-center mb-6'>
                    <div className='bg-orange-100 p-4 rounded-full mb-4'>
                        <FaUtensils className='text-[#ff4d2d] w-16 h-16' />
                    </div>
                    <div className='block text-3xl font-extrabold text-gray-900'>
                        Edit Food
                    </div>
                </div>
                <form className='space-y-5' onSubmit={handleSubmit}>
                    <div>
                        <label className='text-sm font-medium text-gray-700 mb-1'>Name</label>
                        <input type="text" placeholder='Enter Food Name' className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:right-2 focus:ring-orange-500' onChange={(e) => setName(e.target.value)} value={name} />
                    </div>
                    <div>
                        <label className='text-sm font-medium text-gray-700 mb-1'>Food Image</label>
                        <input type="file" accept='image/*' className='w-full px-4 py-2 border rounded-lg cursor-pointer focus:outline-none focus:right-2 focus:ring-orange-500' onChange={handleImage} />
                        {frontendImage &&
                            <div className='mt-4'>
                                <img src={frontendImage} alt="" className='w-full h-46 object-cover rounded-lg border' />
                            </div>
                        }
                    </div>

                    {/* price */}
                    <div>
                        <label className='text-sm font-medium text-gray-700 mb-1'>Price</label>
                        <input type="Number" placeholder='00.00' className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:right-2 focus:ring-orange-500' onChange={(e) => setPrice(e.target.value)} value={price} />
                    </div>

                    {/* category */}
                    <div>
                        <label className='text-sm font-medium text-gray-700 mb-1'>Select Category</label>
                        <select className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:right-2 focus:ring-orange-500' onChange={(e) => setCategory(e.target.value)} value={category}>
                            <option value="">Select Category</option>
                            {categories.map((cate,index)=>(
                                <option value={cate} key={index}>{cate}</option>
                            ))}
                        </select>
                    </div>

                    {/* food type */}
                    <div>
                        <label className='text-sm font-medium text-gray-700 mb-1'>Select Food Type</label>
                        <select className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:right-2 focus:ring-orange-500' onChange={(e) => setFoodType(e.target.value)} value={foodType}>
                            <option value="">Select Food Type</option>
                                <option value="veg" >veg</option>
                                <option value="Non-Veg">Non-Veg</option>
                        </select>
                    </div>

                    {/* save button  */}
                    <button className='w-full bg-[#ff4d2d] text-white px-6 py-3 rounded-lg font-medium shadow-md hover:bg-orange-500 hover:shadow-lg cursor-pointer transition-all duration-200' disabled={loading}>
                        {loading?<ClipLoader size={20} color='white'/>:"Save"}
                        
                    </button>
                </form>
            </div>
        </div>
    )
}

export default EditItem