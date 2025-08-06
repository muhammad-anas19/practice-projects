"use client";
import React, { createContext, useReducer, useEffect } from "react";

export interface Transaction {
  id: number;
  text: string;
  amount: number;
}

type State = {
  transactions: Transaction[];
};

const initialState: State = {
  transactions: JSON.parse(localStorage.getItem("transactions") || "[]"),
};

type Action =
  | { type: "ADD_TRANSACTION"; payload: Transaction }
  | { type: "DELETE_TRANSACTION"; payload: number };

function AppReducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD_TRANSACTION":
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };
    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter(
          (tx) => tx.id !== action.payload
        ),
      };
    default:
      return state;
  }
}

export const GlobalContext = createContext<{
  state: State;
  addTransaction: (tx: Transaction) => void;
  deleteTransaction: (id: number) => void;
}>({
  state: initialState,
  addTransaction: () => {},
  deleteTransaction: () => {},
});

export const GlobalProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(state.transactions));
  }, [state.transactions]);

  const addTransaction = (tx: Transaction) =>
    dispatch({ type: "ADD_TRANSACTION", payload: tx });
  const deleteTransaction = (id: number) =>
    dispatch({ type: "DELETE_TRANSACTION", payload: id });

  return (
    <GlobalContext.Provider
      value={{ state, addTransaction, deleteTransaction }}
    >
      {children}
    </GlobalContext.Provider>
  );
};
