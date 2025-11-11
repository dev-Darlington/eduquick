import Title from "./Title"
import gallery_1 from "../assets/gallery-1.png"
import gallery_2 from "../assets/gallery-2.png"
import gallery_3 from "../assets/gallery-3.png"
import gallery_4 from "../assets/gallery-4.png"
import arrow from "../assets/white-arrow.png"

const Campus = () => {
  return (
    <div id="Campus" className="w-[90%] mx-auto my-20 text-center">
        <Title subtitle="Gallery" title="Campus Photos"/>
        <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-5 overflow-hidden mb-10">
            <img className="w-[47.5%] md:w-[23%] rounded-sm" src={gallery_1} alt="" />
            <img className="w-[47.5%] md:w-[23%] rounded-sm" src={gallery_2} alt="" />
            <img className="w-[47.5%] md:w-[23%] rounded-sm" src={gallery_3} alt="" />
            <img className="w-[47.5%] md:w-[23%] rounded-sm" src={gallery_4} alt="" />
        </div>
        <button className="inline-flex items-center justify-between gap-5 px-10 py-4 bg-blue-800 text-white rounded-full">See more here <img width="20" src={arrow} alt/></button>
    </div>
  )
}
export default Campus