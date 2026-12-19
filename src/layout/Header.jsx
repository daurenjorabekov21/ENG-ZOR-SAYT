import { Link } from 'react-router-dom'
import header_img from "../assets/img/header_img.png"
import header_img_1 from "../assets/img/header_img_1.png"
import yurak from "../assets/img/yurak.png"
import korzinka from "../assets/img/korzinka.png"
export default function Header() {
    return (
        <header className="header">

            <div className="container">
                <div className="header_block">
                    <div className='header_box'>
                        <img src={header_img} alt="" />
                        <h3 className='header_title'>Алматы</h3>
                        <input className='header_input' type="text" placeholder='Поиск по товарам' />
                        <div className='header_box_3'>
                            <img src={header_img_1} alt="" />
                            <img className='yurak' src={yurak} alt="" />
                            <img className='yurak' src={korzinka} alt="" />
                        </div>
                    </div>
                    <div className='nav'>
                        <Link className='header_title_1' to="/">HOME</Link>
                        <Link className='header_title_1' to="/about">ABOUT</Link>
                        <Link className='header_title_1' to="/contact">CONTACT</Link>
                    </div>
                    <div className='nav_1'>
                        <Link className='header_title_1' to="/">HOME</Link>
                        <Link className='header_title_1' to="/about">ABOUT</Link>
                        <Link className='header_title_1' to="/contact">CONTACT</Link>
                        <Link className='header_title_1' to="/lorem">LOREM</Link>
                        <Link className='header_title_1' to="/">HOME</Link>
                        <Link className='header_title_1' to="/about">ABOUT</Link>
                        <Link className='header_title_1' to="/custombutton">CONTACT</Link>
                    </div>
                </div>


            </div>
        </header>
    )
}