import "./Home.css";
import { useEffect, useState } from "react";

function Stats() {
  const [data, setData] = useState(0);

  useEffect(() => {
    async function fn() {
      const url = await fetch("https://apis.ccbp.in/covid19-state-wise-data");
      const response = await url.json();
      setData(response.AN.total);
    }
    fn();
  }, []);
  return (
    <div className="stats">
      <div className="eachstat">
        <h2 className="confirmed">Confirmed</h2>
        <img
          className="img"
          src="https://res.cloudinary.com/domserbi7/image/upload/v1754309283/check-mark_1_fqkpsg.png"
          alt=""
        />
        <h3 className="confirmed2">{data.confirmed}</h3>
      </div>

      <div className="eachstat">
        <h2 className="active">Active</h2>
        <img
          className="img"
          src="https://res.cloudinary.com/domserbi7/image/upload/v1754309283/protection_1_gxyl9z.png"
          alt=""
        />
        <h3 className="active2">{data.vaccinated1}</h3>
      </div>

      <div className="eachstat">
        <h2 className="recovered">Recovered</h2>
        <img
          className="img"
          src="https://res.cloudinary.com/domserbi7/image/upload/v1754309283/recovered_1_ubhho0.png"
          alt=""
        />
        <h3 className="recovered2">{data.recovered}</h3>
      </div>

      <div className="eachstat">
        <h2 className="deceased">Deceased</h2>
        <img
          className="img"
          src="https://res.cloudinary.com/domserbi7/image/upload/v1754309283/breathing_1_tkt9qd.png"
          alt=""
        />
        <h3 className="deceased2">{data.deceased}</h3>
      </div>
    </div>
  );
}

export default Stats;
