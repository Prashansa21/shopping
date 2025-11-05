
import React,{ useState } from "react";
import productData from "../products.json"
import { Link } from 'react-router-dom';
import SelectedCategory from "../components/SelectedCategory";

const title = <h2>Search Your Open From Thousand of Products</h2>;
const decs = "We have the largest collection of products";
const bannerList = [
  {
    iconName: "icofont-users-alt-4",
    text: "1.5 Million Customers",
  },
  {
    iconName: "icofont-notification",
    text: "More then 2000 Marchent",
  },
  {
    iconName: "icofont-globe",
    text: "Buy Anything Online",
  },
];
const Banner = () => {
  const [searchInput, setSearchInput] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(productData);

  const handleSearch = e => {
    const searchTerm = e.target.value;
    setSearchInput(searchTerm);

    const filtered = productData.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()));
    setFilteredProducts(filtered);
  }

  return <div className="banner-section style-4">
     <div className="container">
        <div className="banner-content">
          {title}
          <form>
             <SelectedCategory select={"all"}/>
            <input type="text" name="search" id="search" placeholder="search your product" value=
            {searchInput} onChange={handleSearch}/>
            <button type="sumbit">
              <i className="icofont-search"></i>
            </button>
          </form>
          <p>{decs}</p>
          <ul className="lab-u1">
            {
               searchInput && filteredProducts.map((product,i) => <li key={i}>
                <Link to={`/shop/${product.id}`}>{product.name}</Link>
              </li> )
            }  
          </ul>
        </div>
      </div>
    </div>;
};

export default Banner;

