import { useState } from "react";
import { Mail, MessageSquare, Send } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:rtad@rockztricks.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    window.location.href = mailtoLink;
    setStatus("success");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus("idle"), 5000);
  };

  const inputClass = "w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOHead title="Contact Us - RT Airdrops" description="Get in touch with the RT Airdrops team. We'd love to hear from you." url="/contact" />
      <Header />
      <main className="pt-20 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Contact Us</h1>
            <p className="text-muted-foreground text-lg">Have questions? We're here to help</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-6">
              <div className="glass-card rounded-2xl p-6 border border-white/10">
                <Mail className="w-8 h-8 text-primary mb-3" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Email Us</h3>
                <p className="text-muted-foreground text-sm mb-3">Send us an email and we'll respond within 24-48 hours</p>
                <a href="mailto:rtad@rockztricks.com" className="text-primary hover:underline text-sm">rtad@rockztricks.com</a>
              </div>
              <div className="glass-card rounded-2xl p-6 border border-white/10">
                <MessageSquare className="w-8 h-8 text-primary mb-3" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Feedback</h3>
                <p className="text-muted-foreground text-sm">Found a bug or have a feature request? Let us know and help us improve RT Airdrops.</p>
              </div>
            </div>

            <div className="md:col-span-2 glass-card rounded-2xl p-8 border border-white/10">
              <h2 className="text-2xl font-bold text-foreground mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                    <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className={inputClass} placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                    <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required className={inputClass} placeholder="your@email.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                  <input type="text" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} required className={inputClass} placeholder="What's this about?" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                  <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required rows={5} className={`${inputClass} resize-none`} placeholder="Tell us more..." />
                </div>
                <button type="submit" className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all flex items-center justify-center gap-2 text-white">
                  Send Message <Send size={18} />
                </button>
                {status === "success" && <p className="text-green-400 text-sm text-center">Opening your email client...</p>}
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
