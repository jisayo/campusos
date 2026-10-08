export default function CheckEmailPage({
  searchParams,
}: {
  searchParams: { email?: string };
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 text-center">
      {" "}
      <div className="max-w-sm">
        {" "}
        <h1 className="text-2xl text-bone mb-3">Check your email</h1>{" "}
        <p className="text-muted text-sm mb-6">
          {" "}
          We sent a verification link to{" "}
          <span className="text-bone">
            {searchParams.email || "your email address"}
          </span>
          . Click it to activate your account.{" "}
        </p>{" "}
        <p className="text-muted text-xs">
          {" "}
          In local development, the link shows up in your terminal (where npm
          run dev is running) instead of a real inbox — look for a line starting
          with "EMAIL (DEV MODE...)".{" "}
        </p>{" "}
      </div>{" "}
    </div>
  );
}
