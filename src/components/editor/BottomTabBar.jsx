import { MdCrop, MdGridView, MdTune, MdNote, MdHistory } from 'react-icons/md';

const BottomTabBar = ({ activeTab, onTabChange }) => {
    const tabs = [
        {
            id: 'crop',
            icon: <MdCrop className="w-6 h-6" />
        },
        {
            id: 'filters',
            icon: <MdGridView className="w-6 h-6" />
        },
        {
            id: 'adjust',
            icon: <MdTune className="w-6 h-6" />
        },
        {
            id: 'sticker',
            icon: <MdNote className="w-6 h-6" />
        },
        {
            id: 'history',
            icon: <MdHistory className="w-6 h-6" />
        },
    ];

    return (
        <div className="bg-dark-900 border-t border-dark-700 px-6 py-4">
            <div className="flex justify-around items-center">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        className={`
              p-3 rounded-lg transition-colors duration-200
              ${activeTab === tab.id
                                ? 'text-pink-600 bg-pink-600/10'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }
            `}
                    >
                        {tab.icon}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default BottomTabBar;
