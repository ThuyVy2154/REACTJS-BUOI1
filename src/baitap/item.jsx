export default function Item() {
    return (
    <div className="col-lg-3 col-md-6 mb-4">
      <div className="card h-100 text-center">
        {/* Khung placeholder 500 x 325 */}
        <div
          className="card-img-top d-flex align-items-center justify-content-center text-secondary fs-4"
          style={{ height: "180px", backgroundColor: "#cccccc" }}
        >
          500 x 325
        </div>

        <div className="card-body">
          <h4 className="card-title">Card title</h4>
          <p className="card-text">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente
            esse necessitatibus neque.
          </p>
        </div>

        <div className="card-footer py-3">
          <a href="#!" className="btn btn-primary">
            Find Out More!
          </a>
        </div>
      </div>
    </div>
  );
}
