import { v2Href } from "./v2-nav-data";
import { CO, type LegalDoc } from "./v2-legal-types";

const privacy = v2Href("/privacy");

const row = (n: string, p: string, w: string, d: string, t: string) => `<tr><td><code>${n}</code></td><td>${p}</td><td>${w}</td><td>${d}</td><td>${t}</td></tr>`;
const table = (rows: string) => `<div class="v2-lg-tw"><table><thead><tr><th>Name</th><th>Set by</th><th>Purpose</th><th>Lasts</th><th>Type</th></tr></thead><tbody>${rows}</tbody></table></div>`;

export const COOKIES: LegalDoc = {
  slug: "cookies",
  title: "Cookie Policy",
  kicker: "Legal",
  desc: "The cookies and browser storage this website uses, why, and how to change your choice at any time.",
  updated: "4 December 2026",
  effective: "4 December 2026",
  version: "1.0",
  sections: [
    { id: "what", h: "1. What this policy is", html: `
<p>This Cookie Policy explains how ${CO.name} uses cookies and similar browser-storage technologies on this website, and how you can control them. It is part of our <a href="${privacy}">Privacy Policy</a>. <strong>Cookies</strong> are small text files a site saves on your device. We also use <strong>local storage and session storage</strong>, which work in a similar way and are covered by this policy too.</p>` },
    { id: "choice", h: "2. Your choice", html: `
<p>When you first visit, we show a banner with two equal choices: <strong>Accept analytics</strong> or <strong>Reject</strong>. Only essential items are used until you choose, and analytics stays off unless you accept. You can change your mind at any time with <strong>Cookie settings</strong> in the footer, and withdrawing is as easy as accepting. We keep a record of your choice, in your browser, so we do not ask you on every page. We ask again if the cookies we use change materially, and at least once a year.</p>
<p><button type="button" class="v2-lg-btn" data-cookie-settings>Open cookie settings</button></p>` },
    { id: "categories", h: "3. What we use", html: `
<h3>Strictly necessary (always on)</h3>
<p>These make the site work or remember your cookie choice. They do not need consent, and they do not track you across sites.</p>
${table(
  row("sfl-consent", "This site", "Remembers your cookie choice", "Until you clear it, or 12 months", "Local storage") +
  row("sfl_chat_session_id", "This site", "Keeps your chat conversation together", "Until you close the tab", "Session storage") +
  row("sfl_popup_shown", "This site", "Stops the same prompt appearing repeatedly in one visit", "Until you close the tab", "Session storage")
)}
<h3>Preferences (you control them)</h3>
<p>These remember choices you make. They are not used for tracking.</p>
${table(
  row("sfl-theme", "This site", "Remembers light or dark display", "Until you clear it", "Local storage") +
  row("sfl-theme-hint-seen", "This site", "Remembers that you have seen the theme hint", "Until you clear it", "Local storage") +
  row("sfl_lead_captured", "This site", "Remembers that you have already sent your details, so we do not ask again", "Until you clear it", "Local storage") +
  row("sfl_library_read", "This site", "Remembers which use cases you have opened", "Until you clear it", "Local storage")
)}
<h3>Analytics (only if you accept)</h3>
<p>These help us count visits and see which pages are useful, in aggregate. They are set by Google Analytics and load only after you accept.</p>
${table(
  row("_ga", "Google Analytics", "Distinguishes visitors to give usage statistics", "Up to 2 years", "Cookie") +
  row("_ga_&lt;ID&gt;", "Google Analytics", "Keeps session state for the measurement property", "Up to 2 years", "Cookie")
)}
<p>Google acts as our service provider for analytics and may process this data on servers outside India. See Section 7 of the <a href="${privacy}">Privacy Policy</a>.</p>` },
    { id: "not-used", h: "4. What we do not do", html: `
<ul>
<li>We do not use advertising or retargeting cookies, and we do not sell data collected by cookies.</li>
<li>We do not set cookies to track children, and we do not run behavioural advertising.</li>
<li>We do not make your access to the site depend on accepting analytics.</li>
</ul>` },
    { id: "manage", h: "5. Controlling cookies in other ways", html: `
<ul>
<li><strong>Browser settings.</strong> You can block or delete cookies and site storage in your browser settings. If you block essential items, parts of the site, such as chat and your saved choices, may not work.</li>
<li><strong>Google Analytics opt-out.</strong> Google offers a browser add-on that prevents its analytics from receiving your data.</li>
<li><strong>Global Privacy Control.</strong> We treat a Global Privacy Control signal as a rejection of analytics.</li>
</ul>` },
    { id: "law", h: "6. Legal basis", html: `
<p>Under the Digital Personal Data Protection Act, 2023, we ask for your consent before setting analytics cookies that process personal data, through a clear affirmative action. Essential items are used to provide the service you asked for. You can withdraw consent at any time as described in Section 2.</p>` },
    { id: "contact", h: "7. Questions", html: `
<p>Write to <a href="mailto:${CO.email}">${CO.email}</a>, marked "Cookies".</p>
<p><strong>Version history:</strong> 1.0 (4 December 2026): first Cookie Policy with consent banner.</p>` },
  ],
};
