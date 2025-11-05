import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-4">Welcome to Mercado Lite</h1>
      <p className="text-lg text-gray-600 mb-8">Your one-stop shop for everything you need.</p>
      <Link href="/login">
        <Button>Login</Button>
      </Link>
    </div>
  );
}