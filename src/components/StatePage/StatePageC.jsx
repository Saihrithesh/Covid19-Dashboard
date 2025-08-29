import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Nav from "../Home/Nav";
import Footer from "../Home/Footer";
import "./index.css";
import {
  LineChart,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  LabelList,
  Legend,
  Line,
  BarChart,
  Bar,
} from "recharts";
import Search from "../Home/Search";
import Loading from "../Loader/Loader";

function StatePageC() {
  const { code } = useParams(); // gets value from URL
  const [confirmed, setConfirmed] = useState(null);
  const [stats, setStats] = useState(0);
  const [districts, setDistricts] = useState([]);
  const [graphXData, setGraphXData] = useState([]);

  const statesList = [
    {
      state_code: "AN",
      state_name: "Andaman and Nicobar Islands",
    },
    {
      state_code: "AP",
      state_name: "Andhra Pradesh",
    },
    {
      state_code: "AR",
      state_name: "Arunachal Pradesh",
    },
    {
      state_code: "AS",
      state_name: "Assam",
    },
    {
      state_code: "BR",
      state_name: "Bihar",
    },
    {
      state_code: "CH",
      state_name: "Chandigarh",
    },
    {
      state_code: "CT",
      state_name: "Chhattisgarh",
    },
    {
      state_code: "DN",
      state_name: "Dadra and Nagar Haveli and Daman and Diu",
    },
    {
      state_code: "DL",
      state_name: "Delhi",
    },
    {
      state_code: "GA",
      state_name: "Goa",
    },
    {
      state_code: "GJ",
      state_name: "Gujarat",
    },
    {
      state_code: "HR",
      state_name: "Haryana",
    },
    {
      state_code: "HP",
      state_name: "Himachal Pradesh",
    },
    {
      state_code: "JK",
      state_name: "Jammu and Kashmir",
    },
    {
      state_code: "JH",
      state_name: "Jharkhand",
    },
    {
      state_code: "KA",
      state_name: "Karnataka",
    },
    {
      state_code: "KL",
      state_name: "Kerala",
    },
    {
      state_code: "LA",
      state_name: "Ladakh",
    },
    {
      state_code: "LD",
      state_name: "Lakshadweep",
    },
    {
      state_code: "MH",
      state_name: "Maharashtra",
    },
    {
      state_code: "MP",
      state_name: "Madhya Pradesh",
    },
    {
      state_code: "MN",
      state_name: "Manipur",
    },
    {
      state_code: "ML",
      state_name: "Meghalaya",
    },
    {
      state_code: "MZ",
      state_name: "Mizoram",
    },
    {
      state_code: "NL",
      state_name: "Nagaland",
    },
    {
      state_code: "OR",
      state_name: "Odisha",
    },
    {
      state_code: "PY",
      state_name: "Puducherry",
    },
    {
      state_code: "PB",
      state_name: "Punjab",
    },
    {
      state_code: "RJ",
      state_name: "Rajasthan",
    },
    {
      state_code: "SK",
      state_name: "Sikkim",
    },
    {
      state_code: "TN",
      state_name: "Tamil Nadu",
    },
    {
      state_code: "TG",
      state_name: "Telangana",
    },
    {
      state_code: "TR",
      state_name: "Tripura",
    },
    {
      state_code: "TT",
      state_name: "Testing",
    },
    {
      state_code: "UP",
      state_name: "Uttar Pradesh",
    },
    {
      state_code: "UT",
      state_name: "Uttarakhand",
    },
    {
      state_code: "WB",
      state_name: "West Bengal",
    },
  ];

  const name = statesList.find(
    (state) => state.state_code === code
  )?.state_name;
  const [cases, setCases] = useState(0);
  useEffect(() => {
    async function fetchData() {
      const res = await fetch("https://apis.ccbp.in/covid19-state-wise-data");
      const data = await res.json();
      const dist = Object.keys(data[code].districts);
      setStats(data[code].total);
      setDistricts(dist);
      const cases = data[code].districts[dist[0]].meta.population;
      console.log(cases);
      setCases(cases);
      setConfirmed(data[code]?.total?.tested || 0);
    }
    fetchData();
  }, [code]);

  useEffect(() => {
    async function fn2() {
      const dateUrl = await fetch(
        "https://apis.ccbp.in/covid19-timelines-data"
      );
      const date = await dateUrl.json();

      const graph = Object.entries(date[code].dates).map(([day, values]) => ({
        date: day,
        count: values?.total?.confirmed || 0,
      }));
      setGraphXData(graph);
    }
    fn2();
  }, [code]);

  const formatValue = (num) => {
    if (num >= 100000) return (num / 100000).toFixed(1) + "L"; // Lakhs
    if (num >= 1000) return (num / 1000).toFixed(1) + "K"; // Thousands
    return num;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div
          style={{
            background: "#2a0f18",
            padding: "8px 12px",
            borderRadius: "8px",
            color: "#FF073A",
          }}
        >
          <p style={{ margin: 0, fontSize: "12px", color: "#fff" }}>{label}</p>
          <p style={{ margin: 0, fontWeight: "bold", fontSize: "16px" }}>
            {payload[0].value}
          </p>
        </div>
      );
    }
    return null;
  };
  const filteredData = graphXData.filter((_, index) => index % 3 === 0);
  return (
    <div>
      <Nav />
      <Search className="mtop" />
      <div className="heropage">
        <div className="top">
          <div>
            <h2 className="statename mleft mtop">{name}</h2>
            <p className="udate mleft">Last Updated on 18th August 2025</p>
          </div>
          <div>
            <h2 className="topright mright mtop">Tested</h2>
            <p className="topright mright">
              {confirmed ? confirmed : "Loading..."}
            </p>
          </div>
        </div>

        <div className="stats">
          <Link className="Link red" to={`/statePageC/${code}`}>
            <div className="eachstat red">
              <h2 className="confirmed red">Confirmed</h2>
              <img
                className="img red"
                src="https://res.cloudinary.com/domserbi7/image/upload/v1754309283/check-mark_1_fqkpsg.png"
                alt=""
              />
              <h3 className="confirmed red">{stats.confirmed}</h3>
            </div>
          </Link>

          <Link className="Link" to={`/statePageA/${code}`}>
            <div className="eachstat ">
              <h2 className="active">Active</h2>
              <img
                className="img "
                src="https://res.cloudinary.com/domserbi7/image/upload/v1754309283/protection_1_gxyl9z.png"
                alt=""
              />
              <h3 className="active">{stats.vaccinated1}</h3>
            </div>
          </Link>

          <Link className="Link " to={`/statePageR/${code}`}>
            <div className="eachstat ">
              <h2 className="recovered">Recovered</h2>
              <img
                className="img "
                src="https://res.cloudinary.com/domserbi7/image/upload/v1754309283/recovered_1_ubhho0.png"
                alt=""
              />
              <h3 className="recovered ">{stats.recovered}</h3>
            </div>
          </Link>

          <Link className="Link" to={`/statePageD/${code}`}>
            <div className="eachstat">
              <h2 className="deceased">Deceased</h2>
              <img
                className="img "
                src="https://res.cloudinary.com/domserbi7/image/upload/v1754309283/breathing_1_tkt9qd.png"
                alt=""
              />
              <h3 className="deceased">{stats.deceased}</h3>
            </div>
          </Link>
        </div>

        <div>
          <h2 className="redc mleft">Top Districts (Population)</h2>
          <ul className="district-container">
            {districts.length > 0 ? (
              districts.map((dist) => {
                return (
                  <li key={dist} className="district-item">
                    <div>
                      <p
                        style={{
                          textAlign: "left",
                          color: "#94A3B8",
                        }}
                        className="listat"
                      >
                        {cases}
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          textAlign: "left",
                          color: "#94A3B8",
                        }}
                      >
                        {dist}
                      </p>
                    </div>
                  </li>
                );
              })
            ) : (
              <Loading />
            )}
          </ul>
        </div>
        <h2 className="redc mleft mtop">Daily Spread Trends</h2>
        <div>
          <div className="barchart">
            <BarChart
              width={1000}
              height={400}
              data={filteredData}
              margin={{ top: 20, right: 20, left: 20, bottom: 20 }}
              style={{ backgroundColor: "#121212" }} // dark background
            >
              <XAxis
                dataKey="date"
                stroke="#FF073A"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#FF073A", fontSize: 12 }}
                tickFormatter={(str) => {
                  const date = new Date(str);
                  const options = { day: "numeric", month: "short" };
                  return date.toLocaleDateString("en-US", options); // e.g., 8 Aug
                }}
              />
              <YAxis
                stroke="#FF073A"
                tick={false}
                tickFormatter={formatValue}
                domain={["dataMin", "auto"]}
                axisLine={false}
                tickLine={false}
              />
              {/* <Tooltip formatter={(value) => formatValue(value)} /> */}

              <Bar dataKey="count" fill="#9B1C2E" radius={[5, 5, 0, 0]}>
                {/* Label on top of bar */}
                <LabelList
                  dataKey="count"
                  position="top"
                  formatter={formatValue}
                  fill="#9B1C2E"
                />
              </Bar>
            </BarChart>
          </div>
        </div>

        <div className="lg">
          <ResponsiveContainer width="70%" height={300}>
            <LineChart
              data={graphXData}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <XAxis
                dataKey="date"
                stroke="#FF073A"
                tick={{ fill: "#FF073A", fontSize: 12 }}
              />
              <YAxis
                stroke="#FF073A"
                tick={{ fill: "#FF073A", fontSize: 12 }}
                domain={["dataMin", "auto"]}
              />
              <Tooltip content={<CustomTooltip />} />

              <Line
                type="monotone"
                dataKey="count"
                stroke="#FF073A"
                strokeWidth={2.5}
                dot={{ r: 3, fill: "#FF073A" }}
                activeDot={{ r: 6, fill: "#FF073A" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default StatePageC;
