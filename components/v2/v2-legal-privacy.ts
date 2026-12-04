import { v2Href } from "./v2-nav-data";
import { CO, type LegalDoc } from "./v2-legal-types";

const contact = v2Href("/contact");
const cookies = v2Href("/cookies");
const terms = v2Href("/terms");

export const PRIVACY: LegalDoc = {
  slug: "privacy",
  title: "Privacy Policy",
  kicker: "Legal",
  desc: "How SystemFriendly Labs collects, uses, shares and protects personal data, and the choices and rights you have under Indian law.",
  updated: "4 December 2026",
  effective: "4 December 2026",
  version: "2.0",
  sections: [
    { id: "who-we-are", h: "1. Who we are and what this policy covers", html: `
<p>This Privacy Policy explains how <strong>${CO.name}</strong> ("SystemFriendly Labs", "we", "us", "our") handles personal data. For the purposes of the Digital Personal Data Protection Act, 2023 ("<strong>DPDP Act</strong>"), we are the <strong>Data Fiduciary</strong> for personal data we collect through this website, our enquiry, call-booking and chat channels, and our direct business communications.</p>
<p><strong>This policy covers:</strong> visitors to this website, people who contact us or book a call, people who chat with our assistant, and people who communicate with us by email or WhatsApp about our products and services.</p>
<p><strong>This policy does not cover</strong> personal data that our customers (for example laboratories, clinics, shops, cafés, estates and employers) enter into our products. For that data the customer decides why and how it is used and is the Data Fiduciary, and we act as a <strong>Data Processor</strong> on the customer's documented instructions under a separate written agreement. If you are a patient, employee, shopper or other individual whose data sits in a customer's account, please contact that customer first. We will assist them in responding to you.</p>` },
    { id: "law", h: "2. The laws we follow", html: `
<p>We process personal data in line with:</p>
<ul>
<li>the <strong>Digital Personal Data Protection Act, 2023</strong> and the <strong>Digital Personal Data Protection Rules, 2025</strong>. The Rules were notified on 14 November 2025 and their main obligations apply in phases, with the full set applying from 13 May 2027. We apply the notice, consent, security, retention and rights standards in this policy now, ahead of that date;</li>
<li>the <strong>Information Technology Act, 2000</strong> and the <strong>Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011</strong>, to the extent they remain in force;</li>
<li>the <strong>CERT-In Directions of 28 April 2022</strong> on cyber incident reporting and log retention; and</li>
<li>other Indian laws that apply to us, including tax, company and contract law.</li>
</ul>` },
    { id: "what-we-collect", h: "3. Personal data we collect", html: `
<p>We collect only what is needed for the purposes in Section 4. Please do not send us sensitive information (such as health records, government identity numbers, or financial account details) through the website, call-booking form or chat.</p>
<ul>
<li><strong>Enquiry form:</strong> name, email address, phone number and country code (optional), company name (optional), the area you are interested in, and the message you write.</li>
<li><strong>Call booking:</strong> name, email address, preferred date and time, time zone, and the topic you want to discuss.</li>
<li><strong>Lead capture prompts:</strong> email address and any message you choose to add.</li>
<li><strong>Chat assistant:</strong> the messages you type and the replies given, linked to a random session identifier stored in your browser. The identifier is not linked to your name or email unless you type those details into the chat. We also record your IP address with each logged chat message for abuse prevention and security.</li>
<li><strong>Usage data (only if you accept analytics cookies):</strong> pages visited, time on page, approximate location derived from IP address, device, browser and referring site, collected through Google Analytics.</li>
<li><strong>Technical and security data:</strong> IP address, request time, and browser details recorded by our hosting provider and servers to deliver the site, prevent abuse and investigate incidents.</li>
<li><strong>Email and WhatsApp:</strong> the details you share when you write to us. If you click a WhatsApp link you leave this website and WhatsApp's own privacy terms apply to that conversation.</li>
</ul>
<p>We do not collect data through the website from children, and we do not use the website to collect biometric data, precise location, or payment card details.</p>` },
    { id: "purposes", h: "4. Why we use your data", html: `
<p>We use personal data only for these specified purposes:</p>
<ul>
<li>to respond to your enquiry, arrange and conduct a call or demo, and follow up on it;</li>
<li>to provide and secure the chat assistant and the website, and to prevent spam, abuse and fraud;</li>
<li>to understand, in aggregate, how the website is used so we can improve it (analytics, only with your consent);</li>
<li>to send you information about our products and services, only where you have asked for it or consented to it;</li>
<li>to keep business records, and to comply with law, regulation, court orders and lawful requests; and</li>
<li>to establish, exercise or defend legal claims.</li>
</ul>
<p>We do not sell personal data. We do not use it for advertising profiles, and we do not use it to make automated decisions that have legal or similarly significant effects on you.</p>` },
    { id: "consent", h: "5. Consent and other lawful grounds", html: `
<p>Where we ask for your personal data we rely on your <strong>free, specific, informed, unconditional and unambiguous consent</strong>, given by a clear action such as submitting a form, ticking a box, typing into the chat, or accepting analytics cookies. Each request is accompanied or preceded by a notice that states the data we need and the purpose, how to withdraw consent, and how to complain.</p>
<p>The DPDP Act also allows processing without consent for certain "legitimate uses". We rely on these only where they genuinely apply: where you have voluntarily given us your data for a stated purpose and have not indicated that you do not consent to its use (for example to answer the message you sent us), and where we must comply with a law or a court order.</p>
<p><strong>Withdrawing consent.</strong> You can withdraw consent at any time, as easily as you gave it: use <em>Cookie settings</em> in the footer for analytics, or write to us at the address in Section 14 for everything else. Withdrawal does not affect processing done before it, and we will stop processing and erase the data unless the law requires us to keep it. Where withdrawal makes it impossible to continue a service you asked for, we will tell you the consequence.</p>` },
    { id: "cookies", h: "6. Cookies and similar technologies", html: `
<p>We use a small number of essential browser-storage items to run the site, a few preference items you control, and Google Analytics cookies <strong>only if you accept them</strong>. Analytics is switched off until you choose. The full list, durations and how to change your choice are in our <a href="${cookies}">Cookie Policy</a>.</p>` },
    { id: "sharing", h: "7. Who we share data with", html: `
<p>We do not sell or rent personal data. We share it only with service providers that help us run the website and respond to you, under contracts that require them to protect it and to use it only for our purposes, and with authorities where the law requires:</p>
<ul>
<li><strong>Hosting and delivery:</strong> Vercel Inc., which hosts the website.</li>
<li><strong>Email delivery:</strong> EmailJS, which delivers enquiry and call-booking messages to our inbox.</li>
<li><strong>Analytics (consent only):</strong> Google LLC, through Google Analytics.</li>
<li><strong>AI language processing for the chat assistant:</strong> Groq, Inc., which receives the text of your chat messages to generate replies.</li>
<li><strong>Professional advisers, auditors and insurers</strong>, under confidentiality duties.</li>
<li><strong>Courts, regulators and law-enforcement bodies</strong>, where we are legally required to disclose or to protect rights and safety.</li>
<li>A successor entity, if we merge or restructure, with notice to you where the law requires.</li>
</ul>` },
    { id: "transfers", h: "8. Transfers outside India", html: `
<p>Some of the providers in Section 7 process data on servers outside India, including in the United States. The DPDP Act permits transfers outside India except to countries the Central Government may restrict by notification, and we will not transfer personal data to any restricted country. We choose providers that apply contractual and technical safeguards, and we limit what is sent to what the service needs.</p>` },
    { id: "retention", h: "9. How long we keep data", html: `
<p>We keep personal data only as long as the purpose in Section 4 needs it or the law requires, and then erase it or make it anonymous:</p>
<ul>
<li><strong>Enquiries, call bookings and lead captures:</strong> up to 12 months after our last contact with you, unless a business relationship continues, in which case the records are kept for the duration of that relationship and the period the law requires after it.</li>
<li><strong>Chat logs:</strong> up to 90 days.</li>
<li><strong>Analytics data:</strong> up to 14 months.</li>
<li><strong>Security and access logs:</strong> kept for the period required by law (including at least one year for the logs the DPDP Rules require and 180 days for the logs the CERT-In Directions require), and then deleted.</li>
<li><strong>Records we must keep by law</strong> (for example tax and accounting records): for the statutory period.</li>
</ul>` },
    { id: "security", h: "10. How we protect data", html: `
<p>We take reasonable security safeguards, as the DPDP Act and Rules and the IT Act require. These include encryption in transit (HTTPS), access limited to people who need it, rate limiting and input validation on our forms, separation of secrets from the website, monitoring, and prompt application of security fixes. No system is completely secure, and we cannot guarantee absolute security.</p>
<p><strong>If there is a personal data breach</strong>, we will tell the Data Protection Board of India without delay and send a detailed report within 72 hours (or any longer period the Board allows), tell each affected person without delay in plain language what happened, the likely consequences, what we have done, what they can do, and who to contact, and report cyber incidents to CERT-In within the period the CERT-In Directions require (six hours of noticing the incident).</p>` },
    { id: "rights", h: "11. Your rights", html: `
<p>Under the DPDP Act you have the right to:</p>
<ul>
<li><strong>Access:</strong> obtain a summary of the personal data we process about you, the processing we carry out, and the identities of the other Data Fiduciaries and Data Processors we have shared it with;</li>
<li><strong>Correction and completion:</strong> have inaccurate or incomplete data corrected, completed or updated;</li>
<li><strong>Erasure:</strong> have your data erased when you withdraw consent or it is no longer needed for the purpose, unless the law requires us to keep it;</li>
<li><strong>Grievance redressal:</strong> have a complaint about our handling of your data heard and answered;</li>
<li><strong>Nomination:</strong> nominate another person to exercise these rights for you if you die or become unable to; and</li>
<li><strong>Withdraw consent</strong> at any time (Section 5).</li>
</ul>
<p>To use a right, write to our Grievance Officer (Section 14) from the email address you used with us, and tell us what you want. We may ask for information we reasonably need to confirm it is you. We aim to respond within 30 days and in any case within the maximum period the law allows, which is 90 days. You can use these rights free of charge.</p>
<p>The Act also asks you to comply with applicable laws, not to impersonate anyone, not to hide material information when giving your data, not to file false or frivolous grievances, and to provide only verifiably authentic information when exercising a right to correction or erasure.</p>` },
    { id: "children", h: "12. Children's data", html: `
<p>This website is not directed at children. We do not knowingly process the personal data of anyone under 18, and we do not track or monitor the behaviour of children or target advertising at them. Where the law requires verifiable consent of a parent or lawful guardian (for example for a child, or for a person with a disability who has a lawful guardian) we will obtain it before processing. If you believe a child has given us personal data, contact us and we will delete it.</p>` },
    { id: "ai", h: "13. The chat assistant and AI", html: `
<p>Our chat assistant is an automated tool that uses an AI language model. It gives general information about our products and services and can make mistakes, so check anything important with us. Your messages are sent to our AI provider (Section 7) to produce replies and are logged as described in Sections 3 and 9. Please do not type sensitive personal data into the chat. We do not use the assistant to make decisions that affect your legal rights.</p>` },
    { id: "grievance", h: "14. Grievance Officer and how to contact us", html: `
<p>For questions, to use your rights, to withdraw consent, or to make a complaint, contact our Grievance Officer:</p>
<p><strong>${CO.officer}</strong>, ${CO.role}<br />${CO.name}<br />Email: <a href="mailto:${CO.email}">${CO.email}</a><br />Registered office: ${CO.address}</p>
<p>Please put "Privacy request" in the subject line. We will acknowledge your request promptly and respond within the time given in Section 11. If you are not satisfied with our response, or have not received one within that time, you may complain to the <strong>Data Protection Board of India</strong> once that body's complaint process is in operation under the DPDP Act, after you have first used our grievance process.</p>
<p>You can also reach us through our <a href="${contact}">contact page</a>.</p>` },
    { id: "other", h: "15. Other points", html: `
<ul>
<li><strong>Third-party sites.</strong> Links to other sites (including WhatsApp, LinkedIn, Instagram and X) are covered by those sites' own policies, not this one.</li>
<li><strong>Visitors outside India.</strong> We are based in India and process data under Indian law. If you access the site from another country you understand that your data will be processed in India and in the countries our providers use. You may contact us to exercise any rights you have under your local law and we will consider the request.</li>
<li><strong>Related documents.</strong> Our <a href="${terms}">Terms of Use</a> and <a href="${cookies}">Cookie Policy</a> apply together with this policy. Customer product data is governed by the customer agreement and data processing terms for that product.</li>
</ul>` },
    { id: "changes", h: "16. Changes to this policy", html: `
<p>We will update this policy when our practices or the law change, for example as the DPDP Rules come fully into force. The date and version at the top show the latest revision. If a change affects how we use data you have already given us, we will tell you and, where the law requires, ask for your consent again before applying it.</p>
<p><strong>Version history:</strong> 2.0 (4 December 2026): full rewrite for the DPDP Act and Rules, cookie consent, and AI chat disclosures. 1.0 (21 September 2026): first version.</p>` },
  ],
};
