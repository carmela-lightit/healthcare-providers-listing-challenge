import { useState, useEffect, useCallback } from "react";
import type { Provider, ProvidersResponse } from "@/types/provider";
import { api } from "@/api/client";

type Filters = {
  specialtyId?: number;
  gender?: string;
  clinicId?: number;
};

export const useProviders = (initialFilters: Filters = {}) => {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState<Filters>(initialFilters);

  const fetchProviders = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);

    try {
      const params = { page, per_page: 50, ...filters };
      const { data } = await api.get<ProvidersResponse>("/providers", { params });
      setProviders(data.data);
      setTotalPages(data.meta.last_page);
    } catch (error) {
      console.error("Error fetching providers:", error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, [page, filters]);

  useEffect(() => {
    fetchProviders();
  }, [fetchProviders]);

  const nextPage = useCallback(() => {
    if (page < totalPages) setPage((prev) => prev + 1);
  }, [page, totalPages]);

  const prevPage = useCallback(() => {
    if (page > 1) setPage((prev) => prev - 1);
  }, [page]);

  const updateFilters = useCallback((newFilters: Filters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setPage(1);
  }, []);

  return {
    providers,
    isLoading,
    isError,
    page,
    totalPages,
    nextPage,
    prevPage,
    updateFilters,
    refetch: fetchProviders,
  };
};
