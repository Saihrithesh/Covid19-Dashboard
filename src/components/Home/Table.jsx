import "./Home.css";
import { useEffect, useState } from "react";
import Loading from "../Loader/Loader";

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

function Table() {
  const [data, setData] = useState(0);

  useEffect(() => {
    async function fn() {
      const url = await fetch("https://apis.ccbp.in/covid19-state-wise-data");
      const response = await url.json();

      const resultList = [];
      //getting keys of an object
      const keyNames = Object.keys(response);

      keyNames.forEach((keyName) => {
        if (response[keyName]) {
          const total = response[keyName];
          //if the state's covid data is available we will store it or we will store 0
          const confirmed = total.confirmed ? total.confirmed : 0;
          const deceased = total.deceased ? total.deceased : 0;
          const recovered = total.recovered ? total.recovered : 0;
          const tested = total.tested ? total.tested : 0;
          const population = response[keyName].meta.population
            ? response[keyName].meta.population
            : 0;
          resultList.push({
            stateCode: keyName,
            name: statesList.find((state) => state.state_code === keyName)
              .state_name,
            confirmed,
            deceased,
            recovered,
            tested,
            population,
            active: confirmed - (deceased + recovered),
          });
        }
      });
      setData(resultList);
    }
    fn();
  }, []);

  return (
    <div className="table">
      <table>
        <thead>
          <tr>
            <th className="eachrow">
              <div className="sort">
                <div className="m2">State/UT</div>
                {/* <div>
                  <img
                    className="m2"
                    src="https://res.cloudinary.com/domserbi7/image/upload/v1755448861/sort_tl9lq9.png"
                  />
                </div>
                <div>
                  <img
                    className="m2"
                    src="https://res.cloudinary.com/domserbi7/image/upload/v1755448874/sort_lpqemp.png"
                  />
                </div> */}
              </div>
            </th>
            <th className="eachrow">Confirmed</th>
            <th className="eachrow">Active</th>
            <th className="eachrow">Recovered</th>
            <th className="eachrow">Deceased</th>
            <th className="eachrow">Population</th>
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((state, index) => (
              <tr key={index}>
                <td className="sticky left-0 bg-gray-900 px-4 py-2 text-left whitespace-nowrap">
                  {state.name}
                </td>
                <td className="confirmed">{state.population}</td>
                <td className="active">{state.population}</td>
                <td className="recovered">{state.population}</td>
                <td className="deceased">{state.population}</td>
                <td className="population">{state.population}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" align="center">
                <Loading />
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
