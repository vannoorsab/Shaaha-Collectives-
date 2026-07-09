import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/privacy')({
  component: PageComponent,
})

function PageComponent() {
  return (
    <div className="py-24 px-6 max-w-[1000px] mx-auto min-h-[60vh]">
      <h1 className="text-4xl font-serif text-[var(--brown)] mb-12 text-center">PRIVACY POLICY</h1>
      <div className="text-[var(--brown)]/80 mx-auto text-left leading-relaxed space-y-6 text-sm">
        <p>SHAAHA collectives is deeply sensitive to and strongly committed to upholding the privacy and security interests of its customers, vendors and all other key stakeholders. SHAAHA has adopted the following Security and privacy policy:</p>
        <p>Maintaining your trust in our brand is important to us. We collect certain information when you visit our site www.shaahacollectives.com (the Site), in order to improve your shopping experience and to allow us to better communicate with you regarding our products and services. This privacy policy is intended to assist you in understanding what information we gather when you visit the Site, how we use that information, and the safeguards we have in place to protect the information. This privacy policy only applies to information we collect at www.Shaahacollectives.com</p>
        <p>By using and submitting information to our Site, you are agreeing that we may collect, use and disclose the information we collect in accordance with the purposes and uses identified in this policy.</p>
        
        <h2 className="text-xl font-bold mt-8 mb-4">INFORMATION WE COLLECT</h2>
        <p>For purposes of this privacy policy, personal information means any information by which someone can be personally identified, including name, address, telephone number, email address and other information incidental to providing goods or services. We do not store/capture any card details.</p>
        <p>SHAAHA collects personal information from you only when you voluntarily provide us with this information, such as when placing an order through the Site; establishing an account or adding information to your accounts such as by setting up a wish list, gift reminders, or address book entries; entering a contest; taking a survey; contacting us with a comment or question; requesting a catalogue; signing up to receive emails about our latest products and services. While not personal information by itself, We also collects and retains information about purchases you make on the Site</p>
        <p>We also must always reserve the right to disclose information about you as required by law, in response to legal process including law enforcement requests, and where needed to protect the safety, property, or legal rights of users of the Site, or of Shaaha collectives</p>
        <p>SHAAHA COLLECTIVES is not responsible or liable for any content presented by or contained on any independent website, including, but not limited to, any advertising claims and also is not responsible or liable for any or security policies of these third-party sites.</p>
      </div>
    </div>
  )
}
