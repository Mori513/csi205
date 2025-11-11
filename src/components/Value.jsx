const Value = ({ name, value, setValue, type }) => {
  return (
    <div
      className="border border-black border-2 rounded-3 mx-auto mt-3 p-2"
      style={{ width: "fit-content" }}
    >
      <h5 className="text-primary fw-bold">{name || "VALUE"}</h5>

      <div className="d-flex justify-content-between align-items-center">
        <button
          className="btn btn-danger"
          onClick={() => setValue(value - 1)}
        >
          −
        </button>

        <span className="fs-5 fw-bold">
          {type === "real" ? value.toFixed(2) : Math.round(value)}
        </span>

        <button
          className="btn btn-success"
          onClick={() => setValue(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
};

export default Value;
