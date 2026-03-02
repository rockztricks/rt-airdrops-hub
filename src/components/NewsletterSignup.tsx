import { useState, useEffect } from "react";
import { Mail, CheckCircle2, AlertCircle, Loader2, Shield, Zap, Gift } from "lucide-react";
import { Link } from "react-router-dom";
import { z } from "zod";

const emailSchema = z.string().trim().email({ message: "Please enter a valid email address" }).max(255);

const KIT_FORM_UID = "19610bf769";
const KIT_FORM_ID = "5832803";

interface NewsletterSignupProps {
  variant?: "inline" | "modal" | "footer";
  title?: string;
  description?: string;
  buttonText?: string;
  showPrivacyCheckbox?: boolean;
  showBenefits?: boolean;
}

export function NewsletterSignup({
  variant = "inline",
  title = "Get Crypto Airdrop Alerts",
  description = "Never miss a lucrative airdrop. Get notifications for new opportunities directly in your inbox.",
  buttonText = "Subscribe for Free",
  showPrivacyCheckbox = false,
  showBenefits = false,
}: NewsletterSignupProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = `https://f.kit.com/${KIT_FORM_UID}.js`;
    script.async = true;
    script.setAttribute("data-uid", KIT_FORM_UID);
    document.body.appendChild(script);
    return () => {
      try { document.body.removeChild(script); } catch {}
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    const result = emailSchema.safeParse(email);
    if (!result.success) {
      e.preventDefault();
      setStatus("error");
      setMessage(result.error.errors[0].message);
      return;
    }

    if (showPrivacyCheckbox && !privacyConsent) {
      e.preventDefault();
      setStatus("error");
      setMessage("Please accept the privacy policy to subscribe.");
      return;
    }

    // Allow native form submission to Kit
    setStatus("success");
    setMessage("Success! Check your email to confirm subscription.");
    setEmail("");
    setPrivacyConsent(false);
    setTimeout(() => {
      setStatus("idle");
      setMessage("");
    }, 5000);
  };

  if (variant === "footer") {
    return (
      <section className="py-20" aria-labelledby="newsletter-heading-footer">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl shadow-purple-500/10">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10" aria-hidden="true" />
            <div className="relative px-6 py-16 md:px-12 md:py-20">
              <div className="max-w-2xl mx-auto text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/20 backdrop-blur-sm mb-6" aria-hidden="true">
                  <Mail className="w-8 h-8 text-primary" />
                </div>

                <h2 id="newsletter-heading-footer" className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  {title}
                </h2>
                <p className="text-muted-foreground text-lg mb-8">{description}</p>

                {status === "success" ? (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-sm rounded-xl p-6" role="alert">
                    <div className="text-foreground text-lg font-semibold mb-2">🎉 Welcome to the VIP list!</div>
                    <p className="text-muted-foreground">Check your inbox for a confirmation email.</p>
                  </div>
                ) : (
                  <form action={`https://app.kit.com/forms/${KIT_FORM_UID}/subscriptions`} method="post" data-sv-form={KIT_FORM_ID} data-uid={KIT_FORM_UID} onSubmit={handleSubmit} className="max-w-lg mx-auto mb-8" aria-label="Newsletter signup" target="_blank">
                    <div className="flex flex-col sm:flex-row gap-3 mb-4">
                      <div className="flex-1">
                        <label htmlFor="newsletter-footer-email" className="sr-only">Email address</label>
                        <input
                          id="newsletter-footer-email"
                          type="email"
                          name="email_address"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (status === "error") { setStatus("idle"); setMessage(""); }
                          }}
                          disabled={status === "loading"}
                          aria-invalid={status === "error" ? "true" : "false"}
                          className={`w-full px-5 py-4 rounded-xl bg-white/5 backdrop-blur-sm border ${
                            status === "error" ? "border-red-400" : "border-white/10"
                          } text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-colors disabled:opacity-50`}
                          required
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="glow-button px-8 py-4 font-bold rounded-xl whitespace-nowrap focus:outline-none disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {status === "loading" ? (
                          <><Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" /> Subscribing...</>
                        ) : (
                          buttonText
                        )}
                      </button>
                    </div>

                    {showPrivacyCheckbox && (
                      <label className="flex items-start gap-3 text-left cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={privacyConsent}
                          onChange={(e) => {
                            setPrivacyConsent(e.target.checked);
                            if (status === "error" && e.target.checked) { setStatus("idle"); setMessage(""); }
                          }}
                          disabled={status === "loading"}
                          className="mt-1 w-4 h-4 rounded border-white/10 bg-white/5 text-primary focus:ring-primary/30 focus:ring-offset-0"
                        />
                        <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                          I agree to receive newsletters and accept the{" "}
                          <Link to="/privacy" className="underline hover:text-foreground">Privacy Policy</Link>.
                          You can unsubscribe at any time.
                        </span>
                      </label>
                    )}

                    {message && (
                      <p className="text-red-300 text-sm mt-3 text-center" role="alert">{message}</p>
                    )}
                  </form>
                )}

                {showBenefits && (
                  <div className="flex flex-wrap items-center justify-center gap-6" role="list" aria-label="Benefits">
                    <div className="flex items-center gap-2 text-muted-foreground" role="listitem">
                      <Shield className="w-5 h-5" aria-hidden="true" />
                      <span className="text-sm font-medium">Spam-Free</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground" role="listitem">
                      <Zap className="w-5 h-5" aria-hidden="true" />
                      <span className="text-sm font-medium">Weekly Updates</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground" role="listitem">
                      <Gift className="w-5 h-5" aria-hidden="true" />
                      <span className="text-sm font-medium">Exclusive Drops</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Inline / modal variant
  const variantStyles = {
    inline: "max-w-2xl mx-auto",
    modal: "max-w-md",
    footer: "max-w-md",
  };

  return (
    <div className={variantStyles[variant]}>
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/20 mb-4" aria-hidden="true">
            <Mail className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>

        <form action={`https://app.kit.com/forms/${KIT_FORM_UID}/subscriptions`} method="post" data-sv-form={KIT_FORM_ID} data-uid={KIT_FORM_UID} onSubmit={handleSubmit} className="space-y-3" aria-label="Newsletter signup" target="_blank">
          <div>
            <label htmlFor={`newsletter-${variant}`} className="sr-only">Email address</label>
            <input
              id={`newsletter-${variant}`}
              type="email"
              name="email_address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") { setStatus("idle"); setMessage(""); }
              }}
              placeholder="your@email.com"
              disabled={status === "loading" || status === "success"}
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
            {status === "loading" ? "Subscribing..." : buttonText}
          </button>

          {message && (
            <div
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

        {showBenefits && (
          <div className="flex justify-center gap-8 mt-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2"><Shield className="w-5 h-5" /><span>Spam-Free</span></div>
            <div className="flex items-center gap-2"><Zap className="w-5 h-5" /><span>Weekly Updates</span></div>
            <div className="flex items-center gap-2"><Gift className="w-5 h-5" /><span>Exclusive Drops</span></div>
          </div>
        )}

        <p className="text-xs text-muted-foreground text-center mt-4">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </div>
  );
}

export default NewsletterSignup;
