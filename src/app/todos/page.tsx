const Todos = async () => {
    const res = await fetch("http://localhost:3000/api/todos", {
        headers: { "Content-Type": "application/json" },
    })
    const data = await res.json()
    console.log(data)


    // return (
    //     <div className='w-full min-h-screen h-fit grid grid-cols-4 gap-5'>
    //         {JSON.stringify(data)}
    //     </div>
    // )
}

export default Todos