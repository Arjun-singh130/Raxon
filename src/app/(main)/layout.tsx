import Footer from "@/component/layout/Footer";
import Header from "@/component/layout/Header";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="page-wrapper">
        <Header/>
          <main>{children}</main>
        <Footer/>
      </div>
    </>
  );
}
