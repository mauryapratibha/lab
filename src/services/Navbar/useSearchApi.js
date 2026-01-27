import { useEffect, useState } from "react";
import axios from "axios";

export default function useSearchApi(searchTerm) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // empty or less than 3 letters → clear results
    if (!searchTerm || searchTerm.trim().length < 3) {
      setResults([]);
      return;
    }

    const fetchData = async () => {
      setLoading(true);

      try {
        const res = await axios.get(
          `https://online-tech.in/api/MasterAPI/TestSearchMaster?SearchText=${searchTerm}`
        );

        // API returns array OR object — always convert to array safely
        setResults(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Search API Error:", err);
        setResults([]);
      }

      setLoading(false);
    };

    fetchData();
  }, [searchTerm]);

  return { results, loading };
}
