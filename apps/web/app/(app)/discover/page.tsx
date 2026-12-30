import Link from "next/link";
import { redirect } from "next/navigation";
import { getAuthContext } from "../../../lib/authz";
import { getGlobalOpportunities } from "../../../lib/opportunities";
export default async function DiscoverPage() {
  const ctx = await getAuthContext();
  if (!ctx) redirect("/auth/login");
  const opportunities = await getGlobalOpportunities();
  const topThree = opportunities.slice(0, 3);
  return (
    <div className="max-w-4xl">
      {" "}
      <h1 className="text-3xl text-bone mb-1">Discover</h1>{" "}
      <p className="text-muted mb-8">
        Find what's relevant to you, all in one place.
      </p>{" "}
      <input
        className="w-full bg-surface border border-border rounded-sm px-4 py-3 text-bone mb-8"
        placeholder="Search opportunities, communities, services..."
      />{" "}
      <div className="grid sm:grid-cols-4 gap-3 mb-10">
        {" "}
        <Link
          href="/opportunities"
          className="bg-surface border border-border rounded-md p-4 hover:border-gold/40 transition-colors text-center"
        >
          {" "}
          <p className="text-bone text-sm">Opportunities</p>{" "}
        </Link>{" "}
        <Link
          href="/universities"
          className="bg-surface border border-border rounded-md p-4 hover:border-gold/40 transition-colors text-center"
        >
          {" "}
          <p className="text-bone text-sm">Universities</p>{" "}
        </Link>{" "}
        <Link
          href="/community"
          className="bg-surface border border-border rounded-md p-4 hover:border-gold/40 transition-colors text-center"
        >
          {" "}
          <p className="text-bone text-sm">Community</p>{" "}
        </Link>{" "}
        <Link
          href="/campus"
          className="bg-surface border border-border rounded-md p-4 hover:border-gold/40 transition-colors text-center"
        >
          {" "}
          <p className="text-bone text-sm">Campus</p>{" "}
        </Link>{" "}
      </div>{" "}
      <div className="flex items-center justify-between mb-4">
        {" "}
        <h2 className="text-bone text-lg">Featured opportunities</h2>{" "}
        <Link
          href="/opportunities"
          className="text-gold text-sm hover:text-gold-bright"
        >
          View all
        </Link>{" "}
      </div>{" "}
      {topThree.length === 0 ? (
        <p className="text-muted text-sm border border-dashed border-border rounded-md p-6 text-center">
          {" "}
          Nothing here yet.{" "}
        </p>
      ) : (
        <div className="grid gap-3">
          {" "}
          {topThree.map(function (o) {
            return (
              <Link
                key={o.id}
                href={"/opportunities/" + o.id}
                className="block bg-surface border border-border rounded-md p-4 hover:border-gold/40 transition-colors"
              >
                {" "}
                <p className="text-bone text-sm">{o.title}</p>{" "}
                <p className="text-muted text-xs">{o.organization}</p>{" "}
              </Link>
            );
          })}{" "}
        </div>
      )}{" "}
    </div>
  );
}
