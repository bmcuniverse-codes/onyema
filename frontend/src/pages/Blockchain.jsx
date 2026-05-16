import { useEffect, useState } from "react";
import axios from "axios";

export default function Blockchain() {

  const [blocks, setBlocks] = useState([]);

  useEffect(() => {

    fetchChain();

  }, []);

  const fetchChain = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5001/chain"
      );

      setBlocks(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  return (
    <div>

      <h2 style={{ marginBottom: "20px" }}>
        Blockchain Explorer
      </h2>

      {blocks.map((block, index) => (

        <div
          key={index}
          className="block-card"
        >

          <h3>
            Block #{block.index}
          </h3>

          <p>
            <strong>Timestamp:</strong>
            {" "}
            {block.timestamp}
          </p>

          <p>
            <strong>Student:</strong>
            {" "}
            {block.data?.name}
          </p>

          <p>
            <strong>Matric:</strong>
            {" "}
            {block.data?.matric}
          </p>

          <p>
            <strong>Current Hash:</strong>
          </p>

          <div className="hash">
            {block.hash}
          </div>

          <p>
            <strong>Previous Hash:</strong>
          </p>

          <div className="hash">
            {block.previousHash}
          </div>

        </div>

      ))}

    </div>
  );
}