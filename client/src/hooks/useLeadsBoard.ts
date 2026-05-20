import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";

import useDebouncedValue from "./useDebouncedValue";
import { PAGE_SIZE } from "../constants/pagination";
import { getLeads } from "../services/leads";
import type { LeadSort } from "../types/lead";

export default function useLeadsBoard() {
  const [leads, setLeads] = useState<
    import("../types/lead").Lead[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(
    null
  );

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(
    search,
    400
  );

  const [status, setStatus] = useState("");
  const [source, setSource] = useState("");
  const [date, setDate] = useState("");
  const [sort, setSort] = useState<LeadSort>("latest");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const pageSize = PAGE_SIZE;

  useLayoutEffect(() => {
    setPage(1);
  }, [debouncedSearch, status, source, date, sort]);

  const fetchLeads = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getLeads({
        q: debouncedSearch,
        status,
        source,
        page,
        limit: pageSize,
        sort,
        date,
      });
      setLeads(response.data);
      setTotalPages(response.meta.totalPages);
      setTotal(response.meta.total);
    } catch (e) {
      console.error(e);
      setError(
        "Failed to load leads. Check your connection or sign in again."
      );
      setLeads([]);
      setTotalPages(1);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [
    debouncedSearch,
    status,
    source,
    page,
    date,
    sort,
    pageSize,
  ]);

  useEffect(() => {
    void fetchLeads();
  }, [fetchLeads]);

  return {
    leads,
    loading,
    error,
    refetch: fetchLeads,
    search,
    debouncedSearch,
    setSearch,
    status,
    setStatus,
    source,
    setSource,
    date,
    setDate,
    sort,
    setSort,
    page,
    setPage,
    totalPages,
    total,
    pageSize,
  };
}
