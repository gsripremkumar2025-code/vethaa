import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Eye, EyeOff } from "lucide-react";
import { Button } from "./ui/button";
export function AccountForm({ register = false }) {
  const [done, setDone] = useState(false);
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (register && data.get("password") !== data.get("confirm")) {
      setError("Your passwords do not match.");
      return;
    }
    const identifier = String(data.get("identifier") ?? "");
    if (!register && !/^(\d{10}|[^\s@]+@[^\s@]+\.[^\s@]+)$/.test(identifier)) {
      setError("Enter a valid email address or 10-digit mobile number.");
      return;
    }
    setError("");
    setDone(true);
  }
  return (
    <section className="auth-panel">
      {done ? (
        <div className="text-center">
          <CheckCircle2 className="text-primary mx-auto mb-5" size={45} />
          <h1>{register ? "Registration preview complete" : "Login preview complete"}</h1>
          <p className="demo-note">
            This is a demonstration. No account was created and you are not signed in.
          </p>
          <Button asChild>
            <Link to="/products" search={{ q: "", category: "all" }}>
              Explore Fresh Dairy
            </Link>
          </Button>
        </div>
      ) : (
        <>
          <div className="eyebrow mb-3">Welcome to Vethaa Dairy</div>
          <h1>{register ? "A fresh beginning." : "Welcome back."}</h1>
          <p>{register ? "Join the Vethaa family." : "A little goodness is waiting for you."}</p>
          <form onSubmit={submit}>
            {register && (
              <>
                <label className="field">
                  Full name
                  <input name="name" required autoComplete="name" />
                </label>
                <label className="field">
                  Email address
                  <input name="email" type="email" required autoComplete="email" />
                </label>
                <label className="field">
                  Mobile number
                  <input
                    name="mobile"
                    type="tel"
                    pattern="[0-9]{10}"
                    title="Enter a 10-digit mobile number"
                    required
                  />
                </label>
              </>
            )}
            {!register && (
              <label className="field">
                Email or mobile number
                <input name="identifier" required autoComplete="username" />
              </label>
            )}
            <label className="field">
              Password
              <div className="relative">
                <input
                  className="pr-12"
                  name="password"
                  type={show ? "text" : "password"}
                  minLength={6}
                  required
                  autoComplete={register ? "new-password" : "current-password"}
                />
                <Button
                  className="absolute right-1 top-1"
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={show ? "Hide password" : "Show password"}
                  onClick={() => setShow(!show)}
                >
                  {show ? <EyeOff /> : <Eye />}
                </Button>
              </div>
            </label>
            {register && (
              <label className="field">
                Confirm password
                <input
                  name="confirm"
                  type={show ? "text" : "password"}
                  minLength={6}
                  required
                  autoComplete="new-password"
                />
              </label>
            )}
            {error && (
              <p role="alert" className="text-destructive text-xs mt-3">
                {error}
              </p>
            )}
            <p className="demo-note">
              Demo only. Please use a sample password. No account details are saved or submitted.
            </p>
            <Button type="submit">{register ? "Register" : "Login"}</Button>
          </form>
          <p className="auth-switch">
            {register ? "Already have an account?" : "New to Vethaa Dairy?"}{" "}
            <Link to={register ? "/login" : "/register"}>
              {register ? "Login" : "Create an account"}
            </Link>
          </p>
        </>
      )}
    </section>
  );
}
