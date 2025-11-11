import hero_image from '../assets/hero.png'
import dark_arrow from '../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div id='Hero' className="w-full px-7 min-h-screen flex flex-col items-center justify-center space-y-5 text-white" style={{background: `linear-gradient(rgba(8, 0, 58, 0.7), rgba(8, 0, 58, 0.7)), url(${hero_image})`, backgroundSize: "cover", backgroundPosition: "center"}}>
      <div className="hero-text text-center max-w-[500px] md:max-w-[700px] rounded-[10px]">
            <h1 className='text-3xl md:text-5xl font-bold mb-5 md:leading-15'>We ensure better education for a better world</h1>
            <p className='tracking-normal md:tracking-wide'>Our cutting-edge curriculum is designed to empower students with the knowledge, skills, and experiences needed to excel in the dynamic field of education</p>
        </div>
        <button className='inline-flex items-center justify-center gap-3 bg-white text-black py-2 px-10 rounded-full'>Explore More <img className='w-5' src={dark_arrow} alt="" /></button>
    </div>
  )
}
export default Hero