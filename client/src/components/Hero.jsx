import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
    const navigate =useNavigate();
  return (
    <div
      style={{ backgroundImage: `url(${assets.gradientBackground})` }}
      className='px-4 sm:px-20 xl:px-32 relative flex flex-col w-full justify-center bg-cover bg-no-repeat min-h-screen'
    >
        <div className='text-center mb-6'>
            <h1 className='text-3xl sm:text-5xl md:text-6xl 2xl:text-7xl font-semibold mx-auto leading-[1.2'>
                Create amazing content<br/> <span className='text-primary'>
                    with AI tools
                    </span>
            </h1>
            <p>Transform your content creation with our suite of premium AI tools. Write articles , generate images , and enhance your workflow. </p>
        </div>
        <div className='flex flex-wrap justify-center gap-4 text-sm max-sm:text-xs'>
            <button onClick={()=>{
                navigate('/ai')
            }}className='bg-primary text-white px-10 py-3 rounded-lg hover:scale-102 active:scale-95 transition cursor-pointer'>
                Start creating now
            </button>
            <button className='bg-white px-10 py-3 rounded-lg border border-gray-300 hover:scale-102 active:scale-95 transition cursor-pointer'>
                Watch demo
            </button >

        </div>
        <div className='flex items-center gap-4 mt-8 mx-auto text-gray-600'>
            <img src={assets.user_group} alt="" className='h-8'/>100+ users and still counting
        </div>

    </div>
    
  )
}

export default Hero