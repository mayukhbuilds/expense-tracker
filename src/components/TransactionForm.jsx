import {useState} from "react"; 
function TransactionForm({onAddTransaction}){
    const [title, setTitle]= useState("");
    const [amount, setAmount]= useState("");
    const [type, setType]= useState("Income");
    const [category, setCategory]= useState("Salary");
    const [date, setDate]= useState("");
    function handleSubmit(event){
        event.preventDefault();
        console.log("Submitted!");
        if(title.trim()==="" || Number(amount)<=0 || date===""){
            alert("Please fill all fields correctly");
            return;
        }
        const newTransaction = {
            id: Date.now(),
            title: title,
            amount: Number(amount),
            type: type,
            category: category,
            date: date
        };
        onAddTransaction(newTransaction);
        console.log(newTransaction);
        setTitle("");
        setAmount("");
        setType("Income");
        setCategory("Salary");
        setDate("");
    }
    return(
        <>
            <section className="mx-auto px-6 py-4 mb-4">
                <p className="text-2xl font-bold text-red-900 mb-6">
                    Add Transaction
                </p>

                <form
                className="flex flex-col gap-4 justify-start items-start"
                onSubmit= {handleSubmit}
                >
                    <div>
                        <label htmlFor="title">Transaction Title</label>
                        <input
                            className="rounded-xl w-full max-w-xl text-xl border-2 border-slate-300 px-4 py-2"
                            placeholder="e.g., Freelance Payment"
                            id="title"
                            type="text"
                            value={title}
                            onChange={ (event) => setTitle(event.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="amount">Amount</label>
                        <input
                            className="rounded-xl w-full max-w-xl text-xl border-2 border-slate-300 px-4 py-2"
                            placeholder="5000"
                            id="amount"
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            onWheel={(e) => e.currentTarget.blur()}
                        />
                    </div>
                    <div>
                        <label htmlFor="type">Type</label>
                        <select
                            className="rounded-xl w-full max-w-xl text-xl border-2 border-slate-300 px-4 py-2"
                            id="type"
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                        >
                            <option value="Income">Income</option>
                            <option value="Expense">Expense</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="category">Category</label>
                        <select 
                            className="rounded-xl w-full max-w-xl text-xl border-2 border-slate-300 px-4 py-2"
                            id="category"
                            value={category}
                            onChange={ (e) => setCategory(e.target.value)}
                        >
                            <option value="Salary">Salary</option>
                            <option value="Freelance">Freelance</option>
                            <option value="Food">Food</option>
                            <option value="Transport">Transport</option>
                            <option value="Shopping">Shopping</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="date">Date</label>
                        <input
                            placeholder="YYYY-MM-DD"
                            className="rounded-xl w-full max-w-xl text-xl border-2 border-slate-300 px-4 py-2"
                            id="date"
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />
                    </div>
                    <button type="submit"
                    className="rounded-xl bg-blue-400 w-fit px-4 py-3 text-xl shadow-md cursor-pointer">
                        Add Transaction
                    </button>
                </form>
            </section>
        </>
    );
}
export {TransactionForm};