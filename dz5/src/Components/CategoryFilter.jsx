const categories = ["all", "electronics", "jewelery", "men's clothing", "women's clothing"];

const CategoryFilter = ({ current, onChange }) => {
    return (
        <div style={{ marginBottom: "10px" }}>
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => onChange(cat)}
                    style={{
                        marginRight: "5px",
                        padding: "5px 10px",
                        background: current === cat ? "black" : "gray",
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                    }}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
};

export default CategoryFilter;