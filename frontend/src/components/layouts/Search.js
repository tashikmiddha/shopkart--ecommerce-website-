import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Search.css';

const Search = () => {
    const [keyword, setKeyword] = useState('');
    const navigate = useNavigate();

    const searchHandler = (e) => {
        e.preventDefault();

        if (keyword.trim()) {
            navigate(`/search/${keyword}`);
        } else {
            navigate('/');
        }
    };

    return (
        <form onSubmit={searchHandler} className="search-form">
            <input
                type="text"
                className="search-input"
                placeholder="Search products..."
                onChange={(e) => setKeyword(e.target.value)}
                value={keyword}
            />
            <button type="submit" className="search-btn">
                <i className="fa fa-search"></i>
            </button>
        </form>
    );
};

export default Search;
