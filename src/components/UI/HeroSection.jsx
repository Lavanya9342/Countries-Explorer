import {FaLongArrowAltRight} from "react-icons/fa";



export const HeroSection =() => 
{
    return <main className="hero-section main">
            <div className="container grid grid-two-cols">
                <div className="hero-content">
                    <h1 className="heading-xl">
                       Journey across the world, one country at a time.
                    </h1>
                    <p className="paragraph">
                        Explore the history, culture, and beauty of nations worldwide with easy search and filtering to find the information you need.
Learn about capitals, languages, regions, and populations through a simple and interactive experience.
Plan your journey or expand your knowledge as you explore the world one country at a time
                    </p>
                    <button className="btn btn-darken btn-inline bg-white-box">
                        Starting Expoloring <FaLongArrowAltRight/>
                    </button>
                </div>
                <div className="hero-image">
                   <img
  src="pic.png"
  alt="world is beauty"
  className="banner-image"
  style={{ height: '600px' }}
/>

                </div>
                </div>
                </main>

    
}