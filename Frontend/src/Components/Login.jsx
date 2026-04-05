import React from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import axios from 'axios';
import toast from 'react-hot-toast';
function Login() {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();
    const onSubmit = async (data) => {
        try {
            const userInfo = {
                email: data.email,
                password: data.password
            };
            const res = await axios.post("http://localhost:8001/user/login", userInfo);
            console.log(res.data);
            if (res.data) {
                toast.success("Login Successfully")
                document.getElementById('my_modal_3').close();
                setTimeout(() => {
                    window.location.reload();
                    localStorage.setItem("Users", JSON.stringify(res.data.user));
                }, 1000)

            }

        } catch (err) {
            if (err.response) {
                console.log(err);
                toast.error("Error : " + err.response.data.message)
                setTimeout(() => { }, 1000)
            }
        }
    }


    return (
        <div>
            <dialog id="my_modal_3" className="modal">
                <div className="modal-box">
                    <form onSubmit={handleSubmit(onSubmit)} >
                        {/* <Link to='/' className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</Link> */}
                        <Link to='/'
                            type="button"
                            onClick={() => document.getElementById('my_modal_3').close()}
                            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                        >
                            ✕
                        </Link>



                        <h3 className="font-bold text-lg">Login</h3>
                        <div className='mt-4 space-y-2'>
                            <span>Email</span>
                            <br />
                            <input type="email"
                                placeholder='Enter your Email'
                                className='w-80 px-3 rounded outline-none mt-1'
                                {...register('email', { required: true })}
                            />
                            <br />
                            {errors.email && (<span className='text-sm text-red-500'>this field is required</span>)}
                        </div>


                        <div className='mt-4 space-y-2'>
                            <span>Password</span>
                            <br />
                            <input type="Password"
                                placeholder='Enter your Password'
                                className='w-80 px-3 rounded outline-none mt-1'
                                {...register('password', { required: true })}
                            />
                            <br />
                            {errors.password && (<span className='text-sm text-red-500'>this field is required</span>)}
                        </div>



                        <div className='flex justify-between mt-2'>
                            <button className='bg-red-500 text-white rounded px-3 py-1.5 mt-4'>Login</button>
                            <p className='mt-7'>Not registered?{" "}
                                <Link to='/signup' className='underline text-blue-700 cursor-pointer'>Sign-up</Link></p>
                        </div>
                    </form>
                </div>
            </dialog>
        </div>
    )
}

export default Login
