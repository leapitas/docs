---
sidebar_position: 6
---

# FAQ and Troubleshooting

## Do I need to log in to Altinn to file?

No. Once the company is [connected to Altinn](setup/connect-altinn.md), the statement is filed from Business Central. Altinn is only used once, when a person with the right role in the company approves the connection.

## Who can approve the connection in Altinn?

A person with the right role in the company, for example the CEO (daglig leder) or the chair of the board (styreleder). They do not need to use Business Central: send them the **Approval Link** from the setup.

## No Altinn window opened when I chose Connect to Altinn

Copy the **Approval Link** from the setup page or the guide's company step, and open it in a browser, or send it to the person who approves. Then choose **Check Connection**.

## The connection says Connected Elsewhere

Another Business Central installation has already connected the company. A company can only be connected from one installation at a time. Submit from that installation, or contact Leap IT to move the connection.

## Get from Skatteetaten did not fill in national identity numbers

The information from Skatteetaten may lack national identity numbers and organization numbers. Open the shareholders concerned and fill them in. The summary lists the shareholders that are missing them.

## Skatteetaten has no statement from last year

**Get from Skatteetaten** uses the last statement Skatteetaten has processed for the company. If the company has not filed before, there is nothing to fetch. Enter the shareholders and the share capital at the start of the year yourself.

## I can't submit: the button is missing

The statement can only be submitted from 1 January after the income year. Until then, the guide's last step says when you can submit. The statement must also be **Ready**, which the guide sets when you choose **Next** on the summary with no problems.

## The guide says the company has no license

Order the license under **License** with **Order now**, in the setup or in the guide, and submit again. If the license has expired, choose **Renew now**. See [License and ordering](setup/license.md). If ordering is not offered, contact Leap IT.

## The guide refuses a share transaction

A change is refused if it would leave a shareholder with a negative holding at any point in time. Check the date and the number of shares, and that the shares were acquired before they are sold. For a sale, use **Purchase/Sale** with both the previous and the new owner on one line.

## The shareholders' shares do not add up

The summary compares the shares the shareholders hold with the shares from the capital (opening balance, founding and new issues). Check that every new issue has both the new issue line and the subscribers' share transactions, and that no transactions are incomplete.

## The share capital is less than NOK 30 000

Skatteetaten rejects a statement where the share capital at the end of the year, or at the founding, is less than NOK 30 000. Check the number of shares and the nominal value.

## The company had a share split, bonus issue or capital reduction

These events are not supported yet. File the statement in another way for that year. See [Limitations](intro.md#limitations).

## Calls to Skatteetaten fail in a sandbox

In a sandbox environment, outgoing calls from extensions are blocked by default. In **Extension Management**, select **Enkel Aksjonærregisteroppgave**, choose **Configure**, and turn on **Allow HttpClient Requests**. A sandbox also uses Skatteetaten's test environment, which only accepts test companies. See [Shareholder Register Setup](setup/setup.md#advanced).

## Something else went wrong

Error messages end with a reference. Contact Leap IT at [contact@leapit.no](mailto:contact@leapit.no) and give the reference. The **Message Log** on the statement shows the messages sent to and received from Skatteetaten, which helps support find the problem.
