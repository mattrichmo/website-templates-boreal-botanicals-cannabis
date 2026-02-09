import React from 'react';

interface ShopFiltersProps {
    selectedCategories: string[];
    selectedTypes: string[];
    onFilterChange: (type: 'category' | 'type', value: string) => void;
    onReset: () => void;
}

const ShopFilters: React.FC<ShopFiltersProps> = ({
    selectedCategories,
    selectedTypes,
    onFilterChange,
    onReset
}) => {
    return (
        <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white dark:bg-surface-dark p-6 shadow-md border-t-4 border-secondary dark:border-primary sticky top-28">
                <div className="flex items-center gap-2 mb-6 border-b border-gray-200 pb-4">
                    <span className="material-icons text-primary">tune</span>
                    <h2 className="font-display font-bold text-xl uppercase text-secondary dark:text-white tracking-wide">Filter Log</h2>
                </div>

                <div className="mb-8">
                    <h3 className="font-display font-bold text-sm uppercase text-gray-500 mb-3 tracking-widest">Category</h3>
                    <div className="space-y-3">
                        {['Flower', 'Pre-Rolls', 'Edibles', 'Concentrates', 'Vapes', 'Accessories'].map((cat) => (
                            <label key={cat} className="flex items-center group cursor-pointer">
                                <input
                                    className="form-checkbox h-5 w-5 text-primary border-2 border-gray-300 rounded focus:ring-primary transition duration-150 ease-in-out"
                                    type="checkbox"
                                    checked={selectedCategories.includes(cat)}
                                    onChange={() => onFilterChange('category', cat)}
                                />
                                <span className="ml-3 font-body text-secondary dark:text-gray-300 group-hover:text-primary transition-colors">{cat}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="mb-8">
                    <h3 className="font-display font-bold text-sm uppercase text-gray-500 mb-3 tracking-widest">Strain Type</h3>
                    <div className="space-y-3">
                        {['Indica', 'Sativa', 'Hybrid'].map((type) => (
                            <label key={type} className="flex items-center group cursor-pointer">
                                <input
                                    className="form-checkbox h-5 w-5 text-primary border-2 border-gray-300 rounded focus:ring-primary transition duration-150 ease-in-out"
                                    type="checkbox"
                                    checked={selectedTypes.includes(type)}
                                    onChange={() => onFilterChange('type', type)}
                                />
                                <span className="ml-3 font-body text-secondary dark:text-gray-300 group-hover:text-primary transition-colors">{type}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="font-display font-bold text-sm uppercase text-gray-500 mb-3 tracking-widest">Terpene Profile</h3>
                    <div className="space-y-3">
                        {['Myrcene (Earthy)', 'Limonene (Citrus)', 'Caryophyllene (Spice)', 'Pinene (Pine)'].map((terp) => (
                            <label key={terp} className="flex items-center group cursor-pointer">
                                <input className="form-checkbox h-5 w-5 text-primary border-2 border-gray-300 rounded focus:ring-primary transition duration-150 ease-in-out" type="checkbox" />
                                <span className="ml-3 font-body text-secondary dark:text-gray-300 group-hover:text-primary transition-colors">{terp}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200">
                    <button
                        onClick={onReset}
                        className="w-full py-2 border-2 border-secondary text-secondary font-display font-bold uppercase hover:bg-secondary hover:text-white transition-colors text-sm tracking-widest"
                    >
                        Reset Filters
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default ShopFilters;
