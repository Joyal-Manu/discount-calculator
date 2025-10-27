import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Discount() {
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [result, setResult] = useState({
    discountedPrice: 0,
    amountSaved: 0,
    priceDifference: 0,
  });

  const handleCalculate = () => {
    if (!price || !discount) {
      alert("Please enter both price and discount!");
      return;
    }

    const discountedPrice = price - (price * discount) / 100;
    const amountSaved = (price * discount) / 100;
    const priceDifference = price - discountedPrice;
    setResult({ discountedPrice, amountSaved, priceDifference });
  };

  const handleReset = () => {
    setPrice("");
    setDiscount("");
    setResult({ discountedPrice: 0, amountSaved: 0, priceDifference: 0 });
  };

  return (
    <div
      className="min-vh-100 d-flex flex-column justify-content-center align-items-center"
      style={{
        background: "linear-gradient(135deg, #c9e9ff, #f8f9fa)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        className="card border-0 shadow-lg p-3 p-md-4"
        style={{
          width: "90%",
          maxWidth: "600px",
          borderRadius: "16px",
          backgroundColor: "#ffffff",
        }}
      >
        <h3 className="text-center fw-bold text-success mb-3">
          Discount Calculator
        </h3>

        {/* Input Section */}
        <div className="row g-3 text-center" >
          <div className="col-12 col-md-6">
            <label className="form-label fw-semibold text-dark small ">
              Enter Price (₹)
            </label>
            <input
              type="number"
              className="form-control form-control-sm rounded-3 shadow-sm"
              placeholder="₹ Enter amount"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>

          <div className="col-12 col-md-6">
            <label className="form-label fw-semibold text-dark small">
              Discount (%)
            </label>
            <input
              type="number"
              className="form-control form-control-sm rounded-3 shadow-sm"
              placeholder="Enter discount %"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
            />
          </div>
        </div>

        {/* Buttons */}
       <div className="d-flex justify-content-center gap-3 mt-3">
  <button
    className="btn btn-primary fw-semibold rounded-pill"
    style={{
      padding: "6px 20px",
      fontSize: "14px",
      minWidth: "120px",
    }}
    onClick={handleCalculate}
  >
    Calculate
  </button>
  <button
    className="btn btn-outline-secondary fw-semibold rounded-pill"
    style={{
      padding: "6px 20px",
      fontSize: "14px",
      minWidth: "120px",
    }}
    onClick={handleReset}
  >
    Reset
  </button>
</div>

        {/* Image and Results */}
        <div className="text-center mt-4">
          <img
            src="https://www.pngplay.com/wp-content/uploads/7/Discount-PNG-Images-HD.png"
            alt="Discount Icon"
            className="mb-3"
            style={{
              width: "130px",
              height: "130px",
              
            }}
          />

          <div
            className="p-3 rounded-4 shadow-sm mx-auto"
            style={{
              backgroundColor: "#e4f6feff",
              width: "100%",
              maxWidth: "420px",
            }}
          >
            <h6 className="fw-semibold text-secondary mb-1">
              New Price: ₹{result.discountedPrice.toFixed(2)}
            </h6>
            <h6 className="fw-semibold text-secondary mb-1">
              Amount Saved: ₹{result.amountSaved.toFixed(2)}
            </h6>
            <h6 className="fw-semibold text-secondary">
            Price Difference: ₹{result.priceDifference.toFixed(2)}
            </h6>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Discount;
