
 import React from "react";
 import  Styles  from './home.module.css';

   function Home(){
    return(
        <div className={Styles.container}>
          <h1><b>Home page</b></h1>
          <p>Store is a modern online shopping platform created with a mission to make high-quality products easily available to everyone.
             We aim to provide a seamless and enjoyable shopping experience for our customers, whether they are buying everyday essentials or special items. Over the years,
              we have grown into a trusted destination for thousands of shoppers around the world, offering both variety and reliability.Our journey began
               with a simple idea: to create a platform where customers could shop with confidence and ease. What started as a small vision has now evolved into
                a fully functional e-commerce platform serving a growing community of loyal customers. We believe that online shopping should be straightforward, trustworthy,
                 and efficient for everyone.</p>
        


          <div className="image">
            <img style={{height:"200px",width:"200px",margin:"40px"}} src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRGsQ05L2IE-KeGqnhmwkgSpkL0xSTyAnk6ccWW8xqdPyQe54lF6-fLpGKfERoAewSEM9qYRutKEsFZOijSHKvbu5vdOj0DX_UblYK90TelCGaX0dZrHUxHQQ"/>
            <img  style={{height:"200px",width:"200px",margin:"40px"}} src="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSHRDg1bCD7O20TG20oY07eSBe3X6qNg8oTr2LSzKBve-CkSpKlsZTCFZiISsgZ8sMknYEmZHCeUt4tpDoJFZtVu5k2XT6_JzJbP68Md8orHoC-WWB1NVp0Eg"/>
            <img  style={{height:"200px",width:"200px",margin:"40px"}} src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQsZOcB0nncywNQoTpLlWrxlv97aQf2r2VW9_1RxNuNQbjrzhsY3_xVlEzGgwCpd3P1Hq1l9Wm7Cde-ub_FIMPSXqOmwwOsDhv39AAhZUKucQovnRdnXz4M"/>
            <img style={{height:"200px",width:"200px",margin:"40px"}}  src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSFKfgpY0uSyLX4q-fyLmaMcEHilJJx78rnyYHAsq2wMx6h5_aaRHGNygUjkRrRKih_k_y2b5QzxTcb8C77nxoHgbGIC1401drPNRfAdGJOJ3wMPwH46Byyog"/>
          </div>
        
          
        </div>
    )
   } export default Home