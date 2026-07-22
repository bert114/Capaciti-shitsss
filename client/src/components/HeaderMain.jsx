import React from "react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/clerk-react";
import { Waves, Sparkles, Search } from "lucide-react";
const HeaderMain = () => {
  const { user } = useUser();
  const battery = 82;

  // Format today's date (e.g., "Wed, Jul 22")
  const todayDate = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <header className="app-header">
      {/* 1. BRANDING & WELCOME */}
      <div className="app-header__branding">
        <div className="app-header__logo-group">
          <div className="app-header__logo-icon">
            <Waves size={20} aria-hidden="true" />
          </div>
        </div>

        <SignedIn>
          <div className="app-header__welcome-badge">
            <Sparkles
              size={14}
              className="app-header__sparkle-icon"
              aria-hidden="true"
            />
            <span className="app-header__welcome">
              Welcome back, <strong>{user?.firstName || "User"}</strong>
            </span>
          </div>
        </SignedIn>
      </div>

      {/* 2. SEARCH INPUT (THIS WAS MISSING IN YOUR HTML) */}
      <div className="app-header__search">
        <Search
          size={15}
          className="app-header__search-icon"
          aria-hidden="true"
        />
        <input
          type="text"
          placeholder="Search..."
          className="app-header__search-input"
        />
        <kbd className="app-header__search-shortcut">⌘K</kbd>
      </div>

      {/* 3. ACTIONS & USER BUTTON */}
      <div className="app-header__actions">
        <SignedOut>
          <SignInButton mode="modal" signUpUrl="/sign-up">
            <button className="auth-btn auth-btn--login">Sign In</button>
          </SignInButton>

          <SignUpButton mode="modal" signInUrl="/sign-in">
            <button className="auth-btn auth-btn--register">Register</button>
          </SignUpButton>
        </SignedOut>

        <SignedIn>
          <div className="app-header__user-avatar-wrapper">
            <UserButton
              showName={false}
              afterSignOutUrl="/"
              appearance={{
                elements: {
                  avatarBox: "app-header__avatar-box",
                },
              }}
            />
          </div>
        </SignedIn>
      </div>
    </header>
  );
};

export default HeaderMain;
