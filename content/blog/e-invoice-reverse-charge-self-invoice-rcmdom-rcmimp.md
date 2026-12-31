---
title: "E-Invoicing for Reverse-Charge Self-Invoices: What Starts on 1 January 2027"
description: "From 1 January 2027, e-invoicing taxpayers must also generate an IRN for RCM self-invoices from unregistered suppliers and for imports of services. Who it covers, what it does not, and how to prepare."
date: "2026-12-31"
author: "SystemFriendly Labs"
tags: ["GST", "Compliance"]
image: "/blog/e-invoice-reverse-charge-self-invoice-rcmdom-rcmimp.svg"
imageAlt: "A self-invoice with an IRN stamp"
charts: "RcmEInvoiceCharts"
---

**Short answer:** From 1 January 2027, businesses already under GST e-invoicing must also report to the IRP, and get an IRN for, two self-invoices they raise themselves: reverse-charge supplies from unregistered persons (RCMDOM) and imports of services (RCMIMP). It changes how the document is reported, not the tax or the amount. Last verified 31 December 2026.

## What is changing

- CBIC Notification No. 04/2026-Central Tax, dated 26 October 2026, extends e-invoicing to these two documents from 1 January 2027.
- GSTN Advisory No. 678 (16 October 2026) put the two new supply types in the test environment. Advisory No. 688 (17 November 2026) said the functionality would be live in production IRPs from 15 December 2026, and that mandatory use starts on 1 January 2027.
- The e-invoice schema gets two new codes: **RCMDOM** and **RCMIMP**.

## Who it covers

The existing turnover rule and exemptions carry over. The notification says aggregate turnover **exceeds ₹5 crore** in any year since 2017-18. Some summaries say "₹5 crore and above", so check the wording against the notification for a business close to the line.

Exempt categories include government departments and local authorities, SEZ units, insurers, banks and financial institutions, goods transport agencies, passenger transport suppliers and multiplexes. An exempt recipient still raises the self-invoice and pays the tax. Only the IRN is excused.

## What is not covered

Only supplies where **you** pay tax under reverse charge need this. A normal purchase from an unregistered person, such as stationery, does not.

Examples of RCMDOM cases listed in commentary include legal services by an advocate, director sitting fees, rent, goods transport by a GTA, security services and metal scrap, each subject to its own conditions.

## Before and after

| Document | Until 31 Dec 2026 | From 1 Jan 2027 |
|---|---|---|
| Sale to a registered business | E-invoice | E-invoice |
| Export | E-invoice | E-invoice |
| RCM self-invoice, unregistered supplier | Internal document | E-invoice, supply type RCMDOM |
| Import of services self-invoice | Internal document | E-invoice, supply type RCMIMP |

## Timing

The self-invoice is due within 30 days of receiving the supply. Whether the portal's 30-day limit for ₹10 crore businesses applies to these two types has not been clearly stated, so one commentator advises assuming it does. See our post on the [30-day e-invoice limit](/blog/gst-e-invoice-30-day-reporting-limit-10-crore).

## What if you do not comply?

Commentary points to Rule 48(5), under which an invoice not prepared as required is not treated as an invoice. The reverse-charge tax is still payable, and input tax credit could be questioned. Penalties of up to ₹25,000 are mentioned under Sections 122(3)(e) and 125. These are one commentator's reading, so confirm with your tax adviser.

## A checklist for this week

- Confirm whether your turnover brings you under e-invoicing.
- List every RCM purchase you make from unregistered persons, and any import of services.
- Ask your billing software vendor whether RCMDOM and RCMIMP are supported.
- Test one self-invoice in the production IRP before month-end.
- Decide who raises these documents, and by what day each month.

When purchases, RCM tax and billing are in one system, the self-invoice can be generated as the purchase is entered. That is how we set up the [SF-Inventory System](/products/sf-inventory). You can also use our [e-invoice readiness checklist](/resources/e-invoice-checklist).

## Frequently asked questions

**Does every purchase from an unregistered supplier need an IRN?**
No. Only supplies where you pay tax under reverse charge.

**Is the rate of tax changing?**
No. Only the reporting of the self-invoice changes.

**Can I generate an IRN before 1 January 2027?**
Voluntarily, in production IRPs from 15 December 2026, for documents dated 15 December 2026 or later.

**What about a December supply invoiced in January?**
The notification has no saving clause. One commentator favours getting an IRN. Ask your tax adviser.

## Sources

- [TaxGuru: RCM invoices from 1 January 2027, 28 FAQs](https://taxguru.in/goods-and-service-tax/gst-invoicing-rcm-invoices-1-january-2027-28-faqs.html)
- [Taxscan: GSTN advisory on e-invoicing for RCMDOM and RCMIMP](https://www.taxscan.in/gst/gstn-issues-new-advisory-on-implementation-of-e-invoicing-for-rcmdom-and-rcmimp)
- [A2Z Taxcorp: GSTN Advisory No. 688 and Notification 04/2026-Central Tax](https://a2ztaxcorp.net/gstns-advisory-on-implementation-of-e-invoicing-for-rcm-domestic-supplies-rcmdom-and-import-of-services-rcmimp-with-effect-from-1st-january-2027/)
- [CalcGuru: E-invoicing extended to RCM self-invoices](https://calcguru.in/tax-updates/gst-e-invoicing-rcm-self-invoice-import-of-services-1-january-2027/)
