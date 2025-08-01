import "./Contact.css";
import Otpgenerate from "./Otpgenerate";

function Contact() {
    return (
        <div className="contact-container">
            <div className="contact-left">
                <h2>Contact Us</h2>
         
            </div>
            <div className="contact-right">
                <form>
                    <input type="text" placeholder="Your Name" required />
                    <input type="email" placeholder="Your Email" required />
                    <textarea placeholder="Your Message" rows="5" required></textarea>
                    <button type="submit">Send Message</button>
                </form>
            </div>

            <Otpgenerate/>
        </div>
    );
}

export default Contact;