import { CreditCard, DollarSign, CheckCircle, Clock, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const MOCK_PAYOUTS = [
    { id: 1, amount: 450.00, method: "Wise", date: "Jan 28, 2026", status: "completed" },
    { id: 2, amount: 320.00, method: "Stripe", date: "Jan 15, 2026", status: "completed" },
    { id: 3, amount: 195.50, method: "Wise", date: "Dec 30, 2025", status: "completed" },
    { id: 4, amount: 280.00, method: "Stripe", date: "Dec 15, 2025", status: "completed" },
];

const Payouts = () => {
    return (
        <div className="min-h-screen bg-[#050505] text-white p-4 lg:p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">Payouts</h1>
                    <p className="text-gray-400">Manage your earnings and withdrawals</p>
                </div>

                {/* Balance Card */}
                <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-3xl p-8 mb-8 backdrop-blur-xl">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div>
                            <p className="text-gray-300 mb-2">Available for Payout</p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-5xl font-bold text-white">$11.00</span>
                                <span className="text-green-400 text-sm flex items-center gap-1">
                                    <TrendingUp className="w-4 h-4" />
                                    +12.5%
                                </span>
                            </div>
                            <p className="text-sm text-gray-400 mt-2">
                                From 2 products sold this month
                            </p>
                        </div>
                        <div>
                            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold px-8 py-6 text-lg rounded-2xl flex items-center gap-2">
                                <CreditCard className="w-5 h-5" />
                                Connect Stripe
                            </Button>
                            <p className="text-xs text-gray-400 mt-2 text-center">
                                Setup your payout method
                            </p>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-black/50 border border-gray-800 rounded-3xl p-6 backdrop-blur-xl">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 bg-green-600/10 rounded-xl flex items-center justify-center">
                                <DollarSign className="w-6 h-6 text-green-500" />
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm">Total Earnings</p>
                                <p className="text-2xl font-bold text-white">$1,245.50</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-black/50 border border-gray-800 rounded-3xl p-6 backdrop-blur-xl">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center">
                                <CheckCircle className="w-6 h-6 text-blue-500" />
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm">Completed Payouts</p>
                                <p className="text-2xl font-bold text-white">4</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-black/50 border border-gray-800 rounded-3xl p-6 backdrop-blur-xl">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 bg-purple-600/10 rounded-xl flex items-center justify-center">
                                <Clock className="w-6 h-6 text-purple-500" />
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm">Pending</p>
                                <p className="text-2xl font-bold text-white">$11.00</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Payouts Table */}
                <div className="bg-black/50 border border-gray-800 rounded-3xl overflow-hidden backdrop-blur-xl">
                    <div className="p-6 border-b border-gray-800">
                        <h2 className="text-xl font-bold text-white">Recent Payouts</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="border-b border-gray-800">
                                <tr>
                                    <th className="text-left p-4 text-gray-400 font-semibold">Amount</th>
                                    <th className="text-left p-4 text-gray-400 font-semibold">Method</th>
                                    <th className="text-left p-4 text-gray-400 font-semibold">Date</th>
                                    <th className="text-left p-4 text-gray-400 font-semibold">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {MOCK_PAYOUTS.map((payout) => (
                                    <tr key={payout.id} className="border-b border-gray-800/50 hover:bg-gray-900/30 transition-colors">
                                        <td className="p-4">
                                            <p className="text-white font-bold text-lg">${payout.amount.toFixed(2)}</p>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-800 text-gray-300">
                                                    Paid via {payout.method}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <p className="text-gray-400">{payout.date}</p>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                <CheckCircle className="w-4 h-4 text-green-500" />
                                                <span className="text-green-500 font-medium capitalize">{payout.status}</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Info Box */}
                <div className="mt-6 bg-blue-600/10 border border-blue-500/20 rounded-2xl p-6">
                    <p className="text-blue-400 text-sm">
                        <strong>Note:</strong> Payouts are processed automatically on the 1st and 15th of each month.
                        You need a minimum balance of $50 to request a payout.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Payouts;
