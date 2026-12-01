function CourseCard(props){
    return(
        <div className="w-140 h-47 bg-white flex items-start text-left gap-x-6">
            <img src={props.img} alt="Course" />
            <div className=" text-xl text-black items-start ">
                <h1 className='font-semibold text-[25px] '>
                    {props.title}
                    </h1>
                    <p className='text-gray-400 text-[16px]'>
                        some quicq example text to build on the card title
                        <br />
                        and make up the bulk of the card
                    </p>
                    <p className='text-blue-400 text-[16px]'>
                        Price : 20$
                    </p>
            </div>
        
        </div>
    )
}
export default CourseCard