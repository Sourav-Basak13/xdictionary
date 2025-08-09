import React, { useCallback, useEffect, useState } from "react";
import searchData from "./json/mock.json";
import "./App.css";

type TData<T> = T extends (infer I)[] ? I : never;

function App() {
  const [term, setTerm] = useState("");
  const [data, setData] = useState<TData<typeof searchData> | null>(null);
  const [isSearched, setIsSearched] = useState(false);
  // const debouncedSearched = useDebounce(term);

  useEffect(() => {
    setData(null);
    setIsSearched(false);
  }, [term]);

  const handleSearch = useCallback(() => {
    const searchedInfo = searchData?.find(
      (_ele) => _ele?.word?.toLowerCase() === term?.toLowerCase()
    );
    setData(searchedInfo ?? null);
    setIsSearched(true);
  }, [term]);

  return (
    <div>
      <h1>Dictionary App</h1>
      <input
        type="text"
        name="term"
        id="term"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        style={{
          width: "34%",
          padding: "5px",
        }}
      />
      <button
        style={{
          padding: "5px",
        }}
        onClick={handleSearch}
      >
        Search
      </button>
      <h3>Definition:</h3>
      {term && data && <p>{data?.meaning}</p>}
      {isSearched && !data && <p>Word not found in the dictionary.</p>}
    </div>
  );
}

export default App;
