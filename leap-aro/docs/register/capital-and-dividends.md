---
sidebar_position: 4
---

# Capital and Dividends

Besides the shareholders, the statement reports the company's share capital per share class and the dividends paid. These are registered as capital events and dividend events.

## Capital Events

A capital event records a change in the number of shares, the nominal value or the paid-in capital of a share class. The guide creates them for you:

| Event Type | Created by |
| --- | --- |
| **Opening Balance** | The guide's **The start of the year** step, when the company existed at the start of the first year you use the app. Records the shares and capital at the start of the year. Not reported as an event. |
| **Founding** | The **The start of the year** step, when the company was founded during the year. |
| **New Issue** | The **New Issues** section in the **During the year** step. |

The **Capital Events** page lists all capital events. Its fields:

| Field | Description |
| --- | --- |
| **Event Date and Time** | When the event was registered. Each event in a share class must have its own time. |
| **Change in Number of Shares** | How much the number of shares in the class increased. |
| **Nominal Value Before** / **Nominal Value After** | The nominal value per share before and after the event. |
| **Change in Paid-in Share Capital** | The change in paid-in share capital for tax purposes. |
| **Change in Paid-in Share Premium** | The change in paid-in share premium for tax purposes. |

### New Issues

When the company issues new shares during the year:

1. In the guide's **During the year** step, turn on **Were new shares issued?** and add a line under **New Issues** with the date, **New Shares**, **Nominal Value per Share**, **Paid-in Share Capital** and **Paid-in Share Premium**
2. Under **Share Transactions**, add one line per subscriber with the type **New Issue** (or one of the other new issue types), the subscriber as **New Owner** and the number of shares

The summary checks that the shares the shareholders hold add up to the shares from the capital events.

## Dividends

![New issues and dividends in the guide](/img/leap-aro/guide-dividends.png)

A dividend event records a dividend resolution for a share class. In the guide's **During the year** step, turn on **Was a dividend paid?** and add a line under **Dividends**:

| Field | Description |
| --- | --- |
| **Resolution Date** | The date the dividend was resolved, for example the date of the general meeting. |
| **Amount per Share** | The dividend per share. |
| **Description** | A description of the dividend. |

The dividend goes to the shareholders at the start of the resolution date. For each shareholder it is calculated as the shares held then multiplied by the amount per share, rounded to whole øre. A share transaction on the resolution date itself counts as after the resolution. The **Dividend Events** page lists all dividend resolutions.

## Share Capital

The share capital is the number of shares multiplied by the nominal value. Skatteetaten rejects a statement where the share capital at the end of the year, or at the founding, is less than NOK 30 000, so the summary checks this before you can submit.

## Not Supported Yet

Bonus issues, share splits and reverse splits, capital reductions, cancellation of shares, mergers and demergers, and repayment of paid-in share capital cannot be registered yet. If the company had one of these events during the income year, file the statement in another way for that year.
