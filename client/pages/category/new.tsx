import CategoryForm from "@/components/CategoryForm";

function Index(){
    const id = crypto.randomUUID()
    console.log(id)
    return(
        <div>
            <div>
                <CategoryForm id={id}/>
            </div>
        </div>
    )
}

export default Index