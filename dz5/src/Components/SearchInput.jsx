import { useState, useEffect } from "react";

const SearchInput = ({ value, onChange }) => {
    const [input, setInput] = useState(value);

    useEffect(() => {
        setInput(value);
    }, [value]);

    const handleChange = (e) => {
        setInput(e.target.value);
        onChange(e.target.value);
    };

    return (
        <input
            type="text"
            placeholder="Поиск..."
            value={input}
            onChange={handleChange}
            style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />
    );
};

export default SearchInput;