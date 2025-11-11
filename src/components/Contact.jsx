import Title from "./Title";
import msg_icon from '../assets/msg-icon.png'
import mail_icon from '../assets/mail-icon.png'
import phone_icon from '../assets/phone-icon.png'
import location_icon from '../assets/location-icon.png'
import arrow from "../assets/white-arrow.png"
import { useForm, ValidationError } from '@formspree/react';

const Contact = () => {
    const formInputStyle = {
        display: "block",
        width: "100%",
        background: "#ebecfe",
        padding: "15px",
        outline: 0,
        marginBottom: "15px",
        marginTop: "5px",
        resize: "none"
    }
    const [state, handleSubmit] = useForm("xwpwgdkp");
    if (state.succeeded) {
      return <p>Thanks for joining!</p>;
    }
  return (
    <div id="Contact" className="max-w-[90%] my-20 mx-auto">
      <Title subtitle="Contact us" title="get in touch" />
      <div className="flex flex-col md:flex-row pt-20 gap-15 md:gap-0 items-baseline justify-between">
        <div className="md:basis-[48%] text-[#676767]">
          <h3 className="inline-flex items-center mb-5 text-[#000f38] font-semibold text-2xl">Send Us A Message <img className="w-[35px] ml-2.5" src={msg_icon} alt="" /></h3>
          <p className="max-w-[450px] leading-[1.3]">
            Feel free to reach out through contact form or find our contact information below.
            Your feedback, questions, and suggestions are important to us as we strive to provide
            exceptional service to our university community.
          </p>
          <ul>
            <li className="flex items-center gap-2 my-5"><img className="w-5" src={mail_icon} alt="" />Contact@dev-Darlington</li>
            <li className="flex items-center gap-2 my-5"><img className="w-5" src={phone_icon} alt="" />+234-91-5981-6313</li>
            <li className="flex items-center gap-2 my-5"><img className="w-5" src={location_icon} alt="" />Rumuodara Port Harcourt, Nigeria</li>
          </ul>
        </div>
        <div className="md:basis-[48%]">
            <form action="https://formspree.io/f/xwpwgdkp" onSubmit={handleSubmit}>
                <label htmlFor="name">Your name</label>
                <input style={formInputStyle} type="text" name="name" id="name" placeholder="Enter your name" required/>
                <ValidationError prefix="Name" field="name" errors={state.errors}/>
                <label htmlFor="phone_number">Phone number</label>
                <input style={formInputStyle} type="number" name="phone_number" id="phone_number" placeholder="Enter your number" required/>
                <ValidationError prefix="Phone" field="phone_number" errors={state.errors}/>
                <label htmlFor="message">Message</label>
                <textarea style={formInputStyle} name="message" id="message" rows={4} placeholder="Enter your message" required></textarea>
                <ValidationError prefix="Message" field="message" errors={state.errors}/>
                <button className="flex items-center gap-5 px-8 py-4 bg-blue-800 text-white rounded-full" disabled={state.submitting}>Submit Now <img width="20" src={arrow} alt/></button>
            </form>
                <span className="block my-5">sending...</span>
        </div>
      </div>
    </div>
  );
};
export default Contact;
