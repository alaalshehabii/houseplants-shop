import Header from "../components/Header";
import ProductCard from "../components/ProductCard";

function ProductListingPage() {
  const plants = [
  { 
    id: 1, 
    name: "Snake Plant", 
    price: 12, 
    img: "https://thewateringcan.ca/wp-content/uploads/2021/03/6-Laurentii-snake-scaled-1-scaled-scaled.jpg", 
    category: "Low Light" 
  },
  { 
    id: 2, 
    name: "ZZ Plant", 
    price: 20, 
    img: "https://www.ugaoo.com/cdn/shop/files/1_af764eda-b091-4320-953d-e4de57387c54.jpg?v=1741698812&width=3840", 
    category: "Low Light" 
  },
  { 
    id: 3, 
    name: "Monstera", 
    price: 25, 
    img: "https://www.ourhouseplants.com/imgs-content/monstera-deliciosa-moss-pole.jpg", 
    category: "Tropical" 
  },
  { 
    id: 4, 
    name: "Rubber Plant", 
    price: 22, 
    img: "https://masonhome.in/cdn/shop/files/293.png?v=1749103339", 
    category: "Tropical" 
  },
  { 
    id: 5, 
    name: "Peace Lily", 
    price: 18, 
    img: "https://radhakrishnaagriculture.in/cdn/shop/files/peacelily.jpg?v=1709184309", 
    category: "Flowering" 
  },
  { 
    id: 6, 
    name: "Aloe Vera", 
    price: 10, 
    img: "https://m.media-amazon.com/images/I/81XWpVvk5AL._AC_UF1000,1000_QL80_.jpg", 
    category: "Succulent" 
  }
];


  const categories = [...new Set(plants.map(p => p.category))];

  return (
    <div>
      <Header />

      <h2 style={{ textAlign: "center", marginTop: 20 }}>Browse Our Houseplants</h2>

      {categories.map((cat) => (
        <section key={cat}>
          <h3 className="category-title">{cat} Plants</h3>

          <div className="grid">
            {plants.filter(p => p.category === cat).map(p => (
              <ProductCard key={p.id} plant={p} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductListingPage;
