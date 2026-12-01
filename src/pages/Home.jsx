import About from '../assets/About.jpg'
import Fundamental from '../assets/Fundamental.png'
import web from '../assets/web.png'
import photo from '../assets/photo.png'
import motion from '../assets/motion.png'
import marketing from '../assets/marketing.png'
import javascript from '../assets/javascript.png'
import image1 from '../assets/image1.png'
import Student1 from '../assets/Student1.png'
import CourseCard from '../components/CourseCard'
import Student2 from '../assets/Student2.png'
import Student3 from '../assets/Student3.png'
import Student4 from '../assets/Student4.png'
import Student5 from '../assets/Student5.png'
import Sign from '../assets/Sign.png'
import Rating from '../assets/Rating.png'
import StudentCard from '../components/StudentCard'
function Home() {
  return (
   <>

    <div className="w-[1130px] h-[700px] ">
    <img src={About} alt="about" />
</div>
<div className="w-[606px] h-[190px] bg-white-200  mx-auto flex flex-col items-center justify-center text-center ">
    <h1 className='text-4xl text-black text-bold '>
        Discover our popular
        <br />
        Courses
    </h1>
    <p className='mb-20'>
        a long established fact that a readerwill be distracted by thereadable
        <br />
        content of a page when looking at his layout
    </p>
</div>
<div className=" grid grid-cols-2 gap-x-6 gap-y-6">
<CourseCard
    img={Fundamental}
    title="Fundamental of UI/UX Design"
/>
<CourseCard
    img = {web}
    title = "Full STack Web Development"
/>
<CourseCard
img = {photo}
title = "PHotography Basic Rules"
/>
<CourseCard
    img={motion}
    title="Motion Graphics"
/>
<CourseCard
    img={marketing}
    title="Digital Marketting"
/>
<CourseCard
    img={javascript}
    title="Javascript Basic to advanced"
/>
</div>
<button className='bg-blue-500 py-2 w-67 h-14 mx-auto text-2xl font-bold'>
    See More Courses
</button>

    <div className="w-[1130px] h-201.5 bg-white py-10 flex ">
    <img src={image1} alt="image1.png" />
    <div className="w-151 h-136  py-20 bg-white items-center text-left px-10">
        <h1 className='text-3xl'>Explore The elearning Institute</h1>
        <p>There are many variations of passages of Lorem Ipsum available, but the <br /> majority have suffered alteration in some form, by injected humour, or <br />randomised words which don't look even slightly believable. If you are <br /> going to use a passage of Lorem Ipsum, you need to be sure. <br /> <br />

Anything embarrassing hidden in the middle of text. All the Lorem Ipsum <br />generators on the Internet tend to repeat predefined.</p>
    </div>
</div>
<div className="bg-blue-400 w-[1130px] h-[300px] text-left mb-10">
     <h1 className='text-4xl px-20 text-white py-10'>Ready to join?</h1>
     <p className='text-white px-20 '>It is a long established fact that a reader will be distracted by the <br /> readable content of a page when looking at its layout.</p>
     <div className="flex justify-end px-20 -mt-24">
        <button className=' px-15 bg-white text-2xl text-black '>Register</button>
        </div>
</div>
<div className="w-[549px] h-30 bg-white mb-10 mt-10">
    <h1 className='text-4xl text-left'>
        Meet Our Successfull <br />
        Student
    </h1>

</div>
<p className='text-left -mt-7'>It is a long established fact that a reader will be distracted by the <br />readable content of a page when looking at its layout.</p>

<div className="grid grid-cols-4 gap-x-10">
<StudentCard
    img={Student1}
    Name="Awlad Hossain"
    title="UIUX Designer"
/>
<StudentCard
    img={Student2}
    Name="Jannatul Islam"
    title="Motion Design"
/>
<StudentCard
    img={Student3}
    Name="Imran Hossain"
    title="Graphic Designer"
/>
<StudentCard
    img={Student4}
    Name="Nishi Akter"
    title="Web Developer"
/>
</div>
<button className='bg-blue-400 w-37 h-14 flex flex-1 text-center mx-auto justify-center mb-20 py-2 -mt-25'>
    View All
    </button>
    <h1 className='text-3xl font-bold justified-center  '>
        Some Students Feedback</h1>
        <p className='justified-center mb-20'>It is a long established fact that a reader will be distracted by the readable <br />content of a page when looking at its layout.</p>
<div className="w-[520px] h-84 bg-amber-100 flex justify-between items-center">
<img src={Sign} alt="Sign.png" />
<img src={Rating}alt="Rating.png" />
<p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem.</p>
</div>
<div className="w-210 h-125 bg-white justify-center mx-auto m-10 ">
<h1 className='text-4xl text-black font-bold text-center'>Freequently Asked Questions</h1>
<p className='text-center '>It is a long established fact that a reader will be distracted by the readable <br />content of a page when looking at its layout.</p>
<button className='w-200 h-15 mt-5 mb-5 bg-gray-300 text-left px-15'>What other services are you compatible with?</button>
<p>There are many variations of passages of available, but the majority have suffered alteration in <br />some form, by injected humour, or randomised words which don't look even slightly believable. If <br />you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything <br />embarrassing hidden in the middle of text. All the generators on the.</p>

</div>

</>
  )
}

export default Home