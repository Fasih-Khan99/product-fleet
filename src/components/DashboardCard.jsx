export default function DashboardCard({ item }) {
    return (
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 overflow-hidden group">
            <div className="h-48 overflow-hidden bg-slate-200">
                <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
            </div>
            <div className="p-5">
                <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">{item.category}</span>
                <h3 className="mt-1 text-lg font-bold truncate text-slate-800">{item.title}</h3>
                <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-black text-slate-900">${item.price}</span>
                    <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-600 transition-colors">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    );
}