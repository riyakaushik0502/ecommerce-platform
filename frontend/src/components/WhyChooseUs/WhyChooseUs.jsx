import "./WhyChooseUs.css";
import {
  FaTruck,
  FaShieldAlt,
  FaUndo,
  FaHeadset
} from "react-icons/fa";

const features = [
  {
    icon: <FaTruck />,
    title: "Free Delivery",
    desc: "Free shipping on orders above ₹999"
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure Payment",
    desc: "100% Safe & Secure Payments"
  },
  {
    icon: <FaUndo />,
    title: "Easy Returns",
    desc: "7 Days Hassle-Free Return"
  },
  {
    icon: <FaHeadset />,
    title: "24x7 Support",
    desc: "Customer support anytime"
  }
];

function WhyChooseUs() {
  return (
    <section className="why">

      <h2>Why Choose ShopEasy?</h2>

      <div className="why-grid">

        {features.map((item, index) => (

          <div className="why-card" key={index}>

            <div className="why-icon">

              {item.icon}

            </div>

            <h3>{item.title}</h3>

            <p>{item.desc}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default WhyChooseUs;