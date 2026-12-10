import CategoryForm from "@/components/CategoryForm";

function Index(){
    const id = crypto.randomUUID()
    console.log(id)
    return(
        <div className="text-center">
            <div className="p-4 flex flex-col items-center">
                <h1 className="text-xl font-bold mb-4">Category Page</h1>
                <CategoryForm id={id}/>
            </div>
        </div>
    )
}

export default Index