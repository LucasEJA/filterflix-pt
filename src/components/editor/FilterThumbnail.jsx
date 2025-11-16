const FilterThumbnail = ({ name, isActive, image, onClick, filterStyle = 'none' }) => {
    return (
        <button
            onClick={onClick}
            className={`
        relative flex-shrink-0 w-20 h-28 rounded-lg overflow-hidden
        transition-all duration-200
        ${isActive ? 'ring-2 ring-pink-600' : ''}
      `}
        >
            {/* Imagen con filtro aplicado */}
            <img
                src={image}
                alt={name}
                className="w-full h-full object-cover"
                style={{ filter: filterStyle }}
            />

            {/* Overlay con nombre */}
            <div className={`
        absolute bottom-0 left-0 right-0 
        py-1.5 text-center text-xs font-medium
        ${isActive ? 'bg-pink-600 text-white' : 'bg-black/60 text-white'}
      `}>
                {name}
            </div>
        </button>
    );
};

export default FilterThumbnail;
