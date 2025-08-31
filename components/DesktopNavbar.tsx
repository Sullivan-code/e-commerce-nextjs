"use client";

import {
  BellIcon,
  HomeIcon,
  UserIcon,
  ShoppingCartIcon,
  BoxesIcon,
  MessageSquareIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";

function DesktopNavbar() {
  const { user } = useUser();

  return (
    <nav className="hidden md:flex items-center space-x-4 px-6 py-3 bg-transparent">
      {/* Home */}
      <Button
        variant="default"
        className="flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700"
        asChild
      >
        <Link href="/">
          <HomeIcon className="w-4 h-4" />
          <span className="hidden lg:inline">Home</span>
        </Link>
      </Button>

      {/* Products */}
      <Button
        variant="default"
        className="flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700"
        asChild
      >
        <Link href="/products">
          <BoxesIcon className="w-4 h-4" />
          <span className="hidden lg:inline">Products</span>
        </Link>
      </Button>

      {/* Checkout */}
      <Button
        variant="default"
        className="flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700"
        asChild
      >
        <Link href="/checkout">
          <ShoppingCartIcon className="w-4 h-4" />
          <span className="hidden lg:inline">Checkout</span>
        </Link>
      </Button>

      {/* Depoimentos */}
      <Button
        variant="default"
        className="flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700"
        asChild
      >
        <Link href="/depoimentos">
          <MessageSquareIcon className="w-4 h-4" />
          <span className="hidden lg:inline">Depoimentos</span>
        </Link>
      </Button>

      {user ? (
        <>
          {/* Notifications */}
          <Button
            variant="default"
            className="flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700"
            asChild
          >
            <Link href="/notifications">
              <BellIcon className="w-4 h-4" />
              <span className="hidden lg:inline">Notifications</span>
            </Link>
          </Button>

          {/* Profile */}
          <Button
            variant="default"
            className="flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700"
            asChild
          >
            <Link
              href={`/profile/${
                user.username ??
                user.primaryEmailAddress?.emailAddress.split("@")[0]
              }`}
            >
              <UserIcon className="w-4 h-4" />
              <span className="hidden lg:inline">Profile</span>
            </Link>
          </Button>

          <UserButton />
        </>
      ) : (
        <SignInButton mode="modal">
          <Button className="bg-blue-600 text-white hover:bg-blue-700 w-full">
            Sign In
          </Button>
        </SignInButton>
      )}
    </nav>
  );
}

export default DesktopNavbar;
