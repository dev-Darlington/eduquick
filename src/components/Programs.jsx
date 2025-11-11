import {programs} from "../assets/programs"
import Title from "./Title"

const Programs = () => {

  return (
    <div id="Programs" className="max-w-11/12 mx-auto mb-10 flex flex-col items-center justify-between gap-10 lg:mt-25">
        <Title subtitle="Our Programs" title="What We Offer"/>
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
        {programs.map((program) => {
          return(
            <div className="relative basis-2/6">
                <img className="w-full block rounded-lg" src={program.img} alt="" />
                <div className="flex flex-col items-center justify-center text-white absolute top-0 left-0 bottom-0 right-0 rounded-[10px] cursor-pointer transition-all duration-400 pt-[70%] opacity-0 hover:opacity-100 hover:pt-0" style={{backgroundColor: `rgba(0, 15, 152, 0.3)`}}>
                  <img className="w-16 mb-2.5" src={program.icon} alt="" />
                  <p>{program.title}</p>
                </div>
            </div>
          )
        })}
        </div>
    </div>
  )
}
export default Programs