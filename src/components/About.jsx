import about_img from "../assets/about.png";
import play_icon from "../assets/play-icon.png";

const About = () => {
    const p_style = {
    color: "#676767",
    marginBottom: "15px"
    }
  return (
    <div id="About" className="w-[90%] mx-auto my-25 flex flex-col md:flex-row items-center justify-between">
      <div className="relative basis-full md:basis-[40%] order-2 md:order-1">
        <img className="w-full rounded-lg" src={about_img} alt="" />
        <img className="w-[60px] absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" src={play_icon} alt="" />
      </div>
      <div className="basis-full md:basis-[56%] mb-5 md:mb-0 order-1 md:order-2">
        <h3 className="font-semibold text-[1rem] text-[#212ea0] uppercase">About university</h3>
        <h2 className="max-w-[400px] my-2.5 text-[35px] text-[#000f38]">Nurturing Tomorrow's Leaders Today</h2>
        <p style={p_style}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi
          inventore libero quia consectetur quisquam eum eveniet consequatur
          dolor blanditiis aut impedit repellat molestias, pariatur, vero
          doloremque temporibus. Soluta numquam vitae optio sunt qui corporis
          ullam!
        </p>
        <p style={p_style}>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt, vero.
          Nobis omnis in quos vero sunt a nihil impedit. Expedita nemo fugit
          sapiente cumque harum.
        </p>
        <p style={p_style}>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorem
          itaque praesentium adipisci nesciunt beatae cum autem sed dolores odio
          nemo ullam, iste nulla veritatis unde dignissimos tempore assumenda.
          Fuga dignissimos officia magni cumque non impedit quaerat?
        </p>
      </div>
    </div>
  );
};
export default About;
