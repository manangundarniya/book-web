import React, { useState } from 'react';
import Layout from '../components/Layout';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import { useNavigate, Link } from 'react-router-dom';

const CartPage = () => {
    const { cartItems, reserveCart } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Calculate totals
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0);
    const bookingFee = 0; // consistent with "No hidden fees"
    const total = subtotal + bookingFee;

    const handleCheckout = async () => {
        setLoading(true);
        setError(null);
        try {
            await reserveCart();
            navigate('/checkout');
        } catch (err) {
            console.error("Reserve Cart Error:", err);
            
            // If error is 412 (Precondition Failed), it likely means the cart is already reserved.
            // In this case, we can proceed to checkout.
            if (err.response && err.response.status === 412) {
                navigate('/checkout');
                return;
            }

            const msg = err.response?.data?.message || err.message || "Failed to reserve cart. Please try again.";
            setError(msg);
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
       return (
           <Layout>
               <div className="container mx-auto px-4 py-20 text-center min-h-[60vh] flex flex-col items-center justify-center">
                   <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 text-gray-400">
                        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                   </div>
                   <h2 className="text-3xl font-bold mb-4 text-text-main">Your Cart is Empty</h2>
                   <p className="text-text-body mb-8 max-w-md">Looks like you haven't added any experiences yet. Explore our top attractions and find your next adventure.</p>
                   <Link to="/">
                       <Button size="lg">Explore Attractions</Button>
                   </Link>
               </div>
           </Layout>
       );
    }

    return (
        <Layout>
            <div className="bg-gray-50 min-h-screen py-12">
                <div className="container mx-auto px-4 max-w-6xl">
                    <h1 className="text-3xl font-bold mb-8 text-text-main">Your Cart <span className="text-gray-400 font-normal text-lg ml-2">({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})</span></h1>
                    
                    {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 flex items-center gap-3 border border-red-100">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        {error}
                    </div>}

                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Cart Items List */}
                        <div className="lg:w-2/3 space-y-6">
                            {cartItems.map((item, index) => (
                                <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-6">
                                    {/* Image */}
                                    <div className="w-full sm:w-32 h-32 flex-shrink-0 bg-gray-100 rounded-xl overflow-hidden relative">
                                        <img 
                                            src={item.image || 'https://placehold.co/200x200?text=No+Image'} 
                                            alt={item.title} 
                                            className="w-full h-full object-cover"
                                            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/200x200?text=No+Image'; }}
                                        />
                                    </div>
                                    
                                    {/* Content */}
                                    <div className="flex-grow flex flex-col justify-between">
                                        <div>
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <span className="text-xs font-bold text-primary uppercase tracking-wider">{item.groupName || 'General Admission'}</span>
                                                    <h3 className="text-xl font-bold text-gray-900 mt-1">{item.title}</h3>
                                                </div>
                                                <div className="text-right">
                                                    <span className="block text-lg font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                                                    {item.quantity > 1 && <span className="text-xs text-gray-500">${item.price} each</span>}
                                                </div>
                                            </div>
                                            
                                            <div className="space-y-1 text-sm text-gray-600">
                                                <div className="flex items-center gap-2">
                                                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                                    {new Date(item.date).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' })}
                                                </div>
                                                {item.entry_time && (
                                                    <div className="flex items-center gap-2">
                                                        <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                                        {item.entry_time}
                                                    </div>
                                                )}
                                                <div className="flex items-center gap-2">
                                                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                                                    {item.quantity} x {item.categoryName}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div className="lg:w-1/3">
                            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                                <h2 className="text-lg font-bold mb-6">Order Summary</h2>
                                
                                <div className="space-y-4 mb-6 border-b border-gray-100 pb-6">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Subtotal</span>
                                        <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Taxes & Fees</span>
                                        <span className="font-medium text-gray-900">$0.00</span>
                                    </div>
                                    <div className="flex justify-between text-green-600 text-sm">
                                        <span>Discount</span>
                                        <span className="font-medium">-$0.00</span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center mb-8">
                                    <span className="text-lg font-bold text-gray-900">Total</span>
                                    <span className="text-2xl font-bold text-primary">${total.toFixed(2)}</span>
                                </div>

                                <Button 
                                    fullWidth 
                                    size="lg" 
                                    onClick={handleCheckout} 
                                    disabled={loading}
                                >
                                    {loading ? 'Processing...' : 'Proceed to Checkout'}
                                </Button>
                                
                                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                    Secure Checkout
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default CartPage;
