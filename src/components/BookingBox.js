import React, { useState, useEffect } from 'react';
import { api } from '../api/api';
import Button from './Button';
import { useNavigate } from 'react-router-dom';
import TimeSlotSelector from './TimeSlotSelector';
import TicketSelector from './TicketSelector';
import { useCart } from '../context/CartContext';

const BookingBox = ({ attractionId, title, basePrice, timing_type, image }) => {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    
    const [selectedDate, setSelectedDate] = useState('');
    const [availableSlots, setAvailableSlots] = useState([]);
    const [selectedSlot, setSelectedSlot] = useState(null);
    
    const [categories, setCategories] = useState([]);
    const [quantities, setQuantities] = useState({});
    
    const [loadingSlots, setLoadingSlots] = useState(false);
    const [loadingCategories, setLoadingCategories] = useState(false);
    const [addingToCart, setAddingToCart] = useState(false);
    const [error, setError] = useState(null);

    // Reset when date changes
    useEffect(() => {
        setAvailableSlots([]);
        setSelectedSlot(null);
        setCategories([]);
        setQuantities({});
        setError(null);
    }, [selectedDate, attractionId]);

    // Fetch Slots or Categories when date changes
    useEffect(() => {
        if (!selectedDate) return;

        const fetchData = async () => {
             setError(null);
            if (timing_type === 'TIME_SLOT') {
                setLoadingSlots(true);
                try {
                    const slots = await api.getTimeSlots(attractionId, selectedDate);
                    setAvailableSlots(slots || []);
                } catch (err) {
                    console.error(err);
                    setError("Failed to load time slots.");
                } finally {
                    setLoadingSlots(false);
                }
            } else {
                // Non-time slot flow (e.g. OPEN)
                setLoadingCategories(true);
                try {
                    const groups = await api.getAvailableCategories(attractionId, selectedDate);
                     setCategories(groups || []);
                     // Init quantities
                     const initialQtys = {};
                     if (groups && groups.length > 0) {
                         groups.forEach(g => {
                             if (g.tickets) {
                                 g.tickets.forEach(t => initialQtys[t.id] = 0);
                             }
                         });
                     }
                     setQuantities(initialQtys);
                } catch (err) {
                    console.error(err);
                    setError("Failed to load tickets.");
                } finally {
                    setLoadingCategories(false);
                }
            }
        };

        fetchData();
    }, [selectedDate, attractionId, timing_type]);

    // Fetch Categories when Slot Selected (for TIME_SLOT)
    useEffect(() => {
        if (!selectedSlot || timing_type !== 'TIME_SLOT') return;

        const fetchCats = async () => {
            setLoadingCategories(true);
            setError(null);
            try {
                const groups = await api.getAvailableCategories(
                    attractionId, 
                    selectedDate, 
                    selectedSlot.entry_time, 
                    selectedSlot.exit_time
                );
                setCategories(groups || []);
                 // Init quantities
                 const initialQtys = {};
                 if (groups && groups.length > 0) {
                     groups.forEach(g => {
                         if (g.tickets) {
                             g.tickets.forEach(t => initialQtys[t.id] = 0);
                         }
                     });
                 }
                 setQuantities(initialQtys);
            } catch (err) {
                console.error(err);
                setError("Failed to load tickets for this slot.");
            } finally {
                setLoadingCategories(false);
            }
        };

        fetchCats();
    }, [selectedSlot, attractionId, selectedDate, timing_type]);

    const handleQuantityChange = (id, qty) => {
        setQuantities(prev => ({ ...prev, [id]: qty }));
    };

    const calculateTotal = () => {
        let total = 0;
        categories.forEach(group => {
            if (group.tickets) {
                group.tickets.forEach(ticket => {
                    const qty = quantities[ticket.id] || 0;
                    const price = ticket.discountedPrice || ticket.price;
                    total += price * qty;
                });
            }
        });
        return total;
    };

    const handleAddToCart = async () => {
        setAddingToCart(true);
        setError(null);
        try {
            // Flatten tickets from all groups to find selected ones
            const allTickets = categories.flatMap(g => g.tickets || []);
            const itemsToAdd = allTickets.filter(t => quantities[t.id] > 0);
            
            for (const ticket of itemsToAdd) {
                const payload = {
                    ticketId: ticket.id,
                    quantity: quantities[ticket.id],
                    date: selectedDate,
                    entry_time: selectedSlot ? selectedSlot.entry_time : null,
                    exit_time: selectedSlot ? selectedSlot.exit_time : null,
                    // Metadata for UI
                    title: title, 
                    image: image, // Pass image for Cart UI
                    categoryName: ticket.name, // Ticket Type Name (Adult)
                    groupName: ticket.groupName, // Group Name (Prime Time)
                    price: ticket.discountedPrice || ticket.price
                };
                await addToCart(payload);
            }
            // Navigate to Cart
            navigate('/cart');
        } catch (err) {
            console.error(err);
            setError("Failed to add to cart. Please try again.");
        } finally {
            setAddingToCart(false);
        }
    };

    const totalItems = Object.values(quantities).reduce((a, b) => a + b, 0);
    const totalPrice = calculateTotal();
    const isBookable = totalItems > 0 && !addingToCart;

    return (
        <div className="bg-white rounded-xl shadow-sticky border border-gray-100 p-6 sticky top-24">
            <div className="text-xl font-bold mb-4">Book Tickets</div>
            
            {error && <div className="mb-4 p-2 bg-red-50 text-red-600 text-sm rounded">{error}</div>}

            {/* Date Picker */}
            <div className="mb-6">
                <label className="block text-sm font-medium text-text-light mb-2">Select Date</label>
                <div 
                    className="relative cursor-pointer"
                    onClick={() => document.getElementById('date-input-picker').showPicker()} 
                >
                    <div className="w-full border border-gray-200 bg-gray-50 hover:bg-white hover:border-primary hover:shadow-md transition-all rounded-xl px-4 py-3 flex items-center gap-3">
                        <div className="bg-primary/10 p-2 rounded-lg text-primary">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs text-gray-500 uppercase font-semibold tracking-wider">Date</span>
                            <span className={`text-base font-medium ${selectedDate ? 'text-gray-900' : 'text-gray-400'}`}>
                                {selectedDate 
                                    ? new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) 
                                    : 'Select your visit date'
                                }
                            </span>
                        </div>
                        <div className="ml-auto text-gray-400">
                           <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                           </svg>
                        </div>
                    </div>
                    <input
                        id="date-input-picker"
                        type="date"
                        className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                        value={selectedDate}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setSelectedDate(e.target.value)}
                    />
                </div>
            </div>

            {/* Time Slot Selector */}
            {timing_type === 'TIME_SLOT' && selectedDate && (
                <div className="mb-6">
                    <label className="block text-sm font-medium text-text-light mb-2">Select Time Slot</label>
                    {loadingSlots ? (
                        <div className="text-center py-4 text-gray-400">Loading slots...</div>
                    ) : (
                        <TimeSlotSelector 
                            slots={availableSlots} 
                            selectedSlot={selectedSlot} 
                            onSelect={setSelectedSlot} 
                        />
                    )}
                </div>
            )}

            {/* Ticket Selector */}
            {(categories.length > 0) && (
                 <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-medium text-text-light">Select Tickets</label>
                        {loadingCategories && <span className="text-xs text-blue-500">Updating...</span>}
                    </div>
                    <TicketSelector 
                        categories={categories} 
                        selections={quantities} 
                        onUpdate={handleQuantityChange} 
                    />
                </div>
            )}

            {/* Total & Action */}
            <div className="border-t border-gray-100 pt-4 mt-4">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-text-light font-medium">Total</span>
                    <span className="text-2xl font-bold text-primary">${totalPrice.toFixed(2)}</span>
                </div>
                
                <Button 
                    fullWidth 
                    size="lg" 
                    disabled={!isBookable} 
                    onClick={handleAddToCart}
                >
                    {addingToCart ? 'Adding to Cart...' : 'Add to Cart'}
                </Button>
                
                <div className="text-center mt-3 text-xs text-green-600 flex items-center justify-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    Free cancellation until 24 hours before
                </div>
            </div>
        </div>
    );
};

export default BookingBox;
