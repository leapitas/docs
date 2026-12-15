---
sidebar_position: 8
---

# Landsspesifikt oppsett

Noen land har egne krav til elektroniske dokumenter. Denne siden beskriver oppsettet som trengs i tillegg til det generelle oppsettet, for selskaper og kunder i disse landene.

For alle land må du sjekke **ISO-kode** og **MVA-skjema** i **Land/områder**. Se [Tilknyttede oppsett](related-setup.md) for verdiene.

## Danmark

### Kunder

Fyll ut **Lands-/områdekode** og legg inn CVR-nummeret (8 sifre) i **Organisasjonsnr.** på kundekortet.

Noen selskaper er registrert i Peppol med `DK` foran CVR-nummeret, og andre uten. Oppslaget sjekker begge deler og lagrer resultatet på kunden, slik at bilaget sendes til riktig ID. Kjør **Peppol register oppdatering** for kunder som allerede finnes. Se [Oppdatering av profiler basert på Peppol](peppol-profile-update.md).

### Selskapsopplysninger

1. Søk etter **Selskapsopplysninger**
2. Legg inn CVR-nummeret i **Organisasjonsnr.** Det er påkrevd også når du bruker GLN i elektroniske dokumenter
3. Legg inn bankens registreringsnummer i **Bankregistreringsnr.**, og fyll ut **SWIFT-kode**

### Bankkontoer

For bankkontoer du bruker på salgsbilag:

- Hvis **Bankkontonr.** er utfylt, må **Bankregistreringsnr.** ha bankens registreringsnummer
- Hvis **IBAN** er utfylt, må også **SWIFT-kode** være utfylt

Bilaget kan ikke bokføres hvis noe av dette mangler.

## Sverige

### Kunder

Fyll ut **Lands-/områdekode** og legg inn organisasjonsnummeret (10 sifre) eller hele MVA-nummeret i **Organisasjonsnr.** på kundekortet.

Kjør **Peppol register oppdatering** for kunder som allerede finnes. Se [Oppdatering av profiler basert på Peppol](peppol-profile-update.md).

### Selskapsopplysninger

Legg inn hele MVA-nummeret i **Organisasjonsnr.** i **Selskapsopplysninger**: `SE`, organisasjonsnummeret (10 sifre) og de 2 siste sifrene, som vanligvis er `01`. Eksempel: `SE777777777701`.

### Bankgiro og Plusgiro

Legg inn numrene i **Selskapsopplysninger**:

| Nummer | Felt | Antall sifre |
|---|---|---|
| Bankgiro | **Gironr.** | 7 til 8 |
| Plusgiro | **Plus Giro No.** | 2 til 8 |

Du kan skrive numrene med mellomrom og bindestrek.

Bankgiro og Plusgiro sendes på bilag i SEK. Hvis minst ett av dem er utfylt, er **Bankregistreringsnr.** og **SWIFT-kode** ikke påkrevd for disse bilagene. Bilag i andre valutaer sendes bare med bankkonto eller IBAN, og da må **Bankregistreringsnr.** og **SWIFT-kode** være utfylt.

### F-skatt

Hvis selskapet er godkjent for F-skatt, kan du få det oppgitt på bilagene:

1. Søk etter **Logiq oppsett**
2. Under **Sverige** slår du på **Godkjent for F-skatt**

Da står det "Godkänd för F-skatt" på bilagene. Innstillingen er av som standard, og den vises bare når selskapet er svensk. Slå den av hvis godkjenningen trekkes tilbake.

### Betalingsreferanse

Bilag sendes uten betalingsreferanse (OCR-nummer).
