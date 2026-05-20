interface Props {
  page: number;
  totalPages: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

function Pagination({
  page,
  totalPages,
  total,
  pageSize,
  onPageChange,
}: Props) {
  if (total === 0) return null;

  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  const pages = Array.from(
    { length: totalPages },
    (_, i) => i + 1
  );

  return (
    <div className="mt-6 flex flex-col items-center justify-between gap-4 text-sm text-gray-400 sm:flex-row">
      <p>
        Showing{" "}
        <span className="font-medium text-white">
          {from}
        </span>{" "}
        to{" "}
        <span className="font-medium text-white">
          {to}
        </span>{" "}
        of{" "}
        <span className="font-medium text-white">
          {total}
        </span>{" "}
        leads
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={`min-w-[2.5rem] rounded-lg px-3 py-2 font-medium transition ${
              p === page
                ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-900/40"
                : "border border-indigo-500/25 bg-[#070b18] text-gray-300 hover:border-indigo-400/40 hover:text-white"
            }`}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Pagination;
