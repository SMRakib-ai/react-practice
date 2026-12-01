
import logo from '../assets/logo.png'
import Register from '../assets/Register.png'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="w-full">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="shrink-0">
          <img src={logo} alt="Logo" />
        </div>

        {/* Menu */}
        <div className="flex-1 flex justify-center">
          <ul className="flex items-center gap-x-7 text-sm whitespace-nowrap">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/course">Courses</Link></li>
            <li><Link to="/deals">Deals</Link></li>
            <li><Link to="/success">Success</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/register">Register</Link></li>
          </ul>
        </div>

        {/* Register Button */}
        <div className="shrink-0">
          <Link to="/register">
            <img src={Register} alt="Register" />
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default Navbar


