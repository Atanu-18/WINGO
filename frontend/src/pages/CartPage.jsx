import React from 'react'
import { IoArrowBack } from "react-icons/io5";
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CartItemCard from '../Components/CartItemCard';

function CartPage() {
    const {cartItems} = useSelector(state => state.user)
    const navigate = useNavigate()
    return (
        <div className='min-h-screen bg-[#fff9f6] flex justify-center p-6'>
            <div className='w-full max-w-[800px]'>
                <div className='flex items-center gap-[20px] mb-6 '>
                    <div className=' z-[10]'>
                        <IoArrowBack size={35} className='text-[#ff4d2d] cursor-pointer' onClick={() => navigate("/")} />
                    </div>
                    <h1 className='text-2xl font-bold text-start'>Your Cart</h1>
                </div>
                {cartItems?.length == 0 ? (
                    <p className='text-gray-500 text-lg text-center font-medium'>Your Cart is Empty</p>
                ) : (
                    <div className='space-y-4'>
                        {cartItems?.map((item,index)=>(
                            <CartItemCard data={item} key={index}/>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default CartPage