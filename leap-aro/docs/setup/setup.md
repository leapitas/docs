---
sidebar_position: 1
---

# Shareholder Register Setup

The **Shareholder Register Setup** page holds the company's organization number, the Altinn connection, the license and the contact person. Open it from **Shareholder Register Statements** with **Setup**. The guide's first step, **The company**, shows the same fields, so you can also fill them in there.

![Shareholder Register Setup](/img/leap-aro/setup.png)

## General

| Field | Description |
| --- | --- |
| **Organization No.** | The organization number of the company that files the statement. It is filled in from **Company Information** when the setup is created. Changing it resets the Altinn connection, since the connection belongs to one organization number. |

## Connection

| Field | Description |
| --- | --- |
| **Altinn Connection** | The status of the company's connection to Altinn: **Not Connected**, **Waiting for Approval**, **Connected**, **Rejected**, **Timed Out**, **Deleted** or **Connected Elsewhere**. See [Connecting to Altinn](connect-altinn.md). |
| **Approval Link** | Shown while the connection is waiting for approval. Send the link to the person who approves the request in Altinn. |
| **License** | Shown once the company is connected. Whether the company has a valid license, and until when. When a license is needed, **Order now** or **Renew now** opens the order. See [License and ordering](license.md). |
| **Invoice Email** | The email address the invoice for the last order was sent to. |

Actions:

- **Connect to Altinn**: Sends the request to Altinn. See [Connecting to Altinn](connect-altinn.md).
- **Check Connection**: Checks whether the request has been approved, and updates the connection and license status.

## Contact

| Field | Description |
| --- | --- |
| **Name** | The contact person for the filing. Required. |
| **Email** | The contact person's email address. Required. Skatteetaten sends feedback on the filing to this address. |
| **Phone No.** | The contact person's phone number. Digits, spaces and a leading + only, at most 15 digits. |

The name and email are filled in from the user who creates the setup. Change them if someone else is the contact person.

## Advanced

**Show Advanced Settings** shows settings that are only needed for testing:

| Field | Description |
| --- | --- |
| **Environment** | **Production** files to Skatteetaten. **Test** uses Skatteetaten's and Altinn's test environment, which only accepts test companies. |
| **API Key** | The key this Business Central uses with Leap IT's service. It is created automatically the first time you choose **Connect to Altinn**. Only enter a key if Leap IT gave you one. It is stored encrypted and cannot be shown again. |

In a sandbox environment, the setup starts with **Test**. When a production environment is copied to a sandbox, the environment in the sandbox is set to **Test** and the Altinn connection is reset, so a copy of production never files to Skatteetaten by mistake.
