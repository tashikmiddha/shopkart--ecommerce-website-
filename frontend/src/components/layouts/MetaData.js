import React, { useEffect } from 'react';

const MetaData = ({ title }) => {
    useEffect(() => {
        document.title = `${title} - ShopKart`;
    }, [title]);

    return null;
};

export default MetaData;
