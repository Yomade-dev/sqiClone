import logo from './assets/co.jpg'
import './Nav.css'



const navLink = [
    "About",
    "Programmes",
    "Admissions",
    "E-portal",
    "Sqi Scholarship",
    "News",
    "Contact",
];

function Nav() {
    return (
        <nav className='nav'>
            <img src={logo} alt="" className='nav-logo' />

            <ul className='nav-link'>
                {navLink.map((links) => (
                    <li>{links} <span className="arrow">▾</span></li>
            ))}
            </ul>
        </nav>
    );
}

export default Nav;