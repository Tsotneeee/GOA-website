import { Link } from 'react-router'

function NavBar() {
  return (
    <>
        <nav>
            <Link className='links' to="/">Home</Link>
            <Link className='links' to="/components/about.jsx">About Us</Link>
            <Link className='links' to="/components/courses.jsx">Courses</Link>
        </nav>
    </>
  )
}

export default NavBar