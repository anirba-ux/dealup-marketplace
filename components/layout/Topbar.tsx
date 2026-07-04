import { MapPin, Headset, Languages } from "lucide-react";

export default function Topbar() {
  return (
    <div className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4">

        {/* Left */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin size={16} />
          <span>Bansberia, Hooghly</span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-6 text-sm text-gray-600">

          <div className="flex items-center gap-2">
            <Headset size={16} />
            <span>Help Center</span>
          </div>

          <div className="flex items-center gap-2">
            <Languages size={16} />
            <span>English</span>
          </div>

        </div>
      </div>
    </div>
  );
}