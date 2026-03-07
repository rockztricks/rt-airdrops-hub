import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

export default function Disclaimer() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOHead title="Disclaimer - RT Airdrops" description="Read the RT Airdrops disclaimer regarding cryptocurrency airdrops and financial information." />
      <Header />
      <main className="pt-20 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Disclaimer</h1>
            <p className="text-muted-foreground">Last updated: March 7, 2026</p>
          </div>

          <div className="glass-card rounded-2xl p-8 md:p-12 border border-white/10 space-y-8">
            {[
              { title: "General Information", content: "The information provided on RT Airdrops is for general informational purposes only. All information on the site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability or completeness of any information on the site." },
              { title: "Not Financial Advice", content: "RT Airdrops does NOT provide financial advice. The content on this website is for informational and educational purposes only. You should conduct your own research and consult with a qualified financial advisor before making any investment decisions." },
            ].map((s, i) => (
              <section key={i}>
                <h2 className="text-2xl font-bold text-foreground mb-4">{s.title}</h2>
                <p className="text-muted-foreground leading-relaxed">{s.content}</p>
              </section>
            ))}

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Cryptocurrency Risks</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">Participating in cryptocurrency airdrops involves risk. You may:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Lose access to your funds</li>
                <li>Encounter scams or fraudulent projects</li>
                <li>Experience technical difficulties</li>
                <li>Face regulatory issues in your jurisdiction</li>
                <li>Receive tokens with little to no value</li>
              </ul>
            </section>

            {[
              { title: "Third-Party Links", content: "RT Airdrops contains links to third-party websites and projects. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party sites or services." },
              { title: "No Guarantees", content: "We do not guarantee that airdrops featured on our site will distribute tokens, that projects will be successful, or that tokens will have any monetary value. Past performance does not guarantee future results." },
              { title: "Do Your Own Research (DYOR)", content: "Always conduct your own research before participating in any airdrop or cryptocurrency project. Verify the legitimacy of projects, read their whitepapers, check team credentials, and understand the risks involved. Never invest more than you can afford to lose." },
              { title: "Limitation of Liability", content: "RT Airdrops and its operators will not be liable for any losses, damages, or claims arising from your use of the site or participation in airdrops featured on the site. This includes, but is not limited to, direct, indirect, incidental, punitive, and consequential damages." },
              { title: "Changes to This Disclaimer", content: "We reserve the right to update or change this disclaimer at any time. Continued use of the site after any modifications constitutes acceptance of those changes." },
            ].map((s, i) => (
              <section key={i}>
                <h2 className="text-2xl font-bold text-foreground mb-4">{s.title}</h2>
                <p className="text-muted-foreground leading-relaxed">{s.content}</p>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
