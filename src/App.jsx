import Header from "./components/Header";
import { Dashboard } from "./components/Dashboard";
import { TransactionForm } from "./components/TransactionForm";
import { TransactionList } from "./components/TransactionList";

import {useState, useEffect} from "react";

function App(){

  const[transactions, setTransactions]= useState( () => {
    const savedTransactions= localStorage.getItem("transactions");
    return savedTransactions? JSON.parse(savedTransactions): [];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions))
  }, [transactions]);

  function addTransaction(newTransaction){
    setTransactions(prev => [...prev, newTransaction]);
  }
  return(
    <>
    <div className="min-h-screen bg-slate-100">
      <Header/>
      <Dashboard transactions={transactions}/>
      <TransactionForm 
        onAddTransaction= {addTransaction}
      />
      <TransactionList transactions={transactions} setTransactions={setTransactions}/>
    </div>
      
    </>
  );
}
export default App;