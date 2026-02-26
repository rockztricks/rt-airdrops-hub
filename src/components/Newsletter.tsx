import React from "react";
import NewsletterSignup from "@/components/NewsletterSignup";

const Newsletter = React.forwardRef<HTMLDivElement>((_, ref) => {
  return (
    <div ref={ref}>
      <NewsletterSignup
        variant="footer"
        title="Get VIP Access to Premium Airdrops"
        description="Join crypto enthusiasts who receive exclusive airdrop alerts before anyone else."
        buttonText="Get VIP Access"
        showPrivacyCheckbox={true}
        showBenefits={true}
      />
    </div>
  );
});

Newsletter.displayName = "Newsletter";

export default Newsletter;
