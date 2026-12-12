---
sidebar_position: 1
---

# Send inn med veiviseren

Veiviseren **Aksjonærregisteroppgave** tar deg gjennom årets aksjonærregisteroppgave trinn for trinn. Alt du legger inn, lagres i aksjeregisteret med en gang, så du kan lukke veiviseren når som helst og fortsette senere der du slapp.

## Når oppgaven sendes inn

- Aksjonærregisteroppgaven for et inntektsår kan **forberedes** når som helst, også i løpet av året
- Den kan først **sendes inn fra 1. januar** året etter inntektsåret
- Fristen er **31. januar** året etter inntektsåret (flyttes til neste virkedag hvis den faller på en helg)

## Start veiviseren

1. Søk etter **Aksjonærregisteroppgaver** i Business Central
2. Velg **Ny aksjonærregisteroppgave**. Hvis en oppgave for året allerede er påbegynt, fortsetter veiviseren den. Du kan også velge en oppgave og velge **Fortsett i veiviser**

## Trinn 1: Aksjonærregisteroppgave

![Første trinn i veiviseren](/img/leap-aro/guide-start.png)

Velg **Inntektsår** for oppgaven. Veiviseren foreslår fjoråret frem til 31. januar (eller så lenge fjorårets oppgave fortsatt er åpen), og inneværende år etter det.

Trinnet forteller deg om oppgaven for året allerede er påbegynt eller sendt inn, eller om året ikke er slutt ennå (da kan du forberede oppgaven, men ikke sende den inn før 1. januar).

Hvis oppgaven for året allerede er godkjent, lager du en korrigering som erstatter den hvis du fortsetter.

## Trinn 2: Selskapet

Trinnet viser [oppsettet](../setup/setup.md): **Organisasjonsnr.**, **Altinn-tilkobling**, **Lisens** og kontaktpersonen.

1. Kontroller organisasjonsnummeret
2. Velg **Koble til Altinn** og få forespørselen godkjent i Altinn, og velg deretter **Kontroller tilkobling**. Se [Koble til Altinn](../setup/connect-altinn.md)
3. Hvis det trengs lisens, velger du **Bestill nå** under **Lisens**. Se [Lisens og bestilling](../setup/license.md)
4. Kontroller **Navn på kontaktperson** og **E-post til kontaktperson**. Skatteetaten sender tilbakemelding om innsendingen til denne adressen

Du kan bare gå videre når organisasjonsnummeret er gyldig, selskapet er tilkoblet, og navn og e-post til kontaktpersonen er fylt ut.

## Trinn 3: Aksjeklasser

De fleste selskaper har bare ordinære aksjer, og veiviseren oppretter aksjeklassen **01** (ordinære aksjer) når det ikke finnes noen. Hvis selskapet har mer enn én aksjeklasse, for eksempel A- og B-aksjer, legger du dem til her. Hver aksjeklasse må ha en **Aksjetypekode** fra 01 til 13. Se [Aksjeklasser](../register/share-classes.md).

Med mer enn én aksjeklasse vises feltet **Aksjeklasse** øverst i de neste trinnene, og du bytter mellom klassene der. Veiviseren lager én aksjonærregisteroppgave per aksjeklasse og sender dem inn samlet.

## Trinn 4: Starten av året

![Fjorårets aksjonærer hentet fra Skatteetaten](/img/leap-aro/guide-prefill.png)

Dette trinnet bestemmer hvor aksjeregisteret starter i inntektsåret.

**Hvis registeret allerede har tidligere år**, viser trinnet aksjene og aksjonærene ved inngangen til året fra registeret. Det er ingenting å fylle ut.

**Det første året du bruker appen** velger du **Utgangspunkt**:

### Selskapet fantes ved inngangen til året

Aksjonærene ved inngangen til året er inngående beholdning. Velg **Hent fra Skatteetaten** for å hente dem fra fjorårets aksjonærregisteroppgave, eller legg dem inn selv.

**Hent fra Skatteetaten** henter aksjeklassene, antall aksjer, pålydende, innbetalt aksjekapital og overkurs, og aksjonærene med aksjene deres ved inngangen til året:

- Aksjonærer som allerede finnes i registeret, kobles til; de andre opprettes som nye aksjonærer
- **Skatteetaten sender ikke fødselsnumre eller organisasjonsnumre.** Åpne hver nye aksjonær og fyll dem ut før du sender inn. Oppsummeringen viser hvilke som mangler
- Nye utenlandske aksjonærer opprettes som utenlandske personer. Endre typen på dem som er virksomheter
- Du kan hente på nytt; det erstatter årets inngående beholdning
- Hvis Skatteetaten ikke har noen aksjonærregisteroppgave fra i fjor for selskapet, får du beskjed om det, og du legger inn aksjonærene selv

For å legge inn inngående beholdning selv fyller du ut **Antall aksjer**, **Pålydende per aksje**, **Innbetalt aksjekapital** (foreslås som antall aksjer ganget med pålydende) og **Innbetalt overkurs**, og legger til én linje per aksjonær under **Aksjonærer ved inngangen til året** med antall aksjer aksjonæren eide. Nye aksjonærer oppretter du fra feltet **Aksjonær**.

### Selskapet ble stiftet i løpet av året

![Stiftelse i veiviseren](/img/leap-aro/guide-founding.png)

Fyll ut **Stiftelsesdato**, **Antall aksjer**, **Pålydende per aksje**, **Innbetalt aksjekapital** og **Innbetalt overkurs** ved stiftelsen, og legg til stifterne under **Stiftere** med antall aksjer hver av dem tegnet.

Når du velger **Neste**, kontrollerer veiviseren at aksjene til aksjonærene stemmer med antall aksjer. En aksjeklasse uten aksjer og uten aksjonærer hoppes over (den fantes ikke ennå), men minst én aksjeklasse må ha aksjer.

## Trinn 5: I løpet av året

![Aksjetransaksjoner i løpet av året](/img/leap-aro/share-transactions.png)

Trinnet stiller tre spørsmål. Slå på et spørsmål for å vise listen:

- **Ble aksjer solgt, gitt bort, arvet eller utstedt?** Legg til én linje per aksjetransaksjon: dato, type, tidligere eier, ny eier, antall aksjer og beløp. Se [Aksjetransaksjoner](../register/share-transactions.md)
- **Ble det utstedt nye aksjer?** Legg til én linje per nyemisjon: dato, nye aksjer, pålydende per aksje, innbetalt aksjekapital og overkurs. Registrer tegnerne under aksjetransaksjoner. Se [Kapital og utbytte](../register/capital-and-dividends.md)
- **Ble det utbetalt utbytte?** Legg til én linje per utbyttevedtak: vedtaksdato og beløp per aksje

Endringene lagres med en gang. En endring som ville gi en aksjonær negativ beholdning, avvises.

## Trinn 6: Oppsummering

![Oppsummering](/img/leap-aro/guide-summary.png)

Veiviseren beregner aksjonærregisteroppgaven og kontrollerer den. Hvis noe er feil, vises det under **Rett disse før du går videre**, for eksempel:

- Aksjene til aksjonærene stemmer ikke med antall aksjer fra kapitalen (inngående beholdning, stiftelse og nyemisjoner)
- Aksjetransaksjoner som mangler dato, eier eller antall aksjer
- Aksjonærer uten gyldig fødselsnummer eller organisasjonsnummer
- Utenlandske aksjonærer uten land, eller uten både ID fra Skatteetaten og adresse
- Aksjekapitalen er under 30 000 kroner
- Pålydende mangler

Rett problemene, enten i de tidligere trinnene (**Tilbake**) eller ved å åpne aksjonæren fra listen, så kontrolleres oppsummeringen på nytt.

Oppsummeringen viser **Aksjer ved årets start**, **Aksjer ved årets slutt**, **Aksjekapital ved årets slutt**, og én linje per aksjonær med **Aksjer ved årets start**, **Kjøpt eller fått**, **Solgt eller gitt bort**, **Aksjer ved årets slutt** og **Utbytte**. Kontroller tallene. Når det ikke er noen problemer, velger du **Neste**. Aksjonærregisteroppgavene får status **Klar**.

## Trinn 7: Send inn

![Send inn](/img/leap-aro/guide-submit.png)

Trinnet viser årets aksjonærregisteroppgaver (én per aksjeklasse) med status og resultat.

- **Vis oppgave** åpner aksjonærregisteroppgaven, og **Last ned filer** laster ned filene som sendes til Skatteetaten: én for selskapet (RF-1086) og én per aksjonær (RF-1086-U). Filene inneholder fødselsnumre
- Hvis inntektsåret ikke er slutt ennå, står det når du kan sende inn. Åpne veiviseren igjen fra 1. januar
- Hvis selskapet trenger lisens, viser trinnet **Lisens** med **Bestill nå**

Slik sender du inn:

1. Merk av for **Jeg bekrefter at opplysningene er riktige**
2. Velg **Send inn**

Aksjonærregisteroppgavene sendes til Skatteetaten på vegne av selskapet. Skatteetaten svarer vanligvis innen noen minutter.

For å endre noe før du sender inn velger du **Tilbake**. Aksjonærregisteroppgavene går da tilbake til utkast.

## Etter innsending

Velg **Se etter resultat** for å hente svaret fra Skatteetaten. Veiviseren ser også etter svaret når du åpner trinnet **Send inn** igjen. Statusen blir:

- **Godkjent**: Skatteetaten har godkjent aksjonærregisteroppgaven. Du trenger ikke gjøre noe mer. Hvis den ble godkjent med merknader, åpner du oppgaven med **Vis oppgave** og velger **Tilbakemelding** for å lese dem
- **Avvist**: Velg **Tilbakemelding** for å se hva Skatteetaten fant. Se [Tilbakemelding og korrigering](feedback-and-corrections.md)

Velg **Lukk** for å lukke veiviseren.
