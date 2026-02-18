import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { useLocation, useParams, Link } from 'react-router-dom';
import Button from '../components/Button';
import { api } from '../api/api';
import { useCart } from '../context/CartContext';

const Confirmation = () => {
    const { orderId } = useParams();
    const location = useLocation();
    const { clearCart } = useCart();
    const orderData = location.state?.orderData;
    const invoiceId = orderData?.invoice_id;

    const [tickets, setTickets] = useState([]);
    const [inventory, setInventory] = useState([]);
    const [loadingTickets, setLoadingTickets] = useState(false);
    
    // Clear cart on mount if successful
    useEffect(() => {
        if (orderId) clearCart();
    }, [orderId, clearCart]);

    // Fetch Ticket Attachments (Step 10) and Inventory (Step 11)
    useEffect(() => {
        if (!invoiceId) return;

        const fetchData = async () => {
             setLoadingTickets(true);
             try {
                 // Step 10: Get Ticket PDF Attachments
                 // Note: API returns attachments list?
                 const attachmentsRes = await api.getTicketAttachments(invoiceId);
                 setTickets(Array.isArray(attachmentsRes) ? attachmentsRes : []);

                 // Step 11: Get Ticket Inventory
                 const inventoryRes = await api.getTicketInventory(invoiceId);
                 setInventory(Array.isArray(inventoryRes) ? inventoryRes : []);
                 
             } catch (err) {
                 console.error("Failed to load tickets/inventory", err);
             } finally {
                 setLoadingTickets(false);
             }
        };
        
        fetchData();
    }, [invoiceId]);

    const handleDownloadInvoice = async () => {
        try {
            // Step 9: Download Invoice
            const blob = await api.getInvoice(orderId);
            
            // Create a URL for the blob
            const url = window.URL.createObjectURL(new Blob([blob]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `Invoice-${orderId}.pdf`); // Set filename
            document.body.appendChild(link);
            link.click();
            
            // Clean up
            link.parentNode.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (err) {
            console.error("Failed to download invoice", err);
            alert("Failed to download invoice. Please try again.");
        }
    };

    if (!orderData) {
        return (
            <Layout>
                <div className="container mx-auto px-4 py-20 text-center">
                    <h2 className="text-2xl font-bold mb-4">Booking Confirmed!</h2>
                    <p>Order ID: {orderId}</p>
                    <p className="mt-4 text-gray-600">Please check your email for confirmation details.</p>
                    <Link to="/" className="text-primary mt-8 inline-block">Back to Home</Link>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="container mx-auto px-4 py-12 max-w-3xl">
                <div className="bg-green-50 border border-green-200 rounded-xl p-8 mb-8 text-center">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">✓</div>
                    <h1 className="text-3xl font-bold text-green-800 mb-2">Booking Confirmed!</h1>
                    <p className="text-green-700">Thank you for your order. A confirmation has been sent to your email.</p>
                    <div className="mt-4 font-mono text-lg text-green-900">Order ID: {orderId}</div>
                    <div className="mt-1 font-mono text-sm text-gray-500">Invoice ID: {invoiceId}</div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-8">
                    <h2 className="text-xl font-bold mb-6">Your Tickets</h2>
                    
                    {/* Step 9: Download Invoice */}
                    <div className="mb-8 pb-8 border-b">
                         <Button onClick={handleDownloadInvoice} variant="outline" fullWidth>
                            Download Invoice
                        </Button>
                    </div>

                    {/* Step 10: Ticket PDFs */}
                    <div className="mb-8">
                        <h3 className="font-bold mb-4">Ticket Downloads</h3>
                        {loadingTickets ? <div className="text-gray-500">Loading tickets...</div> : (
                            <div className="space-y-3">
                                {tickets.length > 0 ? tickets.map((t, i) => (
                                    <div key={i} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                                        <span>Ticket {i+1}</span>
                                        {/* Use public_url from API */}
                                        <Button size="sm" onClick={() => window.open(t.public_url, '_blank')}>Download PDF</Button>
                                    </div>
                                )) : (
                                    <div className="text-gray-500 italic">No printable tickets generated yet.</div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Step 11: Inventory Status */}
                    <div>
                        <h3 className="font-bold mb-4">Ticket Details</h3>
                        {inventory.length > 0 ? (
                            <div className="space-y-4">
                                {inventory.map((item, i) => (
                                    <div key={i} className="p-4 border rounded-lg">
                                        <div className="flex justify-between mb-2">
                                            {/* Use ticket_number from API */}
                                            <span className="font-bold">Ticket #{item.ticket_number || i+1}</span>
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${item.status === 'SOLD' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                                                {item.status || 'Active'}
                                            </span>
                                        </div>
                                        <div className="text-sm text-gray-600">
                                            {/* Use reservation_date and ticket_expiry from API */}
                                            <p>Reservation Date: {item.reservation_date || orderData.created_at}</p>
                                            <p>Expiry Date: {item.ticket_expiry || 'N/A'}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                             <div className="text-gray-500 italic">Inventory details not available.</div>
                        )}
                    </div>
                </div>
                
                <div className="text-center">
                    <Link to="/" className="text-primary hover:underline">Book Another Attraction</Link>
                </div>
            </div>
        </Layout>
    );
};

export default Confirmation;
