import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import CategoryMenu from "@/components/layout/CategoryMenu";

export default function Home() {
  return (
    <main>
      <Topbar />
       <Navbar />
       <CategoryMenu />

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="text-4xl font-bold text-slate-900">
          Welcome to DealUp Marketplace
        </h1>

        <p className="mt-4 text-slate-600">
          Buy & Sell Products Near You
        </p>
      </section>
    </main>
  );
}
