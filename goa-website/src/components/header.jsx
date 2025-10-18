import { Link } from 'react-router'

function Header(props) {
  return (
    <>
        <header className='flex justify-between'> {/* icon img */}
        <img className='shadow-[#050806] shadow-2xl w-40 h-40' src="/goa_img1.jpg"
         alt="there is a problem in loading the image" />
        
        <div className=' mt-10 '> {/* Titles */}
          <h1 className='text-[#0def86] text-5xl font-bold'>{props.title}</h1>
          <br />
          {/* render is subtitle == yes*/}
          {props.subtitle == "yes" && <h2 className=' text-[#0ed277e7] text-3xl font-normal text-center'>Join GOA become a chad</h2>}
          
        </div>
          
        {/* navbar components */}
        <nav>
            <Link className='links' to="/">Home</Link>
            <Link className='links' to="/components/about.jsx">About Us</Link>
            <Link className='links' to="/components/courses.jsx">Courses</Link>
        </nav>
      </header>
    </>
  )
}

export default Header;