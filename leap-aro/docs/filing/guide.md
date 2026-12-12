---
sidebar_position: 1
---

# Filing the Statement with the Guide

The **Shareholder Register Statement** guide takes you through the year's statement step by step. Everything you enter is saved in the share register as you go, so you can close the guide at any time and continue later where you left off.

## When to File

- The statement for an income year can be **prepared** at any time, also during the year
- It can only be **submitted from 1 January** after the income year
- The deadline is **31 January** after the income year (moved to the next working day if it falls on a weekend)

## Start the Guide

1. Search for **Shareholder Register Statements** in Business Central
2. Choose **New Shareholder Register Statement**. If a statement for the year is already started, the guide continues it. You can also select a statement and choose **Continue in Guide**

## Step 1: Shareholder Register Statement

![The first step of the guide](/img/leap-aro/guide-start.png)

Choose the **Income Year** the statement is for. The guide proposes last year until 31 January (or while last year's statement is still open), and the current year after that.

The step tells you if the statement for the year is already started, already submitted, or if the year has not ended yet (then you can prepare the statement, but not submit it until 1 January).

If the statement for the year has already been accepted, continuing creates a correction that replaces it.

## Step 2: The Company

The company step shows the [setup](../setup/setup.md): **Organization No.**, **Altinn Connection**, **License** and the contact person.

1. Check the organization number
2. Choose **Connect to Altinn** and have the request approved in Altinn, then choose **Check Connection**. See [Connecting to Altinn](../setup/connect-altinn.md)
3. If a license is needed, choose **Order now** under **License**. See [License and ordering](../setup/license.md)
4. Check **Contact Name** and **Contact Email**. Skatteetaten sends feedback on the filing to this address

You can only go on when the organization number is valid, the company is connected, and the contact name and email are filled in.

## Step 3: Share Classes

Most companies only have ordinary shares, and the guide creates the share class **01** (ordinary shares) when there is none. If the company has more than one share class, for example A and B shares, add them here. Each share class needs a **Share Type Code** from 01 to 13. See [Share classes](../register/share-classes.md).

With more than one share class, a **Share Class** field at the top of the next steps switches between the classes. The guide makes one statement per share class and submits them together.

## Step 4: The Start of the Year

![Last year's shareholders fetched from Skatteetaten](/img/leap-aro/guide-prefill.png)

This step decides where the share register starts in the income year.

**If the register already has earlier years**, the step shows the shares and shareholders at the start of the year from the register. There is nothing to fill in.

**The first year you use the app**, choose the **Starting Point**:

### The company existed at the start of the year

The shareholders at the start of the year are the opening balance. Choose **Get from Skatteetaten** to fetch them from last year's statement, or enter them yourself.

**Get from Skatteetaten** fetches the share classes, the number of shares, the nominal value, the paid-in share capital and premium, and the shareholders with their shares at the start of the year:

- Shareholders who are already in the register are matched; the others are created as new shareholders
- **Skatteetaten does not send national identity numbers or organization numbers.** Open each new shareholder and fill them in before you submit. The summary lists the ones that are missing
- New foreign shareholders are created as foreign persons. Change the type of any that are organizations
- You can fetch again; it replaces this year's opening balance
- If Skatteetaten has no statement from last year for the company, you are told so, and you enter the shareholders yourself

To enter the opening balance yourself, fill in **Number of Shares**, **Nominal Value per Share**, **Paid-in Share Capital** (proposed as shares times nominal value) and **Paid-in Share Premium**, and add one line per shareholder under **Shareholders at the start of the year** with the number of shares they held. Create new shareholders from the **Shareholder** field.

### The company was founded during the year

![Founding in the guide](/img/leap-aro/guide-founding.png)

Fill in the **Founding Date**, the **Number of Shares**, **Nominal Value per Share**, **Paid-in Share Capital** and **Paid-in Share Premium** at the founding, and add the founders under **Founders** with the number of shares each subscribed.

When you choose **Next**, the guide checks that the shareholders' shares add up to the number of shares. A share class with no shares and no shareholders is skipped (it did not exist yet), but at least one share class must have shares.

## Step 5: During the Year

![Share transactions during the year](/img/leap-aro/share-transactions.png)

The step asks three questions. Turn on a question to show its list:

- **Were shares sold, given away, inherited or issued?** Add one line per share transaction: date, type, previous owner, new owner, number of shares and amount. See [Share transactions](../register/share-transactions.md)
- **Were new shares issued?** Add one line per new issue: date, new shares, nominal value per share, paid-in share capital and premium. Register the subscribers under share transactions. See [Capital and dividends](../register/capital-and-dividends.md)
- **Was a dividend paid?** Add one line per dividend resolution: resolution date and amount per share

Changes are saved as you go. A change that would leave a shareholder with a negative holding is refused.

## Step 6: Summary

![Summary](/img/leap-aro/guide-summary.png)

The guide calculates the statement and checks it. If something is wrong, it is listed under **Fix these before you go on**, for example:

- The shareholders' shares do not add up to the number of shares from the capital (opening balance, founding and new issues)
- Share transactions that are missing a date, owner or number of shares
- Shareholders without a valid national identity number or organization number
- Foreign shareholders without a country, or without both a Skatteetaten ID and an address
- The share capital is less than NOK 30 000
- The nominal value is missing

Fix the problems, either in the earlier steps (**Back**) or by opening the shareholder from the list, and the summary is checked again.

The summary shows **Shares at Start of Year**, **Shares at End of Year**, **Share Capital at End of Year**, and one line per shareholder with **Shares at Start of Year**, **Bought or Received**, **Sold or Given Away**, **Shares at End of Year** and **Dividend**. Check the figures. When there are no problems, choose **Next**. The statements are marked as **Ready**.

## Step 7: Submit

![Submit](/img/leap-aro/guide-submit.png)

The submit step lists the year's statements (one per share class) with their status and result.

- **Show Statement** opens the statement, and **Download Files** downloads the files that are sent to Skatteetaten: one for the company (RF-1086) and one per shareholder (RF-1086-U). The files contain national identity numbers
- If the income year has not ended yet, the step says when you can submit. Open the guide again from 1 January
- If the company needs a license, the step shows **License** with **Order now**

To submit:

1. Select **I confirm that the information is correct**
2. Choose **Submit**

The statements are filed with Skatteetaten on behalf of the company. Skatteetaten usually answers within a few minutes.

To change something before you submit, choose **Back**. The statements go back to draft.

## After Submitting

Choose **Check for Result** to fetch Skatteetaten's answer. The guide also checks for the answer when you open the submit step again. The status becomes:

- **Accepted**: Skatteetaten has accepted the statement. Nothing more to do. If it was accepted with notes, open the statement with **Show Statement** and choose **Feedback** to read them
- **Rejected**: Choose **Feedback** to see what Skatteetaten found. See [Feedback and corrections](feedback-and-corrections.md)

Choose **Close** to close the guide.
