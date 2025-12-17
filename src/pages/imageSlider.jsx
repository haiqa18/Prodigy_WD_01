import { useEffect, useState } from "react";
import "./imageSlider.css"; // Import CSS file


import chip from '../images/intel-processor.png';
import gaming from '../images/gaming-console.png';
import intel from '../images/scanner.png';
import keyboard from '../images/keyboard.png';
import mouse from '../images/mouse.png';
import instagram from '../images/instagram.png';
import dell from '../images/dell.png';
import intel_logo from '../images/intel.png';
import lenovo from '../images/lenovo.png';
import hp from '../images/hp.png';
import apple from '../images/apple.png';



const HomeStart = () => {
    const [imageIndex, setImageIndex] = useState(0);
    
    useEffect(() => {
        const interval = setInterval(() => {
            setImageIndex((prevIndex) => (prevIndex + 1) % 5);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    document.querySelector(".why-us").classList.add("show");
                    document.querySelector(".why-heading").classList.add("fade-in-top");
                    document.querySelectorAll(".why-box").forEach(box => {
                        if (box.classList.contains("box1")) box.classList.add("fade-in-left");
                        else if (box.classList.contains("box2")) box.classList.add("fade-in-top");
                        else if (box.classList.contains("box3")) box.classList.add("fade-in-left");
                        else if (box.classList.contains("box4")) box.classList.add("fade-in-bottom");
                        else box.classList.add("fade-in-right");
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });

        observer.observe(document.querySelector(".why-us"));
        return () => observer.disconnect();
    }, []);

    const images = [chip, gaming, intel, keyboard, mouse];
    const backgrounds = ["#6b6b6b", "#d7d7d7", "#232a31cc", "#41567ee8", "#1d2951e8"];


    return (
        <div>
            <section className="slider-main">
                <div className="container">
                    <div className="logo">
                        <a href="#"><img src= {instagram} alt="logo" /></a>
                    </div>
                    <div className="slider-content-wrap">
                        <div className="slider-content">
                            <h2 className="heading-style-2">Intel® Core™ i7 Processor</h2>
                            <p className="image-description">Delivers powerful performance and smooth multitasking, ideal for demanding tasks, productivity, and everyday use.</p>
                            <h3 className="heading-style-2">Rs.10000</h3>
                        </div>
                    </div>
                </div>
                <div className="slider-images">
                    {images.map((src, index) => (
                        <img 
                            key={index} 
                            className={index === imageIndex ? "active" : "inactive"} 
                            src={src} 
                            alt="product" 
                        />
                    ))}
                </div>
                <div id="backgrounds">
                    {backgrounds.map((color, index) => (
                        <div 
                            key={index} 
                            className="background" 
                            style={{ background: color, opacity: index === imageIndex ? 1 : 0 }}
                        />
                    ))}
                </div>
            </section>
            
            {/* Section to Display Company Names */}
    <section className="company-logos">
        <div className="company-content">
            <h2 className="heading-style-2">COMPANIES</h2>
            <div className="companies">
                <img className="company" src= {hp}/>
                <img className="company" src= {intel_logo}/>
                <img className="company" src= {lenovo}/>
                <img className="company" src= {dell}/>
                <img className="company" src= {apple}/>
            </div>
        </div>
    </section>

            <section className="why-us hidden">
                <div className="why-container">
                    <div className="top_div">
                        <div className="why-box box1">40+ Qualified Experts</div>
                        <div className="why-box box2">10% More Availability</div>
                        <h2 className="why-heading">Why Us?</h2>
                    </div>
                    <div className="bottom_div">
                        <div className="why-box box3">99% Success Rate</div>
                        <div className="why-box box4">Comprehensive Consultation</div>
                        <div className="why-box box5">Our Platform's Features Lead the Way</div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomeStart;
