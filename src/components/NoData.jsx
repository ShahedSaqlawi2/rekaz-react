import defaultImage from "../assets/defaultImage.jpg";
function NoData({ text }) {
  return (
    <>
      <div className="d-flex align-items-center justify-content-center flex-column gap-md-4 gap-3">
        <div className="noDataImage">
          <img src={defaultImage} alt="" className="img-fluid" />
        </div>
        <h4>{text}</h4>
      </div>
    </>
  );
}

export default NoData;
