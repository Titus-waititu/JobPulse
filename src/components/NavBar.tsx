"use client";

import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, Briefcase, User, LogOut, Settings, Plus } from "lucide-react";

export function NavBar() {
  const { data: session, status } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isLoading = status === "loading";

  const handleSignOut = () => {
    signOut({ callbackUrl: "/" });
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Briefcase className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">JobPulse</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/jobs"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Jobs
            </Link>
            <Link
              href="/companies"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Companies
            </Link>

            {!isLoading && (
              <>
                {session ? (
                  <div className="flex items-center space-x-4">
                    {session.user.role === "EMPLOYER" && (
                      <Link href="/dashboard/employer/jobs/new">
                        <Button
                          size="sm"
                          className="flex items-center space-x-2"
                        >
                          <Plus className="h-4 w-4" />
                          <span>Post Job</span>
                        </Button>
                      </Link>
                    )}

                    <div className="relative group">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="flex items-center space-x-2"
                      >
                        <User className="h-4 w-4" />
                        <span>{session.user.name || session.user.email}</span>
                      </Button>

                      {/* Dropdown Menu */}
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                        <Link
                          href={
                            session.user.role === "EMPLOYER"
                              ? "/dashboard/employer"
                              : "/dashboard"
                          }
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <div className="flex items-center space-x-2">
                            <User className="h-4 w-4" />
                            <span>Dashboard</span>
                          </div>
                        </Link>
                        <Link
                          href="/profile"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <div className="flex items-center space-x-2">
                            <Settings className="h-4 w-4" />
                            <span>Profile</span>
                          </div>
                        </Link>
                        <button
                          onClick={handleSignOut}
                          className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <div className="flex items-center space-x-2">
                            <LogOut className="h-4 w-4" />
                            <span>Sign out</span>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-4">
                    <Link href="/auth/signin">
                      <Button variant="ghost" size="sm">
                        Sign in
                      </Button>
                    </Link>
                    <Link href="/auth/signup">
                      <Button size="sm">Get started</Button>
                    </Link>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 border-t border-gray-200">
              <Link
                href="/jobs"
                className="block px-3 py-2 text-gray-700 hover:text-blue-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Jobs
              </Link>
              <Link
                href="/companies"
                className="block px-3 py-2 text-gray-700 hover:text-blue-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Companies
              </Link>

              {!isLoading && (
                <>
                  {session ? (
                    <div className="border-t border-gray-200 pt-4 mt-4">
                      <div className="px-3 py-2">
                        <p className="text-sm font-medium text-gray-900">
                          {session.user.name || session.user.email}
                        </p>
                        <p className="text-xs text-gray-500 capitalize">
                          {session.user.role?.toLowerCase().replace("_", " ")}
                        </p>
                      </div>

                      {session.user.role === "EMPLOYER" && (
                        <Link
                          href="/dashboard/employer/jobs/new"
                          className="block px-3 py-2 text-gray-700 hover:text-blue-600"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          Post Job
                        </Link>
                      )}

                      <Link
                        href={
                          session.user.role === "EMPLOYER"
                            ? "/dashboard/employer"
                            : "/dashboard"
                        }
                        className="block px-3 py-2 text-gray-700 hover:text-blue-600"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Dashboard
                      </Link>
                      <Link
                        href="/profile"
                        className="block px-3 py-2 text-gray-700 hover:text-blue-600"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Profile
                      </Link>
                      <button
                        onClick={() => {
                          handleSignOut();
                          setIsMenuOpen(false);
                        }}
                        className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600"
                      >
                        Sign out
                      </button>
                    </div>
                  ) : (
                    <div className="border-t border-gray-200 pt-4 mt-4 space-y-2">
                      <Link
                        href="/auth/signin"
                        className="block px-3 py-2 text-gray-700 hover:text-blue-600"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Sign in
                      </Link>
                      <Link
                        href="/auth/signup"
                        className="block px-3 py-2 text-blue-600 font-medium"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Get started
                      </Link>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
