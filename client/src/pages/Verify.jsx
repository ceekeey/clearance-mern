import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Verify() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/verify/${id}`)
      .then(res => setData(res.data))
      .catch(() => setData("Invalid Certificate"));
  }, []);

  return (
    <div>
      <h2>Certificate Verification</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default Verify;
