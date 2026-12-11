const URGENCY_RANK = { High: 0, Medium: 1, Low: 2 };

export const DEFAULT_FILTERS = {
  query: "",
  category: "all",
  urgency: "all",
  status: "all",
  sort: "newest",
};

export function hasActiveFilters(filters) {
  return (
    filters.query.trim() !== "" ||
    filters.category !== "all" ||
    filters.urgency !== "all" ||
    filters.status !== "all"
  );
}

export function filterRequests(requests, filters) {
  const query = filters.query.trim().toLowerCase();

  const matches = requests.filter((request) => {
    if (filters.category !== "all" && request.category !== filters.category) return false;
    if (filters.urgency !== "all" && request.urgency !== filters.urgency) return false;
    if (filters.status !== "all" && request.status !== filters.status) return false;
    if (!query) return true;

    return [request.studentName, request.id, request.studentId, request.subject].some((field) =>
      field.toLowerCase().includes(query),
    );
  });

  const byNewest = (a, b) => new Date(b.submittedAt) - new Date(a.submittedAt);

  return [...matches].sort((a, b) => {
    if (filters.sort === "oldest") return -byNewest(a, b);
    if (filters.sort === "urgency") {
      return URGENCY_RANK[a.urgency] - URGENCY_RANK[b.urgency] || byNewest(a, b);
    }
    return byNewest(a, b);
  });
}
