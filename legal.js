/* Textos legales de la web de producto, en inglés. Titular: EIC CALIBRA, S.L.U. (los mismos datos que www.calibraautomation.com).
   PENDIENTE: datos del Registro Mercantil en el bloque "Website owner" cuando estén disponibles (art. 10 LSSI-CE).
   Si se añade analítica o publicidad a esta web, hay que pedir consentimiento ANTES de cargarla y declararla en /cookies/. */
const APP = 'https://app.calibraautomation.com';
const MAIL = '<a href="mailto:info@calibraautomation.com">info@calibraautomation.com</a>';
const table = (head, rows) => `<div class="tbl"><table>${head ? `<thead><tr>${head.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map(([a, ...r]) => `<tr><th scope="row">${a}</th>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const owner = (first) => [[first, 'EIC CALIBRA, S.L.U.'], ['Trade name', 'Calibra'], ['Tax ID (NIF)', 'B32616872'], ['Address', 'Calle Azafranal 17, 37001 Salamanca, Spain'], ['Email', MAIL]];

module.exports = [
  {
    slug: 'legal-notice', title: 'Legal notice', description: 'Who owns platform.calibraautomation.com, the conditions of use of the website and intellectual property.',
    html: `
<h2>1. Website owner</h2>
<p>In accordance with article 10 of Spanish Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE), these are the details of the owner of this website:</p>
${table(null, [...owner('Owner'), ['Website', 'platform.calibraautomation.com'], ['Activity', 'Consulting, software development and process automation with artificial intelligence, and applied research.']])}
<h2>2. Purpose and scope</h2>
<p>This legal notice governs access to and use of this website. Access is free of charge and implies acceptance of these conditions. The use of the Calibra app is governed by its own <a href="${APP}/legal/terminos">terms of service</a>, and the partner program by the <a href="/partners/terms/">partner program terms</a>.</p>
<p>The owner may change the presentation, configuration and contents of the website, and these conditions, at any time. Changes take effect when they are published.</p>
<h2>3. Conditions of use</h2>
<p>You agree to use the website lawfully and in good faith and, in particular, not to:</p>
<ul>
<li>Use its contents for unlawful purposes or in ways that harm others</li>
<li>Introduce or spread malicious code</li>
<li>Try to access restricted areas, obtain other users' data or bypass security measures</li>
<li>Systematically extract contents for commercial purposes without authorisation</li>
</ul>
<h2>4. Intellectual and industrial property</h2>
<p>The contents of the website (texts, diagrams, code, design, logo and graphic elements) belong to the owner or are used with authorisation, and are protected by law. They may not be reproduced, distributed or transformed without written permission, except for private use. Partial quotation with attribution and a link to the source page is allowed.</p>
<p>Third-party trademarks, trade names and logos shown on the website, such as those in the integrations directory, belong to their respective owners. They are used only to describe what Calibra connects with and do not imply sponsorship or endorsement.</p>
<h2>5. Liability for contents</h2>
<p>The information on this website is provided for general information. It is prepared with care but may become outdated, especially as regards third-party apps. To the extent permitted by law, the owner is not liable for damage arising from its use or for interruptions, errors or omissions.</p>
<h2>6. Links</h2>
<p>This website links to third-party sites. The owner does not control their contents or privacy policies and takes no responsibility for them.</p>
<h2>7. Data protection and cookies</h2>
<p>Personal data is processed as described in the <a href="/privacy/">privacy policy</a>, and cookies as described in the <a href="/cookies/">cookie policy</a>.</p>
<h2>8. Governing law and jurisdiction</h2>
<p>These conditions are governed by Spanish law. Unless the applicable rules establish another jurisdiction, in particular when the user is legally a consumer, any dispute is subject to the courts of the owner's place of business.</p>`,
  },
  {
    slug: 'privacy', title: 'Privacy policy', description: 'How platform.calibraautomation.com processes personal data: controller, purposes, legal bases, recipients, retention and your rights under the GDPR.',
    html: `
<p>This policy covers this website. If you create an account, the app has its own <a href="${APP}/legal/privacidad">privacy policy</a>.</p>
<p>We use personal data to answer your messages and to credit partners who recommend Calibra. We don't sell your data, use it for advertising or use it to train artificial intelligence models.</p>
<h2>1. Data controller</h2>
${table(null, owner('Controller'))}
<h2>2. What data we process and why</h2>
${table(['Activity', 'Data', 'Purpose', 'Legal basis', 'Retention'], [
    ['Contact form', 'Name, work email, company (optional), topic and your message', 'To answer your enquiry', 'Steps taken at your request before entering into a contract (art. 6.1.b GDPR)', '12 months from the last contact if there is no contract'],
    ['Email', 'The data you include in your message', 'To keep up the communication', 'Legitimate interest in answering messages sent to us (art. 6.1.f GDPR)', '12 months from the last contact'],
    ['Partner links', 'Partner code, page you landed on, referring page, campaign parameters and a hashed technical identifier. Only if you arrive through a partner link', 'To know which partner recommended Calibra, pay their commission and prevent fraud', 'Legitimate interest in honouring the partner program (art. 6.1.f GDPR)', '180 days in your browser. If you sign up, for as long as the commission and its accounting obligations require'],
    ['Website delivery', 'IP address and basic technical data of the request', 'To serve the website and keep it secure', 'Legitimate interest (art. 6.1.f GDPR)', 'As set by the hosting provider'],
  ])}
<p>We make no automated decisions with legal effects on you. Please don't send health data or other special categories of data through the form.</p>
<h2>3. Who receives your data</h2>
<p>Only the providers we need to run this website:</p>
<ul>
<li><strong>GitHub, Inc.</strong> (United States): hosting of this website</li>
<li><strong>Web3Forms</strong>: delivery of the contact form to our inbox</li>
<li><strong>Our email provider</strong>: the inbox where we receive your messages</li>
<li><strong>Amazon Web Services EMEA SARL</strong>: servers in Frankfurt (Germany) that record partner link visits and serve the app logos</li>
</ul>
<p>Some of these providers may process data outside the European Economic Area. In that case, the safeguards in Chapter V of the GDPR apply, such as an adequacy decision or the European Commission's standard contractual clauses. We don't disclose data to anyone else unless the law requires it.</p>
<h2>4. Your rights</h2>
<p>You can exercise your rights of access, rectification, erasure, objection, restriction of processing and portability by writing to ${MAIL}. We answer within one month, which can be extended by two more months in complex cases. It is free of charge.</p>
<p>If you believe your data has not been handled properly, you can file a complaint with the Spanish Data Protection Agency (<a href="https://www.aepd.es" rel="noopener">aepd.es</a>).</p>
<h2>5. Security</h2>
<p>The whole website is served over an encrypted connection (HTTPS) and access to the messages we receive is restricted.</p>
<h2>6. Minors</h2>
<p>This website is intended for businesses and professionals. It is not aimed at minors.</p>
<h2>7. Changes</h2>
<p>We may update this policy when the law or our processing changes. The date of the last update appears at the top.</p>`,
  },
  {
    slug: 'cookies', title: 'Cookie policy', description: 'Which cookies platform.calibraautomation.com uses, what they are for, how long they last and how to delete them.',
    html: `
<p>This website uses no analytics or advertising cookies. It only stores what is listed below.</p>
<h2>1. What a cookie is</h2>
<p>A cookie is a small file that a website saves on your device to remember information about your visit. This policy also covers equivalent technologies, such as the browser's local storage.</p>
<h2>2. What this website stores</h2>
${table(['Name', 'Type', 'Purpose', 'Duration'], [
    ['<code>calibra_ref</code>', 'First-party cookie', 'Remembers which partner recommended Calibra. Set only if you arrive through a partner link', '180 days'],
    ['<code>calibra_ref_click</code>', 'First-party cookie', 'Identifies that visit, so the recommendation is counted once. Set only if you arrive through a partner link', '180 days'],
    ['<code>calibra-cookie-notice</code>', 'First-party, local storage', 'Remembers that you closed the cookie notice', 'Until you clear your browser data'],
  ])}
<p>The two partner cookies are shared with the Calibra app (app.calibraautomation.com), which reads them when you sign up. They are not used to follow you on other companies' websites.</p>
<h2>3. Other Calibra websites</h2>
<p><a href="https://www.calibraautomation.com/">www.calibraautomation.com</a> has its own cookie notice and asks for your consent before using analytics or advertising cookies. This website does not read or use them.</p>
<h2>4. How to delete or block cookies</h2>
<p>You can delete or block cookies at any time in your browser's privacy settings. The website keeps working without them. If you block the partner cookies, you can still type your partner's code when you sign up.</p>
<h2>5. Changes</h2>
<p>We will update this policy whenever cookies are added or removed. If we ever add analytics or advertising cookies, we will ask for your consent first.</p>`,
  },
];
