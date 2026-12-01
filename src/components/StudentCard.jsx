function StudentCard(props){
    return(
        <div className="w-[250px] h-100 bg-white mt-10 mb-10">
            <img src={props.img} alt="Student1.png" />
            <h1 className='text-center text-3xl text-black font-bold'>
                {props.Name}
            </h1>
            <p className='-mt-5'>
                {props.title}
            </p>
        </div>
    )
}
export default StudentCard