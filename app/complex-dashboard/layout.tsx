export default function ComplexDashboardLayout({
  children,
  users,
  analytics,
}: {
  children: React.ReactNode;
  users: React.ReactNode;
  analytics: React.ReactNode;
}) {
  const isLoggedIn = true;
  return isLoggedIn ? (
    <div>
      <div>{children}</div>
      <div style={{ display: "flex" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div>{users}</div>
          <div>{analytics}</div>
        </div>
      </div>
    </div>
  ) : (
    ""
  );
}
