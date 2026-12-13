---
sidebar_position: 2
---

# Koble til Altinn

For å hente fra og levere til Skatteetaten på vegne av selskapet, kobles selskapet til Altinn én gang. Tilkoblingen er en **systembruker** i Altinn for systemet «Enkel Aksjonærregisteroppgave» fra Leap IT. Den gir bare tilgang til Skatteetatens tjeneste for aksjonærregisteroppgaven, og selskapet godkjenner den i Altinn.

Du trenger ikke logge inn i Altinn eller hos Skatteetaten når du sender inn. Business Central får tilgang via tjenesten til Leap IT, som bruker Maskinporten (Digdirs løsning for maskin-til-maskin-pålogging) og selskapets systembruker.

![Selskapet-trinnet i veiviseren](/img/leap-aro/guide-connect.png)

## Koble til selskapet

1. Åpne **Oppsett for aksjonærregister**, eller gå til trinnet **Selskapet** i veiviseren
2. Kontroller at **Organisasjonsnr.** er selskapets organisasjonsnummer
3. Velg **Koble til Altinn**
4. Altinn åpnes i et nytt vindu med forespørselen. **Altinn-tilkobling** viser **Venter på godkjenning**, og **Godkjenningslenke** vises på siden
5. En person med riktig rolle i selskapet godkjenner forespørselen i Altinn (se nedenfor)
6. Velg **Kontroller tilkobling**. Når forespørselen er godkjent, viser **Altinn-tilkobling** **Tilkoblet**

Første gang du velger **Koble til Altinn**, registreres også Business Central hos tjenesten til Leap IT, og API-nøkkelen lagres i oppsettet. Du trenger ikke gjøre noe for dette.

## Hvem godkjenner forespørselen

Forespørselen må godkjennes av en person med riktig rolle i selskapet i Enhetsregisteret, for eksempel daglig leder eller styreleder. Personen logger inn i Altinn med ID-porten (for eksempel BankID) og godkjenner forespørselen.

Hvis personen som godkjenner ikke bruker Business Central, kopierer du **Godkjenningslenke** fra siden og sender den til vedkommende. Lenken virker også hvis det ikke åpnet seg noe vindu da du valgte **Koble til Altinn**.

Etter godkjenningen vises systembrukeren i Altinn under selskapets systemtilganger. Selskapet kan fjerne den der når som helst. Statusen for tilkoblingen blir da **Slettet**.

## Status for tilkoblingen

| Status | Betydning |
| --- | --- |
| **Ikke tilkoblet** | Selskapet er ikke koblet til ennå. Velg **Koble til Altinn**. |
| **Venter på godkjenning** | Forespørselen er sendt til Altinn, men er ikke godkjent ennå. Godkjenn den i Altinn, og velg deretter **Kontroller tilkobling**. |
| **Tilkoblet** | Forespørselen er godkjent. Selskapet kan hente fra og levere til Skatteetaten (med gyldig [lisens](license.md)). |
| **Avvist** | Forespørselen ble avvist i Altinn. Velg **Koble til Altinn** for å sende en ny forespørsel. |
| **Tidsavbrutt** | Forespørselen ble ikke godkjent i tide. Velg **Koble til Altinn** for å sende en ny forespørsel. |
| **Slettet** | Systembrukeren er fjernet i Altinn. Velg **Koble til Altinn** for å koble til på nytt. |
| **Tilkoblet et annet sted** | En annen Business Central-installasjon har allerede koblet selskapet til Altinn. Send inn fra den installasjonen, eller be Leap IT om å flytte tilkoblingen. |

Et selskap kan bare være koblet til fra én Business Central-installasjon om gangen.

## Endre organisasjonsnummeret

Tilkoblingen gjelder ett organisasjonsnummer. Hvis du endrer **Organisasjonsnr.** i oppsettet, nullstilles tilkoblingen til **Ikke tilkoblet**, og du kobler til det nye organisasjonsnummeret med **Koble til Altinn**.
