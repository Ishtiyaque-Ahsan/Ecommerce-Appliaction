import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";

import { fetchCategories } from "../store/actions";

const useCategoryFilter = () => {
  const [searchParams] = useSearchParams(); // Access search params from the URL
  const dispatch = useDispatch(); // Get the dispatch function to call actions

  useEffect(() => {
    const params = new URLSearchParams(); // Create new URLSearchParams object

    // Get current page from URL search params, defaulting to 1 if not present
    const currentPage = searchParams.get("page")
      ? Number(searchParams.get("page"))
      : 1;
    params.set("pageNumber", currentPage - 1); // Pagination starts from 0 for API

    // Convert params to a query string
    const queryString = params.toString();

    // Dispatch action to fetch categories using the constructed query string
    dispatch(fetchCategories(queryString));
  }, [dispatch, searchParams]);
};
//this hook is responsible for fetching categories based on the current page number from the URL search parameters. It listens for changes in the search parameters and dispatches an action to fetch categories whenever the page number changes. The fetched categories can then be used in components that require category data, such as a product listing page with category filters.
export default useCategoryFilter;