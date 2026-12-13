---
sidebar_position: 2
---

# Connecting to Altinn

To fetch from and file to Skatteetaten on behalf of the company, the company is connected to Altinn once. The connection is an Altinn **system user** for the system «Enkel Aksjonærregisteroppgave» from Leap IT. It only gives access to Skatteetaten's shareholder register statement service, and the company approves it in Altinn.

You do not need to log in to Altinn or Skatteetaten when you file. Business Central gets access through Leap IT's service, which uses Maskinporten (Digdir's machine-to-machine authentication) and the company's system user.

![The company step in the guide](/img/leap-aro/guide-connect.png)

## Connect the Company

1. Open **Shareholder Register Setup**, or go to the **The company** step in the guide
2. Check that **Organization No.** is the company's organization number
3. Choose **Connect to Altinn**
4. Altinn opens in a new window with the request. **Altinn Connection** shows **Waiting for Approval**, and the **Approval Link** is shown on the page
5. A person with the right role in the company approves the request in Altinn (see below)
6. Choose **Check Connection**. When the request is approved, **Altinn Connection** shows **Connected**

The first time you choose **Connect to Altinn**, Business Central is also registered with Leap IT's service, and the API key is stored in the setup. You do not need to do anything for this.

## Who Approves the Request

The request must be approved by a person with the right role in the company in the Central Coordinating Register for Legal Entities (Enhetsregisteret), for example the CEO (daglig leder) or the chair of the board (styreleder). The person logs in to Altinn with ID-porten (for example BankID) and approves the request.

If the person who approves does not use Business Central, copy the **Approval Link** from the page and send it to them. The link also works if no window opened when you chose **Connect to Altinn**.

After the approval, the system user is listed in Altinn under the company's system access (Systemtilganger). The company can remove it there at any time; the connection status then becomes **Deleted**.

## Connection Status

| Status | Meaning |
| --- | --- |
| **Not Connected** | The company has not been connected yet. Choose **Connect to Altinn**. |
| **Waiting for Approval** | The request has been sent to Altinn, but has not been approved yet. Approve it in Altinn, then choose **Check Connection**. |
| **Connected** | The request is approved. The company can fetch from and file to Skatteetaten (with a valid [license](license.md)). |
| **Rejected** | The request was rejected in Altinn. Choose **Connect to Altinn** to send a new request. |
| **Timed Out** | The request was not approved in time. Choose **Connect to Altinn** to send a new request. |
| **Deleted** | The system user has been removed in Altinn. Choose **Connect to Altinn** to connect again. |
| **Connected Elsewhere** | Another Business Central installation has already connected the company to Altinn. Submit from that installation, or ask Leap IT to move the connection. |

A company can only be connected from one Business Central installation at a time.

## Changing the Organization Number

The connection belongs to one organization number. If you change **Organization No.** in the setup, the connection is reset to **Not Connected**, and you connect the new organization number with **Connect to Altinn**.
