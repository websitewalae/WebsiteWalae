"use client";

import { updateQueryStatus } from "./actions";

export default function QueryStatusForm({ id, status }: { id: string; status: string | null }) {
  return (
    <form action={updateQueryStatus}>
      <input type="hidden" name="id" value={id} />
      <select
        name="status"
        defaultValue={status ?? "new"}
        onChange={(e) => e.target.form?.requestSubmit()}
        className={`px-3 py-1.5 rounded-lg text-xs font-bold outline-none cursor-pointer ${
          status === 'new' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
          status === 'contacted' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
          'bg-white/10 text-white/50 border border-white/10'
        }`}
      >
        <option value="new" className="bg-black text-white">New</option>
        <option value="contacted" className="bg-black text-white">Contacted</option>
        <option value="archived" className="bg-black text-white">Archived</option>
      </select>
    </form>
  );
}
