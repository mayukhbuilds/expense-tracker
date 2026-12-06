import { currencyFormat } from "../utils/currencyFormatter";
function Dashboard({transactions}){
    const totalIncome= 
    transactions.filter(transaction => (
        transaction.type==="Income"
    ))
        .reduce((total, transaction) => {
            return total+transaction.amount;
        }, 0);
    const totalExpenses= 
        transactions.filter(transaction => (
             transaction.type==="Expense"
        ))
            .reduce((total, transaction) => {
                return total+transaction.amount;
            }, 0);
    const remainingBalance= totalIncome-totalExpenses;
    return(
        <>
            <section className="mx-auto px-6 py-3 mb-4">
            <h3 className="text-2xl font-bold text-blue-800 mb-4">
                Dashboard
            </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-4">
                    <h4 className="bg-green-600 rounded-xl text-white text-xl p-5 shadow-sm">
                        Total Income
                        <p>
                        {
                            currencyFormat.format(totalIncome)
                        }
                        </p>
                    </h4>
                    <h4 className="bg-red-500 text-xl text-white rounded-xl p-5 shadow-sm">
                        Total Expenses
                        <p>
                            {
                                currencyFormat.format(totalExpenses)
                            }
                        </p>
                    </h4>
                    <h4 className="bg-yellow-400 text-xl rounded-xl shadow-sm p-5">
                        Remaining Balance
                        <p>
                        {
                           currencyFormat.format(remainingBalance)
                        }
                        </p>
                    </h4>
                    <h4 className="bg-slate-700 text-white text-xl rounded-xl p-5 shadow-sm">
                        Total Transactions
                        <p>
                            {
                                transactions.length
                            }
                        </p>
                    </h4>
                </div>
                
            </section>
        </>
    );
}
export {Dashboard};