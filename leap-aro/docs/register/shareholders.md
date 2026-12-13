---
sidebar_position: 2
---

# Shareholders

The **Shareholders** page lists everyone who holds or has held shares in the company, with the number of shares they hold today. You can create shareholders on the page, or directly from the shareholder field in the guide's lists.

![Shareholders](/img/leap-aro/shareholders.png)

## Shareholder Card

| Field | Description |
| --- | --- |
| **No.** | The shareholder's number in the register. The next free number is proposed. It is not sent to Skatteetaten. |
| **Type** | **Person**, **Organization**, **Foreign Person** or **Foreign Organization**. |
| **Name** | The shareholder's name. Required. |
| **National Identity No.** | For a person: the 11-digit national identity number (fødselsnummer) or D number. Required. It is masked on the page. |
| **Organization No.** | For an organization: the 9-digit organization number. Required. |
| **Foreign Shareholder ID** | For a foreign shareholder: the ID Skatteetaten has given the shareholder, **UTL** followed by 9 digits. Leave it empty if the shareholder has none. |
| **Number of Shares** | The number of shares the shareholder holds today, across all share classes. |

National identity numbers and organization numbers are checked when you enter them (length and check digits).

## Foreign Shareholders

For a foreign person or organization, the card also shows the **Address** group: **Address**, **Address 2**, **Post Code**, **City** and **Country/Region Code**.

- **Country/Region Code** is always required for a foreign shareholder
- A foreign shareholder **without** a Foreign Shareholder ID must also have the name, address and city filled in
- Post code is optional, since some countries have none

If Skatteetaten has given the foreign shareholder an ID (UTL and 9 digits), add it to the card. The address is then optional.

## Number of Shares

The holdings are calculated from the [share transactions](share-transactions.md). Open **Share Transactions** on the shareholder to see the transactions behind the number.
