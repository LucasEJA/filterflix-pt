import { useState } from 'react';
import { WiDaySunny } from 'react-icons/wi';
import { MdBrightness6, MdCircle, MdThermostat, MdWaterDrop, MdPalette, MdOpacity } from 'react-icons/md';
import { useEditor } from '../../context/EditorContext';
import AdjustSlider from './AdjustSlider';

const AdjustPanel = () => {
    const { adjustments, updateAdjustment } = useEditor();
    const [activeControl, setActiveControl] = useState(null);

    const adjustControls = [
        {
            id: 'brightness',
            label: 'Brightness',
            icon: <WiDaySunny className="w-8 h-8" />,
            min: -100,
            max: 100,
        },
        {
            id: 'contrast',
            label: 'Contrast',
            icon: <MdBrightness6 className="w-7 h-7" />,
            min: -100,
            max: 100,
        },
        {
            id: 'saturation',
            label: 'Saturation',
            icon: <MdCircle className="w-7 h-7" />,
            min: -100,
            max: 100,
        },
        {
            id: 'whiteBalance',
            label: 'White Blance',
            icon: <MdThermostat className="w-7 h-7" />,
            min: -100,
            max: 100,
        },
        {
            id: 'tone',
            label: 'Tone',
            icon: <MdWaterDrop className="w-7 h-7" />,
            min: -100,
            max: 100,
        },
        {
            id: 'hsl',
            label: 'HSL',
            icon: <MdPalette className="w-7 h-7" />,
            min: -100,
            max: 100,
        },
        {
            id: 'fade',
            label: 'Fade',
            icon: <MdOpacity className="w-7 h-7" />,
            min: -100,
            max: 100,
        },

    ];

    const handleControlClick = (control) => {
        setActiveControl(control);
    };

    const handleApply = (value) => {
        updateAdjustment(activeControl.id, value);
        setActiveControl(null);
    };

    const handleCancel = () => {
        setActiveControl(null);
    };

    return (
        <>
            {!activeControl ? (
                <div className="space-y-6">
                    {/* Botones de ajuste */}
                    <div className="flex gap-4 overflow-x-auto px-4 pb-2 scrollbar-hide">
                        {adjustControls.map((control) => (
                            <button
                                key={control.id}
                                onClick={() => handleControlClick(control)}
                                className="flex flex-col items-center gap-2 flex-shrink-0 w-20 text-gray-400 hover:text-white transition-colors"
                            >
                                <div className="w-12 h-12 flex items-center justify-center">
                                    {control.icon}
                                </div>
                                <span className="text-xs whitespace-nowrap">{control.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Título */}
                    <div className="px-4">
                        <h3 className="text-center text-white text-lg font-medium">Edit Color</h3>
                    </div>
                </div>
            ) : (
                <AdjustSlider
                    label={activeControl.label}
                    value={adjustments[activeControl.id]}
                    min={activeControl.min}
                    max={activeControl.max}
                    onCancel={handleCancel}
                    onApply={handleApply}
                />
            )}
        </>
    );
};

export default AdjustPanel;
