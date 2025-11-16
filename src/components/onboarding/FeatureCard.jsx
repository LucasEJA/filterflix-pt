const FeatureCard = ({ icon, title, description, badge, badgeColor = 'bg-pink-600' }) => {
    return (
        <div className="flex items-start gap-4 text-left">
            {/* Icono */}
            <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center text-white/70">
                {icon}
            </div>

            {/* Contenido */}
            <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base font-normal text-white">
                        {title}
                    </h3>
                    {badge && (
                        <span className={`px-3 py-1 ${badgeColor} text-white text-xs font-semibold rounded-full`}>
                            {badge}
                        </span>
                    )}
                </div>
                <p className="text-sm text-gray-400">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default FeatureCard;
