import React from "react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/clerk-react";

const AppHeader = () => {
  const { user } = useUser();

  return (
    <header className="app-header">
      <div className="app-header__branding">
        <h1 className="app-header__title">Balance Dashboard</h1>
        <SignedIn>
          <span className="app-header__welcome">
            Welcome back, {user?.firstName || "User"}
          </span>
        </SignedIn>
      </div>

      <div className="app-header__actions">
        {/* State 1: User is Logged Out */}
        <SignedOut>
          {/* Explicitly mapping fallback URLs stops the auto-signin loop during registration */}
          <SignInButton mode="modal" signUpUrl="/sign-up">
            <button className="auth-btn auth-btn--login">Sign In</button>
          </SignInButton>

          <SignUpButton mode="modal" signInUrl="/sign-in">
            <button className="auth-btn auth-btn--register">Register</button>
          </SignUpButton>
        </SignedOut>

        {/* State 2: User is Logged In */}
        <SignedIn>
          <UserButton showName={false} afterSignOutUrl="/" />
        </SignedIn>
      </div>
    </header>
  );
};

export default AppHeader;
