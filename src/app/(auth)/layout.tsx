export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="page-wrapper">
          <main>{children}</main>
      </div>
    </>
  );
}
