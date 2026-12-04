import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";

type IdentityFormProps = {
  action: (formData: FormData) => Promise<void>;
  organizations: { id: string; name: string; domain: string }[];
  initial?: {
    name: string;
    email: string;
    image: string | null;
    organizationId: string | null;
  };
  submitLabel: string;
};

const inputClassName = "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/10";

// IdentityForm renders fields shared by identity creation and editing.
export function IdentityForm({ action, initial, organizations, submitLabel }: IdentityFormProps) {
  return (
    <form action={action} className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">Name
          <input name="name" required defaultValue={initial?.name} className={inputClassName} placeholder="Ada Lovelace" />
        </label>
        <label className="text-sm font-medium text-slate-700">Email match pattern
          <input name="email" type="text" required defaultValue={initial?.email} className={inputClassName} placeholder="[.*]@gmail.com or ada@example.com" />
          <span className="mt-2 block text-xs leading-5 text-slate-500">Use an exact address, or put a regular expression for the part before @ inside square brackets.</span>
        </label>
      </div>
      <label className="block text-sm font-medium text-slate-700">Image URL
        <input name="image" type="url" defaultValue={initial?.image ?? ""} className={inputClassName} placeholder="https://example.com/photo.jpg" />
      </label>
      <label className="block text-sm font-medium text-slate-700">Organization <span className="font-normal text-slate-400">(optional)</span>
        <select name="organizationId" defaultValue={initial?.organizationId ?? ""} className={inputClassName}>
          <option value="">No organization</option>
          {organizations.map((organization) => <option key={organization.id} value={organization.id}>{organization.name} · {organization.domain}</option>)}
        </select>
        {organizations.length === 0 && <span className="mt-2 block text-xs text-slate-500">Add an organization first from the <Link href="/manage/identities/organization" className="font-medium text-primary hover:underline">organization directory</Link>.</span>}
      </label>
      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-between">
        <Link href="/manage/identities" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"><ArrowLeft className="h-4 w-4" />Back to identities</Link>
        <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"><Save className="h-4 w-4" />{submitLabel}</button>
      </div>
    </form>
  );
}
