import { useEffect, useState, useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { fetchAllFilteredProducts, fetchProductDetails } from "@/store/shop/products-slice";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { fetchCategories, fetchBrands } from "@/store/admin/taxonomy-slice";
import { useToast } from "@/components/ui/use-toast";

export function useListing() {
  const dispatch = useDispatch();
  const { productList, productDetails, totalPages, currentPage } = useSelector((state) => state.shopProducts);
  const { user } = useSelector((state) => state.auth);
  const [filters, setFilters] = useState(JSON.parse(sessionStorage.getItem("filters")) || {});
  const [sort, setSort] = useState("price-lowtohigh");
  const [priceRange, setPriceRange] = useState([0]);
  const [page, setPage] = useState(1);
  const [searchParams, setSearchParams] = useSearchParams();
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const [keyword, setKeyword] = useState("");
  const { toast } = useToast();
  const { categories, brands } = useSelector((state) => state.adminTaxonomy);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchBrands());
  }, [dispatch]);

  // Sync initial filters from URL search params if present
  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    if (Object.keys(params).length > 0) {
      let initialFilters = {};
      for (const key in params) {
        if (key === 'category' || key === 'brand') {
          initialFilters[key] = params[key].split(',');
        }
      }
      if (Object.keys(initialFilters).length > 0) {
        setFilters(initialFilters);
        sessionStorage.setItem("filters", JSON.stringify(initialFilters));
      }
    }
  }, []);

  const dynamicFilterOptions = useMemo(() => {
    return {
      category: categories?.map(c => ({ id: c.id, label: c.name })) || [],
      brand: brands?.map(b => ({ id: b.id, label: b.name })) || []
    };
  }, [categories, brands]);

  useEffect(() => {
    if (filters && Object.keys(filters).length > 0) {
      const queryString = createQueryString(filters);
      setSearchParams(new URLSearchParams(queryString));
    }
  }, [filters]);

  useEffect(() => {
    dispatch(fetchAllFilteredProducts({ filterParams: filters, sortParams: sort, keyword, page, limit: 8 }));
  }, [dispatch, sort, filters, keyword, page]);

  useEffect(() => {
    if (productDetails !== null) setOpenDetailsDialog(true);
  }, [productDetails]);

  const handleSort = useCallback((value) => { 
    setSort(value); 
  }, []);

  const handleFilter = useCallback((getSectionId, getCurrentOption) => {
    let cpyFilters = { ...filters };
    const indexOfCurrentSection = Object.keys(cpyFilters).indexOf(getSectionId);
    if (indexOfCurrentSection === -1) cpyFilters[getSectionId] = [getCurrentOption];
    else {
      const indexOfCurrentOption = cpyFilters[getSectionId].indexOf(getCurrentOption);
      if (indexOfCurrentOption === -1) cpyFilters[getSectionId].push(getCurrentOption);
      else cpyFilters[getSectionId].splice(indexOfCurrentOption, 1);
    }
    setFilters(cpyFilters);
    setPage(1); // Reset page on filter
    sessionStorage.setItem("filters", JSON.stringify(cpyFilters));
  }, [filters]);

  const handleGetProductDetails = useCallback((getCurrentProductId) => {
    dispatch(fetchProductDetails(getCurrentProductId));
  }, [dispatch]);

  const handleAddtoCart = useCallback((getCurrentProductId) => {
    dispatch(addToCart({ userId: user?.id, productId: getCurrentProductId, quantity: 1 }))
      .then((data) => {
        if (data?.payload?.success) {
          dispatch(fetchCartItems(user?.id));
          toast({ title: "Product added to cart" });
        }
      });
  }, [dispatch, user, toast]);

  const createQueryString = useCallback((filterParams) => {
    const queryArray = [];
    for (const [key, value] of Object.entries(filterParams)) {
      if (Array.isArray(value) && value.length > 0) {
        const paramValue = value.join(",");
        queryArray.push(`${key}=${encodeURIComponent(paramValue)}`);
      }
    }
    return queryArray.join("&");
  }, []);

  const filteredProducts = useMemo(() => {
    return productList?.filter(item => 
      item.title.toLowerCase().includes(keyword.toLowerCase()) ||
      item.brand.toLowerCase().includes(keyword.toLowerCase()) ||
      item.category.toLowerCase().includes(keyword.toLowerCase())
    );
  }, [productList, keyword]);


  return {
    filters,
    handleFilter,
    sort,
    handleSort,
    priceRange,
    setPriceRange,
    keyword,
    setKeyword,
    openDetailsDialog,
    setOpenDetailsDialog,
    productDetails,
    filteredProducts,
    handleGetProductDetails,
    handleAddtoCart,
    dynamicFilterOptions,
    page,
    setPage,
    totalPages,
    currentPage
  };
}
