import Logo from "@/components/ui/Logo"
import LoginButton from "@/components/ui/LoginButton";
import SellButton from "@/components/ui/SellButton";
import SearchBar from "@/components/ui/SearchBar";

export default function Navbar() {
  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Logo />

        <SearchBar />

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <LoginButton />
          <SellButton />
        </div>

      </div>
    </nav>
  );
}