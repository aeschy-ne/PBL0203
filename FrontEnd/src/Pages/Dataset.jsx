import { useEffect, useState } from "react";
import "../App.css";
import axios from "axios";

function Dataset() {

  const [data, setData] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    axios.get("http://localhost:5000/students")
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });

    axios.get("http://localhost:5000/stats")
      .then((res) => {
        setStats(res.data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  return (

    <div>

      <h1>Student Performance Dashboard</h1>

      <div className="card">
        <h3>Jumlah Siswa : {stats.jumlah_data}</h3>
        <h3>Rata-rata Nilai : {stats.rata_rata_nilai}</h3>
      </div>

      {
        loading ?

          <h3>Loading data...</h3>

          :

          <table>

            <thead>

              <tr>
                <th>School</th>
                <th>Gender</th>
                <th>Age</th>
                <th>Study Time</th>
                <th>G1</th>
                <th>G2</th>
                <th>G3</th>
              </tr>

            </thead>

            <tbody>

              {
                data.map((item, index) => (

                  <tr key={index}>
                    <td>{item.school}</td>
                    <td>{item.sex}</td>
                    <td>{item.age}</td>
                    <td>{item.studytime}</td>
                    <td>{item.G1}</td>
                    <td>{item.G2}</td>
                    <td>{item.G3}</td>
                  </tr>

                ))
              }

            </tbody>

          </table>
      }

    </div>

  );
}

export default Dataset;