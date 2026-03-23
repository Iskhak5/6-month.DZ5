export const fetchProducts = async ({ search = "", category = "" }) => {
    try {
        const query = new URLSearchParams();

        if (search) query.append("q", search);
        if (category && category !== "all") query.append("category", category);

        const res = await fetch(`https://fakestoreapi.com/products?${query}`);

        if (!res.ok) {
            throw new Error("Ошибка при загрузке данных");
        }

        return await res.json();
    } catch (error) {
        console.error(error);
        return [];
    }
};