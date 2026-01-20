import React from "react";
import IMG from "../../assets/DIV-77.svg";
import { Link } from "react-router-dom";

function Error() {
  return (
    <>
      <section className="Error SectionPadding">
        <div className="container">
          <div className="d-flex flex-column gap-3 align-items-center justify-content-center">
            <img src={IMG} alt="" className="img-fluid" />
            <div className="errorTitle">
              <h1>404</h1>
            </div>
            <h1>عذراً، الصفحة غير موجودة</h1>
            <div className="erroText text-center">
              <p>
                يبدو أن الصفحة التي تبحث عنها غير موجودة أو تم نقلها. يرجى
                التحقق من الرابط والمحاولة مرة أخرى.
              </p>
            </div>
            <Link to="/" className="blueBtn">
              الصفحه الرئيسية
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Error;
