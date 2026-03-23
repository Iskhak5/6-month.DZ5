export const getQueryParams = (searchParams) => {
    return {
        search: searchParams.get("search") || "",
        category: searchParams.get("category") || "all",
    };
};

export const setQueryParams = (setSearchParams, params) => {
    setSearchParams((prev) => {
        const newParams = new URLSearchParams(prev);

        Object.entries(params).forEach(([key, value]) => {
            if (!value || value === "all") {
                newParams.delete(key);
            } else {
                newParams.set(key, value);
            }
        });

        return newParams;
    });
};