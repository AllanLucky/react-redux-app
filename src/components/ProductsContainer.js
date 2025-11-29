import { useEffect } from "react";
import { fetchProducts } from "./redux";
import { connect, useDispatch, useSelector } from "react-redux";

function ProductsContainer() {
  const productsData = useSelector(state => state.product)
  const dispatch = useDispatch()
  useEffect(() => {
    // fetchProducts();
    dispatch(fetchProducts())
  }, []);

  return (
    <div className="container-product">
      {productsData.loading && <p>Loading...</p>}
      {productsData.error && <p>{productsData.error}</p>}

      <div className="products-grid">
        {productsData.products &&
          productsData.products.map((product) => (
            <div key={product.id} className="product-card">
              <img
                src={product.image}
                alt={product.title}
                className="product-image"
              />
              <h3 className="product-title">{product.title}</h3>
              <p className="product-price">${product.price}</p>
              <button className="addToCart">Add To Cart</button> {/* ✅ Inside the card */}
            </div>
          ))}
      </div>
    </div>
  );
}

const mapStateToProps = (state) => ({
  productsData: state.product,
});

const mapDispatchToProps = (dispatch) => ({
  fetchProducts: () => dispatch(fetchProducts()),
});

export default connect(mapStateToProps, mapDispatchToProps)(ProductsContainer);
