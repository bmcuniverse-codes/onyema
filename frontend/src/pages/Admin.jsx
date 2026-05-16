import axios from "axios";
import { useState } from "react";

export default function Admin() {
  const [form, setForm] = useState({
    name: "",
    matric: "",
    email: "",
    phone: "",
    gender: "",
    department: "",
  });

  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const upload = async () => {
    const data = new FormData();

    Object.keys(form).forEach((key) => {
      data.append(key, form[key]);
    });

    data.append("file", file);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      setMessage("Invalid Email Address");
      return;
    }

    try {
      await axios.post("http://localhost:5001/admin/upload", data);

      setMessage("Credential uploaded successfully!");

      setForm({
        name: "",
        matric: "",
        email: "",
        phone: "",
        gender: "",
        department: "",
      });

      setFile(null);

      setTimeout(() => setMessage(""), 3000);
    } catch {
      setMessage("Upload failed");
    }
  };

  return (
    <div className="card">
      <h2>Admin Panel</h2>

      {message && <div className="success">{message}</div>}

      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Full Name"
        className="input"
      />

      <input
        name="matric"
        value={form.matric}
        onChange={handleChange}
        placeholder="Matric Number"
        className="input"
      />

      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email Address"
        className="input"
      />

      <input
        name="phone"
        value={form.phone}
        onChange={handleChange}
        placeholder="Phone Number"
        className="input"
      />

      <div style={{ marginBottom: "10px" }}>
        <label>
          <input
            type="radio"
            name="gender"
            value="Male"
            checked={form.gender === "Male"}
            onChange={handleChange}
          />
          Male
        </label>

        <label style={{ marginLeft: "20px" }}>
          <input
            type="radio"
            name="gender"
            value="Female"
            checked={form.gender === "Female"}
            onChange={handleChange}
          />
          Female
        </label>
      </div>

      <select
        name="department"
        value={form.department}
        onChange={handleChange}
        className="input"
      >
        <option value="">Select Department</option>

        <option>Computer Science</option>
        <option>Software Engineering</option>
        <option>Cyber Security</option>
        <option>Information Technology</option>
        <option>Electrical Engineering</option>
        <option>Mechanical Engineering</option>
        <option>Accounting</option>
        <option>Business Administration</option>
        <option>Mass Communication</option>
      </select>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />

      <button onClick={upload} className="btn">
        Upload Student Credential
      </button>
    </div>
  );
}
