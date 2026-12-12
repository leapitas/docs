---
sidebar_position: 2
---

# Installation

Enkel Aksjonærregisteroppgave is available as an app from Microsoft Marketplace. Install it directly from within Business Central.

## Installation from Business Central

1. In Business Central, search for **Extension Management**
2. Click **Microsoft AppSource Gallery**
3. Search for **Enkel Aksjonærregisteroppgave** and click it
4. Select **Install App** to start the installation
5. Select the language and click **Install**

## Permissions

The extension includes two permission sets. Assign them to the users who work with the share register:

| Permission set | Name | Gives access to |
| --- | --- | --- |
| **LEAARFULL** | Shareholder Register - Full | Everything: the setup, the share register, the guide, submission, connecting to Altinn, ordering the license, and the message log |
| **LEAARREAD** | Shareholder Register - Read | Viewing the share register and the statements. Does not include the message log |

1. Search for **Users** in Business Central
2. Open the user
3. Add **LEAARFULL** or **LEAARREAD** under **User Permission Sets**

The user who connects the company to Altinn and orders the license needs **LEAARFULL**.

National identity numbers are masked on the pages. The message log and the downloaded statement files contain national identity numbers, so give **LEAARFULL** only to users who need it.

## Where to Find It

Search for **Shareholder Register Statements** in Business Central. This is where you start the guide with **New Shareholder Register Statement**. The rest of the share register is reached from the same page: **Shareholders**, **Share Transactions**, **Share Classes**, **Capital Events** and **Dividend Events** are under the **Share Register** action group, next to **Setup**. The **Message Log** is under **Related**.

## Next Steps

1. Check the [setup](setup/setup.md)
2. [Connect the company to Altinn](setup/connect-altinn.md)
3. [Order the license](setup/license.md)
4. [File the statement with the guide](filing/guide.md)

You can also do steps 1 to 3 in the first steps of the guide.
