import { Loader } from "lucide-react";
const LoadingSpinner = () => <div className="min-h-screen flex flex-col gap-4 items-center justify-center bg-[#080808] text-gray-400" role="status"><Loader className="animate-spin" size={24} /><p className="text-sm">Loading your space...</p></div>;
export default LoadingSpinner;
