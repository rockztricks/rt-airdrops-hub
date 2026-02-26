import { useState } from "react";
import { Mail, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { z } from "zod";

const emailSchema = z.string().trim().email({ message: "Please enter a valid email address" }).max(255);

interface NewsletterSignupProps {
  variant?: "inline" | "modal" | "footer";
  title?: string;
  description?: string;
}

export function NewsletterSignup({
  variant = "inline",
  title = "Get Crypto Airdrop Alerts",
  description = "Never miss a lucrative airdrop. Get notifications for new opportunities directly in your inbox.",
}: NewsletterSignupProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = emailSchema.safeParse(email);
    if (!result.success) {
      setStatus("error");
      setMessage(result.error.errors[0].message);
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: result.data }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setMessage("Success! Check your email to confirm subscription.");
        setEmail("");
        setTimeout(() => {
          setStatus("idle");
          setMessage("");
        }, 5000);
      } else {
        throw new Error(data.error || "Subscription failed");
      }
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
      setTimeout(() => {
        setStatus("idle");
        setMessage("");
      }, 5000);
    }
  };

  const variantStyles = {
    inline: "max-w-2xl mx-auto",
    modal: "max-w-md",
    footer: "max-w-md",
  };

  return (
    <div className={variantStyles[variant]}>
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/20 mb-4" aria-hidden="true">
            <Mail className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3" aria-label="Newsletter signup">
          <div>
            <label htmlFor={`newsletter-${variant}`} className="sr-only">Email address</label>
            <input
              id={`newsletter-${variant}`}
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") {
                  setStatus("idle");
                  setMessage("");
                }
              }}
              placeholder="your@email.com"
              disabled={status === "loading" || status === "success"}
              aria-describedby={message ? `newsletter-msg-${variant}` : undefined}
              aria-invalid={status === "error" ? "true" : "false"}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all disabled:opacity-50"
              required
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading" || status === "success"}
            className="glow-button w-full px-6 py-3 text-sm font-semibold flex items-center justify-center gap-2 rounded-xl disabled:opacity-50"
          >
            {status === "loading" && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
            {status === "loading" ? "Subscribing..." : "Subscribe for Free"}
          </button>

          {/* Status Messages */}
          {message && (
            <div
              id={`newsletter-msg-${variant}`}
              role="alert"
              className={`flex items-center gap-2 text-sm p-3 rounded-lg ${
                status === "success"
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  : "bg-red-500/10 text-red-400 border border-red-500/20"
              }`}
            >
              {status === "success" ? (
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
              )}
              <p>{message}</p>
            </div>
          )}
        </form>

        {/* Privacy Note */}
        <p className="text-xs text-muted-foreground text-center mt-4">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </div>
  );
}

export default NewsletterSignup;
