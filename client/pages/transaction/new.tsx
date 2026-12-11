import TransactionForm from "@/components/TransactionForm";


function Index(){
    const id = crypto.randomUUID()
    return (
        <div>

            <div>
                <TransactionForm id={id}/>
            </div>

        </div>
    )
}

export default Index