import { redirect } from "next/navigation";
import { getAuthContext } from "../../../lib/authz";
export default async function CampusPage() {
  const ctx = await getAuthContext();
  if (!ctx) redirect("/auth/login");
  return (
    <div className="max-w-4xl">
      {" "}
      <h1 className="text-3xl text-bone mb-1">Campus</h1>{" "}
      <p className="text-muted mb-8">
        Explore your campus, find facilities and stay informed.
      </p>{" "}
      <input
        className="w-full bg-surface border border-border rounded-sm px-4 py-3 text-bone mb-8"
        placeholder="Search buildings, services..."
      />{" "}
      <div className="bg-surface border border-dashed border-border rounded-md h-64 flex items-center justify-center mb-8">
        {" "}
        <p className="text-muted text-sm">Campus map coming soon.</p>{" "}
      </div>{" "}
      <h2 className="text-bone text-lg mb-4">Quick facilities</h2>{" "}
      <div className="grid sm:grid-cols-2 gap-3">
        {" "}
        <div className="bg-surface border border-border rounded-md p-4">
          {" "}
          <p className="text-bone text-sm">Library</p>{" "}
          <p className="text-muted text-xs">Hours and info coming soon</p>{" "}
        </div>{" "}
        <div className="bg-surface border border-border rounded-md p-4">
          {" "}
          <p className="text-bone text-sm">Health Centre</p>{" "}
          <p className="text-muted text-xs">Hours and info coming soon</p>{" "}
        </div>{" "}
        <div className="bg-surface border border-border rounded-md p-4">
          {" "}
          <p className="text-bone text-sm">Student Affairs</p>{" "}
          <p className="text-muted text-xs">Hours and info coming soon</p>{" "}
        </div>{" "}
        <div className="bg-surface border border-border rounded-md p-4">
          {" "}
          <p className="text-bone text-sm">Sports Complex</p>{" "}
          <p className="text-muted text-xs">Hours and info coming soon</p>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
