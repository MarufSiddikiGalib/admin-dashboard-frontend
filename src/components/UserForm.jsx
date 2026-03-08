import { useState, useEffect } from "react";
import toast from "react-hot-toast";

function UserForm({ onAdd, onUpdate, editingUser, onCancelEdit }) {
  const [name, setName]   = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (editingUser) { setName(editingUser.name); setEmail(editingUser.email) }
    else             { setName(""); setEmail("") }
  }, [editingUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      toast.error("Please fill in all fields!")
      return
    }
    if (editingUser) {
      onUpdate({ ...editingUser, name: name.trim(), email: email.trim() })
      toast.success("User updated successfully!")
    } else {
      onAdd({ name: name.trim(), email: email.trim() })
      toast.success("User added successfully!")
    }
    setName(""); setEmail("")
  };

  return (
    <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl overflow-hidden">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-violet-600/20 rounded-full blur-2xl pointer-events-none" />

      <div className="relative mb-6">
        <div className={`inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full mb-3 font-medium
          ${editingUser ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-violet-500/10 text-violet-400 border border-violet-500/20'}`}>
          {editingUser ? '✏️ Edit Mode' : '✨ New User'}
        </div>
        <h2 className="text-xl font-bold text-white">{editingUser ? 'Update User' : 'Add a User'}</h2>
        <p className="text-slate-500 text-xs mt-1">{editingUser ? 'Modify the details and save.' : 'Fill in the info to add to the list.'}</p>
      </div>

      <form onSubmit={handleSubmit} className="relative space-y-4">
        {[
          { label: 'Full Name',     value: name,  onChange: setName,  type: 'text',  icon: '👤', placeholder: 'John Doe'          },
          { label: 'Email Address', value: email, onChange: setEmail, type: 'email', icon: '✉️', placeholder: 'john@example.com'  },
        ].map((f) => (
          <div key={f.label}>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">{f.label}</label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm">{f.icon}</span>
              <input
                type={f.type}
                placeholder={f.placeholder}
                value={f.value}
                onChange={(e) => f.onChange(e.target.value)}
                className="w-full bg-slate-800/80 border border-slate-700/80 text-white text-sm rounded-xl pl-9 pr-4 py-3 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 hover:border-slate-600 transition-all duration-200"
              />
            </div>
          </div>
        ))}

        <div className="flex gap-3 pt-2">
          <button type="submit"
            className={`flex-1 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 shadow-lg active:scale-95
              ${editingUser
                ? 'bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 shadow-amber-500/25'
                : 'bg-linear-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-violet-500/25'}`}>
            {editingUser ? '💾 Save Changes' : '+ Add User'}
          </button>
          {editingUser && (
            <button type="button" onClick={onCancelEdit}
              className="px-4 py-3 rounded-xl text-sm font-medium text-slate-400 bg-slate-800/80 border border-slate-700 hover:bg-slate-700/80 hover:text-white transition-all duration-200 active:scale-95">
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default UserForm;