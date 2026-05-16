import axios from "axios";
import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function Student() {
  const [matric, setMatric] = useState("");
  const [data, setData] = useState(null);

  const fetchData = async () => {
    const res = await axios.get(`http://localhost:5001/student/${matric}`);
    setData(res.data);
  };

  return (
    <div className="bg-white p-6 rounded shadow-md max-w-xl">
      <h2 className="text-xl font-bold mb-4">Student Dashboard</h2>

      <input
        placeholder="Enter Matric Number"
        onChange={(e) => setMatric(e.target.value)}
        className="input"
      />

      <button
        onClick={fetchData}
        className="bg-green-600 text-white px-4 py-2 rounded w-full mb-4"
      >
        Fetch Credential
      </button>

      {data && (
        <div className="text-center">
          <p className="mb-2 font-semibold">{data.name}</p>
          <QRCodeCanvas
            value={JSON.stringify({
              fileHash: data.fileHash,
              matric: data.matric,
            })}
          />
        </div>
      )}
    </div>
  );
}
