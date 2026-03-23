const Card = ({ item }) => {
    return (
        <div
            style={{
                border: "1px solid #ccc",
                padding: "10px",
                width: "200px",
            }}
        >
            <img src={item.image} alt={item.title} style={{ width: "100px" }} />
            <h4>{item.title}</h4>
            <p>${item.price}</p>
        </div>
    );
};

export default Card;