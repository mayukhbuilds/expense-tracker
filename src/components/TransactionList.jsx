import { currencyFormat } from "../utils/currencyFormatter";
function TransactionList({transactions, setTransactions}){
    function handleClear(){
        setTransactions([]);
    }
    function handleDelete(id){
        setTransactions(
            transactions.filter(transaction => (
            transaction.id!==id
            ))
        );
    }
    return(
        <>
            <section className="mx-auto px-6 py-3 mb-4">
                <div className="flex gap-4">
                <h3 className="text-2xl font-bold text-slate-800 mb-4">
                    Transaction History
                </h3>
                {
                    transactions.length!==0?
                        (
                            <div className="mb-4">
                                <button type="button"
                                    className="rounded-2xl bg-red-700 px-4 py-2 text-white text-md cursor-pointer shadow-sm shadow-slate-400"
                                    onClick={handleClear}
                                    >
                                        Clear All
                                    </button>
                            </div>
                        ) :
                        null
                }
                </div>
                <div className="max-w-5xl">
                {
                    transactions.length===0? (
                        <p>
                            No history yet...
                        </p>
                    )
                :
                    (
                        transactions.map(transaction => (
                            <div key={transaction.id}
                            className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white rounded-xl px-4 py-3 shadow-sm mb-4 min-w-0 max-w-5xl"
                            >
                                <div className="left-container flex flex-wrap gap-4 items-center"
                                >
                                    <p className="text-2xl">{transaction.title}</p>
                                    <p className="text-2xl">{transaction.category}</p>
                                    <p className="text-2xl whitespace-nowrap">{transaction.date}</p>
                                </div>
                                <div className="right-container flex flex-wrap gap-4 items-center"
                                >
                                    <p className={`text-2xl ${transaction.type==="Income"? "text-green-700": "text-red-700"}`}
                                    >{currencyFormat.format(transaction.amount)}</p>
                                    <p className={`text-2xl ${transaction.type==="Income"? "text-green-600": "text-red-700"}`}>{transaction.type}</p>
                                    <button type="button"
                                    className="rounded-2xl bg-red-700 px-4 py-2 text-white text-md cursor-pointer shadow-sm shadow-slate-300"
                                    onClick={ ()=> { handleDelete(transaction.id)}
                                    }
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    )
                }
                </div>
            </section>
        </>
    );
}
export {TransactionList};