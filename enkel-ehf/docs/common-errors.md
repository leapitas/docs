---
sidebar_position: 5
---

# Common Error Messages

## Exchange not found

This error message usually indicates that the recipient of the document is not registered in the Peppol Directory. The document must then be sent via another channel such as email.

**Solution**:
- Check that the customer's organization number and country/region is correctly registered
- Verify that the customer is registered in the Peppol Directory
- Alternatively, use a different document sending profile (e.g. email) for this customer

## VAT Registration No. must be SE followed by 12 digits

The full message is "VAT Registration No. in Company Information must be SE followed by 12 digits: the organization number (10 digits) and 2 more digits." It is shown when a Swedish company has not entered its full VAT number.

**Solution**: Enter the full VAT number in **Company Information**, for example `SE777777777701`.

## The organization number is not valid

The organization number in the Swedish company's VAT number has a wrong check digit.

**Solution**: Check **VAT Registration No.** in **Company Information** for typing errors.

## The Bankgiro number or Plusgiro number has the wrong number of digits

A Bankgiro number must have 7 to 8 digits, and a Plusgiro number 2 to 8. Only digits, spaces and hyphens are allowed.

**Solution**: Correct **Giro No.** (Bankgiro) or **Plus Giro No.** (Plusgiro) in **Company Information**.

## Bank Branch No. or SWIFT Code must have a value

The bank details needed for EHF are missing in **Company Information** or, for Danish companies, on the bank account used on the document.

**Solution**: Fill in the field in the place stated in the message. See [Denmark and Sweden](setup/denmark-sweden.md) for what Danish and Swedish companies must fill in.
