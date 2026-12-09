import {useRouter} from 'next/router'
import CategoryList from "@/components/CategoryList"
import TransactionList from "@/components/transactionList"

function Dashboard() {
    const router = useRouter()
    return(
        <div className='min-h-screen px-4 py-6'>
            <header className='flex justify-between'>
                <h2 className='font-bold text-xl'>Welcome, User!</h2>
                <button className='md:cursor-pointer font-bold rounded-lg bg-red-400 h-10 w-20 transform transition-transform duration-200 hover:scale-110' onClick={() => router.replace('/Login')}>Log Out</button>
            </header>
            <CategoryList/>
            <TransactionList/>
        </div>
    )
}

export default Dashboard