import { createContext, useContext, useState, useCallback } from 'react';
import filtersData from '../data/filters.json';

const EditorContext = createContext(null);

export const EditorProvider = ({ children }) => {
    const [activeFilter, setActiveFilter] = useState('original');
    const [adjustments, setAdjustments] = useState({
        brightness: 0,
        contrast: 0,
        saturation: 0,
        whiteBalance: 0,
        tone: 0,
        hsl: 0,
        fade: 0,
    });

    // Función para combinar filtro base + ajustes manuales
    const getCombinedFilterStyle = useCallback(() => {
        const filter = filtersData.find(f => f.id === activeFilter);

        // Valores base del filtro
        const baseCSS = filter?.css || {};

        // Convertir ajustes de -100/100 a valores CSS
        const adjustmentMultipliers = {
            brightness: 1 + (adjustments.brightness / 100),
            contrast: 1 + (adjustments.contrast / 100),
            saturation: 1 + (adjustments.saturation / 100),
        };

        // Combinar valores base con ajustes
        const combined = {
            brightness: (baseCSS.brightness || 1) * adjustmentMultipliers.brightness,
            contrast: (baseCSS.contrast || 1) * adjustmentMultipliers.contrast,
            saturate: (baseCSS.saturate || 1) * adjustmentMultipliers.saturation,
            hueRotate: (baseCSS.hueRotate || 0) + (adjustments.hsl),
            sepia: baseCSS.sepia || 0,
        };

        // Aplicar fade (reduce opacity visualmente con brightness)
        if (adjustments.fade !== 0) {
            combined.brightness *= (1 - Math.abs(adjustments.fade) / 200);
        }

        // Generar string CSS
        const filterParts = [];
        if (combined.brightness !== 1) filterParts.push(`brightness(${combined.brightness})`);
        if (combined.contrast !== 1) filterParts.push(`contrast(${combined.contrast})`);
        if (combined.saturate !== 1) filterParts.push(`saturate(${combined.saturate})`);
        if (combined.hueRotate !== 0) filterParts.push(`hue-rotate(${combined.hueRotate}deg)`);
        if (combined.sepia > 0) filterParts.push(`sepia(${combined.sepia})`);

        return filterParts.length > 0 ? filterParts.join(' ') : 'none';
    }, [activeFilter, adjustments]);

    // Función helper para obtener estilo de cualquier filtro (para thumbnails)
    const getFilterStyle = useCallback((filterId) => {
        const filter = filtersData.find(f => f.id === filterId);
        if (!filter || !filter.css) return 'none';

        const { brightness, contrast, saturate, hueRotate, sepia } = filter.css;
        const filterParts = [];

        if (brightness) filterParts.push(`brightness(${brightness})`);
        if (contrast) filterParts.push(`contrast(${contrast})`);
        if (saturate) filterParts.push(`saturate(${saturate})`);
        if (hueRotate) filterParts.push(`hue-rotate(${hueRotate}deg)`);
        if (sepia) filterParts.push(`sepia(${sepia})`);

        return filterParts.length > 0 ? filterParts.join(' ') : 'none';
    }, []);

    const updateAdjustment = useCallback((key, value) => {
        setAdjustments(prev => ({ ...prev, [key]: value }));
    }, []);

    const resetAdjustments = useCallback(() => {
        setAdjustments({
            brightness: 0,
            contrast: 0,
            saturation: 0,
            whiteBalance: 0,
            tone: 0,
            hsl: 0,
            fade: 0,
        });
    }, []);

    const value = {
        // Estado
        activeFilter,
        adjustments,
        filters: filtersData,

        // Acciones
        setActiveFilter,
        updateAdjustment,
        setAdjustments,
        resetAdjustments,

        // Helpers
        getCombinedFilterStyle,
        getFilterStyle,
    };

    return (
        <EditorContext.Provider value={value}>
            {children}
        </EditorContext.Provider>
    );
};

export const useEditor = () => {
    const context = useContext(EditorContext);
    if (!context) {
        throw new Error('useEditor must be used within EditorProvider');
    }
    return context;
};
