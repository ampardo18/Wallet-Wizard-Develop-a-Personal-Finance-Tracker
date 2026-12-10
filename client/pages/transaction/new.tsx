import TransactionForm from "@/components/TransactionForm";


function Index(){
    const id = crypto.randomUUID()
    return (
        <div className="text-center">

            <div className="p-4 flex flex-col items-center">
                <h1 className="text-xl font-bold mb-4">Transaction Page</h1>
                <TransactionForm id={id}/>
            </div>

        </div>
    )
}

export default Index