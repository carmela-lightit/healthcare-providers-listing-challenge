import { useProviders } from "@/hooks";

export const App = () => {
  const { providers, isLoading, isError, page, totalPages, nextPage, prevPage, refetch } = useProviders();

  if (isLoading) return <p>Loading providers...</p>;
  if (isError)
    return (
      <p>
        Error fetching providers.
        <button onClick={refetch}>Retry</button>
      </p>
    );

  return (
    <div>
      <h1>Providers</h1>
      <p>
        Page {page} of {totalPages}
      </p>
      <button onClick={prevPage} disabled={page === 1}>
        Previous
      </button>
      <button onClick={nextPage} disabled={page === totalPages}>
        Next
      </button>

      <ul>
        {providers.map((p) => (
          <li key={p.id}>
            {p.name} — {p.specialty.name} — {p.clinics.map((c) => c.name).join(", ")}
          </li>
        ))}
      </ul>
    </div>
  );
};
