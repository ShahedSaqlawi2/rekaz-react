function Price({ price }) {
  var tax = 0.15;
  var dilevary = Math.floor(price * tax);
  return (
    <>
      <div className="cardBox d-flex flex-column gap-3">
        <h4>ملخص الطلب</h4>
        <div class="total1 d-flex justify-content-between">
          <div className="price">
            <p>المجموع الفرعي</p>
          </div>
          <div class="priceCart">
            <span>{price}JD</span>
          </div>
        </div>
        <div class="dilevalry d-flex justify-content-between">
          <div className="price">
            <p>الضريبة {tax * 100}%</p>
          </div>
          <div class="priceCart">
            <p>{dilevary}JD</p>
          </div>
        </div>
        <div class="TotalPrice d-flex justify-content-between">
          <div className="price">
            <h4>السعر الكلي</h4>
          </div>
          <div class="priceCart">
            <span class="fw-bold">{Number(price) + Number(dilevary)}JD</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default Price;
