import { useState } from 'react';
import { auth, db } from '../Firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate, Link } from 'react-router-dom';
import Toast from '../components/Toast';

export default function Signup() {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });
    const [toast, setToast] = useState({ show: false, message: '', type: '' });
    const navigate = useNavigate();

    const showToast = (message, type) => {
        setToast({ show: true, message, type });
    };

    const handleSignup = async (e) => {
        e.preventDefault();
        const emailRegex = /\S+@\S+\.\S+/;
        const phoneRegex = /^\d{11}$/;

        if (!emailRegex.test(formData.email)) return showToast("Please enter a valid email.", "error");
        if (!phoneRegex.test(formData.phone)) return showToast("Phone must be exactly 11 digits.", "error");
        if (formData.password.length < 6) return showToast("Password must be 6+ characters.", "error");

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
            await setDoc(doc(db, "users", userCredential.user.uid), {
                fullName: formData.name,
                phone: formData.phone,
                email: formData.email,
                createdAt: new Date()
            });
            showToast("Account created successfully!", "success");
            setTimeout(() => navigate('/login'), 1500);
        } catch (err) {
            showToast(err.message, "error");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-indigo-50 to-white relative">
            {toast.show && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast({ ...toast, show: false })}
                />
            )}

            <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
                <h2 className="text-3xl font-bold text-center mb-2">Create Account</h2>
                <p className="text-center text-slate-500 mb-8">Join our premium dashboard today.</p>

                <form onSubmit={handleSignup} className="space-y-4">
                    <input type="text" placeholder="Full Name" required className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                    <input type="email" placeholder="Email Address" required className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" onChange={(e) => setFormData({ ...formData, email: e.target.value })} />

                    {/* CONTROLLED PHONE INPUT */}
                    <input
                        type="text"
                        placeholder="Phone Number (11 digits)"
                        required
                        value={formData.phone}
                        className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                        onChange={(e) => {
                            const val = e.target.value;
                            // Only allow digits and max length 11
                            if (/^\d*$/.test(val) && val.length <= 11) {
                                setFormData({ ...formData, phone: val });
                            }
                        }}
                    />

                    <input type="password" placeholder="Password" required className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" onChange={(e) => setFormData({ ...formData, password: e.target.value })} />

                    <button className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-all active:scale-95 shadow-lg shadow-indigo-100">
                        Sign Up
                    </button>
                </form>

                <p className="text-center mt-6 text-sm text-slate-600">
                    Already have an account? <Link to="/login" className="text-indigo-600 font-bold hover:underline">Log In</Link>
                </p>
            </div>
        </div>
    );
}