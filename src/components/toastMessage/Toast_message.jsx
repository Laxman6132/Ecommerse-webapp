function Toast({ message, show }) {
  return (
    <div
      className={`toast align-items-center text-white bg-success border-0 position-fixed bottom-0 end-0 m-3 ${
        show ? "show" : "hide"
      }`}
      role="alert"
    >
      <div className="d-flex">
        <div className="toast-body">{message}</div>
      </div>
    </div>
  );
}

export default Toast;
