import { Link } from 'react-router'

function ErrorPage() {
  return (
    <>
    <div>this page doesn't exist. please go back</div><br></br>
    <Link className='links' to="/">Go to Home</Link>
    </>
  )
}

export default ErrorPage