export default function Banner() {
    return (
    <header className="p-5 my-4 rounded-3" style={{ backgroundColor: "#e9ecef" }}>
      <div className="py-3 text-start">
        <h1 className="display-4 fw-normal">A Warm Welcome!</h1>
        <p className="fs-5 text-secondary">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa, ipsam,
          eligendi, in quo sunt possimus non incidunt odit vero aliquid
          similique quaerat nam nobis illo aspernatur vitae fugiat numquam
          repellat.
        </p>
        <a className="btn btn-primary btn-lg" href="#!">
          Call to action!
        </a>
      </div>
    </header>
  );
}