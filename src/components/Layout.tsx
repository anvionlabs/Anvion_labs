import { ReactNode, lazy, Suspense } from "react";
import Header from "./Header";
import Footer from "./Footer";

const Chatbot = lazy(() => import("./Chatbot"));

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col overflow-clip">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <Suspense fallback={null}>
        <Chatbot />
      </Suspense>
    </div>
  );
};

export default Layout;
