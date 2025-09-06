import React, { useState } from "react";
import { ShoppingCart, Heart, Star } from "lucide-react";
import "./styles.css";

interface ProductVariant {
  id: string;
  name: string;
  price: number;
  stock: number;
}

interface Product {
  id: string;
  name: string;
  image: string;
  basePrice: number;
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isOnSale?: boolean;
  salePrice?: number;
}

interface ProductCardProps {
  product: Product;
  onAddToCart?: (productId: string, variantId: string) => void;
  onToggleFavorite?: (productId: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onToggleFavorite,
}) => {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [isFavorited, setIsFavorited] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddToCart = async () => {
    if (!product.inStock || selectedVariant.stock === 0) return;
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    onAddToCart?.(product.id, selectedVariant.id);
    setIsLoading(false);
  };

  const handleToggleFavorite = () => {
    setIsFavorited(!isFavorited);
    onToggleFavorite?.(product.id);
  };

  const currentPrice =
    product.isOnSale && product.salePrice
      ? product.salePrice
      : selectedVariant.price;

  const isOutOfStock = !product.inStock || selectedVariant.stock === 0;

  return (
    <div className="product-card">
      {product.isOnSale && <div className="badge">Sale</div>}

      <button onClick={handleToggleFavorite} className="favorite-btn">
        <Heart
          className={`icon-heart ${isFavorited ? "favorited" : "not-favorited"}`}
        />
      </button>

      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src =
              "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop&crop=center";
          }}
        />
        {isOutOfStock && (
          <div className="out-of-stock-overlay">
            <span>Out of Stock</span>
          </div>
        )}
      </div>

      <div className="product-details">
        <div className="rating">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`icon-star ${
                i < Math.floor(product.rating) ? "filled" : "empty"
              }`}
            />
          ))}
          <span className="rating-text">
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        <h3 className="product-title">{product.name}</h3>

        <div className="variant-selector">
          <label>Options</label>
          <select
            value={selectedVariant.id}
            onChange={(e) =>
              setSelectedVariant(
                product.variants.find((v) => v.id === e.target.value) ||
                  product.variants[0]
              )
            }
            disabled={isOutOfStock}
          >
            {product.variants.map((variant) => (
              <option
                key={variant.id}
                value={variant.id}
                disabled={variant.stock === 0}
              >
                {variant.name}{" "}
                {variant.stock === 0
                  ? "(Out of Stock)"
                  : `(${variant.stock} left)`}
              </option>
            ))}
          </select>
        </div>

        <div className="price-section">
          <span className="current-price">${currentPrice.toFixed(2)}</span>
          {product.isOnSale && (
            <span className="old-price">
              ${selectedVariant.price.toFixed(2)}
            </span>
          )}
        </div>

        {!isOutOfStock && selectedVariant.stock <= 5 && (
          <p className="low-stock">Only {selectedVariant.stock} left in stock</p>
        )}

        <button
          onClick={handleAddToCart}
          disabled={isOutOfStock || isLoading}
          className={`add-to-cart-btn ${
            isOutOfStock
              ? "disabled"
              : isLoading
              ? "loading"
              : "enabled"
          }`}
        >
          {isLoading ? (
            <div className="spinner" />
          ) : (
            <>
              <ShoppingCart className="icon-cart" />
              {isOutOfStock ? "Out of Stock" : "Add to Cart"}
            </>
          )}
        </button>
      </div>
    </div>
  );
};

//Carousel
const Carousel: React.FC<{ products: Product[] }> = ({ products }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const prev = () =>
    setCurrentIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  const next = () =>
    setCurrentIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));

  return (
    <div className="carousel">
      <button className="carousel-btn left" onClick={prev}>
        ◀
      </button>
      <div className="carousel-slide">
        <img src={products[currentIndex].image} alt={products[currentIndex].name} />
        <h3>{products[currentIndex].name}</h3>
      </div>
      <button className="carousel-btn right" onClick={next}>
        ▶
      </button>
    </div>
  );
};

const App: React.FC = () => {
  const sampleProducts: Product[] = [
    {
      id: "1",
      name: "Wireless Headphones",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      basePrice: 299.99,
      variants: [
        { id: "black", name: "Black", price: 299.99, stock: 15 },
        { id: "white", name: "White", price: 309.99, stock: 8 },
      ],
      rating: 4.8,
      reviewCount: 1247,
      inStock: true,
      isOnSale: true,
      salePrice: 249.99,
    },
    {
      id: "2",
      name: "Smart Watch",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
      basePrice: 399.99,
      variants: [
        { id: "silver", name: "Silver", price: 399.99, stock: 0 },
        { id: "gold", name: "Gold", price: 499.99, stock: 5 },
      ],
      rating: 4.6,
      reviewCount: 892,
      inStock: true,
    },
    {
      id: "3",
      name: "Mechanical Keyboard",
      image:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop",
      basePrice: 199.99,
      variants: [
        { id: "blue", name: "Blue Switch", price: 199.99, stock: 0 },
        { id: "red", name: "Red Switch", price: 189.99, stock: 0 },
      ],
      rating: 4.9,
      reviewCount: 456,
      inStock: false,
    },
    {
      id: "4",
      name: "Laptop Stand",
      image:
        "https://images.unsplash.com/photo-1593642634367-d91a135587b5?w=400&h=400&fit=crop",
      basePrice: 49.99,
      variants: [{ id: "standard", name: "Standard", price: 49.99, stock: 20 }],
      rating: 4.5,
      reviewCount: 320,
      inStock: true,
    },
    {
      id: "5",
      name: "Gaming Mouse",
      image:
        "https://images.unsplash.com/photo-1615820758360-0f9e94a93313?w=400&h=400&fit=crop",
      basePrice: 59.99,
      variants: [
        { id: "black", name: "Black", price: 59.99, stock: 12 },
        { id: "white", name: "White", price: 64.99, stock: 5 },
      ],
      rating: 4.7,
      reviewCount: 890,
      inStock: true,
      isOnSale: true,
      salePrice: 49.99,
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>E-commerce Product Showcase</h1>
        <p>Responsive product cards with carousel and modern layout</p>
      </div>

      
      <Carousel products={sampleProducts} />

      
      <div className="product-grid">
        {sampleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default App;
