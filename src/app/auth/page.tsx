"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, CheckCircle2, AlertCircle } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { useToast } from "@/components/ui/Toast";
import {
  registerUser,
  findUserByEmail,
  setSession,
  isProfileComplete,
  isTermsAccepted,
} from "@/lib/mockStore";
import {
  loadCorporateProfileLocally,
  validateCorporateProfile,
  isCorporateTermsAcceptedLocally,
} from "@/lib/corporateValidation";

function checkEmailTypo(email: string): string | null {
  const parts = email.split("@");
  if (parts.length !== 2) return null;
  const [user, domain] = parts;
  const lowerDomain = domain.toLowerCase();

  const domainMap: Record<string, string> = {
    "gamil.com": "gmail.com",
    "gmai.com": "gmail.com",
    "gmial.com": "gmail.com",
    "gmaill.com": "gmail.com",
    "yaho.com": "yahoo.com",
    "yahooo.com": "yahoo.com",
    "hotmial.com": "hotmail.com",
    "hotmaill.com": "hotmail.com",
    "outlok.com": "outlook.com",
    "outloo.com": "outlook.com",
    "iclud.com": "icloud.com",
  };

  if (domainMap[lowerDomain]) {
    return `${user}@${domainMap[lowerDomain]}`;
  }
  return null;
}

function AuthContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  const initialMode = searchParams.get("mode") === "login" ? "login" : "signup";
  const [mode, setMode] = useState<"signup" | "login">(initialMode);
  const roleParam = searchParams.get("role")?.toLowerCase() === "corporate" ? "Corporate" : "Professional";

  // Sync mode with search param
  useEffect(() => {
    const paramMode = searchParams.get("mode");
    if (paramMode === "login" || paramMode === "signup") {
      setMode(paramMode);
    }
  }, [searchParams]);

  // Form fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Validation
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [emailSuggestion, setEmailSuggestion] = useState<string | null>(null);

  const handleEmailChange = (val: string) => {
    setEmail(val);
    if (errors.email) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.email;
        return next;
      });
    }
    const suggestion = checkEmailTypo(val);
    setEmailSuggestion(suggestion);
  };

  const handleApplySuggestion = () => {
    if (emailSuggestion) {
      setEmail(emailSuggestion);
      setEmailSuggestion(null);
    }
  };

  const handleGoogleSignIn = () => {
    showToast("Google sign-in coming soon", "info");
  };

  const handleForgotPassword = () => {
    if (!email || !email.includes("@")) {
      showToast("Please enter your email address to receive reset instructions.", "error");
      return;
    }
    showToast(`Password reset link sent to ${email} (Demo)`, "success");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Validate password
    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    if (mode === "signup") {
      if (!fullName.trim()) {
        newErrors.fullName = "Full name is required.";
      }
      if (password !== confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match.";
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (mode === "signup") {
      // Check if user already exists
      const existingUser = findUserByEmail(email.trim());
      if (existingUser) {
        setErrors({ email: "An account with this email already exists. Please log in." });
        return;
      }

      const newUser = registerUser({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        role: roleParam,
      });

      setSession({
        user: newUser,
        token: `mock_jwt_${Date.now()}`,
        loginTime: new Date().toISOString(),
      });

      if (roleParam === "Corporate") {
        showToast("Account created successfully! Let's set up your corporate profile.", "success");
        router.push("/corporate/onboarding");
      } else {
        showToast("Account created successfully! Let's set up your profile.", "success");
        router.push("/onboarding/profile");
      }
    } else {
      // Login mode
      const user = findUserByEmail(email.trim());
      let resolvedRole = roleParam;
      if (!user) {
        // For smooth demo experience, allow creating session if password is valid
        const fallbackUser = registerUser({
          fullName: email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
          email: email.trim(),
          password,
          role: roleParam,
        });

        setSession({
          user: fallbackUser,
          token: `mock_jwt_${Date.now()}`,
          loginTime: new Date().toISOString(),
        });
      } else {
        if (user.password && user.password !== password) {
          setErrors({ password: "Incorrect password. Please try again." });
          return;
        }

        resolvedRole = searchParams.get("role")
          ? roleParam
          : user.role === "Corporate"
          ? "Corporate"
          : "Professional";

        setSession({
          user,
          token: `mock_jwt_${Date.now()}`,
          loginTime: new Date().toISOString(),
        });
      }

      showToast("Logged in successfully!", "success");

      if (resolvedRole === "Corporate") {
        const corpProfile = loadCorporateProfileLocally();
        const corpValid = corpProfile ? validateCorporateProfile(corpProfile).isValid : false;
        const corpTerms = isCorporateTermsAcceptedLocally("2026.1");

        if (corpValid && corpTerms) {
          router.push("/corporate/dashboard");
        } else if (corpValid) {
          router.push("/corporate/terms");
        } else {
          router.push("/corporate/onboarding");
        }
      } else {
        // Check where Professional user should go
        if (isProfileComplete() && isTermsAccepted()) {
          router.push("/professional/dashboard");
        } else if (isProfileComplete()) {
          router.push("/onboarding/terms");
        } else {
          router.push("/onboarding/profile");
        }
      }
    }
  };

  return (
    <div className="min-h-dvh w-full max-w-full overflow-x-clip bg-[#F8FAFD] flex flex-col justify-between selection:bg-[#0055F6] selection:text-white">
      {/* Top Header */}
      <header className="w-full px-4 sm:px-10 py-4 bg-white border-b border-slate-100 flex items-center justify-between">
        <Link href="/" className="flex items-center select-none">
          <Logo size="sm" />
        </Link>
        <Link
          href="/"
          className="text-xs sm:text-sm font-semibold text-slate-500 hover:text-[#0055F6] transition-colors"
        >
          Back to Home
        </Link>
      </header>

      {/* Main Auth Card */}
      <main className="w-full max-w-md mx-auto px-4 py-8 sm:py-12 flex-1 flex flex-col justify-center">
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
          {/* Header Brand */}
          <div className="text-center mb-6">
            <div className="inline-flex justify-center mb-3">
              <Logo size="md" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {mode === "signup"
                ? roleParam === "Corporate"
                  ? "Create Corporate Account"
                  : "Create Your Account"
                : "Welcome Back"}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
              {mode === "signup"
                ? roleParam === "Corporate"
                  ? "Set up your enterprise account to engage vetted legal & finance professionals"
                  : "Join India's premier network of accredited legal & finance professionals"
                : roleParam === "Corporate"
                ? "Log in to manage your corporate engagements and legal counsel"
                : "Log in to manage your active engagements and client proposals"}
            </p>
          </div>

          {/* Segmented Tab Switcher */}
          <div className="grid grid-cols-2 p-1 bg-slate-100/90 rounded-full mb-6">
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setErrors({});
              }}
              className={`py-2 rounded-full text-xs font-bold transition-all ${
                mode === "signup"
                  ? "bg-white text-[#0055F6] shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setErrors({});
              }}
              className={`py-2 rounded-full text-xs font-bold transition-all ${
                mode === "login"
                  ? "bg-white text-[#0055F6] shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Log In
            </button>
          </div>

          {/* Google SSO Button */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full min-h-[44px] py-2.5 px-4 rounded-full border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2.5 transition-all shadow-2xs mb-5"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Divider */}
          <div className="relative flex items-center justify-center mb-5">
            <div className="w-full border-t border-slate-200"></div>
            <span className="bg-white px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider absolute">
              or
            </span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) {
                        setErrors((prev) => {
                          const next = { ...prev };
                          delete next.fullName;
                          return next;
                        });
                      }
                    }}
                    placeholder="e.g. Adv. Rajesh Sharma"
                    className={`w-full min-h-[42px] pl-10 pr-3.5 py-2.5 bg-white rounded-xl border text-xs sm:text-sm focus:outline-none transition-all ${
                      errors.fullName
                        ? "border-red-400 ring-2 ring-red-100 bg-red-50/10"
                        : "border-slate-200 focus:border-[#0055F6] focus:ring-4 focus:ring-[#0055F6]/10"
                    }`}
                  />
                </div>
                {errors.fullName && (
                  <p className="text-xs text-red-500 mt-1 font-medium">{errors.fullName}</p>
                )}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  placeholder="name@example.com"
                  className={`w-full min-h-[42px] pl-10 pr-3.5 py-2.5 bg-white rounded-xl border text-xs sm:text-sm focus:outline-none transition-all ${
                    errors.email
                      ? "border-red-400 ring-2 ring-red-100 bg-red-50/10"
                      : "border-slate-200 focus:border-[#0055F6] focus:ring-4 focus:ring-[#0055F6]/10"
                  }`}
                />
              </div>
              {emailSuggestion && (
                <div className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Did you mean <strong>{emailSuggestion}</strong>?</span>
                  <button
                    type="button"
                    onClick={handleApplySuggestion}
                    className="ml-auto underline font-bold text-[#0055F6]"
                  >
                    Fix
                  </button>
                </div>
              )}
              {errors.email && (
                <p className="text-xs text-red-500 mt-1 font-medium">{errors.email}</p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-800">
                  Password <span className="text-red-500">*</span>
                </label>
                {mode === "login" && (
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-xs font-semibold text-[#0055F6] hover:underline"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) {
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.password;
                        return next;
                      });
                    }
                  }}
                  placeholder="Minimum 8 characters"
                  className={`w-full min-h-[42px] pl-10 pr-10 py-2.5 bg-white rounded-xl border text-xs sm:text-sm focus:outline-none transition-all ${
                    errors.password
                      ? "border-red-400 ring-2 ring-red-100 bg-red-50/10"
                      : "border-slate-200 focus:border-[#0055F6] focus:ring-4 focus:ring-[#0055F6]/10"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-red-500 mt-1 font-medium">{errors.password}</p>
              )}
            </div>

            {mode === "signup" && (
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Confirm Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (errors.confirmPassword) {
                        setErrors((prev) => {
                          const next = { ...prev };
                          delete next.confirmPassword;
                          return next;
                        });
                      }
                    }}
                    placeholder="Re-enter your password"
                    className={`w-full min-h-[42px] pl-10 pr-10 py-2.5 bg-white rounded-xl border text-xs sm:text-sm focus:outline-none transition-all ${
                      errors.confirmPassword
                        ? "border-red-400 ring-2 ring-red-100 bg-red-50/10"
                        : "border-slate-200 focus:border-[#0055F6] focus:ring-4 focus:ring-[#0055F6]/10"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-xs text-red-500 mt-1 font-medium">{errors.confirmPassword}</p>
                )}
              </div>
            )}

            <button
              type="submit"
              className="w-full min-h-[44px] py-3 px-6 rounded-full bg-[#0055F6] hover:bg-[#0044C8] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-blue-500/25 active:scale-[0.99] transition-all mt-2"
            >
              <span>{mode === "signup" ? "Create Account" : "Log In"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Bottom Switch Note */}
          <div className="mt-6 pt-5 border-t border-slate-100 text-center">
            {mode === "signup" ? (
              <p className="text-xs text-slate-500">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setErrors({});
                  }}
                  className="font-bold text-[#0055F6] hover:underline"
                >
                  Log In
                </button>
              </p>
            ) : (
              <p className="text-xs text-slate-500">
                New to CounselCore?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setErrors({});
                  }}
                  className="font-bold text-[#0055F6] hover:underline"
                >
                  Create an account
                </button>
              </p>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-4 px-6 text-center text-xs font-medium text-slate-500 border-t border-slate-100 bg-white">
        © 2026 CounselCore Inc. All rights reserved.
      </footer>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#F8FAFD] flex items-center justify-center" />}>
      <AuthContent />
    </Suspense>
  );
}
