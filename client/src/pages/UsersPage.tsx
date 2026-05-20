const USERS = [
  {
    name: "John Doe",
    email: "john@smartleads.app",
    role: "Admin",
  },
  {
    name: "Sarah Johnson",
    email: "sarah@smartleads.app",
    role: "Sales",
  },
  {
    name: "Michael Chen",
    email: "michael@smartleads.app",
    role: "Sales",
  },
  {
    name: "Emma Williams",
    email: "emma@smartleads.app",
    role: "Sales",
  },
];

function UsersPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white md:text-3xl">
          Users
        </h1>
        <p className="mt-1 text-gray-400">
          Team members with access to Smart Leads
          (sample directory).
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-indigo-500/20 bg-[#0a0f22]/90">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-indigo-500/15 bg-indigo-950/30 text-xs font-semibold uppercase tracking-wide text-gray-400">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Role</th>
            </tr>
          </thead>
          <tbody>
            {USERS.map((u) => (
              <tr
                key={u.email}
                className="border-t border-white/5 hover:bg-indigo-500/5"
              >
                <td className="px-6 py-4 font-medium text-white">
                  {u.name}
                </td>
                <td className="px-6 py-4 text-gray-300">
                  {u.email}
                </td>
                <td className="px-6 py-4 text-gray-300">
                  {u.role}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UsersPage;
