---
sidebar_position: 3
---

# Aksjetransaksjoner

Alle endringer i en aksjebeholdning er en aksjetransaksjon: aksjonærene ved inngangen til året (inngående beholdning), stiftelsen, nyemisjoner, salg, gaver, arv og andre overdragelser. Beholdningen til hver aksjonær beregnes fra disse transaksjonene.

Vanligvis registrerer du transaksjonene i veiviseren: inngående beholdning eller stifterne i trinnet **Starten av året**, og resten i trinnet **I løpet av året**. Siden **Aksjetransaksjoner** viser alle transaksjoner for alle år og aksjeklasser.

![Aksjetransaksjoner](/img/leap-aro/share-transactions.png)

## Felt

| Felt | Beskrivelse |
| --- | --- |
| **Dato** | Datoen for transaksjonen. |
| **Klokkeslett** | Klokkeslettet for transaksjonen. Skatteetaten vil ha klokkeslett i tillegg til dato. Hvis du ikke vet det, beholder du 12:00. Vises på siden **Aksjetransaksjoner**. |
| **Aksjeklasse** | Aksjeklassen for transaksjonen. |
| **Type** | Hva som skjedde. Typen bestemmer koden som rapporteres til Skatteetaten (se nedenfor). |
| **Tidligere eier** | Aksjonæren som eide aksjene før, for eksempel selgeren. Tom for nye aksjer og inngående beholdning. |
| **Ny eier** | Aksjonæren som eier aksjene etter transaksjonen, for eksempel kjøperen eller tegneren. For inngående beholdning: aksjonæren som eide aksjene ved inngangen til året. |
| **Antall aksjer** | Antall aksjer i transaksjonen. |
| **Beløp** | Samlet pris eller verdi for aksjene i transaksjonen. Brukes ikke for inngående beholdning. |
| **Beskrivelse** | En beskrivelse av transaksjonen. |
| **Komplett** | Om transaksjonen har alt den trenger. Bare komplette transaksjoner teller i beholdningene. |

## Typer

Nye aksjer, uten tidligere eier:

| Type | Brukes for |
| --- | --- |
| **Inngående beholdning** | Aksjonærene ved inngangen til det første året du bruker appen. Opprettes av veiviseren. |
| **Stiftelse** | Stifternes aksjer da selskapet ble stiftet. Opprettes av veiviseren. |
| **Nyemisjon** | Aksjer tegnet i en nyemisjon. |
| **Nyemisjon (ansattaksjer)** | Aksjer tegnet av ansatte i en nyemisjon. |
| **Nyemisjon (konvertering av fordring)** | Aksjer utstedt ved konvertering av en fordring. |
| **Nyemisjon (konsernintern overføring)** | Aksjer utstedt ved en konsernintern overføring. |

Overdragelser mellom aksjonærer, med tidligere eier:

| Type | Brukes for |
| --- | --- |
| **Kjøp/salg** | Et salg. Én linje dekker både selgeren (tidligere eier) og kjøperen (ny eier). |
| **Arv** | Aksjer mottatt som arv. |
| **Gave** | Aksjer mottatt som gave. |
| **Arv eller gave med skattemessig kontinuitet** | Arv eller gave der de skattemessige verdiene videreføres. |
| **Avgiftspliktig arv eller gave med skattemessig kontinuitet** | Avgiftspliktig arv eller gave der de skattemessige verdiene videreføres. |
| **Overføring med skattemessig kontinuitet** | Andre overføringer der de skattemessige verdiene videreføres. |
| **Fordeling mellom ektefeller ved skilsmisse** | Aksjer fordelt mellom ektefeller ved skilsmisse. |
| **Konsernintern overføring** | Overføringer mellom selskaper i samme konsern. |
| **Aksjebytte med selskap i utlandet** | Aksjebytte med et selskap i utlandet. |

For nyemisjoner registrerer du også selve nyemisjonen (nye aksjer, pålydende og innbetalt kapital) under **Nyemisjoner**. Se [Kapital og utbytte](capital-and-dividends.md).

## Regler

- En transaksjon for nye aksjer kan ikke ha tidligere eier
- En overdragelse må ha tidligere eier, og tidligere og ny eier kan ikke være samme aksjonær
- En aksjonær kan ikke selge eller gi bort flere aksjer enn aksjonæren eier på det tidspunktet. Hvis en endring ville gi en aksjonær negativ beholdning på et tidspunkt, avvises den, med aksjonær, aksjeklasse og tidspunkt
- Transaksjoner kan endres eller slettes når som helst; det er ingen bokføring. Beholdningene kontrolleres på nytt etter hver endring. Etter at en aksjonærregisteroppgave er sendt inn, når en endring i det året bare Skatteetaten hvis du sender inn en korrigering (se [Tilbakemelding og korrigering](../filing/feedback-and-corrections.md))

En transaksjon som mangler dato, aksjeklasse, ny eier, antall aksjer eller (for en overdragelse) tidligere eier, lagres, men er ikke **Komplett** og teller ikke i beholdningene. Oppsummeringen i veiviseren viser ufullstendige transaksjoner.

## I aksjonærregisteroppgaven

For hver aksjonær viser oppgaven aksjene ved årets start, aksjene som er **Kjøpt eller fått** og **Solgt eller gitt bort** i løpet av året, aksjene ved årets slutt og utbyttet. Transaksjonene bak tallene sendes til Skatteetaten med type, dato, klokkeslett, antall aksjer og beløp.
