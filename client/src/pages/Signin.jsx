import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import api from "@/config/axios.config";
import { LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";
import { useUserStore } from "@/store/store";

function Signin() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  let setUser = useUserStore((state) => state.setUser);
  const navigate = useNavigate();

  const handleSignin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post("/api/v1/signin", {
        name,
        email,
        password,
      });
      setName("");
      setEmail("");
      setPassword("");
      setUser(response.data.user);
      navigate("/");
      toast.success("Account created successfully!");
    } catch (error) {
      console.log(error)
      console.log(error.response?.data?.message);
      toast.error(error.response?.data?.message || "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 overflow-hidden bg-[#080808]">
      <div className="absolute w-125 h-125 bg-blue-600/10 rounded-full blur-[150px] -top-40 -left-40" />
      <div className="absolute w-125 h-125 bg-purple-600/10 rounded-full blur-[150px] -bottom-40 -right-40" />

      <Card className="relative w-full max-w-md bg-zinc-950/80 backdrop-blur-xl border border-zinc-800/80 text-white shadow-[0_0_60px_rgba(0,0,0,0.8)] ring-1 ring-white/4">
        <CardHeader className="space-y-3">
          <div className="mx-auto mb-2 h-12 w-12 rounded-xl bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-xl font-bold text-white">N</span>
          </div>

          <CardTitle className="text-3xl font-bold text-center tracking-tight">
            Create Account
          </CardTitle>

          <CardDescription className="text-zinc-400 text-center">
            Enter your details to get started with NoteX.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form className="space-y-5" onSubmit={handleSignin}>
            <div className="space-y-2">
              <Label htmlFor="name" className="text-zinc-200">
                Full Name
              </Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="h-11 bg-zinc-900/80 border-zinc-800 text-white placeholder:text-zinc-500 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/20 transition-all"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-zinc-200">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="h-11 bg-zinc-900/80 border-zinc-800 text-white placeholder:text-zinc-500 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/20 transition-all"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-zinc-200">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="h-11 bg-zinc-900/80 border-zinc-800 text-white placeholder:text-zinc-500 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/20 transition-all"
              />
            </div>

            <Button
              type="submit"
              className="w-full h-11 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold shadow-lg shadow-blue-500/20 transition-all duration-300 hover:shadow-blue-500/40"
            >
              {loading ? (
                <div className="flex items-center justify-center animate-spin">
                  <LoaderCircle />
                </div>
              ) : (
                "Create Account"
              )}
            </Button>

            <p className="text-sm text-center text-zinc-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-blue-400 hover:text-blue-300 hover:underline font-medium transition-colors"
              >
                Login
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default Signin;
