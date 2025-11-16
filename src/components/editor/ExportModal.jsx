import { useRef } from 'react';
import { MdClose, MdDownload } from 'react-icons/md';
import { toast } from 'react-toastify';
import Button from '../ui/Button';

const ExportModal = ({ isOpen, onClose, imageUrl, imageName = 'filtered-image' }) => {
    const canvasRef = useRef(null);

    if (!isOpen) return null;

    const handleSaveImage = () => {
        // Crear un enlace temporal para descargar la imagen
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = `${imageName}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Mostrar notificación de éxito
        toast.success('Your export success', {
            position: 'top-center',
            autoClose: 3000,
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
            <div className="w-full max-w-md mx-auto min-h-screen bg-dark-900 flex flex-col relative">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-4">
                    <h2 className="text-xl font-semibold text-white">Export your photo</h2>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onClose}
                        className="w-10 h-10 p-0"
                    >
                        <MdClose className="w-6 h-6" />
                    </Button>
                </div>

                {/* Description */}
                <div className="px-4 pb-6">
                    <p className="text-gray-400 text-sm text-center">
                        You can download all that apply in your filter.<br />
                        Always for FREE
                    </p>
                </div>

                {/* Preview Image */}
                <div className="flex-1 flex items-center justify-center px-8 py-8">
                    <div className="relative">
                        <img
                            src={imageUrl}
                            alt="Preview"
                            className="max-w-full max-h-[60vh] object-contain rounded-lg shadow-2xl"
                        />
                    </div>
                </div>

                {/* Save Button */}
                <div className="px-8 pb-12">
                    <Button
                        variant="ghost"
                        size="lg"
                        fullWidth
                        onClick={handleSaveImage}
                        className="bg-white/10 hover:bg-white/20"
                    >
                        <MdDownload className="w-5 h-5" />
                        Save picture
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ExportModal;
