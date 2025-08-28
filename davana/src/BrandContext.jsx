import { createContext, useState } from "react";

export const BrandContext = createContext();

export const BrandProvider = ({ children }) => {
    const [activeBrand, setActiveBrand] = useState(null);

    return (
        <BrandContext.Provider value={{ activeBrand, setActiveBrand }}>
            {children}
        </BrandContext.Provider>
    );
};
