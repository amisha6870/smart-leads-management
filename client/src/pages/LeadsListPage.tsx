import LeadsPanel from "../components/LeadsPanel";
import useLeadsBoard from "../hooks/useLeadsBoard";

function LeadsListPage() {
  const board = useLeadsBoard();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-primary md:text-3xl">
          Leads
        </h1>
        <p className="mt-1 text-muted">
          Search, filter, sort, and manage every lead in
          one place.
        </p>
      </div>

      <LeadsPanel {...board} />
    </div>
  );
}

export default LeadsListPage;
