import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useEditor } from '../context/EditorContext';
import Button from '../components/ui/Button';
import FilterGallery from '../components/editor/FilterGallery';
import BottomTabBar from '../components/editor/BottomTabBar';
import AdjustPanel from '../components/editor/AdjustPanel';
import ExportModal from '../components/editor/ExportModal';
import { IoChevronBack } from 'react-icons/io5';

const EditorPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [activeTab, setActiveTab] = useState('filters');
    const [showExportModal, setShowExportModal] = useState(false);

    const mainImage = location.state?.imageUrl || '/src/assets/imagen1.jpg';

    // Usar contexto global
    const {
        activeFilter,
        setActiveFilter,
        filters,
        getCombinedFilterStyle,
        getFilterStyle
    } = useEditor();

    return (
        <div className="min-h-screen bg-black flex items-center justify-center">
            <div className="w-full max-w-md mx-auto min-h-screen bg-dark-900 flex flex-col relative">
                <div className="flex items-center justify-between px-4 py-3 bg-dark-900">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate('/')}
                        className="w-10 h-10 p-0"
                    >
                        <IoChevronBack className="w-6 h-6" />
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowExportModal(true)}
                    >
                        Export
                    </Button>
                </div>

                <div className="flex-1 relative bg-black flex items-center justify-center">
                    <img
                        src={mainImage}
                        alt="Editing"
                        className="max-w-full max-h-full object-contain transition-all duration-300"
                        style={{
                            filter: getCombinedFilterStyle()
                        }}
                    />
                </div>

                <BottomTabBar
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                />

                <div className="bg-dark-900 pb-4 space-y-4">
                    {/* Filters Tab */}
                    {activeTab === 'filters' && (
                        <FilterGallery
                            filters={filters}
                            activeFilter={activeFilter}
                            onFilterSelect={setActiveFilter}
                            image={mainImage}
                            getFilterStyle={getFilterStyle}
                        />
                    )}

                    {/* Adjust Tab */}
                    {activeTab === 'adjust' && (
                        <AdjustPanel />
                    )}

                    {/* Crop Tab */}
                    {activeTab === 'crop' && (
                        <div className="px-4 py-8 text-center">
                            <p className="text-gray-400 text-sm">Sin implementar</p>
                        </div>
                    )}

                    {/* Sticker Tab */}
                    {activeTab === 'sticker' && (
                        <div className="px-4 py-8 text-center">
                            <p className="text-gray-400 text-sm">Sin implementar</p>
                        </div>
                    )}

                    {/* History Tab */}
                    {activeTab === 'history' && (
                        <div className="px-4 py-8 text-center">
                            <p className="text-gray-400 text-sm">Sin implementar</p>
                        </div>
                    )}
                </div>

                {/* Export Modal */}
                <ExportModal
                    isOpen={showExportModal}
                    onClose={() => setShowExportModal(false)}
                    imageUrl={mainImage}
                    imageName="filterflix-export"
                />

            </div>
        </div>
    );
};

export default EditorPage;
