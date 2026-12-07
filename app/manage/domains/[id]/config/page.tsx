import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, CircleHelp, Globe2, ShieldAlert } from "lucide-react";
import { resolveMx, resolveTxt } from "node:dns/promises";

import { prisma } from "@neup/core/database/prisma";

type DomainConfigPageProps = { params: Promise<{ id: string }> };
type DnsCheck = { state: "pass" | "fail" | "unknown"; detail: string };

const neupDkimSelectors = ["neup1", "neup2", "neup3"];

// DomainConfigPage shows the configuration details available for a domain.
export default async function DomainConfigPage({ params }: DomainConfigPageProps) {
  const { id } = await params;
  if (!isUuid(id)) notFound();

  const domain = await prisma.domain.findUnique({
    where: { id },
    include: { _count: { select: { emailAddresses: true } } },
  });
  if (!domain) notFound();

  const isVerified = domain.status.toLowerCase() === "verified";
  const [mxCheck, spfCheck, dmarcCheck, dkimCheck] = await Promise.all([
    checkMxRecords(domain.domainName),
    checkSpfRecord(domain.domainName),
    checkDmarcRecord(domain.domainName),
    checkDkimRecord(domain.domainName),
  ]);

  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <Link href={`/manage/domains/${domain.id}`} className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-950"><ArrowLeft className="h-4 w-4" />{domain.domainName}</Link>

      <div className="mt-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Globe2 className="h-6 w-6" /></div>
      <p className="mt-6 text-xs font-bold tracking-[0.16em] text-primary">DOMAIN MANAGEMENT</p>
      <h1 className="mt-2 break-all text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Configuration</h1>
      <p className="mt-3 text-base leading-7 text-slate-500">Operational details for {domain.domainName}.</p>

      <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-start gap-4 border-b border-slate-100 p-5 sm:p-6"><div className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${isVerified ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"}`}>{isVerified ? <CheckCircle2 className="h-5 w-5" /> : <ShieldAlert className="h-5 w-5" />}</div><div><h2 className="font-semibold text-slate-900">{isVerified ? "Domain verified" : "Verification pending"}</h2><p className="mt-1 text-sm leading-6 text-slate-500">Current status: <span className="font-medium capitalize text-slate-700">{domain.status}</span></p></div></div>
        <dl className="divide-y divide-slate-100 sm:grid sm:grid-cols-2 sm:divide-y-0">
          <DomainConfigValue label="Domain name" value={domain.domainName} />
          <DomainConfigValue label="Status" value={domain.status} />
          <DomainConfigValue label="Configured email addresses" value={String(domain._count.emailAddresses)} />
          <DomainConfigValue label="Domain ID" value={domain.id} />
        </dl>
      </section>

      <section className="mt-8">
        <div><h2 className="text-lg font-semibold text-slate-950">DNS readiness</h2><p className="mt-1 text-sm leading-6 text-slate-500">Live DNS checks for mail routing and domain authentication.</p></div>
        <p className="mt-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-600"><span className="font-semibold text-slate-800">What is an MX record?</span> It tells other mail services where to deliver email sent to your domain. For Neup.Mail, it should point to <span className="font-mono text-slate-800">neupmail.com</span>.</p>
        <p className="mt-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-600"><span className="font-semibold text-slate-800">What is an SPF record?</span> It lists which mail servers are allowed to send email using your domain. This check confirms there is one SPF record and that it has a valid SPF version.</p>
        <div className="mt-4 grid gap-4">
          <DnsCheckCard title="MX records" hostname={domain.domainName} check={mxCheck} />
          <DnsCheckCard title="SPF record" hostname={domain.domainName} check={spfCheck} />
          <DnsCheckCard title="DMARC record" hostname={`_dmarc.${domain.domainName}`} check={dmarcCheck} />
          <DnsCheckCard title="DKIM record" hostname={dkimCheckHostname(domain.domainName)} check={dkimCheck} />
        </div>
      </section>
    </main>
  );
}

// checkMxRecords confirms that the domain publishes an MX record pointing at the configured Neup.Mail receiver.
async function checkMxRecords(domainName: string): Promise<DnsCheck> {
  try {
    const records = await resolveMx(domainName);
    if (records.length === 0) return { state: "fail", detail: "No MX records were found. Add the MX record for Neup.Mail inbound delivery." };

    const expectedHost = (process.env.NEUP_MAIL_MX_HOST ?? "neupmail.com").toLowerCase().replace(/\.$/, "");
    const matchingRecords = records.filter((record) => record.exchange.toLowerCase().replace(/\.$/, "") === expectedHost);
    if (matchingRecords.length === 0) {
      const publishedHosts = records.map((record) => `${record.exchange} (priority ${record.priority})`).join(", ");
      return { state: "fail", detail: `The domain publishes MX records, but none point to ${expectedHost}. Found: ${publishedHosts}.` };
    }

    return { state: "pass", detail: `Found ${matchingRecords.map((record) => `${record.exchange} (priority ${record.priority})`).join(", ")} for Neup.Mail inbound delivery.` };
  } catch (error) {
    return dnsLookupFailure(error, "No MX records were found.");
  }
}

// checkSpfRecord verifies that the domain publishes exactly one SPF TXT record.
async function checkSpfRecord(domainName: string): Promise<DnsCheck> {
  try {
    const records = await resolveTxt(domainName);
    const spfRecords = records.map((segments) => segments.join("").trim()).filter((record) => /^v=spf1(?:\s|$)/i.test(record));

    if (spfRecords.length === 0) return { state: "fail", detail: "No SPF TXT record beginning with v=spf1 was found." };
    if (spfRecords.length > 1) return { state: "fail", detail: "Multiple SPF records were found. Publish exactly one SPF record at this domain." };

    const spfRecord = spfRecords[0];
    if (/(?:^|\s)\+?all(?:\s|$)/i.test(spfRecord)) {
      return { state: "fail", detail: `SPF record found, but +all allows any server to send mail for this domain: ${spfRecord}` };
    }

    const allMechanism = spfRecord.match(/(?:^|\s)([?~+-]?all)(?:\s|$)/i)?.[1];
    if (!allMechanism) {
      return { state: "unknown", detail: `SPF record found, but it has no all mechanism to define how unlisted senders should be handled: ${spfRecord}` };
    }

    return { state: "pass", detail: `One SPF record found with ${allMechanism}: ${spfRecord}` };
  } catch (error) {
    return dnsLookupFailure(error, "No SPF TXT record was found.");
  }
}

// checkDmarcRecord validates that the domain publishes a syntactically usable DMARC policy.
async function checkDmarcRecord(domainName: string): Promise<DnsCheck> {
  const hostname = `_dmarc.${domainName}`;
  try {
    const records = await resolveTxt(hostname);
    const dmarcRecords = records.map((segments) => segments.join("")).filter((record) => /^v=DMARC1(?:;|\s|$)/i.test(record.trim()));
    if (dmarcRecords.length === 0) return { state: "fail", detail: "No DMARC TXT record beginning with v=DMARC1 was found." };
    if (dmarcRecords.length > 1) return { state: "fail", detail: "Multiple DMARC records were found. Publish exactly one record." };

    const policy = dmarcRecords[0].split(";").map((part) => part.trim()).find((part) => /^p=/i.test(part));
    if (!policy || !["none", "quarantine", "reject"].includes(policy.slice(policy.indexOf("=") + 1).toLowerCase())) {
      return { state: "fail", detail: "A DMARC record exists, but it does not contain a valid p= policy." };
    }

    return { state: "pass", detail: `Valid DMARC record found with ${policy}.` };
  } catch (error) {
    return dnsLookupFailure(error, "No DMARC TXT record was found.");
  }
}

// checkDkimRecord checks the configured selector and common selectors for a published DKIM public key.
async function checkDkimRecord(domainName: string): Promise<DnsCheck> {
  const selectors = neupDkimSelectors;
  const results = await Promise.all(selectors.map(async (selector) => {
    const hostname = `${selector}._domainkey.${domainName}`;
    try {
      const records = await resolveTxt(hostname);
      const keyRecord = records.map((segments) => segments.join("")).find((record) => /(?:^|;)\s*p=[^;\s]+/i.test(record));
      return keyRecord ? { selector, keyRecord } : null;
    } catch (error) {
      if (isMissingDnsRecord(error)) return null;
      return { selector, keyRecord: "", lookupFailed: true };
    }
  }));
  const foundRecords = results.filter((result): result is { selector: string; keyRecord: string } => result !== null && !("lookupFailed" in result));
  const hasLookupFailure = results.some((result) => result !== null && "lookupFailed" in result);

  if (foundRecords.length > 0) {
    return { state: "pass", detail: `DKIM public key found for selector${foundRecords.length === 1 ? "" : "s"} ${foundRecords.map(({ selector }) => selector).join(", ")}.` };
  }
  if (hasLookupFailure) return { state: "unknown", detail: "One or more DKIM selector lookups failed. Try again when the DNS resolver is available." };
  return { state: "fail", detail: `No DKIM public key was found for selectors ${neupDkimSelectors.join(", ")}. At least one active selector must publish a public key.` };
}

// dkimCheckHostname shows the DNS names checked for Neup.Mail DKIM selectors.
function dkimCheckHostname(domainName: string): string {
  return neupDkimSelectors.map((selector) => `${selector}._domainkey.${domainName}`).join(", ");
}

// isMissingDnsRecord identifies DNS responses that mean an RRset does not exist.
function isMissingDnsRecord(error: unknown): boolean {
  return error instanceof Error && "code" in error && ["ENOTFOUND", "ENODATA", "ENNAME"].includes(String(error.code));
}

// dnsLookupFailure turns an absent record or resolver problem into a clear check result.
function dnsLookupFailure(error: unknown, missingDescription: string): DnsCheck {
  if (isMissingDnsRecord(error)) return { state: "fail", detail: missingDescription };
  return { state: "unknown", detail: "DNS lookup could not be completed. Try again when the DNS resolver is available." };
}

// DomainConfigValue renders one read-only configuration value.
function DomainConfigValue({ label, value }: { label: string; value: string }) {
  return <div className="min-w-0 p-5 sm:p-6"><dt className="text-xs font-medium text-slate-500">{label}</dt><dd className="mt-1 break-all text-sm font-semibold text-slate-900">{value}</dd></div>;
}

// DnsCheckCard displays one live DNS result with its lookup target and explanation.
function DnsCheckCard({ title, hostname, check }: { title: string; hostname: string; check: DnsCheck }) {
  const isPass = check.state === "pass";
  const isUnknown = check.state === "unknown";
  const Icon = isPass ? CheckCircle2 : isUnknown ? CircleHelp : ShieldAlert;
  const colorClass = isPass ? "text-emerald-600" : isUnknown ? "text-slate-500" : "text-amber-600";
  const label = isPass ? "Ready" : isUnknown ? "Needs review" : "Not ready";

  return <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"><div className="flex items-start gap-3"><Icon className={`mt-0.5 h-5 w-5 shrink-0 ${colorClass}`} /><div className="min-w-0"><div className="flex flex-wrap items-center gap-x-3 gap-y-1"><h3 className="font-semibold text-slate-900">{title}</h3><span className={`text-xs font-semibold ${colorClass}`}>{label}</span></div><p className="mt-1 break-all font-mono text-xs text-slate-500">{hostname}</p><p className="mt-3 text-sm leading-6 text-slate-600">{check.detail}</p></div></div></article>;
}

// isUuid rejects malformed route IDs before they reach Prisma.
function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
