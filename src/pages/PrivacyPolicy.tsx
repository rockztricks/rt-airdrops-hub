import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOHead title="Privacy Policy - RT Airdrops" description="Read how RT Airdrops collects, uses, and protects your personal information." url="/privacy-policy" />
      <Header />
      <main className="pt-20 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Privacy Policy</h1>
            <p className="text-muted-foreground">Last updated: March 7, 2026</p>
          </div>

          <div className="glass-card rounded-2xl p-8 md:p-12 border border-white/10">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Introduction</h2>
              <p className="text-gray-300 leading-relaxed">
                RT Airdrops ("we", "us", or "our") takes your privacy seriously. This policy explains what information we collect, why we collect it, and how we use it when you visit our website.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Information We Collect</h2>
              <h3 className="text-xl font-semibold text-white mb-3 mt-6">You give us directly:</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Your email address when subscribing to our newsletter</li>
                <li>Your name and contact details when reaching out to us</li>
                <li>Any feedback or messages you send</li>
              </ul>
              <h3 className="text-xl font-semibold text-white mb-3 mt-6">We collect automatically when you visit:</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>IP address and general location</li>
                <li>Browser type and version</li>
                <li>Pages you visit and time spent on them</li>
                <li>The site that referred you to us</li>
                <li>Device information</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">How We Use Your Information</h2>
              <p className="text-gray-300 leading-relaxed mb-4">We use your information to:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Run and improve our services</li>
                <li>Send newsletters and airdrop alerts (only with your consent)</li>
                <li>Respond to your questions and support requests</li>
                <li>Understand how people use our site so we can make it better</li>
                <li>Detect and prevent fraud</li>
                <li>Meet our legal obligations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Third-Party Services and Tracking</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We use cookies and similar tracking tools to understand how visitors use our site. You can set your browser to block cookies or alert you when they're being used — though some parts of the site may not work properly if you do.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                We also work with third-party services that process data on our behalf:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li><strong>Analytics:</strong> Google Analytics</li>
                <li><strong>Email:</strong> ConvertKit</li>
                <li><strong>Hosting and delivery:</strong> Vercel and content delivery networks</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                Each of these services has its own privacy policy governing how they handle data.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Cookie Policy</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We use cookies to improve your experience on our site. Here's what we use:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li><strong>Essential cookies:</strong> Required for the site to function properly</li>
                <li><strong>Analytics cookies:</strong> Help us understand how visitors use the site (Google Analytics)</li>
                <li><strong>Preference cookies:</strong> Remember your settings and choices</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                You can control cookies through your browser settings. Blocking certain cookies may affect site functionality.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Data Security</h2>
              <p className="text-gray-300 leading-relaxed">
                We take reasonable steps to protect your information through technical and administrative safeguards. That said, no data transmission over the internet is completely secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Your Privacy Rights</h2>
              <p className="text-gray-300 leading-relaxed mb-4">You have the right to:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>See what personal information we hold about you</li>
                <li>Correct any inaccurate information</li>
                <li>Request that we delete your information</li>
                <li>Object to or limit how we process your data</li>
                <li>Withdraw consent at any time</li>
                <li>Unsubscribe from marketing emails</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                To exercise any of these rights, contact us at the address below.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Children's Privacy</h2>
              <p className="text-gray-300 leading-relaxed">
                Our site is not intended for anyone under 18. We do not knowingly collect personal information from children.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Changes to This Policy</h2>
              <p className="text-gray-300 leading-relaxed">
                We may update this policy occasionally. When we do, we'll post the revised version here and update the date at the top.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Contact</h2>
              <p className="text-gray-300 leading-relaxed mb-2">
                Questions about this policy? Reach us at:
              </p>
              <a href="mailto:rtad@rockztricks.com" className="text-blue-400 hover:text-blue-300">
                rtad@rockztricks.com
              </a>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
