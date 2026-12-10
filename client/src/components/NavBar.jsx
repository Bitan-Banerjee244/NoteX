import React from "react";
import { Button } from "./ui/button";
import { LogOut, UserRound } from "lucide-react";
import toast from "react-hot-toast";
import api from "@/config/axios.config";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "@/store/store";

function NavBar() {
  let navigate = useNavigate();
  let user = useUserStore((state) => state.user);
  const handleLogout = async () => {
    try {
      await api.post("/api/v1/logout");
      toast.success("Logged out successfully!");
      navigate("/login");
    } catch (error) {
      console.log(error.response?.data?.message);
      toast.error(
        error.response?.data?.message || "An error occurred. Please try again.",
      );
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#090909]/90 backdrop-blur-xl">
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-19 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-linear-to-br from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-xl font-black text-white">N</span>
          </div>

          <span className="text-2xl font-extrabold tracking-tight bg-linear-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            NoteX
          </span>
        </div>

        {/* User */}
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            {user ? (
              user?.name.charAt(0).toUpperCase()
            ) : (
              <UserRound size={18} className="text-white" />
            )}
          </div>

          <span className="text-sm font-semibold hidden sm:block">
            {user ? user.name : "Anonymous"}
          </span>

          <div className="h-6 w-px bg-zinc-800 mx-1" />

          <Button
            variant="ghost"
            size="sm"
            className="text-zinc-400 hover:text-red-400 hover:bg-red-500/10"
            onClick={handleLogout}
          >
            <LogOut size={18} className="sm:mr-2" />
            <span className="hidden sm:block">Logout</span>
          </Button>
        </div>
      </nav>
    </header>
  );
}

export default React.memo(NavBar);
