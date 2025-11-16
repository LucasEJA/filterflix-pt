import { useNavigate } from 'react-router-dom';
import { useRef } from 'react';
import Button from '../components/ui/Button';
import FeatureCard from '../components/onboarding/FeatureCard';
import { MdGridView, MdColorLens, MdAutoAwesome, MdCollections } from 'react-icons/md';
import { IoSettingsOutline } from 'react-icons/io5';

const OnboardingPage = () => {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const handleStartClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileSelect = (e) => {
        const file = e.target.files?.[0];
        if (file && file.type.startsWith('image/')) {
            const imageUrl = URL.createObjectURL(file);
            navigate('/editor', { state: { imageUrl } });
        }
    };

    const features = [
        {
            id: 1,
            title: 'Filtros Completamente Gratuitos',
            description: 'Muchos filtros que puedes usar para tus fotos',
            icon: <MdGridView className="w-10 h-10" />,
        },
        {
            id: 2,
            title: 'Color Selectivo',
            description: 'Libertad para personalizar tu filtro',
            icon: <MdColorLens className="w-10 h-10" />,
        },
        {
            id: 3,
            title: 'Múltiples Efectos disponibles',
            description: 'Libertad para personalizar tu filtro',
            icon: <MdAutoAwesome className="w-10 h-10" />,
        },
        {
            id: 4,
            title: 'Obtén todos tus recursos',
            description: 'Exporta tus fotos, imágenes Lookup, todos los efectos y más',
            badge: 'Filtros con IA',
            badgeColor: 'bg-pink-600',
            icon: <MdCollections className="w-10 h-10" />,
        },
    ];

    return (
        <div className="min-h-screen bg-black flex items-center justify-center">
            <div className="w-full max-w-md mx-auto min-h-screen bg-black flex flex-col relative">
                <div className="absolute top-6 right-6 z-10">
                    <Button
                        variant="ghost"
                        size="sm"
                        className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm p-0"
                    >
                        <IoSettingsOutline className="w-6 h-6" />
                    </Button>
                </div>

                <div className="relative w-full h-[45vh] overflow-hidden">
                    <img
                        src="/src/assets/imagen1.jpg"
                        alt="Filter preview"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black"></div>
                </div>

                <div className="flex-1 px-6 pb-8 pt-6 space-y-6 bg-black">
                    <h1 className="text-4xl font-bold text-white leading-tight">
                        Crea tus<br />filtros favoritos
                    </h1>

                    <div className="space-y-6">
                        {features.map((feature) => (
                            <FeatureCard
                                key={feature.id}
                                icon={feature.icon}
                                title={feature.title}
                                description={feature.description}
                                badge={feature.badge}
                                badgeColor={feature.badgeColor}
                            />
                        ))}
                    </div>

                    <div className="pt-4">
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleFileSelect}
                            className="hidden"
                        />
                        <Button
                            variant="primary"
                            fullWidth
                            size="lg"
                            onClick={handleStartClick}
                        >
                            ¡INICIAR!
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OnboardingPage;
