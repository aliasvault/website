import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-sqlite'
import { EXPERIMENTAL_TableFeature, convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'

/**
 * One-time content migration: moves the Terms and Conditions, Privacy Policy, Legal Notice and Account Deletion pages
 * from code and the message files into the Payload `pages` collection. The terms also get an unpublished draft with
 * the bulk signup rules, to publish from the admin once they have been announced.
 */

interface PageText {
  title: string
  body: string
}

interface SeedPage {
  slug: string
  lastUpdated?: string
  en: PageText
  nl?: PageText
}

const TERMS: SeedPage = {
  slug: 'terms-and-conditions',
  lastUpdated: '2026-10-02T12:00:00.000Z',
  en: { title: 'Terms and Conditions', body: `## Introduction

By using AliasVault, you agree to the following terms.

AliasVault is an open-source password manager with built-in email aliases that helps protect your privacy by creating a unique digital identity for every website you use.

## 1. Definitions

For the purposes of these Terms and Conditions, the following definitions apply:

- **AliasVault**, **we**, **us**, or **our** refers to AliasVault, which is owned and operated by XIVISOFT, a sole proprietorship registered with the Netherlands Chamber of Commerce (KVK) under number 51592193. Where these Terms refer to AliasVault as a party to these Terms, or to its rights, obligations, or liability, this means XIVISOFT.
- **Cloud Service** means the hosted version of AliasVault operated and managed by AliasVault.
- **Self-hosted Instance** means an installation of the AliasVault software that is deployed, operated, and maintained by the User or a third party, and not by AliasVault.
- **Account** means a user account used to access the AliasVault Cloud Service.
- **Vault** means the encrypted storage containing a User's passwords, email aliases, passkeys, notes, and other data managed through AliasVault.
- **Email Alias** means an email address created or managed through AliasVault that can be used to receive email without using the User's primary email address.
- **Services** means the AliasVault Cloud Service, website, applications, and any related features or functionality provided by AliasVault.
- **User**, **you**, or **your** means any individual or entity accessing or using the Services.
- **Terms** means these Terms and Conditions, as amended from time to time.

These Terms apply to the Services provided and operated by AliasVault. They do not govern the operation of a Self-hosted Instance, except where expressly stated. Users operating a Self-hosted Instance are responsible for the deployment, operation, security, maintenance, and compliance of their own installation.

## 2. Account Eligibility

To use the AliasVault Cloud Service, you must:

- Be at least 16 years of age, or the minimum age required to enter into a legally binding agreement in your jurisdiction, whichever is higher.
- Have the legal capacity and authority to accept these Terms.
- If you are using the Services on behalf of a company or other legal entity, represent and warrant that you have the authority to bind that entity to these Terms. In such cases, references to "you" and "your" refer to both you and the entity you represent.

By creating an Account or using the Services, you confirm that you meet these eligibility requirements.

## 3. Account Responsibilities

If you create an Account for the AliasVault Cloud Service, you are responsible for maintaining the security of your Account and for all activities that occur under it.

You agree to:

- Keep your Account credentials (username and master password) confidential and take reasonable measures to protect them from unauthorized access.
- Notify AliasVault promptly at [support@aliasvault.com](mailto:support@aliasvault.com) if you become aware of any unauthorized use of your Account or any other security incident affecting your Account.
- Ensure that your use of Email Aliases complies with the terms of service of the websites and platforms where you use them.
- Not use multiple Accounts to circumvent usage limits, including by distributing usage across multiple Accounts to exceed limits that would otherwise apply to you.
- Not sell, rent, lease, transfer, or otherwise provide your Account to another person or entity.

### Self-hosted Instances

If you use a Self-hosted Instance, you are responsible for deploying, configuring, securing, maintaining, backing up, and updating that instance.

AliasVault is not responsible for data loss, unauthorized access, downtime, misconfiguration, email delivery issues, server security, backups, or legal compliance arising from the operation of a Self-hosted Instance that is not operated by AliasVault.

This does not limit any rights you may have under applicable open-source licenses or consumer protection laws.

## 4. Third-Party Services

Certain features of the Services may depend on or integrate with third-party services, such as app stores, web browsers, payment processors, or other external platforms and services.

These third-party services operate independently from AliasVault and may have their own terms and privacy policies that explain how they provide and manage their services.

AliasVault cannot guarantee the availability, security, or continued operation of third-party services and is not responsible for their acts, omissions, policies, or other matters outside AliasVault's reasonable control.

## 5. Acceptable Use

You agree to use the Services responsibly and in accordance with all applicable laws and regulations.

You will not use the Services to:

- Commit fraud, financial scams, phishing, identity theft, or impersonate another person or organization.
- Send spam, unsolicited commercial communications, or distribute malware or other harmful content.
- Create or use Email Aliases for illegal, abusive, or malicious purposes.
- Store or distribute unlawful content through the Services.
- Attempt to gain unauthorized access to AliasVault, other Accounts, or related systems.
- Attack, disrupt, or interfere with the availability, security, or normal operation of the Services, including through denial-of-service attacks or other malicious activity.
- Use automated tools, bots, scripts, or scraping techniques to create Accounts, collect information, or interact with the Services in a manner not expressly permitted by AliasVault.
- Circumvent or attempt to circumvent any Account, usage, rate, security, or service limitations implemented by AliasVault.
- Abuse or intentionally overload AliasVault's support channels or personnel.

These Terms do not limit your rights under the open-source license applicable to the AliasVault software.

We reserve the right to investigate suspected violations of these Terms and to suspend or terminate Accounts where reasonably necessary to protect AliasVault, its users, or third parties.

## 6. Fair Use Policy

To prevent abuse and ensure quality service for all users, we apply a fair use policy to Accounts using the AliasVault Cloud Service. Reasonable limits may apply to Accounts, including but not limited to the number of Email Aliases, storage, API usage, and other service resources.

To protect the Services, we may monitor usage and activity patterns that may indicate automation, abuse, misuse, attempts to circumvent usage limits, or excessive consumption of service resources.

This monitoring is limited to service metadata, such as the number of Email Aliases, request rates, and email volume. It never involves the contents of your Vault, which is end-to-end encrypted and cannot be read by AliasVault. More information about the data we process is available in our [Privacy Policy](/privacy-policy).

The features and limits included with each service plan are described on the AliasVault [pricing page](/pricing) or within the Services, where applicable.

We may introduce, modify, or remove reasonable limits to maintain the stability, security, availability, and fair use of the Services.

## 7. Account Restrictions and Termination

AliasVault may temporarily restrict or suspend an Account where we reasonably suspect misuse, abuse, or a violation of these Terms. AliasVault may terminate an Account where a violation is sufficiently serious or where reasonably necessary to protect the Services, other users, or third parties.

Such actions may be taken in circumstances including, but not limited to:

- Reports from external parties (such as websites, platforms, service providers, or authorities) regarding abusive use of Email Aliases.
- Email Aliases being used in phishing attempts, scams, spam campaigns, or other malicious activities.
- Activity patterns that significantly exceed normal usage and trigger abuse-prevention systems.
- Attempts to circumvent fair-use limits or Account restrictions.
- Any other violation of these Terms.

Restrictions may include temporary limitations on Email Alias creation, incoming email delivery, or other Account functionality while a review is conducted.

If an Account is restricted as a result of automated checks, you may contact support and provide additional information regarding your use of the Services. AliasVault may remove the restriction if, after review, the activity is determined to be legitimate and consistent with these Terms.

### Requests from Authorities and Third Parties

Because Vault data is end-to-end encrypted, AliasVault cannot access, decrypt, or disclose the contents of your Vault, including in response to requests from authorities or other third parties. AliasVault will only disclose the limited non-encrypted information it holds, such as Account and Email Alias metadata, where it is required to do so by applicable law.

### Inactive Accounts

To protect user privacy, reduce the retention of unused data, and maintain the security and reliability of the Services, AliasVault may delete Free Accounts that have remained inactive for a continuous period of twelve (12) months.

For the purposes of this section, Account activity means an authenticated, user-initiated action through the AliasVault web application, mobile application, browser extension, or another supported AliasVault client. Such actions may include:

- signing in to or unlocking the Account;
- viewing, creating, editing, deleting, importing, or exporting a Vault item;
- using the Services to autofill or save account information;
- creating, modifying, disabling, or using an Email Alias;
- opening or managing an email within the Services; or
- performing another authenticated action that demonstrates continued use of the Account.

The passive receipt of an email, automatic background synchronization, the existence of stored data, or the continued operation of an existing Email Alias does not by itself constitute Account activity.

## 8. Cancellation by User

You may delete your Account at any time.

Details about how to delete your Account and what happens to your data are available on our [Account Deletion Request](/account-deletion) page.

Deleting your Account is permanent. Once your Account has been deleted, you will no longer have access to the Services, and your Account, Vault, Email Aliases, and other associated data cannot be recovered.

## 9. Password Recovery

AliasVault uses end-to-end encryption to protect your data. We do not have access to your master password, encryption keys, or the contents of your Vault.

As a result, AliasVault cannot recover or reset your master password or access your encrypted data on your behalf. If you lose your username or master password, you may permanently lose access to your Account and everything stored in it.

As set out in Section 3, you are responsible for securely storing your username and master password.

## 10. Security and Encryption

AliasVault uses security measures designed to protect the Services and your data, including end-to-end encryption for Vault data.

In addition to protecting your Account credentials as set out in Section 3, you are responsible for the security of the devices you use to access the Services.

No security system can guarantee complete protection against all threats. You should keep your devices and software up to date and follow reasonable security practices when using the Services.

## 11. Electronic Communications

Official communications from AliasVault relating to the Services, your Account, or these Terms will be provided electronically through the Services or, where you have contacted us by email, by email.

## 12. Intellectual Property

### Open-Source Software

AliasVault software that is expressly made available under the [GNU Affero General Public License v3.0 (AGPL-3.0)](https://github.com/aliasvault/aliasvault/blob/main/LICENSE.md) is licensed in accordance with the terms of that license. Your rights to use, copy, modify, and distribute such software are governed by the AGPL-3.0 and are not restricted by these Terms.

The AGPL-3.0 applies only to software and other materials that are expressly made available under that license.

### AliasVault Intellectual Property

Except for software or other materials expressly made available under the AGPL-3.0 or another license, AliasVault and its licensors retain all rights, title, and interest in intellectual property owned or licensed by them, including the AliasVault trademarks and brand assets.

This includes, as applicable, the AliasVault name, trademarks, logos, icons, branding, website content, documentation, articles, text, graphics, illustrations, photographs, videos, social-media content and assets, marketing and promotional materials, and other content or materials provided by AliasVault.

The inclusion of such materials in the AliasVault software, a source-code repository, documentation, website, application, or other publicly accessible location does not, by itself, mean that those materials are licensed under the AGPL-3.0.

Except as expressly permitted by AliasVault, under an applicable license, or by applicable law, you may not reproduce, modify, distribute, sell, license, or use AliasVault's protected content or brand assets.

### Trademarks

The AliasVault name, logos, and other distinctive brand identifiers may be protected by trademark and other applicable laws.

The AGPL-3.0 does not grant permission to use AliasVault trademarks or branding.

Use of AliasVault trademarks and brand identifiers is subject to the AliasVault [Trademark Policy](https://github.com/aliasvault/aliasvault/blob/main/TRADEMARKS.md) and applicable law.

Nothing in these Terms grants you the right to represent or imply that AliasVault sponsors, endorses, certifies, approves, or is affiliated with you or your product, service, project, or organization without prior authorization.

### Hosted Services

Subject to these Terms, AliasVault grants you a limited, non-exclusive, non-transferable, and revocable license to access and use the hosted Services for their intended purpose.

This license applies only to your use of the hosted Services and is separate from any rights granted under the AGPL-3.0 or another open-source license.

Termination or suspension of your access to the hosted Services does not, by itself, modify rights you may have under an applicable open-source license.

## 13. Service Limitations

The Services are provided on an "as is" and "as available" basis.

The Services are currently in beta and under active development. They may contain bugs, errors, or other limitations, and features or functionality may change without notice. AliasVault may modify, add, remove, or restrict beta features where necessary to improve the Services, protect users, prevent abuse, or maintain service reliability.

You should not rely on the Services as your sole method of storing or accessing critical information without maintaining your own backups or exports.

While the Services are designed to enhance your privacy and security, no system is completely foolproof, and you use the Services at your own risk.

Users may choose to create or use Email Aliases with public email domains. Public email domains operate differently from AliasVault's private email domains. Email received through public email domains may be publicly accessible and does not provide the same privacy protections as email received through AliasVault's private email domains. Public email domains should not be used for sensitive or confidential communications. More information about the differences between private and public email domains is available in our [Private vs Public Email Domains documentation](https://docs.aliasvault.com/installation/docs/private-vs-public-email/).

While AliasVault strives to provide reliable and secure Services, we do not guarantee that the Services will always be available, uninterrupted, error-free, or meet your expectations. We also do not guarantee protection against all possible threats or that every issue or bug will be identified or corrected. Users should always exercise caution and follow security best practices.

## 14. Limitation of Liability

To the fullest extent permitted by applicable law, AliasVault and its owners and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, revenue, business opportunities, goodwill, data, or other intangible losses arising out of or relating to your use of, or inability to use, the Services.

To the fullest extent permitted by applicable law, AliasVault's total liability for any claim arising out of or relating to the Services or these Terms shall not exceed the total amount you paid to AliasVault for the Services during the twelve (12) months immediately preceding the event giving rise to the claim.

Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by applicable law.

## 15. Changes to These Terms

AliasVault may update these Terms from time to time. Any changes will be posted on this page along with an updated revision date.

If we make material changes, we will provide reasonable notice through the Services before the changes take effect, unless immediate or earlier changes are required by law or reasonably necessary to address security, legal, or operational issues.

Minor changes, including corrections, clarifications, or administrative updates that do not materially affect your rights or obligations, may take effect immediately.

Your continued use of the Services after the updated Terms take effect will be subject to the updated Terms. If you do not agree to the changes, you must stop using the Services and, if applicable, delete your Account.

## 16. Governing Law and Jurisdiction

These Terms are governed by the laws of the Netherlands, excluding its conflict of law rules.

Any dispute arising out of or relating to these Terms or the Services shall be submitted to the competent courts of the Netherlands, unless applicable law provides otherwise.

Nothing in these Terms limits any mandatory consumer rights or protections that apply under applicable law.

## 17. Maintenance Window

AliasVault reserves a weekly maintenance window for its cloud infrastructure every Sunday from 05:00 to 07:00 UTC. This window may be used for activities such as operating system updates, security updates, infrastructure maintenance, or server upgrades.

Most maintenance is performed without downtime, but temporary interruptions or reduced service availability may occur.

When maintenance is expected to have a noticeable impact on the availability of the Services, we will make reasonable efforts to announce it in advance through the official AliasVault [status page](https://status.aliasvault.com) and, where appropriate, a notice on the AliasVault website.

Application updates are deployed continuously and are designed to minimize disruption. Emergency maintenance may be performed at any time without prior notice when necessary to protect the security, stability, or availability of the Services.

## 18. Severability and No Waiver

If any provision of these Terms is found to be invalid, illegal, or unenforceable, the remaining provisions will continue in full force and effect.

If we do not enforce a provision of these Terms right away, this does not mean we give up our right to enforce it later.

## 19. Force Majeure

AliasVault is not liable for any failure or delay in performing its obligations under these Terms where that failure or delay is caused by circumstances beyond its reasonable control. These include natural disasters, epidemics, war, terrorism, civil unrest, government actions, power or internet outages, failures of hosting, network, or other third-party providers, and cyberattacks that could not reasonably have been prevented.

AliasVault's affected obligations are suspended for as long as such circumstances continue. AliasVault will make reasonable efforts to limit their impact and to restore the Services as soon as reasonably possible.

## 20. Assignment

AliasVault may transfer these Terms, including its rights and obligations under them, to a successor entity, for example in connection with a change of legal form, merger, acquisition, or transfer of the business. Such a transfer will not reduce your rights under these Terms. If you do not agree with a transfer, you may stop using the Services and delete your Account at any time.

You may not transfer your rights or obligations under these Terms without AliasVault's prior written consent.

## 21. Entire Agreement

These Terms, the [Privacy Policy](/privacy-policy), and any other policies or documents referenced in these Terms (including the Trademark Policy and the plan features and limits described on the pricing page) constitute the entire agreement between you and AliasVault regarding your use of the Services and supersede any prior agreements, understandings, or communications relating to the Services.

## Contact Us

If you have any questions or concerns about these Terms, please contact us at: [support@aliasvault.com](mailto:support@aliasvault.com) or visit our [Contact page](/contact).
` },
}

const PRIVACY: SeedPage = {
  slug: 'privacy-policy',
  lastUpdated: '2025-02-26T12:00:00.000Z',
  en: { title: 'Privacy Policy', body: `## Introduction

Welcome to AliasVault, an open-source password and email alias manager designed to help you securely manage your online accounts and email aliases. Your privacy and security are our top priorities.

## Data Collection

We only require your username for authentication purposes. Your username can be a self-chosen name or your email address. We do not collect or store any additional personal data.

## End-to-End Encryption

All data stored within your vault, including all received emails, is end-to-end encrypted using your own master password. This ensures that only you can access and decrypt your data. Please note that if you lose your master password, we cannot help you retrieve your vault contents.

## Email Aliases

When you create email aliases on our official cloud service located at app.aliasvault.com, only the alias name is stored on our servers for handling purposes. All incoming emails are encrypted before being saved, ensuring that no one but you can read their contents.

## Service Options

AliasVault is available as both a cloud service and a self-hosted solution. Our cloud offering is hosted on our own servers in Germany, Finland, the Netherlands, and France, within the EU. Geographically separated to cover single points of failure, and fully compliant with GDPR. If you prefer complete control over your data, you can choose to self-host AliasVault on your own server.

## Cookies and Tracking

We may use cookies to enhance your user experience, but no personally identifiable information is collected. We do not use any third-party services to track your usage or collect data. For analytics purposes, we use a self-hosted instance of Plausible.io, which is a privacy-friendly analytics tool that does not track users across websites. All data collected by Plausible is anonymized and cannot be used to identify individual users, additionally all data is stored on our own servers.

## Data Deletion

You have full control over your data and can delete your account at any time through the official AliasVault hosted client at app.aliasvault.com. Upon account deletion, all associated data, including stored emails, will be permanently removed from our servers. Any email aliases you have created will be anonymized and orphaned, which means they will no longer work and no one else will be able to use them in the future. If you prefer to have your data removed by our team, you can submit a deletion request via email to our support team. For detailed instructions and what happens to your data, see our [Account Deletion](/account-deletion) page.

## Changes to This Privacy Policy

We may update this Privacy Policy from time to time. Any changes will be posted on this page along with an updated revision date. We encourage you to review this policy periodically.

## Contact Us

If you have any questions or concerns about this Privacy Policy, please contact us at: [support@aliasvault.com](mailto:support@aliasvault.com) or visit our [Contact page](/contact).
` },
}

const LEGAL_NOTICE: SeedPage = {
  slug: 'legal-notice',
  en: { title: 'Legal Notice', body: `## Website Operator

AliasVault is a product and registered trade name of XIVISOFT, owned by [Leendert de Borst](https://github.com/lanedirt).

## Business Registration

| Registered trade name | AliasVault |
| Legal form | Sole proprietorship (eenmanszaak) |
| KVK (Chamber of Commerce) | 51592193 |
| Based in | The Hague, the Netherlands |

## Trademarks

AliasVault™ and the AliasVault logo are trademarks of XIVISOFT. Trademark registration is pending.

The AliasVault source code is available under its [open-source license](https://github.com/aliasvault/aliasvault/blob/main/LICENSE.md), but that license does not cover the AliasVault name or logo. You're welcome to mention and link to AliasVault, for example in articles, reviews or comparisons. Please don't use the name or logo for forks, derivative products or services in a way that suggests they are official or endorsed by us.

## Hosting & Data Protection

Our cloud service runs on our own dedicated servers, managed by us, exclusively within the EU. All user data is end-to-end encrypted, and we are fully compliant with the European GDPR. For details about our infrastructure, see our [Security](/security) page.

## Contact

Email: [support@aliasvault.com](mailto:support@aliasvault.com)
Phone: +31 85 1249531 (no support via phone)

## Responsible for Content

Leendert de Borst
The Hague, the Netherlands
Full postal address available upon request

## Dispute Resolution

We believe in open communication and resolving issues directly. If you have any concerns, please reach out to us first; we're happy to help.

## Content Responsibility

We take responsibility for our own content on this website. As AliasVault is a platform where users store their own encrypted data, we cannot access or monitor user-stored content. If you notice any issues with our website content, please let us know.

## External Links

Our website includes links to external resources that we find helpful. While we review these links when adding them, we don't control their content and can't be responsible for external websites. If you find a broken or problematic link, please let us know so we can review it.
` },
  nl: { title: 'Colofon', body: `## Websitebeheerder

AliasVault is een product en geregistreerde handelsnaam van XIVISOFT, een onderneming van [Leendert de Borst](https://github.com/lanedirt).

## Bedrijfsregistratie

| Geregistreerde handelsnaam | AliasVault |
| Rechtsvorm | Eenmanszaak |
| KvK (Kamer van Koophandel) | 51592193 |
| Gevestigd in | Den Haag, Nederland |

## Handelsmerken

AliasVault™ en het AliasVault-logo zijn handelsmerken van XIVISOFT. De registratie van het handelsmerk is in behandeling.

De broncode van AliasVault is beschikbaar onder een [open-sourcelicentie](https://github.com/aliasvault/aliasvault/blob/main/LICENSE.md), maar die licentie geldt niet voor de naam en het logo van AliasVault. Je mag AliasVault gerust noemen en ernaar linken, bijvoorbeeld in artikelen, reviews of vergelijkingen. Gebruik de naam of het logo niet voor forks, afgeleide producten of diensten op een manier die suggereert dat ze officieel zijn of door ons worden onderschreven.

## Hosting en gegevensbescherming

Onze clouddienst draait op onze eigen dedicated servers onder ons eigen beheer, uitsluitend binnen de EU. Alle gebruikersdata is end-to-end versleuteld en we voldoen volledig aan de Europese AVG (GDPR). Zie onze pagina [Beveiliging](/security) voor meer informatie over onze infrastructuur.

## Contact

E-mail: [support@aliasvault.com](mailto:support@aliasvault.com)
Telefoon: +31 85 1249531 (geen telefonische ondersteuning)

## Verantwoordelijk voor de inhoud

Leendert de Borst
Den Haag, Nederland
Volledig postadres op aanvraag beschikbaar

## Geschillen

We geloven in open communicatie en lossen problemen het liefst rechtstreeks op. Heb je een klacht of zorg, neem dan eerst contact met ons op; we helpen je graag.

## Aansprakelijkheid voor inhoud

We zijn verantwoordelijk voor onze eigen inhoud op deze website. Omdat gebruikers op AliasVault hun eigen versleutelde gegevens opslaan, kunnen we die gegevens niet inzien of controleren. Zie je een fout of probleem in de inhoud van onze website? Laat het ons weten.

## Externe links

Onze website bevat links naar externe bronnen die we nuttig vinden. We controleren deze links wanneer we ze toevoegen, maar we hebben geen invloed op de inhoud ervan en zijn niet verantwoordelijk voor externe websites. Kom je een kapotte of problematische link tegen? Laat het ons weten, dan bekijken we hem.
` },
}

const ACCOUNT_DELETION: SeedPage = {
  slug: 'account-deletion',
  en: { title: 'Account Deletion Request', body: `## How to request deletion

You can delete your account by:

- **Option 1: Using the in-app setting:** In the AliasVault web app or mobile app, go to Settings → Security → Delete Account.
- **Option 2: Emailing us:** Send an email to [support@aliasvault.com](mailto:support@aliasvault.com) with your username and a request for account deletion. To confirm that you own the account, we may need to ask you several verification questions.

Any account deleted is permanent and cannot be recovered. All your encrypted data, including backups, is deleted.

## What data is deleted

- Account profile info
- Stored content
- User-generated data
- Identifiers linked to the account
- All encrypted data including backups

## What data may be retained

- Fraud prevention logs
- Offsite backup data (for up to 30 days; see retention period below)

## Retention period

Offsite backup data is automatically erased within 30 days.

## Processing time

Requests are processed within 7 days.

## Developer info

This page applies to the app AliasVault by AliasVault.

## Why we provide this page

Certain app stores (such as Google Play) require apps to clearly explain how users can delete their account and what happens to their data. This page helps you understand your options and our data practices.

For more information about how we handle your data, see our [Privacy Policy](/privacy-policy).
` },
  nl: { title: 'Verzoek tot accountverwijdering', body: `## Hoe vraag je verwijdering aan

Je kunt je account verwijderen door:

- **Optie 1: via de instellingen in de app:** Ga in de AliasVault webapp of mobiele app naar Instellingen → Beveiliging → Account verwijderen.
- **Optie 2: per e-mail:** Stuur een e-mail naar [support@aliasvault.com](mailto:support@aliasvault.com) met je gebruikersnaam en een verzoek tot accountverwijdering. Om te bevestigen dat het account van jou is, moeten we je mogelijk enkele verificatievragen stellen.

Een verwijderd account is permanent en kan niet worden hersteld. Al je versleutelde gegevens, inclusief back-ups, worden verwijderd.

## Welke gegevens worden verwijderd

- Accountprofielgegevens
- Opgeslagen inhoud
- Door gebruikers gegenereerde gegevens
- Aan het account gekoppelde identificatoren
- Alle versleutelde gegevens inclusief back-ups

## Welke gegevens kunnen worden bewaard

- Logs voor fraudepreventie
- Offsite back-upgegevens (tot 30 dagen; zie bewaartermijn hieronder)

## Bewaartermijn

Offsite back-upgegevens worden automatisch binnen 30 dagen gewist.

## Verwerkingstijd

Verzoeken worden binnen 7 dagen verwerkt.

## Ontwikkelaarsinformatie

Deze pagina is van toepassing op de app AliasVault van AliasVault.

## Waarom we deze pagina bieden

Bepaalde app stores (zoals Google Play) vereisen dat apps duidelijk uitleggen hoe gebruikers hun account kunnen verwijderen en wat er met hun gegevens gebeurt. Deze pagina helpt je je opties en ons gegevensbeleid te begrijpen.

Voor meer informatie over hoe we met je gegevens omgaan, zie ons [Privacybeleid](/privacy-policy).
` },
}

const PAGES = [TERMS, PRIVACY, LEGAL_NOTICE, ACCOUNT_DELETION]

/** Changes to the published terms that make up the draft, as [old text, new text]. */
const TERMS_DRAFT_EDITS: [string, string][] = [
  [
    '- Create or use Email Aliases for illegal, abusive, or malicious purposes.\n',
    '- Create or use Email Aliases for illegal, abusive, or malicious purposes.\n- Use Email Aliases to create accounts on other websites or platforms in bulk, whether manually or by automated means, such as to run bot or fake accounts, to abuse referral, voting, or promotional programs, to return to a website or platform after being banned from it, or to get around its free usage limits where its terms do not allow this.\n',
  ],
  [
    '- Use automated tools, bots, scripts, or scraping techniques to create Accounts,',
    '- Create Accounts in bulk, or use automated tools, bots, scripts, or scraping techniques to create Accounts,',
  ],
  [
    '- Abuse or intentionally overload AliasVault\'s support channels or personnel.\n\n',
    '- Abuse or intentionally overload AliasVault\'s support channels or personnel.\n\nUsing Email Aliases to create more than one account on the same website or platform is allowed, as long as that website or platform permits it.\n\n',
  ],
]

const TERMS_DRAFT_LAST_UPDATED = '2026-12-23T12:00:00.000Z'

/** Stands in for a newline inside a paragraph, which the Markdown import would otherwise turn into a space. */
const LINE_BREAK = '\u2028'

/** Marks the single newlines inside paragraphs (not lists, tables or headings), so they can become line breaks. */
function markLineBreaks(markdown: string): string {
  return markdown
    .split('\n\n')
    .map((block) => (/^(#|- |\d+\. |\|)/m.test(block) ? block : block.replace(/(?<=\S)\n(?=\S)/g, LINE_BREAK)))
    .join('\n\n')
}

/** Splits text nodes at the marker into text and linebreak nodes. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function applyLineBreaks(node: any): void {
  if (!Array.isArray(node?.children)) return
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  node.children = node.children.flatMap((child: any) => {
    if (child.type !== 'text' || !child.text.includes(LINE_BREAK)) {
      applyLineBreaks(child)
      return [child]
    }
    return child.text.split(LINE_BREAK).flatMap((text: string, i: number) => [...(i ? [{ type: 'linebreak', version: 1 }] : []), { ...child, text }])
  })
}

/** Trims the spaces the Markdown import keeps around table cell text (`| text |`). */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function trimTableCells(node: any): void {
  if (node?.type === 'tablecell') {
    for (const paragraph of node.children ?? []) {
      const texts = (paragraph.children ?? []).filter((c: { type: string }) => c.type === 'text')
      if (texts.length) {
        texts[0].text = texts[0].text.trimStart()
        texts[texts.length - 1].text = texts[texts.length - 1].text.trimEnd()
      }
    }
    return
  }
  for (const child of node?.children ?? []) trimTableCells(child)
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  // Same features as the Pages content field.
  const editorConfig = await editorConfigFactory.fromFeatures({
    config: payload.config,
    features: ({ defaultFeatures }) => [...defaultFeatures, EXPERIMENTAL_TableFeature()],
  })
  const toLexical = (markdown: string) => {
    const state = convertMarkdownToLexical({ editorConfig, markdown: markLineBreaks(markdown) })
    applyLineBreaks(state.root)
    trimTableCells(state.root)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return state as any
  }

  for (const page of PAGES) {
    const existing = await payload.count({ collection: 'pages', where: { slug: { equals: page.slug } }, req })
    if (existing.totalDocs > 0) {
      payload.logger.info(`pages_seed: ${page.slug} already exists, skipping`)
      continue
    }

    const doc = await payload.create({
      collection: 'pages',
      locale: 'en',
      data: { title: page.en.title, slug: page.slug, lastUpdated: page.lastUpdated, content: toLexical(page.en.body), _status: 'published' },
      req,
    })

    if (page.nl) {
      await payload.update({
        collection: 'pages',
        id: doc.id,
        locale: 'nl',
        data: { title: page.nl.title, content: toLexical(page.nl.body), _status: 'published' },
        req,
      })
    }

    if (page === TERMS) {
      let draft = TERMS.en.body
      for (const [from, to] of TERMS_DRAFT_EDITS) {
        if (!draft.includes(from)) throw new Error(`pages_seed: terms draft edit not found: ${from}`)
        draft = draft.replace(from, to)
      }
      await payload.update({
        collection: 'pages',
        id: doc.id,
        locale: 'en',
        draft: true,
        data: { lastUpdated: TERMS_DRAFT_LAST_UPDATED, content: toLexical(draft), _status: 'draft' },
        req,
      })
    }
  }
  payload.logger.info('pages_seed: done')
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  await payload.delete({ collection: 'pages', where: { slug: { in: PAGES.map((p) => p.slug) } }, req })
}
