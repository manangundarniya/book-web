import React from 'react';
import Layout from '../components/Layout';

const contentMap = {
    about: {
        title: "About AttractionBooker",
        subtitle: "Connecting the World Through Experiences",
        content: (
            <div className="space-y-12">
                {/* Hero Section */}
                <div className="relative rounded-3xl overflow-hidden h-64 bg-primary flex items-center justify-center">
                    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                    <div className="relative text-center text-white px-4">
                        <h2 className="text-3xl font-bold mb-2">Our Mission</h2>
                        <p className="max-w-xl mx-auto text-lg text-blue-100">To inspire and enable people to experience the wonder of the world.</p>
                    </div>
                </div>

                {/* Grid Section */}
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Story</h3>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Founded in 2024, AttractionBooker started with a simple idea: booking the world's best experiences should be as enjoyable as the experiences themselves. 
                            We got tired of clunky websites, hidden fees, and confusing tickets.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Today, we connect travelers to thousands of attractions across the globe, from the heights of the Burj Khalifa to the depths of the Louvre. 
                            We are a team of explorers, tech enthusiasts, and dreamers dedicated to making your journey unforgettable.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-50 p-6 rounded-2xl text-center">
                            <div className="text-3xl font-bold text-primary mb-1">50+</div>
                            <div className="text-sm text-gray-500">Cities</div>
                        </div>
                         <div className="bg-gray-50 p-6 rounded-2xl text-center">
                            <div className="text-3xl font-bold text-primary mb-1">10k+</div>
                            <div className="text-sm text-gray-500">Experiences</div>
                        </div>
                         <div className="bg-gray-50 p-6 rounded-2xl text-center">
                            <div className="text-3xl font-bold text-primary mb-1">1M+</div>
                            <div className="text-sm text-gray-500">Happy Travelers</div>
                        </div>
                         <div className="bg-gray-50 p-6 rounded-2xl text-center">
                            <div className="text-3xl font-bold text-primary mb-1">24/7</div>
                            <div className="text-sm text-gray-500">Support</div>
                        </div>
                    </div>
                </div>
            </div>
        )
    },
    help: {
        title: "Help Center",
        subtitle: "How can we assist you today?",
        content: (
            <div className="space-y-12">


                {/* Categories */}
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="border border-gray-100 p-6 rounded-2xl hover:shadow-md transition-shadow cursor-pointer">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-primary mb-4">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" /></svg>
                        </div>
                        <h4 className="font-bold text-gray-900 mb-2">Bookings & Tickets</h4>
                        <p className="text-sm text-gray-500">Manage your reservations, view tickets, and rescedule.</p>
                    </div>
                    <div className="border border-gray-100 p-6 rounded-2xl hover:shadow-md transition-shadow cursor-pointer">
                        <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-green-600 mb-4">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                        </div>
                        <h4 className="font-bold text-gray-900 mb-2">Payments & Refunds</h4>
                        <p className="text-sm text-gray-500">Understand billing, receipts, and refund policies.</p>
                    </div>
                    <div className="border border-gray-100 p-6 rounded-2xl hover:shadow-md transition-shadow cursor-pointer">
                        <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600 mb-4">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                        </div>
                        <h4 className="font-bold text-gray-900 mb-2">Account & Profile</h4>
                        <p className="text-sm text-gray-500">Update your details, password, and preferences.</p>
                    </div>
                </div>

                {/* FAQ */}
                <div>
                     <h3 className="text-xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h3>
                     <div className="space-y-4">
                        <div className="bg-gray-50 p-5 rounded-xl">
                            <h5 className="font-bold text-gray-900">How do I receive my tickets?</h5>
                            <p className="text-gray-600 text-sm mt-2">Tickets are sent directly to your email address immediately after booking using PDF format. You can also download them from your account page.</p>
                        </div>
                        <div className="bg-gray-50 p-5 rounded-xl">
                            <h5 className="font-bold text-gray-900">Is it safe to book with AttractionBooker?</h5>
                            <p className="text-gray-600 text-sm mt-2">Absolutely. We use industry-standard encryption for payments and partner directly with attractions to ensure verified tickets.</p>
                        </div>
                     </div>
                </div>
            </div>
        )
    },
    terms: {
        title: "Terms of Service",
        subtitle: "Please read these terms carefully before using our services.",
        content: (
            <div className="prose prose-blue max-w-none text-gray-600">
                <div className="bg-orange-50 border-l-4 border-orange-400 p-4 mb-8">
                    <p className="text-orange-700 text-sm font-medium">Last Updated: January 15, 2024</p>
                </div>
                
                <h3 className="text-gray-900 font-bold text-lg mb-2">1. Introduction</h3>
                <p className="mb-6">Welcome to AttractionBooker. By accessing our website and using our services, you agree to comply with and be bound by the following terms and conditions.</p>

                <h3 className="text-gray-900 font-bold text-lg mb-2">2. Booking Contract</h3>
                <p className="mb-6">When you book an attraction through our platform, you are entering into a direct contract with the Attraction Provider. AttractionBooker acts solely as an intermediary.</p>

                <h3 className="text-gray-900 font-bold text-lg mb-2">3. Pricing & Payments</h3>
                <p className="mb-6">All prices are displayed in the currency selected. We reserve the right to correct any pricing errors. Full payment is required at the time of booking to secure your tickets.</p>

                <h3 className="text-gray-900 font-bold text-lg mb-2">4. Cancellation & Refunds</h3>
                <p className="mb-6">Cancellation policies vary by attraction. Some tickets are non-refundable, while others offer free cancellation up to 24 hours in advance. Please review the specific terms on the booking page.</p>
                
                <h3 className="text-gray-900 font-bold text-lg mb-2">5. User Responsibilities</h3>
                <p className="mb-6">You agree to provide accurate information during the booking process. You are responsible for ensuring that all documents (visas, IDs) required for the attraction are in order.</p>
            </div>
        )
    },
    privacy: {
        title: "Privacy Policy",
        subtitle: "We are committed to protecting your personal data.",
        content: (
            <div className="prose prose-blue max-w-none text-gray-600">
                 <div className="bg-green-50 border-l-4 border-green-400 p-4 mb-8">
                    <p className="text-green-700 text-sm font-medium">Effective Date: January 1, 2024</p>
                </div>

                <p className="mb-6 text-lg">Your privacy matters to us. This policy explains what information we collect, how we use it, and your rights regarding your data.</p>

                <div className="grid gap-6 md:grid-cols-2 mb-8">
                     <div className="border p-6 rounded-xl">
                        <h4 className="font-bold text-gray-900 mb-2">Data We Collect</h4>
                        <ul className="list-disc pl-5 text-sm space-y-1">
                            <li>Personal Identification (Name, Email)</li>
                            <li>Payment Information (via secure processors)</li>
                            <li>Booking History & Preferences</li>
                            <li>Device & Usage Data</li>
                        </ul>
                     </div>
                     <div className="border p-6 rounded-xl">
                        <h4 className="font-bold text-gray-900 mb-2">How We Use It</h4>
                         <ul className="list-disc pl-5 text-sm space-y-1">
                            <li>Processing your bookings</li>
                            <li>Improving our website functionality</li>
                            <li>Sending booking confirmations & updates</li>
                            <li>Legal compliance & fraud prevention</li>
                        </ul>
                     </div>
                </div>

                <h3 className="text-gray-900 font-bold text-lg mb-2">Data Protection</h3>
                <p className="mb-6">We implement robust security measures including SSL encryption and secure servers to protect your sensitive information from unauthorized access.</p>

                <h3 className="text-gray-900 font-bold text-lg mb-2">Third-Party Sharing</h3>
                <p className="mb-6">We only share your data with necessary third parties, such as the attraction providers (to fulfill your booking) and payment processors. We do not sell your data to advertisers.</p>
            </div>
        )
    }
};

const InfoPage = ({ page }) => {
    const data = contentMap[page] || { title: "Page Not Found", content: "The content you are looking for does not exist." };

    return (
        <Layout>
            <div className="bg-surface-muted min-h-screen py-12 md:py-20">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">{data.title}</h1>
                        {data.subtitle && <p className="text-xl text-gray-500">{data.subtitle}</p>}
                    </div>
                    
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12">
                        {data.content}
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default InfoPage;
