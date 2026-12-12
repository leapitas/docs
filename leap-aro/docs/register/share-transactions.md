---
sidebar_position: 3
---

# Share Transactions

Every change in a shareholding is a share transaction: the shareholders at the start of the year (opening balance), the founding, new issues, sales, gifts, inheritance and other transfers. The holdings of each shareholder are calculated from these transactions.

You normally register the transactions in the guide: the opening balance or the founders in the **The start of the year** step, and the rest in the **During the year** step. The **Share Transactions** page lists all transactions across all years and share classes.

![Share Transactions](/img/leap-aro/share-transactions.png)

## Fields

| Field | Description |
| --- | --- |
| **Date** | The date of the transaction. |
| **Time** | The time of the transaction. Skatteetaten wants the time as well as the date; if you do not know it, keep 12:00. Shown on the **Share Transactions** page. |
| **Share Class** | The share class of the transaction. |
| **Type** | What happened. The type decides the code reported to Skatteetaten (see below). |
| **Previous Owner** | The shareholder who owned the shares before, for example the seller. Empty for new shares and opening balances. |
| **New Owner** | The shareholder who owns the shares after the transaction, for example the buyer or the subscriber. For an opening balance: the shareholder who owned the shares at the start of the year. |
| **Number of Shares** | The number of shares in the transaction. |
| **Amount** | The total price or value of the shares in the transaction. Not used for opening balances. |
| **Description** | A description of the transaction. |
| **Complete** | Whether the transaction has everything it needs. Only complete transactions count in the holdings. |

## Types

New shares, with no previous owner:

| Type | Use it for |
| --- | --- |
| **Opening Balance** | The shareholders at the start of the first year you use the app. Created by the guide. |
| **Founding** | The founders' shares when the company was founded. Created by the guide. |
| **New Issue** | Shares subscribed in a new issue. |
| **New Issue (Employee Shares)** | Shares subscribed by employees in a new issue. |
| **New Issue (Debt Conversion)** | Shares issued by converting a debt. |
| **New Issue (Intra-Group Transfer)** | Shares issued in an intra-group transfer. |

Transfers between shareholders, with a previous owner:

| Type | Use it for |
| --- | --- |
| **Purchase/Sale** | A sale. One row covers both the seller (previous owner) and the buyer (new owner). |
| **Inheritance** | Shares received as inheritance. |
| **Gift** | Shares received as a gift. |
| **Inheritance or Gift with Tax Continuity** | Inheritance or gift where the tax values are carried over. |
| **Taxable Inheritance or Gift with Tax Continuity** | Taxable inheritance or gift where the tax values are carried over. |
| **Transfer with Tax Continuity** | Other transfers where the tax values are carried over. |
| **Distribution between Spouses on Divorce** | Shares distributed between spouses on divorce. |
| **Intra-Group Transfer** | Transfers between companies in the same group. |
| **Share Exchange with Company Abroad** | Share exchange with a company abroad. |

For new issues, also register the new issue itself (the new shares, nominal value and paid-in capital) under **New Issues**. See [Capital and dividends](capital-and-dividends.md).

## Rules

- A transaction for new shares cannot have a previous owner
- A transfer must have a previous owner, and the previous and new owner cannot be the same
- A shareholder cannot sell or give away more shares than they hold at the time. If a change would leave a shareholder with a negative holding at any point in time, it is refused, with the shareholder, the share class and the time
- Transactions can be changed or deleted at any time; there is no posting. The holdings are checked again after every change. After a statement is submitted, a change in that year only reaches Skatteetaten if you submit a correction (see [Feedback and corrections](../filing/feedback-and-corrections.md))

A transaction that is missing the date, share class, new owner, number of shares or (for a transfer) the previous owner is saved, but it is not **Complete** and does not count in the holdings. The guide's summary lists incomplete transactions.

## In the Statement

For each shareholder, the statement shows the shares at the start of the year, the shares **Bought or Received** and **Sold or Given Away** during the year, the shares at the end of the year and the dividend. The transactions behind the figures are sent to Skatteetaten with the type, date, time, number of shares and amount.
