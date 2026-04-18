import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Footer from "../components/Footer";

export default function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await axios.get(`http://localhost:5000/api/products/${id}`);
      setProduct(res.data);
      setActiveImage(res.data.images?.[0] || res.data.image);
    };
    fetchProduct();
  }, [id]);

  if (!product) return <p style={{ padding: 40 }}>Loading...</p>;

  // 🛒 ADD TO CART ONLY
  const handleAddToCart = () => {
    addToCart(product);
  };

  // 💳 BUY NOW → ADD + GO TO PAYMENT
  const handleBuyNow = () => {
    addToCart(product);
    navigate("/checkout");
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.left}>
          <img src={activeImage} style={styles.mainImage} />

          <div style={styles.thumbnailRow}>
            {(product.images || [product.image]).map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setActiveImage(img)}
                style={styles.thumbnail}
              />
            ))}
          </div>
        </div>

        <div style={styles.right}>
          <h1>{product.name}</h1>
          <h2>{product.price} birr</h2>

          <div style={styles.buttons}>
            <button onClick={handleAddToCart} style={styles.cartBtn}>
              🛒 Add to bucket
            </button>

            <button onClick={handleBuyNow} style={styles.buyBtn}>
              Buy now
            </button>
          </div>

       
        </div>
      </div>

      <Footer />
    </div>
  );
}


/* ================= GLOW STYLES ================= */

const styles = {
  page: {
    background: "linear-gradient(180deg,#f8fafc,#ffffff)",
    minHeight: "100vh",
    paddingTop: 40,
  },

  container: {
    display: "flex",
    gap: 60,
    maxWidth: 1200,
    margin: "auto",
    padding: 40,
    background: "#ffffff",
    borderRadius: 30,
    boxShadow: "0 0 40px rgba(34,197,94,0.15)",
  },

  left: { flex: 1 },

  imageCard: {
    position: "relative",
    padding: 30,
    borderRadius: 25,
    background: "#f9fafb",
    boxShadow:
      "0 0 0 2px rgba(34,197,94,0.2), 0 20px 50px rgba(34,197,94,0.25)",
  },

  discount: {
    position: "absolute",
    top: 20,
    left: 20,
    width: 60,
    height: 60,
    borderRadius: "50%",
    background: "#1e3a8a",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
  },

  mainImage: {
    width: "100%",
    height: 360,
    objectFit: "contain",
  },

  thumbnailRow: {
    display: "flex",
    gap: 15,
    marginTop: 25,
  },

  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 14,
    padding: 6,
    background: "#fff",
    cursor: "pointer",
    objectFit: "contain",
    border: "1px solid #e5e7eb",
    transition: "0.3s",
  },

  right: { flex: 1 },

  category: {
    color: "#6b7280",
    letterSpacing: 1,
  },

  title: {
    fontSize: 32,
    margin: "10px 0",
    color: "#111827",
  },

  rating: {
    color: "#f59e0b",
    marginBottom: 20,
  },

  price: {
    fontSize: 36,
    color: "#16a34a",
  },

  buttons: {
    display: "flex",
    gap: 20,
    margin: "30px 0",
  },

  cartBtn: {
    padding: "16px 28px",
    background: "#ecfdf5",
    border: "2px solid #22c55e",
    borderRadius: 16,
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 0 12px rgba(34,197,94,0.4)",
  },

  buyBtn: {
    padding: "16px 36px",
    background: "#22c55e",
    color: "#fff",
    border: "none",
    borderRadius: 16,
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 0 20px rgba(34,197,94,0.6)",
  },

  descBox: {
    marginTop: 30,
    padding: 25,
    borderRadius: 20,
    background: "#f0fdf4",
    boxShadow:
      "0 0 0 2px rgba(34,197,94,0.2), 0 10px 30px rgba(34,197,94,0.25)",
    lineHeight: 1.7,
  },
};
