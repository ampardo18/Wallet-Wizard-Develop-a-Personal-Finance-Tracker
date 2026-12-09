import { useRouter } from 'next/router'
import React, {useState} from 'react'
import {MoveLeft, Eye, EyeOff} from 'lucide-react'

function Register(){
    const router = useRouter()
    const [ showPassword, setShowPassword] = useState(false)
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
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

    const handleRegister = async (e: React.FormEvent) => {

    }

    return(
        <div className='min-h-screen select-none px-4 py-6'>
            <div
                onClick={() => router.push('/')}
                className='back-button'
            >
                <MoveLeft/>
            </div>
            <form onSubmit={handleRegister} className='flex flex-col space-y-4 p-4 bg-gray-700 rounded-lg shadow-md max-w-md w-full mx-auto mt-2'>
                <h2 className='font-bold text-xl text-center'>
                    Register
                </h2>
                <div className='flex flex-col mb-1'>
                    <label>First Name</label>
                    <input 
                        type='text'
                        name='first_name'
                        value={formData.first_name}
                        onChange={handleChange}
                        required
                        className='w-full border-2 rounded p-1 focus:outline-none'
                    />
                </div>
                <div className='flex flex-col mb-1'>
                    <label>Last Name</label>
                    <input 
                        type='text'
                        name='last_name'
                        value={formData.last_name}
                        onChange={handleChange}
                        required
                        className='w-full border-2 rounded p-1 focus:outline-none'
                    />
                </div>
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
                            ) : (
                                <Eye className='w-5 h-5'/>
                            )}
                        </button>
                    </div>
                </div>
                <button className='main-button mt-4' onClick={() => router.replace('/Login')}>Register</button>                
            </form>
        </div>
    )
}

export default Register