"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
  AlertCircle,
  Check,
  Phone,
  Building2,
} from "@/components/ui/Icons";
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
import { initializeNewCorporateAccount } from "@/lib/corporateData";
import { useAsyncAction } from "@/hooks/useLoading";
import { AuthPageSkeleton } from "@/components/ui/skeleton";
import ActionButton from "@/components/ui/ActionButton";

const FREE_EMAIL_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "yahoo.in",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "rediffmail.com",
  "icloud.com",
  "proton.me",
  "protonmail.com",
];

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
  const isCorporate = roleParam === "Corporate";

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
  const [mobileNumber, setMobileNumber] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Validation & hints
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [emailSuggestion, setEmailSuggestion] = useState<string | null>(null);
  const [isFreeDomainEmail, setIsFreeDomainEmail] = useState(false);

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

    // Free provider check for corporate sign-up
    if (isCorporate && mode === "signup") {
      const domain = val.split("@")[1]?.toLowerCase();
      setIsFreeDomainEmail(Boolean(domain && FREE_EMAIL_DOMAINS.includes(domain)));
    } else {
      setIsFreeDomainEmail(false);
    }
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

  const { run: executeAuthSubmit, pending: isSubmittingAuth } = useAsyncAction(
    async () => {
      if (mode === "signup") {
        const existingUser = findUserByEmail(email.trim());
        if (existingUser) {
          setErrors({
            email: "An account with this email already exists. Please log in.",
          });
          return;
        }

        const newUser = registerUser({
          fullName: fullName.trim(),
          email: email.trim(),
          password,
          role: roleParam,
          mobileNumber: isCorporate ? mobileNumber.replace(/\D/g, "") : undefined,
          companyName: isCorporate ? companyName.trim() : undefined,
        });

        setSession({
          user: newUser,
          token: `mock_jwt_${Date.now()}`,
          loginTime: new Date().toISOString(),
        });

        if (isCorporate) {
          initializeNewCorporateAccount(newUser.email);
          showToast(
            "Account created successfully! Let's set up your corporate profile.",
            "success"
          );
          router.push("/corporate/onboarding");
        } else {
          showToast(
            "Account created successfully! Let's set up your profile.",
            "success"
          );
          router.push("/onboarding/profile");
        }
      } else {
        // Login mode
        const trimmedEmail = email.trim();
        const user = findUserByEmail(trimmedEmail);
        if (!user) {
          const notRegisteredMsg =
            "Your credentials are not registered yet. Please sign up to create an account first.";
          setErrors({ email: notRegisteredMsg });
          showToast(notRegisteredMsg, "error");
          return;
        }

        if (user.password && user.password !== password) {
          setErrors({ password: "Incorrect password. Please try again." });
          return;
        }

        const actualRole =
          user.role === "Corporate" ? "Corporate" : "Professional";
        const requestedRoleParam = searchParams.get("role")?.toLowerCase();
        const expectedPortalRole =
          requestedRoleParam === "corporate"
            ? "Corporate"
            : requestedRoleParam === "professional"
            ? "Professional"
            : null;

        if (expectedPortalRole && actualRole !== expectedPortalRole) {
          const mismatchMsg =
            actualRole === "Professional"
              ? "This account is registered as a Professional account. Please use Professional Login."
              : "This account is registered as a Corporate account. Please use Corporate Login.";
          setErrors({ email: mismatchMsg });
          showToast(mismatchMsg, "error");
          return;
        }

        const resolvedRole = actualRole;

        setSession({
          user,
          token: `mock_jwt_${Date.now()}`,
          loginTime: new Date().toISOString(),
        });

        showToast("Logged in successfully!", "success");

        if (resolvedRole === "Corporate") {
          const corpProfile = loadCorporateProfileLocally();
          const corpValid = corpProfile
            ? validateCorporateProfile(corpProfile).isValid
            : false;
          const corpTerms = isCorporateTermsAcceptedLocally("2026.1");

          if (corpValid && corpTerms) {
            router.push("/corporate/dashboard");
          } else if (corpValid) {
            router.push("/corporate/terms");
          } else {
            router.push("/corporate/onboarding");
          }
        } else {
          if (isProfileComplete() && isTermsAccepted()) {
            router.push("/professional/dashboard");
          } else if (isProfileComplete()) {
            router.push("/onboarding/terms");
          } else {
            router.push("/onboarding/profile");
          }
        }
      }
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = isCorporate ? "Work email is required." : "Email is required.";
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

      // Corporate specific validations
      if (isCorporate) {
        const cleanedMobile = mobileNumber.replace(/\D/g, "");
        if (!cleanedMobile) {
          newErrors.mobileNumber = "Mobile number is required.";
        } else if (!/^[6-9]\d{9}$/.test(cleanedMobile)) {
          newErrors.mobileNumber = "Enter a valid 10-digit mobile number starting with 6-9.";
        }

        if (!companyName.trim()) {
          newErrors.companyName = "Company name is required.";
        }
      }

      if (password !== confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match.";
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    void executeAuthSubmit();
  };

  const corporatePoints = [
    "Verified credentials",
    "Escrow-protected payments",
    "Dedicated support",
  ];

  const professionalPoints = [
    "Get verified",
    "Apply to jobs & projects",
    "Get paid securely",
  ];

  return (
    <div className="min-h-dvh w-full max-w-full overflow-x-clip bg-[#F8FAFD] flex flex-col lg:flex-row selection:bg-[#0055F6] selection:text-white">
      {/* Desktop Left Branded Panel (>=1024px: 45% width, Solid Color, No Gradient, No Image) */}
      <div className="hidden lg:flex lg:w-[45%] flex-col justify-between p-12 xl:p-16 text-white shrink-0 bg-[#0055F6]">
        {/* Top Logo */}
        <div>
          <Link href="/" className="inline-flex items-center select-none">
            <Logo variant="white" size="md" />
          </Link>
        </div>

        {/* Center Content */}
        <div className="space-y-6 max-w-md">
          <h1 className="text-3xl xl:text-4xl font-extrabold tracking-tight leading-tight">
            {isCorporate
              ? "Hire verified legal & finance professionals"
              : "Build your verified profile and find engagements"}
          </h1>
          <p className="text-sm xl:text-base text-white/85 leading-relaxed font-medium">
            {isCorporate
              ? "Post jobs and projects, shortlist accredited experts and manage engagements in one place."
              : "Get discovered by corporate clients, apply to jobs and projects, and get paid securely."}
          </p>

          <div className="pt-2 space-y-3.5">
            {(isCorporate ? corporatePoints : professionalPoints).map((pt) => (
              <div key={pt} className="flex items-center gap-3 text-sm xl:text-base font-semibold">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-white stroke-[2.5]" />
                </div>
                <span>{pt}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Panel Footer */}
        <div className="text-xs text-white/60 font-medium">
          © 2026 CounselCore Inc. All rights reserved.
        </div>
      </div>

      {/* Right Column: Existing Form Card centered in remaining space (100% on <1024px, 55% on >=1024px) */}
      <div className="flex-1 flex flex-col justify-between min-h-dvh">
        {/* Top Header */}
        <header className="w-full px-4 sm:px-10 py-4 bg-white border-b border-slate-100 flex items-center justify-between">
          <Link href="/" className="flex items-center select-none lg:hidden">
            <Logo size="sm" />
          </Link>
          <div className="hidden lg:block" />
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
              <div className="inline-flex justify-center mb-3 lg:hidden">
                <Logo size="md" />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                {mode === "signup"
                  ? isCorporate
                    ? "Create Corporate Account"
                    : "Create Your Account"
                  : "Welcome Back"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
                {mode === "signup"
                  ? isCorporate
                    ? "Set up your enterprise account to engage vetted legal & finance professionals"
                    : "Join India's premier network of accredited legal & finance professionals"
                  : isCorporate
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
                      placeholder={isCorporate ? "e.g. Priya Menon" : "e.g. Adv. Rajesh Sharma"}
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
                  {isCorporate && mode === "signup" ? "Work Email" : "Email Address"}{" "}
                  <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => handleEmailChange(e.target.value)}
                    placeholder={isCorporate && mode === "signup" ? "name@company.com" : "name@example.com"}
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
                {isFreeDomainEmail && (
                  <p className="text-xs text-amber-600 mt-1.5 font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 text-amber-500" />
                    <span>Please use your official company email.</span>
                  </p>
                )}
                {errors.email && (
                  <p className="text-xs text-red-500 mt-1 font-medium">{errors.email}</p>
                )}
              </div>

              {/* Corporate Sign Up: Mobile Number */}
              {mode === "signup" && isCorporate && (
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <div className="absolute left-3.5 flex items-center gap-1 text-slate-500 text-xs sm:text-sm font-bold pointer-events-none">
                      <Phone className="w-4 h-4 text-slate-400 mr-0.5" />
                      <span>+91</span>
                    </div>
                    <input
                      type="tel"
                      value={mobileNumber}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                        setMobileNumber(val);
                        if (errors.mobileNumber) {
                          setErrors((prev) => {
                            const next = { ...prev };
                            delete next.mobileNumber;
                            return next;
                          });
                        }
                      }}
                      placeholder="9876543210"
                      className={`w-full min-h-[42px] pl-16 pr-3.5 py-2.5 bg-white rounded-xl border text-xs sm:text-sm focus:outline-none transition-all ${
                        errors.mobileNumber
                          ? "border-red-400 ring-2 ring-red-100 bg-red-50/10"
                          : "border-slate-200 focus:border-[#0055F6] focus:ring-4 focus:ring-[#0055F6]/10"
                      }`}
                    />
                  </div>
                  {errors.mobileNumber && (
                    <p className="text-xs text-red-500 mt-1 font-medium">{errors.mobileNumber}</p>
                  )}
                </div>
              )}

              {/* Corporate Sign Up: Company Name */}
              {mode === "signup" && isCorporate && (
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => {
                        setCompanyName(e.target.value);
                        if (errors.companyName) {
                          setErrors((prev) => {
                            const next = { ...prev };
                            delete next.companyName;
                            return next;
                          });
                        }
                      }}
                      placeholder="e.g. Acme Corp Legal"
                      className={`w-full min-h-[42px] pl-10 pr-3.5 py-2.5 bg-white rounded-xl border text-xs sm:text-sm focus:outline-none transition-all ${
                        errors.companyName
                          ? "border-red-400 ring-2 ring-red-100 bg-red-50/10"
                          : "border-slate-200 focus:border-[#0055F6] focus:ring-4 focus:ring-[#0055F6]/10"
                      }`}
                    />
                  </div>
                  {errors.companyName && (
                    <p className="text-xs text-red-500 mt-1 font-medium">{errors.companyName}</p>
                  )}
                </div>
              )}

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

              <ActionButton
                type="submit"
                pending={isSubmittingAuth}
                pendingLabel={
                  mode === "signup" ? "Creating Account..." : "Logging In..."
                }
                className="w-full min-h-[44px] py-3 px-6 rounded-full bg-[#0055F6] hover:bg-[#0047D4] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-blue-500/25 active:scale-[0.99] transition-all mt-2 disabled:opacity-80"
              >
                <span>{mode === "signup" ? "Create Account" : "Log In"}</span>
                <ArrowRight className="w-4 h-4" />
              </ActionButton>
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
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={<AuthPageSkeleton />}>
      <AuthContent />
    </Suspense>
  );
}
