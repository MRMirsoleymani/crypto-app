import React, { useEffect, useState } from "react";
import { RotatingLines } from "react-loader-spinner";

import { searchCoin } from "../../services/cryptoApi.js";

import styles from "./search.module.css";

function Search({ currency, setCurrency }) {
  const [text, setText] = useState("");
  const [searchCoins, setSearchCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    setSearchCoins([]);
    if (!text) {
      setIsLoading(false);
      return;
    }

    const search = async () => {
      try {
        const res = await fetch(searchCoin(text), {
          signal: controller.signal,
        });
        const json = await res.json();
        if (json.coins) {
          setSearchCoins(json.coins);
          setIsLoading(false);
        } else {
          alert(json.status.error_message);
        }
        // console.log(searchCoins);
      } catch (error) {
        if (error.name !== "AbortError") {
          alert(error.message);
        }
      }
    };

    setIsLoading(true);
    search();

    return () => controller.abort();
  }, [text]);

  return (
    <div className={styles.searchBox}>
      <input
        type="text"
        placeholder="Search"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
        <option value="usd">USD</option>
        <option value="eur">EUR</option>
        <option value="jpy">JPY</option>
      </select>
      {(!!searchCoins.length || isLoading) && (
        <div className={styles.searchResult}>
        {isLoading && (
          <RotatingLines
            width="50px"
            height="50px"
            strokeWidth="2"
            strokeColor="#e45858"
          />
        )}
        <ul>
          {searchCoins.map((coin) => (
            <li key={coin.id}>
              <img src={coin.thumb} alt={coin.symbol} />
              <p>{coin.name}</p>
            </li>
          ))}
        </ul>
      </div>
      )}
    </div>
  );
}

export default Search;
