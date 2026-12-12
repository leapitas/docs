---
sidebar_position: 1
---

# Oppsett for aksjonærregister

Siden **Oppsett for aksjonærregister** har selskapets organisasjonsnummer, Altinn-tilkoblingen, lisensen og kontaktpersonen. Åpne den fra **Aksjonærregisteroppgaver** med **Oppsett**. Det første trinnet i veiviseren, **Selskapet**, viser de samme feltene, så du kan også fylle dem ut der.

![Oppsett for aksjonærregister](/img/leap-aro/setup.png)

## Generelt

| Felt | Beskrivelse |
| --- | --- |
| **Organisasjonsnr.** | Organisasjonsnummeret til selskapet som sender inn aksjonærregisteroppgaven. Det fylles ut fra **Firmaopplysninger** når oppsettet opprettes. Hvis du endrer det, nullstilles Altinn-tilkoblingen, siden tilkoblingen gjelder ett organisasjonsnummer. |

## Tilkobling

| Felt | Beskrivelse |
| --- | --- |
| **Altinn-tilkobling** | Status for selskapets tilkobling til Altinn: **Ikke tilkoblet**, **Venter på godkjenning**, **Tilkoblet**, **Avvist**, **Tidsavbrutt**, **Slettet** eller **Tilkoblet et annet sted**. Se [Koble til Altinn](connect-altinn.md). |
| **Godkjenningslenke** | Vises mens tilkoblingen venter på godkjenning. Send lenken til personen som skal godkjenne forespørselen i Altinn. |
| **Lisens** | Vises når selskapet er tilkoblet. Om selskapet har gyldig lisens, og til når. Når det trengs lisens, åpner **Bestill nå** eller **Forny nå** bestillingen. Se [Lisens og bestilling](license.md). |
| **E-post for faktura** | E-postadressen fakturaen for siste bestilling ble sendt til. |

Handlinger:

- **Koble til Altinn**: Sender forespørselen til Altinn. Se [Koble til Altinn](connect-altinn.md).
- **Kontroller tilkobling**: Kontrollerer om forespørselen er godkjent, og oppdaterer status for tilkobling og lisens.

## Kontakt

| Felt | Beskrivelse |
| --- | --- |
| **Navn** | Kontaktpersonen for innsendingen. Må fylles ut. |
| **E-post** | E-postadressen til kontaktpersonen. Må fylles ut. Skatteetaten sender tilbakemelding om innsendingen til denne adressen. |
| **Telefonnr.** | Telefonnummeret til kontaktpersonen. Bare sifre, mellomrom og en innledende +, høyst 15 sifre. |

Navn og e-post fylles ut fra brukeren som oppretter oppsettet. Endre dem hvis en annen er kontaktperson.

## Avansert

**Vis avanserte innstillinger** viser innstillinger som bare trengs ved testing:

| Felt | Beskrivelse |
| --- | --- |
| **Miljø** | **Produksjon** sender til Skatteetaten. **Test** bruker testmiljøet til Skatteetaten og Altinn, som bare tar imot testselskaper. |
| **API-nøkkel** | Nøkkelen denne Business Central bruker mot tjenesten til Leap IT. Den opprettes automatisk første gang du velger **Koble til Altinn**. Angi bare en nøkkel hvis du har fått den fra Leap IT. Den lagres kryptert og kan ikke vises igjen. |

I et sandkassemiljø starter oppsettet med **Test**. Når et produksjonsmiljø kopieres til en sandkasse, settes miljøet i sandkassen til **Test** og Altinn-tilkoblingen nullstilles, så en kopi av produksjon aldri sender til Skatteetaten ved en feil.
