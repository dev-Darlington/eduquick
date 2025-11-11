import Title from "./Title";
import next_btn from "../assets/next-icon.png";
import back_btn from "../assets/back-icon.png";
import user_1 from "../assets/user-1.png";
import user_2 from "../assets/user-2.png";
import user_3 from "../assets/user-3.png";
import user_4 from "../assets/user-4.png";
import { useRef, useState } from "react";

const Testimonials = () => {
  const slider = useRef()
  const [horizontal, setHorizontal] = useState(0)
  const users = [
    {
      name: "Nicole Geoffrey",
      location: "Kansas, US",
      img: user_1,
    },
    {
      name: "Darlington Nwanne",
      location: "Owerri, Nigeria",
      img: user_2,
    },
    {
      name: "Aria Jamilton",
      location: "Istanbul, Turkey",
      img: user_3,
    },
    {
      name: "Bright Ashley",
      location: "Preston, England",
      img: user_4,
    },
  ];
  function slideForward () {
    if(horizontal > -50) {
        setHorizontal(horizontal - 25)
    }
    slider.current.style.transform = `translateX(${horizontal}%)`
  }
  function slideBackward () {
    if(horizontal < 0) {
        setHorizontal(horizontal + 25)
    }
    slider.current.style.transform = `translateX(${horizontal}%)`
  }
  return (
    <div
      id="Testimonials"
      className="
        w-[90%]
        mx-auto my-20
      "
    >
      <Title subtitle="Testimonials" title="What our students say" />
      <div
        className="
            px-10 md:px-20 py-0
            relative
          "
      >
        <div>
          <img
            src={next_btn}
            alt=""
            className="
                    w-[50px]
                    p-3.5
                    bg-blue-800
                    rounded-[50%]
                    cursor-pointer
                    absolute top-[50%] right-0 translate-y-[-50%]
                  "
            onClick={slideForward}
          />
          <img
            src={back_btn}
            alt=""
            className="
                    w-[50px]
                    p-3.5
                    bg-blue-800
                    rounded-[50%]
                    cursor-pointer
                    absolute top-[50%] left-0 translate-y-[-50%]
                  "
            onClick={slideBackward}
          />
        </div>
        <div
          className="
                overflow-hidden
                slider
              "
        >
          <ul
            className="
                    mx-auto
                    flex overflow-x-hidden
                    w-[400%] md:w-[200%]
                    transition duration-500
                    "
            ref={slider}
          >
            {users.map((user) => {
              return (
                <li className="w-1/2 px-2 md:px-5">
                  <div
                    className="
                            slide
                            p-10
                            text-[#676767]
                            leading-[1.4]
                            rounded
                          "
                    style={{boxShadow: "0 0 20px rgba(0, 0, 0, 0.1)"}}
                  >
                    <div
                      className="
                                user_info
                                flex items-center gap-2.5 mb-5 text-[15px]
                              "
                    >
                      <img className="w-16 rounded-[50%] mr-2.5" style={{border: "3px solid #212ea0"}} src={user.img} alt="" />
                      <div>
                        <h3 className="text-[#212ea0] font-semibold">{user.name}</h3>
                        <span>{user.location}</span>
                      </div>
                    </div>
                    <p>
                      Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                      Nisi vitae dolor iusto nihil praesentium et dolorem
                      accusamus blanditiis provident illo, eos, quis possimus
                      quia natus harum odit. Quo atque enim quis ratione sunt
                      excepturi.
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};
export default Testimonials;
