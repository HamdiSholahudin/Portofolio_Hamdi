import React from "react";
import Button from "../atoms/Button";

const Navbar: React.FC = () => {
    return (
        <nav className="flex justify-between p-4 bg-gray-900 text-white">
            <h1 className="text-xl font-bold">My Portfolio</h1>
            <div>
                <Button label="Home" className="text-white" />
                <Button label="Projects" className="ml-4 text-white" />
                <Button label="Contact" className="ml-4 text-white" />
            </div>
        </nav>
    );
};

export default Navbar;
