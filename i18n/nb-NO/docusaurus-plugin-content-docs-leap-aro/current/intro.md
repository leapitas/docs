---
sidebar_position: 1
---

# Om Enkel Aksjonærregisteroppgave

Enkel Aksjonærregisteroppgave fører aksjeregisteret til et norsk aksjeselskap i Microsoft Dynamics 365 Business Central og sender aksjonærregisteroppgaven (RF-1086 med RF-1086-U) direkte til Skatteetaten.

En veiviser tar deg gjennom oppgaven trinn for trinn: koble til selskapet, hente fjorårets aksjonærer fra Skatteetaten, registrere det som skjedde i løpet av året, kontrollere tallene og sende inn. Svaret fra Skatteetaten hentes tilbake til Business Central.

## Hvem passer det for

Alle norske aksjeselskaper (AS og ASA) skal sende inn aksjonærregisteroppgaven hvert år, innen 31. januar året etter inntektsåret. Enkel Aksjonærregisteroppgave er laget for selskaper som vil gjøre dette selv fra Business Central, uten å logge inn i Altinn eller skrive oppgaven inn i et annet system.

## Hovedfunksjoner

- **Aksjeregister**: Aksjeklasser, aksjonærer og alle endringer i aksjebeholdningene, som stiftelse, nyemisjoner, salg, gaver og arv
- **Utbytte**: Registrer utbyttevedtakene. Utbyttet per aksjonær beregnes fra beholdningene på vedtakstidspunktet
- **Veiviser**: Veiviseren **Aksjonærregisteroppgave** tar deg fra start til innsending, og du kan stoppe når som helst og fortsette senere
- **Hent fra Skatteetaten**: Hent aksjonærene og aksjekapitalen ved inngangen til året fra fjorårets aksjonærregisteroppgave
- **Kontroller**: Veiviseren kontrollerer oppgaven før den kan sendes inn, for eksempel at beholdningene stemmer med antall aksjer, og at fødselsnumre og organisasjonsnumre er gyldige
- **Direkte innsending**: Oppgaven sendes til Skatteetaten på vegne av selskapet via Maskinporten og en systembruker i Altinn, uten at du logger inn i Altinn
- **Tilbakemelding**: Svaret fra Skatteetaten (godkjent eller avvist, med eventuelle merknader) vises i Business Central
- **Flere aksjeklasser**: Én aksjonærregisteroppgave per aksjeklasse, sendt inn samlet

## Slik fungerer det

1. **Koble til selskapet**: Selskapet kobles til Altinn én gang. En person med riktig rolle i selskapet, for eksempel daglig leder, godkjenner forespørselen i Altinn. Se [Koble til Altinn](setup/connect-altinn.md).
2. **Bestill lisens**: Lisensen gjelder ett inntektsår. Se [Lisens og bestilling](setup/license.md).
3. **Starten av året**: Hent fjorårets aksjonærer fra Skatteetaten, legg dem inn selv, eller registrer stiftelsen hvis selskapet ble stiftet i løpet av året.
4. **I løpet av året**: Registrer aksjetransaksjoner, nyemisjoner og utbytte.
5. **Oppsummering**: Veiviseren kontrollerer oppgaven og viser det som må rettes.
6. **Send inn**: Fra 1. januar året etter inntektsåret sender du inn oppgaven. Skatteetaten svarer vanligvis innen noen minutter.

Året etter har aksjeregisteret allerede aksjonærene ved inngangen til året, så du registrerer bare det som skjedde i løpet av året.

## Forutsetninger

- Microsoft Dynamics 365 Business Central online, versjon 29.0 eller nyere
- Et norsk aksjeselskap (AS eller ASA) med organisasjonsnummer
- En person som kan godkjenne tilkoblingen i Altinn på vegne av selskapet, for eksempel daglig leder eller styreleder

## Pris

Prisen er **2 400 kroner ekskl. mva. per selskap per inntektsår**. Du bestiller lisensen i appen, og Leap IT fakturerer selskapet. Se [Lisens og bestilling](setup/license.md).

## Begrensninger

Appen dekker de vanligste hendelsene: inngående beholdning, stiftelse, nyemisjoner (også ansattaksjer, konvertering av fordring og konsernintern overføring), kjøp og salg, gave, arv, overføringer med skattemessig kontinuitet, og utbytte. Dette støttes **ikke** ennå:

- Fondsemisjoner, splitt og spleis av aksjer
- Kapitalnedsettelser og sletting av aksjer
- Fusjoner og fisjoner
- Tilbakebetaling av innbetalt aksjekapital

Hvis selskapet hadde en av disse hendelsene i inntektsåret, må aksjonærregisteroppgaven for det året sendes inn på en annen måte.
