import React from 'react';

const TicketSelector = ({ categories, selections, onUpdate }) => {
    // categories is now an array of groups: [{ name, tickets: [] }, ...]
    if (!categories || categories.length === 0) {
        return <div className="text-gray-500 italic">Select a time slot to view tickets.</div>;
    }

    return (
        <div className="space-y-6">
            {categories.map((group) => (
                <div key={group.id || group.name} className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <h3 className="font-bold text-lg mb-2">{group.name}</h3>
                    {group.description && (
                        <ul className="text-sm text-gray-500 mb-4 space-y-1 list-disc pl-4">
                            {group.description.split('•').map((item, index) => {
                                const trimmed = item.trim();
                                return trimmed ? <li key={index}>{trimmed}</li> : null;
                            })}
                        </ul>
                    )}
                    
                    <div className="space-y-3">
                        {group.tickets.map(ticket => {
                            const quantity = selections[ticket.id] || 0;
                            return (
                                <div key={ticket.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-white rounded-lg border border-gray-100 shadow-sm">
                                    <div className="flex-1 pr-4">
                                        <div className="font-semibold text-gray-900">{ticket.name}</div>
                                        <div className="mt-1 flex items-baseline space-x-2">
                                            <span className="text-lg font-bold text-primary">
                                                {ticket.discountedPrice ? `$${ticket.discountedPrice}` : `$${ticket.price}`}
                                            </span>
                                            {ticket.discountedPrice && (
                                                <span className="text-sm text-gray-400 line-through">${ticket.price}</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center mt-3 sm:mt-0 space-x-3">
                                        <button
                                            onClick={() => onUpdate(ticket.id, Math.max(0, quantity - 1))}
                                            disabled={quantity === 0}
                                            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors
                                                ${quantity === 0 
                                                    ? 'border-gray-200 text-gray-300 cursor-not-allowed' 
                                                    : 'border-primary text-primary hover:bg-primary/10'
                                                }`}
                                        >
                                            -
                                        </button>
                                        <span className="w-6 text-center font-medium text-gray-900">{quantity}</span>
                                        <button
                                            onClick={() => onUpdate(ticket.id, quantity + 1)}
                                            className="w-8 h-8 rounded-full flex items-center justify-center border border-primary text-primary hover:bg-primary/10 transition-colors"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TicketSelector;
