
import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import Login from './Login'
import axios from 'axios';
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast';
function Signup() {
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/'


    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();
    const onSubmit = async (data) => {
        try {
            const userInfo = {
                fullname: data.fullname,
                email: data.email,
                password: data.password
            };
            const res = await axios.post("http://localhost:8001/user/signup", userInfo);

            if (res.data) {
                toast.success("Signup Successful");
                localStorage.setItem("Users", JSON.stringify(res.data.user));
                navigate(from, { replace: true });
            }

        } catch (err) {
            if (err.response) {
                toast.error("Error : " + err.response.data.message)
            }
        }
    };

    return (
        <div className='flex h-screen items-center justify-center '>

            <div className='w-[500px]'>

                <div className=" border rounded-lg mt-8 px-8 pb-8 model-box  border-black-500 bg-gray-200">

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Link to='/' className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                            ✕
                        </Link>


                        <h3 className="font-bold text-lg mt-8">signup</h3>

                        <div className='mt-4 space-y-2'>
                            <span>Name</span>
                            <br />
                            <input
                                type="text"
                                placeholder='Enter your Name'
                                className='w-80 px-3 rounded outline-none mt-1'
                                {...register('fullname', { required: true })}
                            />  <br />
                            {errors.fullname && (<span className='text-sm text-red-500'>this field is required</span>)}
                        </div>

                        <div className='mt-4 space-y-2'>
                            <span>Email</span>
                            <br />
                            <input
                                type="email"
                                placeholder='Enter your Email'
                                className='w-80 px-3 rounded outline-none mt-1'
                                {...register('email', { required: true })}
                            /><br />
                            {errors.email && (<span className='text-sm text-red-500'>this field is required</span>)}

                        </div>

                        <div className='mt-4 space-y-2'>
                            <span>Password</span>
                            <br />
                            <input
                                type="password"
                                placeholder='Enter your Password'
                                className='w-80 px-3 rounded outline-none mt-1'
                                {...register('password', { required: true })}
                            /><br />
                            {errors.password && (<span className='text-sm text-red-500'>this field is required</span>)}
                        </div>

                        <div className='flex justify-between mt-2'>
                            <button
                                type='submit'
                                className='bg-red-500 text-white rounded px-3 py-1.5 mt-4'
                            >
                                Signup
                            </button>

                            <div className='mt-7 text-xl'>
                                Have account?{" "}
                                <button type='button' className='underline text-blue-700 cursor-pointer'
                                    onClick={() => document.getElementById('my_modal_3').showModal()}
                                >
                                    Login
                                </button>

                            </div>
                        </div>
                    </form>
                    <Login />
                </div>
            </div>

        </div>

    )
}

export default Signup




