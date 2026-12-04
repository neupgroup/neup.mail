import Link from "next/link";
import { ArrowLeft, Building2, Globe2, Plus } from "lucide-react";

import { prisma } from "@neup/core/database/prisma";
import { createOrganizationIdentityAction } from "@/app/manage/identities/organization/actions";

const inputClassName = "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/10";

// OrganizationIdentityPage lists organizations and provides a create form.
export default async function OrganizationIdentityPage() {
  const organizations = await prisma.organizationIdentity.findMany({ orderBy: { name: "asc" } });

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <Link href="/manage/identities" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-950"><ArrowLeft className="h-4 w-4" />Identities</Link>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Building2 className="h-5 w-5" /></div>
          <p className="mt-5 text-sm font-semibold text-primary">DIRECTORY</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Organizations</h1>
          <p className="mt-3 text-base text-slate-500">Manage email domains and the organizations they belong to.</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500"><span className="font-semibold text-slate-950">{organizations.length}</span> organizations</div>
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {organizations.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-14 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500"><Building2 className="h-5 w-5" /></div>
              <h2 className="mt-4 text-lg font-semibold">No organizations yet</h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">Add an organization and its domain to use it when assigning identities.</p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {organizations.map((organization) => (
                <li key={organization.id} className="flex items-center gap-4 px-5 py-5 sm:px-6">
                  {organization.displayImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={organization.displayImage} alt="" className="h-11 w-11 rounded-full object-cover" />
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500"><Building2 className="h-5 w-5" /></div>
                  )}
                  <div className="min-w-0">
                    <h2 className="truncate font-semibold text-slate-950">{organization.name}</h2>
                    <p className="mt-1 flex items-center gap-1.5 truncate text-sm text-slate-500"><Globe2 className="h-3.5 w-3.5 shrink-0" />{organization.domain}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <form action={createOrganizationIdentityAction} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <h2 className="text-lg font-semibold">Add organization</h2>
            <p className="mt-1 text-sm leading-6 text-slate-500">Create an organization to associate with matching identities.</p>
          </div>
          <label className="block text-sm font-medium text-slate-700">Name
            <input name="name" required className={inputClassName} placeholder="Google" />
          </label>
          <label className="block text-sm font-medium text-slate-700">Domain
            <input name="domain" required className={inputClassName} placeholder="gmail.com" />
          </label>
          <label className="block text-sm font-medium text-slate-700">Display image URL <span className="font-normal text-slate-400">(optional)</span>
            <input name="displayImage" type="url" className={inputClassName} placeholder="https://example.com/logo.png" />
          </label>
          <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"><Plus className="h-4 w-4" />Add organization</button>
        </form>
      </div>
    </main>
  );
}
