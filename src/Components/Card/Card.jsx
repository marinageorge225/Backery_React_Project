import "./Card.css";

const Card = ({ index, product, incrementQuantity, decrementQuantity }) => {
  let { name, ingredients, quantity, price, onsale, category, image } = product;

  return (
    <div className="col-md-4 col-sm-6 p-2">
      <div className="bakery-card position-relative">
        {onsale && <div className="onsale-badge">On Sale</div>}
        <div className="bakery-card-img-wrap">
          <img src={image} alt={name} />
        </div>
        <div className="bakery-card-body">
          <span className="bakery-category">{category}</span>
          <h5 className="bakery-card-title" title={name}>
            {name}
          </h5>
          <p className="bakery-card-ingredients" title={ingredients.join(", ")}>
            {ingredients.join(", ")}
          </p>
          <h4 className="bakery-price">{price} EGP</h4>

          <div className="bakery-qty-row">
            <button
              className="qty-btn"
              onClick={() => decrementQuantity(index)}
            >
              −
            </button>
            <span className="qty-display">{quantity}</span>
            <button
              className="qty-btn"
              onClick={() => incrementQuantity(index)}
            >
              +
            </button>
          </div>

          <button className="bakery-add-btn">Add to Order</button>
        </div>
      </div>
    </div>
  );
};

export default Card;
