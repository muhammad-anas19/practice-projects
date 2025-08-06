"use client";
import { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";
import Transaction from "./Transaction";

const TransactionList = () => {
  const { state } = useContext(GlobalContext);

  return (
    <>
      <h3>History</h3>
      <ul className="list">
        {state.transactions.map((tx) => (
          <Transaction key={tx.id} transaction={tx} />
        ))}
      </ul>
    </>
  );
};

export default TransactionList;
