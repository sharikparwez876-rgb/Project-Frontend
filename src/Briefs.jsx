
import { useEffect, useState } from "react";
import API from "./api";

function Briefs() {
  const [briefs, setBriefs] = useState([]);

  const getBriefs = async () => {
    try {
      const res = await API.get("/brief");
      setBriefs(res.data);
      console.log(res.data);
    } catch (error) {
      console.error("Error fetching briefs:", error);
    }
  };

  useEffect(() => {
    getBriefs();
  }, []);

  return (
    <div>
      <h2>My Briefs</h2>
      {briefs.map((brief) => (
        <p key={brief._id}>{brief.title}</p>
      ))}
    </div>
  );
}

export default Briefs;
