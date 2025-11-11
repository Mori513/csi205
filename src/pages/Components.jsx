import { useState } from "react";
import Value from "../components/Value";
import Adder from "../components/Adder";
import Timer from "../components/Timer";
import Temperatures from "../components/Temperatures";

const Components = () => {
  const [counter, setCounter] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      {/* แถวบน: Counter, Timer, Add */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: "40px",
          marginBottom: "30px",
        }}
      >
        <div style={{ width: "300px" }}>
          <Value name="COUNTER" value={counter} setValue={setCounter} />
        </div>
        <div style={{ width: "300px" }}>
          <Timer />
        </div>
        <div style={{ width: "300px" }}>
          <Adder />
        </div>
      </div>

      {/* แถวล่าง: Temperatures */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <div style={{ width: "900px" }}>
          <Temperatures />
        </div>
      </div>
    </div>
  );
};

export default Components;
