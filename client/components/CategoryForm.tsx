import React, { useState } from 'react';
import { useRouter } from 'next/router';
import {MoveLeft} from 'lucide-react'

const CategoryForm = ({id}: {id:string}) => {
    const router = useRouter()
    const [formData, setFormData] = useState({
        name: ''
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value
        })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        fetch(`${process.env.NEXT_PUBLIC_API_HOST}/api/category/${id}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        }).then((response) => response.json())
          .then((data) => {
            console.log(data)
            router.push("/")
         })
        console.log('Form data submitted: ', formData)
    }

    return(
        <div className='min-h-scren px-4 py-6'>
            <div
                onClick={() => router.replace('/Dashboard')}
                className='back-button'
            >
                <MoveLeft/>
            </div>
            <form onSubmit={handleSubmit} className="form-design">
                <h2 className="text-xl font-bold text-center">Add Category</h2>
                <div className="flex flex-col mb-1">
                    <label>Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full border-2 rounded p-1 focus:outline-none"
                    />
                </div>
                <button type="submit" className="main-button mt-4" >Add Category</button>
            </form>
        </div>
        
    )
}

export default CategoryForm