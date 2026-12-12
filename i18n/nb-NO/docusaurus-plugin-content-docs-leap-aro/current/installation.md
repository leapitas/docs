---
sidebar_position: 2
---

# Installasjon

Enkel Aksjonærregisteroppgave er tilgjengelig som en app fra Microsoft Marketplace. Installer den direkte fra Business Central.

## Installasjon fra Business Central

1. Søk etter **Administrasjon av utvidelser** i Business Central
2. Klikk **Microsoft AppSource-galleri**
3. Søk etter **Enkel Aksjonærregisteroppgave** og klikk på den
4. Velg **Installer app** for å starte installasjonen
5. Velg språk og klikk **Installer**

## Tillatelser

Utvidelsen har to tillatelsessett. Tildel dem til brukerne som arbeider med aksjeregisteret:

| Tillatelsessett | Navn | Gir tilgang til |
| --- | --- | --- |
| **LEAARFULL** | Aksjonærregister - full | Alt: oppsettet, aksjeregisteret, veiviseren, innsending, tilkobling til Altinn, bestilling av lisens og meldingsloggen |
| **LEAARREAD** | Aksjonærregister - lese | Se aksjeregisteret og aksjonærregisteroppgavene. Gir ikke tilgang til meldingsloggen |

1. Søk etter **Brukere** i Business Central
2. Åpne brukeren
3. Legg til **LEAARFULL** eller **LEAARREAD** under **Brukertillatelsessett**

Brukeren som kobler selskapet til Altinn og bestiller lisensen, trenger **LEAARFULL**.

Fødselsnumre er maskert på sidene. Meldingsloggen og de nedlastede filene inneholder fødselsnumre, så gi **LEAARFULL** bare til brukere som trenger det.

## Hvor du finner det

Søk etter **Aksjonærregisteroppgaver** i Business Central. Her starter du veiviseren med **Ny aksjonærregisteroppgave**. Resten av aksjeregisteret når du fra samme side: **Aksjonærer**, **Aksjetransaksjoner**, **Aksjeklasser**, **Kapitalhendelser** og **Utbyttehendelser** ligger under handlingsgruppen **Aksjeregister**, ved siden av **Oppsett**. **Meldingslogg** ligger under **Relatert**.

## Neste steg

1. Kontroller [oppsettet](setup/setup.md)
2. [Koble selskapet til Altinn](setup/connect-altinn.md)
3. [Bestill lisens](setup/license.md)
4. [Send inn aksjonærregisteroppgaven med veiviseren](filing/guide.md)

Du kan også gjøre steg 1 til 3 i de første trinnene i veiviseren.
