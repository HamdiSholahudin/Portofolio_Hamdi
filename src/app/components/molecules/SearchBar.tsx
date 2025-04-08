import React from "react";

const SearchBar: React.FC = () => {
    return (
        <div className="flex border border-gray-300 rounded-md overflow-hidden">
            <input
                type="text"
                className="px-3 py-2 w-full focus:outline-none"
                placeholder="Search..."
            />
            <button className="px-4 bg-blue-500 text-white">Go</button>
        </div>
    );
};

export default SearchBar;
