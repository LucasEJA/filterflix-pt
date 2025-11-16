import { useState, useRef } from 'react';
import FilterThumbnail from './FilterThumbnail';

const FilterGallery = ({ filters, activeFilter, onFilterSelect, image, getFilterStyle }) => {
    const [activeCategory, setActiveCategory] = useState('all');
    const galleryRef = useRef(null);

    const categories = [
        { id: 'all', name: 'All Luts' },
        { id: 'basic', name: 'Basic' },
        { id: 'cinematic', name: 'Cinematic' },
        { id: 'film', name: 'Film' },
        { id: 'selfie', name: 'Selfie' },
    ];

    const handleCategoryChange = (categoryId) => {
        setActiveCategory(categoryId);
        // Resetear scroll al inicio
        if (galleryRef.current) {
            galleryRef.current.scrollLeft = 0;
        }
    };

    // Filtrar según categoría
    const filteredFilters = filters.filter(filter => {
        if (activeCategory === 'all') return true;
        return filter.category === activeCategory;
    });

    return (
        <div className="space-y-4">

            {/* Galería de filtros */}
            <div ref={galleryRef} className="flex gap-3 overflow-x-auto pb-2 px-4 scrollbar-hide">
                {filteredFilters.map((filter) => (
                    <FilterThumbnail
                        key={filter.id}
                        name={filter.name}
                        isActive={activeFilter === filter.id}
                        image={image}
                        onClick={() => onFilterSelect(filter.id)}
                        filterStyle={getFilterStyle ? getFilterStyle(filter.id) : 'none'}
                    />
                ))}
            </div>

            {/* Categorías */}
            <div className="flex gap-4 overflow-x-auto px-4 py-2 scrollbar-hide">
                {categories.map((category) => (
                    <button
                        key={category.id}
                        onClick={() => handleCategoryChange(category.id)}
                        className={`
                            px-4 py-2 rounded-lg whitespace-nowrap font-medium text-sm flex-shrink-0
                            transition-all duration-200
                            ${activeCategory === category.id
                                ? 'text-white bg-white/10'
                                : 'text-gray-400 hover:text-white'
                            }
                        `}
                    >
                        {category.name}
                    </button>
                ))}
            </div>

        </div>
    );
};

export default FilterGallery;
