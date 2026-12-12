---
sidebar_position: 2
---

# Aksjonærer

Siden **Aksjonærer** viser alle som eier eller har eid aksjer i selskapet, med antall aksjer de eier i dag. Du kan opprette aksjonærer på siden, eller direkte fra aksjonærfeltet i listene i veiviseren.

![Aksjonærer](/img/leap-aro/shareholders.png)

## Aksjonærkort

| Felt | Beskrivelse |
| --- | --- |
| **Nr.** | Aksjonærens nummer i registeret. Neste ledige nummer foreslås. Det sendes ikke til Skatteetaten. |
| **Type** | **Person**, **Virksomhet**, **Utenlandsk person** eller **Utenlandsk virksomhet**. |
| **Navn** | Aksjonærens navn. Må fylles ut. |
| **Fødselsnummer** | For en person: fødselsnummeret eller D-nummeret på 11 sifre. Må fylles ut. Det er maskert på siden. |
| **Organisasjonsnr.** | For en virksomhet: organisasjonsnummeret på 9 sifre. Må fylles ut. |
| **ID for utenlandsk aksjonær** | For en utenlandsk aksjonær: ID-en Skatteetaten har gitt aksjonæren, **UTL** etterfulgt av 9 sifre. La feltet stå tomt hvis aksjonæren ikke har en. |
| **Antall aksjer** | Antall aksjer aksjonæren eier i dag, i alle aksjeklasser. |

Fødselsnumre og organisasjonsnumre kontrolleres når du legger dem inn (lengde og kontrollsiffer).

## Utenlandske aksjonærer

For en utenlandsk person eller virksomhet viser kortet også gruppen **Adresse**: **Adresse**, **Adresse 2**, **Postnr.**, **Poststed** og **Lands-/regionskode**.

- **Lands-/regionskode** må alltid fylles ut for en utenlandsk aksjonær
- En utenlandsk aksjonær **uten** ID for utenlandsk aksjonær må også ha navn, adresse og poststed
- Postnummer er valgfritt, siden noen land ikke har postnummer

Hvis Skatteetaten har gitt den utenlandske aksjonæren en ID (UTL og 9 sifre), legger du den inn på kortet. Adressen er da valgfri.

## Antall aksjer

Beholdningene beregnes fra [aksjetransaksjonene](share-transactions.md). Åpne **Aksjetransaksjoner** på aksjonæren for å se transaksjonene bak tallet.
