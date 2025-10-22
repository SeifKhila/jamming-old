import React, { useState, useCallback } from "react";
import "./SearchBar.css";

const SearchBar = ({ onSearch }) => {
  const [term, setTerm] = useState("");

  // handle typing
  const handleTermChange = useCallback((event) => {
    setTerm(event.target.value);
  }, []);

  // handle button click
  const search = useCallback(() => {
    if (term.trim()) {
      onSearch(term.trim());
    }
  }, [onSearch, term]);

  // optional: trigger search by pressing Enter
  const handleKeyDown = (event) => {
    if (event.key === "Enter") search();
  };

  return (
    <div className="SearchBar">
      <input
        type="text"
        placeholder="Enter a song, artist, or album"
        value={term}
        onChange={handleTermChange}
        onKeyDown={handleKeyDown}
      />
      <button className="SearchButton" type="button" onClick={search}>
        SEARCH
      </button>
    </div>
  );
};

export default SearchBar;
