import { useState } from "react";
import { Mail, Shield, Zap, Gift } from "lucide-react";
import { z } from "zod";

const emailSchema = z.string().trim().email({ message: "Please enter a valid email address" }).max(255);

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const result = emailSchema.safeParse(email);
    if (!result.success) {
      setError(result.error.errors[0].message);
      return;
    }

    // Success
    setIsSubmitted(true);
    setEmail("");
  };

  const trustBadges = [
    { icon: Shield, label: "Spam-Free" },
    { icon: Zap, label: "Weekly Updates" },
    { icon: Gift, label: "Exclusive Drops" },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-3xl">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-90" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCAyLTRzMiAyIDIgNGMwIDItMiA0LTIgNHMtMi0yLTItNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20" />

          <div className="relative px-6 py-16 md:px-12 md:py-20">
            <div className="max-w-2xl mx-auto text-center">
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm mb-6">
                <Mail className="w-8 h-8 text-white" />
              </div>

              {/* Title */}
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Get VIP Access to Premium Airdrops
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Join 50,000+ crypto enthusiasts who receive exclusive airdrop alerts before anyone else.
              </p>

              {/* Form */}
              {isSubmitted ? (
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-white text-lg font-semibold mb-2">🎉 Welcome to the VIP list!</div>
                  <p className="text-white/80">Check your inbox for a confirmation email.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-8">
                  <div className="flex-1">
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError("");
                      }}
                      className={`w-full px-5 py-4 rounded-xl bg-white/20 backdrop-blur-sm border ${
                        error ? "border-red-400" : "border-white/30"
                      } text-white placeholder:text-white/60 focus:outline-none focus:border-white/60 transition-colors`}
                    />
                    {error && (
                      <p className="text-red-300 text-sm mt-2 text-left">{error}</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="px-8 py-4 bg-white text-purple-600 font-bold rounded-xl hover:bg-white/90 transition-colors whitespace-nowrap shadow-lg"
                  >
                    Get VIP Access
                  </button>
                </form>
              )}

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center justify-center gap-6">
                {trustBadges.map((badge, index) => (
                  <div key={index} className="flex items-center gap-2 text-white/80">
                    <badge.icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{badge.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
