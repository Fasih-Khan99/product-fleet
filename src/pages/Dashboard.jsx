import { useState, useEffect } from 'react';
import DashboardCard from '../components/DashboardCard';
import Loader from '../components/Loader';

export default function Dashboard() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState('name');

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch data');
                return res.json();
            })
            .then(data => {
                setItems(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    const filteredItems = items
        .filter(item => item.title.toLowerCase().includes(search.toLowerCase()))
        .sort((a, b) => {
            if (sortBy === 'price') return a.price - b.price;
            return a.title.localeCompare(b.title);
        });

    if (loading) return <Loader />;
    if (error) return <div className="text-red-500 text-center p-10">Error: {error}</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-900">Product Fleet</h1>
                    <p className="text-slate-500">Manage and monitor your inventory in real-time.</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-64"
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <select
                        className="p-3 rounded-xl border border-slate-200 outline-none bg-white font-medium"
                        onChange={(e) => setSortBy(e.target.value)}
                    >
                        <option value="name">Sort by Name</option>
                        <option value="price">Sort by Price</option>
                    </select>
                </div>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredItems.map(item => (
                    <DashboardCard key={item.id} item={item} />
                ))}
            </div>

            {filteredItems.length === 0 && (
                <div className="text-center py-20 text-slate-400">No products found matching your search.</div>
            )}
        </div>
    );
}