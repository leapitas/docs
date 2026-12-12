---
sidebar_position: 1
---

# About Enkel Aksjonærregisteroppgave

Enkel Aksjonærregisteroppgave keeps the share register of a Norwegian limited company in Microsoft Dynamics 365 Business Central and files the shareholder register statement (aksjonærregisteroppgaven, RF-1086 with RF-1086-U) directly to Skatteetaten (the Norwegian Tax Administration).

A guide takes you through the statement step by step: connecting the company, fetching last year's shareholders from Skatteetaten, registering what happened during the year, checking the figures and submitting. Skatteetaten's answer is fetched back into Business Central.

## Who It Is For

Every Norwegian limited company (AS and ASA) must file the shareholder register statement each year, by 31 January after the income year. Enkel Aksjonærregisteroppgave is made for companies that want to do this themselves from Business Central, without logging in to Altinn or typing the statement into another system.

## Key Features

- **Share register**: Share classes, shareholders and all changes in shareholdings, such as the founding, new issues, sales, gifts and inheritance
- **Dividends**: Register the dividend resolutions; the dividend per shareholder is calculated from the holdings at the time of the resolution
- **Guide**: The **Shareholder Register Statement** guide takes you from start to submission, and you can stop at any time and continue later
- **Fetch from Skatteetaten**: Fetch the shareholders and the share capital at the start of the year from last year's statement
- **Checks**: The guide checks the statement before it can be submitted, for example that the holdings add up to the number of shares, and that national identity numbers and organization numbers are valid
- **Direct submission**: The statement is filed to Skatteetaten on behalf of the company through Maskinporten and an Altinn system user, without logging in to Altinn
- **Feedback**: Skatteetaten's answer (accepted or rejected, with any remarks) is shown in Business Central
- **Several share classes**: One statement per share class, filed together

## How It Works

1. **Connect the company**: The company is connected to Altinn once. A person with the right role in the company, for example the CEO (daglig leder), approves the request in Altinn. See [Connecting to Altinn](setup/connect-altinn.md).
2. **Order a license**: The license covers one income year. See [License and ordering](setup/license.md).
3. **Start of the year**: Fetch last year's shareholders from Skatteetaten, enter them yourself, or register the founding if the company was founded during the year.
4. **During the year**: Register share transactions, new issues and dividends.
5. **Summary**: The guide checks the statement and lists anything that must be fixed.
6. **Submit**: From 1 January after the income year, submit the statement. Skatteetaten usually answers within a few minutes.

The next year, the share register already holds the shareholders at the start of the year, so you only register what happened during the year.

## Requirements

- Microsoft Dynamics 365 Business Central online, version 29.0 or later
- A Norwegian limited company (AS or ASA) with an organization number
- A person who can approve the connection in Altinn on behalf of the company, for example the CEO (daglig leder) or the chair of the board (styreleder)

## Price

The price is **NOK 2 400 excluding VAT per company per income year**. You order the license in the app, and Leap IT invoices the company. See [License and ordering](setup/license.md).

## Limitations

The app covers the most common events: opening balance, founding, new issues (including employee shares, debt conversion and intra-group), purchase and sale, gifts, inheritance, transfers with tax continuity, and dividends. These are **not** supported yet:

- Bonus issues, share splits and reverse splits
- Capital reductions and cancellation of shares
- Mergers and demergers
- Repayment of paid-in share capital

If the company had one of these events during the income year, file the statement in another way for that year.
