import { useState } from "react";
import Value from "./Value";

const Temperatures = () => {
  const [celsius, setCelsius] = useState(25);

  const fahrenheit = celsius * 9 / 5 + 32;
  const kelvin = celsius + 273.15;

  return (
    <div
      className="border border-black border-2 rounded-3 mx-auto mt-3 p-2"
      style={{ width: "fit-content" }}
    >
      <h1 className="text-center text-primary">TEMPERATURES</h1>

      <div className="d-flex justify-content-between align-items-center mb-3 gap-3 ">
        <div className="badge bg-primary fs-6 ">{celsius.toFixed(2)} °C</div>
        <div className="badge bg-primary fs-6">{fahrenheit.toFixed(2)} °F</div>
        <div className="badge bg-primary fs-6">{kelvin.toFixed(2)} °K</div>
      </div>

      <div className="d-flex gap-3 justify-content-center">
        <Value name="CELSIUS" value={celsius} setValue={setCelsius} type="real" />
        <Value
          name="FAHRENHEIT"
          value={fahrenheit}
          setValue={(f) => setCelsius((f - 32) * 5 / 9)}
          type="real"
        />
        <Value
          name="KELVIN"
          value={kelvin}
          setValue={(k) => setCelsius(k - 273.15)}
          type="real"
        />
      </div>
    </div>
  );
};

export default Temperatures;
