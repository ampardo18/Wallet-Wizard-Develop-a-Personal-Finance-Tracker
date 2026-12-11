import React, { useState } from 'react';
import CategorySelect from './CategorySelect';
import { useRouter} from 'next/router';
import {MoveLeft} from 'lucide-react'

const TransactionForm = ({id}:{id:string}) => {
    const router = useRouter();
    const [formData, setFormData] = useState({
        id,
        name:'',
        date:'',
        description:'',
        amount: '',
        category_id:''
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData, 
            [name]: value
        })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        fetch(`${process.env.NEXT_PUBLIC_API_HOST}/api/transaction/${id}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({...formData, amount: parseFloat(formData.amount)})
        }).then((response) => response.json())
          .then((data) => {
            console.log(data)
            router.push("/")
          })
        console.log('Form data submitted: ', formData)
    }

    return(
        <div className='min-h-screen px-4 py-6'>
            <div
                onClick={() => router.replace('/Dashboard')}
                className='back-button'
            >
                <MoveLeft/>
            </div>
            <form onSubmit={handleSubmit} className="form-design">
                <h2 className="text-xl font-bold text-center">Add Transaction</h2>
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
                <div className="flex flex-col mb-1">
                    <label>Date</label>
                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="w-full border-2 rounded p-1 focus:outline-none"
                    />
                </div>
                <div className="flex flex-col mb-1">
                    <label>Description</label>
                    <input
                        type="text"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        className="w-full border-2 rounded p-1 focus:outline-none"
                    />
                </div>
                <div className="flex flex-col mb-1">
                    <label>Amount ($)</label>
                    <input
                        type="number"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        required
                        className="w-full border-2 rounded p-1 focus:outline-none"
                    />
                </div>
                <div className="flex flex-col mb-1">
                    <label>Category</label>
                    <CategorySelect 
                        value={formData.category_id}
                        onChange={handleChange}
                
                    />
                </div>
                <button type="submit" className="main-button mt-4">Add Transaction</button>
            </form>
        </div>
    )
}

export default TransactionForm;