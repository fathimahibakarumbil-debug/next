import Image from "next/image";
import Styles from './navbar.module.css';
import Link from "next/link";



    function Navbar(){
        return(
            <div>
                <nav className={Styles.navbar}>
                    <div className={Styles.logo}><h1><i><b>StOrE</b></i></h1></div>
                    <input type="text" placeholder="Search" className={Styles.search}/>
                    <Link href= "/home" className={Styles.link}><h2><b>Home</b></h2></Link>
                    <Link href= "/product" className={Styles.link}><h2><b>Product</b></h2></Link>
                     <Link href= "/about" className={Styles.link}><h2><b>About</b></h2></Link>
                    <Link href= "/contact" className={Styles.link}><h2><b>Contact</b></h2></Link>
                     
                    
                   
                    
                </nav>
            </div>
        )
    } export default Navbar