function Foot_sec() {
  return (
    <>
      <footer className="bg-dark text-light mt-5 py-4 ">
        <div className="container text-center">
          <h5 className="fw-bold">My Product Store</h5>
          <p className="mb-2">
            Quality products at the best prices. Your trusted online shopping
            platform.
          </p>

          <div className="d-flex justify-content-center gap-3 mb-3">
            <a href="#" className="text-light text-decoration-none">
              About Us
            </a>
            <a href="#" className="text-light text-decoration-none">
              Contact
            </a>
            <a href="#" className="text-light text-decoration-none">
              Privacy Policy
            </a>
            <a href="#" className="text-light text-decoration-none">
              Help
            </a>
          </div>

          <hr className="bg-secondary" />
          <p className="mb-0">
            © {new Date().getFullYear()} My Product Store — All Rights Reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
export default Foot_sec;
