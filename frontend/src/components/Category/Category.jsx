import "./Category.css";
import {
  FaMobileAlt,
  FaLaptop,
  FaTshirt,
  FaBook,
  FaUtensils
} from "react-icons/fa";

const categories = [
  {
    name: "Mobiles",
    icon: <FaMobileAlt />,
    color: "#3B82F6"
  },
  {
    name: "Laptops",
    icon: <FaLaptop />,
    color: "#8B5CF6"
  },
  {
    name: "Fashion",
    icon: <FaTshirt />,
    color: "#EC4899"
  },
  {
    name: "Books",
    icon: <FaBook />,
    color: "#10B981"
  },
  {
    name: "Utensils",
    icon: <FaUtensils />,
    color: "#F59E0B"
  },
 
];

function Category() {
  return (
    <section className="category-section">

      <h2>Shop By Category</h2>

      <div className="category-grid">

        {categories.map((category, index) => (
          <div className="category-card" key={index}>

            <div
              className="category-icon"
              style={{ background: category.color }}
            >
              {category.icon}
            </div>

            <h3>{category.name}</h3>

            <button>Explore</button>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Category;