---
sidebar_position: 8
---

# Country-Specific Setup

Some countries have their own requirements for electronic documents. This page describes the setup that is needed in addition to the general setup, for companies and customers in these countries.

For all countries, check **ISO Code** and **VAT Scheme** in **Countries/Regions**. See [Related Setup](related-setup.md) for the values.

## Denmark

### Customers

Fill in **Country/Region Code** and enter the CVR number (8 digits) in **VAT Registration No.** on the customer card.

Some companies are registered in Peppol with `DK` before the CVR number, and others without. The lookup checks both and stores the result on the customer, so that the document is sent to the right ID. Run **Peppol Directory Update** for customers that already exist. See [Profile Update Based on Peppol](peppol-profile-update.md).

### Company Information

1. Search for **Company Information**
2. Enter the CVR number in **VAT Registration No.** It is required even if you use GLN in electronic documents
3. Enter the bank's registration number in **Bank Branch No.**, and fill in **SWIFT Code**

### Bank Accounts

For bank accounts you use on sales documents:

- If **Bank Account No.** is filled in, **Bank Branch No.** must have the bank's registration number
- If **IBAN** is filled in, **SWIFT Code** must also be filled in

A document cannot be posted if one of these is missing.

## Sweden

### Customers

Fill in **Country/Region Code** and enter the organization number (10 digits) or the full VAT number in **VAT Registration No.** on the customer card.

Run **Peppol Directory Update** for customers that already exist. See [Profile Update Based on Peppol](peppol-profile-update.md).

### Company Information

Enter the full VAT number in **VAT Registration No.** in **Company Information**: `SE`, the organization number (10 digits) and the last 2 digits, normally `01`. Example: `SE777777777701`.

### Bankgiro and Plusgiro

Enter the numbers in **Company Information**:

| Number | Field | Digits |
|---|---|---|
| Bankgiro | **Giro No.** | 7 to 8 |
| Plusgiro | **Plus Giro No.** | 2 to 8 |

You can write the numbers with spaces and hyphens.

Bankgiro and Plusgiro are sent on documents in SEK. If at least one of them is filled in, **Bank Branch No.** and **SWIFT Code** are not required for these documents. Documents in other currencies are sent with the bank account or IBAN only, and then **Bank Branch No.** and **SWIFT Code** must be filled in.

### F-tax (F-skatt)

If the company is approved for F-tax, you can have this stated on the documents:

1. Search for **Logiq Setup**
2. Under **Sweden**, turn on **Approved for F-tax**

The documents will then state "Godkänd för F-skatt". The setting is off by default, and it is only shown when the company is Swedish. Turn it off if the approval is withdrawn.

### Payment Reference

Documents are sent without a payment reference (OCR number).
