import HeroImg from './assets/bg-hero.png'
import './Hero.css'

function Hero(){
    return (
        <section className='hero'>
            <div className="text-area">
                <h1>Study to <br /> become a <br />global talent</h1>
                <p>Learn new tech skills using a world-class curriculum from top <br />industry experts in an accredited institution</p>

                <button className='hero-btn'>Start Now</button>
            </div>

            {/* <div className="hero-img">
                <img src={HeroImg} alt="olodos" />
            </div> */}
        </section>
    );
}

export default Hero;