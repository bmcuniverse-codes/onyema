import { useEffect, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import axios from "axios";

export default function Verifier() {

  const [result, setResult] = useState(null);

  useEffect(() => {

    const scanner = new Html5QrcodeScanner(
      "reader",
      {
        fps: 10,
        qrbox: 250,
      },
      false
    );

    let scanned = false;

    scanner.render(async (text) => {

      if (scanned) return;

      scanned = true;

      try {

        const parsed = JSON.parse(text);

        const res = await axios.post(
          "http://localhost:5001/verify",
          {
            fileHash: parsed.fileHash,
            matric: parsed.matric
          }
        );

        if (res.data.valid) {
          setResult({
            status: "valid",
            student: res.data.student
          });
        } else {
          setResult({
            status: "invalid"
          });
        }

        scanner.clear();

      } catch (err) {

        console.log(err);

        setResult({
          status: "invalid"
        });
      }

    });

    return () => {
      scanner.clear().catch(() => {});
    };

  }, []);

  return (
    <div className="card">

      <h2>Credential Verification</h2>

      {!result && (
        <div id="reader"></div>
      )}

      {result?.status === "valid" && (
        <div>

          <h3 style={{ color: "green" }}>
            ✅ VALID CREDENTIAL
          </h3>

          <p><strong>Name:</strong> {result.student.name}</p>
          <p><strong>Matric:</strong> {result.student.matric}</p>
          <p><strong>Email:</strong> {result.student.email}</p>
          <p><strong>Phone:</strong> {result.student.phone}</p>
          <p><strong>Gender:</strong> {result.student.gender}</p>
          <p><strong>Department:</strong> {result.student.department}</p>

        </div>
      )}

      {result?.status === "invalid" && (
        <h3 style={{ color: "red" }}>
          INVALID CREDENTIAL
        </h3>
      )}

    </div>
  );
}