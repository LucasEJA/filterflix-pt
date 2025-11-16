import { useState } from 'react';
import { MdClose, MdCheck } from 'react-icons/md';

const AdjustSlider = ({ label, value, min, max, onCancel, onApply }) => {
    const [sliderValue, setSliderValue] = useState(value);

    const handleApply = () => {
        onApply(sliderValue);
    };

    return (
        <div className="space-y-6 px-4 py-4">

            {/* Slider */}
            <div className="py-4">
                <div className="relative">
                    <input
                        type="range"
                        min={min}
                        max={max}
                        value={sliderValue}
                        onChange={(e) => setSliderValue(Number(e.target.value))}
                        className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-white"
                        style={{
                            background: `linear-gradient(to right, white ${((sliderValue - min) / (max - min)) * 100}%, rgb(55, 65, 81) ${((sliderValue - min) / (max - min)) * 100}%)`
                        }}
                    />
                </div>

                {/* Valor actual */}
                <div className="text-center mt-4">
                    <span className="text-white text-2xl font-medium">{sliderValue}</span>
                </div>

                {/* Header con botones */}
                <div className="flex items-center justify-between">
                    <button
                        onClick={onCancel}
                        className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-lg transition-colors"
                    >
                        <MdClose className="w-6 h-6" />
                    </button>

                    <h3 className="text-white text-lg font-medium">{label}</h3>

                    <button
                        onClick={handleApply}
                        className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-lg transition-colors"
                    >
                        <MdCheck className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdjustSlider;
