import UserItem from "./UserItem";

function UserList({ users, onEdit, onDelete, startIndex = 0 }) {
  return (
    <div className="bg-slate-900 border border-white/5 rounded-2xl shadow-xl overflow-hidden">

      {/* Header */}
      <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white">All Users</h2>
          <p className="text-xs text-slate-500 mt-0.5">Manage your registered users</p>
        </div>
        <span className="text-xs bg-violet-500/10 text-violet-400 border border-violet-500/20 px-3 py-1 rounded-full font-medium">
          {users.length} {users.length === 1 ? 'record' : 'records'}
        </span>
      </div>

      {/* Empty State */}
      {users.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
          <div className="w-20 h-20 bg-slate-800/80 rounded-3xl flex items-center justify-center mb-5 text-4xl border border-white/5">
            👥
          </div>
          <p className="text-white font-semibold text-base mb-2">No users found</p>
          <p className="text-slate-500 text-sm max-w-xs">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                {['#', 'User', 'Email', 'Role', 'Status', 'Actions'].map(h => (
                  <th key={h} className={`px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-widest ${h === 'Actions' ? 'text-right' : 'text-left'}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {users.map((user, index) => (
                <UserItem
                  key={user.id}
                  user={user}
                  index={startIndex + index + 1}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default UserList