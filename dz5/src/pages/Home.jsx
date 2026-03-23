import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SearchInput from "../Components/SearchInput";
import CategoryFilter from "../Components/CategoryFilter";
import Card from "../Components/Card";
import Loader from "../Components/Loader";
import useDebounce from "../hooks/useDebounce";
import { fetchProducts } from "../api/fetchData";
import { getQueryParams, setQueryParams } from "../utils/queryHelpers";

const Home = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const { search, category } = getQueryParams(searchParams);

    const [searchValue, setSearchValue] = useState(search);
    const debouncedSearch = useDebounce(searchValue, 500);

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    // обновление URL
    useEffect(() => {
        setQueryParams(setSearchParams, {
            search: debouncedSearch,
            category,
        });
    }, [debouncedSearch, category]);

    // запрос данных
    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            const data = await fetchProducts({
                search: debouncedSearch,
                category,
            });
            setProducts(data);
            setLoading(false);
        };

        loadData();
    }, [debouncedSearch, category]);

    return (
        <div style={{ padding: "20px" }}>
            <h2>Products</h2>

            <SearchInput value={search} onChange={setSearchValue} />

            <CategoryFilter
                current={category}
                onChange={(cat) =>
                    setQueryParams(setSearchParams, { category: cat })
                }
            />

            {loading ? (
                <Loader />
            ) : (
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    {products.map((item) => (
                        <Card key={item.id} item={item} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;