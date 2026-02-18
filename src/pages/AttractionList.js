import React, { useState, useEffect } from 'react';
import { api } from '../api/api';
import Layout from '../components/Layout';
import AttractionCard from '../components/AttractionCard';

const AttractionList = () => {
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [filters, setFilters] = useState({
    price: 100,
    categories: [],
    size: 9 // Set items per page to 9
  });
  const [price, setPrice] = useState(100);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const searchParams = new URLSearchParams(window.location.search);
        const search = searchParams.get('search');
        const category = searchParams.get('category'); // Basic support if passed
        
        const queryFilters = { ...filters, page }; // Add page to filters
        if (search) queryFilters.search = search;
        if (category) queryFilters.category = category;

        const data = await api.getSingleAttractions(queryFilters);
        
        if (data && data.content) {
            setAttractions(data.content); // Always replace data for pagination
            // Correctly access total_pages from the nested page object
            setTotalPages(data.page?.total_pages || 0);
        } else if (Array.isArray(data)) {
            // Fallback
            setAttractions(data);
            setTotalPages(1);
        } else {
             setAttractions([]);
             setTotalPages(0);
        }

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [filters, page]); // Re-run if filters or page changes

  const handlePrevious = () => {
    if (page > 0) setPage(prev => prev - 1);
  };

  const handleNext = () => {
    if (page < totalPages - 1) setPage(prev => prev + 1);
  };

  return (
    <Layout>
      <div className="bg-primary text-white py-12 mb-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold">Explore Attractions</h1>
          <p className="opacity-90 mt-2">Find tickets for top museums, castles, and experiences</p>
        </div>
      </div>

      <div className="container mx-auto px-4 mb-16 flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white p-5 rounded-xl border border-gray-200 sticky top-24">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold">Filters</h3>
              <button 
                onClick={() => {
                    setFilters({ ...filters, price: 100, categories: [] });
                    setPage(0);
                }}
                className="text-xs text-primary font-medium hover:underline"
              >
                Reset
              </button>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <label className="text-sm font-medium mb-2 block">Max Price: ${price}</label>
              <input
                type="range"
                min="10" max="200"
                value={price}
                onChange={(e) => setPrice(parseInt(e.target.value))}
                onMouseUp={() => {
                    setFilters({ ...filters, price: price });
                    setPage(0);
                }}
                onTouchEnd={() => {
                    setFilters({ ...filters, price: price });
                    setPage(0);
                }}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>

            {/* Categories */}
            <div className="mb-6">
              <h4 className="text-sm font-medium mb-3">Categories</h4>
              <div className="space-y-2">
                {['Museums', 'Tours', 'Cruises', 'Food', 'Culture', 'Nature'].map(cat => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded text-primary focus:ring-primary w-4 h-4 border-gray-300" />
                    <span className="text-sm text-text-body">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Cities */}
            <div>
              <h4 className="text-sm font-medium mb-3">Cities</h4>
              <div className="space-y-2">
                {['Paris', 'London', 'Rome', 'New York', 'Dubai'].map(city => (
                  <label key={city} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded text-primary focus:ring-primary w-4 h-4 border-gray-300" />
                    <span className="text-sm text-text-body">{city}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Results Grid */}
        <div className="flex-grow">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-72 bg-gray-200 rounded-xl animate-pulse"></div>)}
            </div>
          ) : (
            <>
              <div className="mb-4 text-sm text-text-light font-medium">{attractions.length} experiences loaded</div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {attractions.map((attr) => (
                    <AttractionCard key={attr.id} attraction={attr} />
                ))}
              </div>
              
              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-8">
                  <button
                    onClick={handlePrevious}
                    disabled={page === 0}
                    className={`px-4 py-2 rounded-lg border ${
                      page === 0 
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                        : 'bg-white text-primary border-primary hover:bg-primary hover:text-white transition-colors'
                    }`}
                  >
                    Previous
                  </button>
                  
                  <span className="text-sm font-medium text-text-body">
                    Page {page + 1} of {totalPages}
                  </span>
                  
                  <button
                    onClick={handleNext}
                    disabled={page >= totalPages - 1}
                    className={`px-4 py-2 rounded-lg border ${
                      page >= totalPages - 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                        : 'bg-white text-primary border-primary hover:bg-primary hover:text-white transition-colors'
                    }`}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AttractionList;
