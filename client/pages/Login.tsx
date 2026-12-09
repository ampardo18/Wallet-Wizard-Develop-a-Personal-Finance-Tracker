import React, {useState} from 'react'
import {useRouter} from 'next/router'
import Link from 'next/link'
import { MoveLeft, EyeOff, Eye } from 'lucide-react'


function Login(){
    const router = useRouter()
    const [showPassword, setShowPassword] = useState(false)
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const {name, value} = e.target
        setFormData({
            ...formData,
            [name] : value
        })
    }

    const handleLogin = async (e:React.FormEvent) => {

    }

    return(
        <div className='min-h-screen px-4 py-6'>
            <div
                onClick={() => router.push('/')}
                className='back-button'
            >
                <MoveLeft/>
            </div>
            <form onSubmit={handleLogin} className='flex flex-col space-y-4 p-4 bg-gray-700 rounded-lg shadow-md max-w-md w-full mx-auto mt-2'>
                <h2 className='font-bold text-xl text-center'>
                    Log-in
                </h2>
                <div className='flex flex-col mb-1'>
                    <label>Email</label>
                    <input
                        type='email'
                        name='email'
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className='w-full border-2 rounded p-1 focus:outline-none'
                    /> 
                </div>
                <div className='flex flex-col mb-1'>
                    <label>Password</label>
                    <div className='relative'>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            name='password'
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className='w-full border-2 rounded p-1 focus:outline-none'
                        />
                        <button
                            type='button'
                            onClick={() => setShowPassword((prev) => !(prev))}
                            className='absolute inset-y-0 right-0 flex items-center pr-3 text-white md:cursor-pointer'
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                            {showPassword ? (
                                <EyeOff className='w-5 h-5'/>
                            ) :(
                                <Eye className='w-5 h-5'/>
                            )
                        }

                        </button>
                    </div>  
                </div>
                <button onClick={() => router.replace('/Dashboard')} type='submit' className='main-button mt-4'>Sign-in</button>
                <div className='flex items-center my-2'>
                    <div className="flex-1 h-px bg-white" />
                    <span className="px-2 text-sm text-white">or</span>
                    <div className="flex-1 h-px bg-white" />
                </div>
                <Link href='/Register' className='text-center text-blue-400 underline'>Don't Have an Account? Register Here</Link>
            </form>
        </div>
    )
}

export default Login