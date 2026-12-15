---
sidebar_position: 5
---

# Danmark og Sverige

Enkel EHF kan brukes av selskaper i Norge, Danmark og Sverige, og til å sende bilag til kunder i disse landene. Denne siden beskriver oppsettet som er spesielt for Danmark og Sverige.

## Send til kunder i Danmark og Sverige

1. Søk etter **Land/områder** og sjekk **ISO-kode** og **MVA-skjema** for landet. Se [Tilknyttede oppsett](related-setup.md) for verdiene
2. Fyll ut **Lands-/områdekode** og **Organisasjonsnr.** på kundekortet:
   - **Danske kunder**: CVR-nummeret (8 sifre)
   - **Svenske kunder**: organisasjonsnummeret (10 sifre) eller hele MVA-nummeret
3. Kjør **Peppol register oppdatering** for kunder som allerede finnes. Se [Oppdatering av profiler basert på Peppol](peppol-profile-update.md)

Noen danske selskaper er registrert i Peppol med `DK` foran CVR-nummeret, og andre uten. Oppslaget sjekker begge deler og lagrer resultatet på kunden, slik at bilaget sendes til riktig ID.

## Danske selskaper

### Selskapsopplysninger

1. Søk etter **Selskapsopplysninger**
2. Legg inn CVR-nummeret i **Organisasjonsnr.** Det er påkrevd også når du bruker GLN i elektroniske dokumenter
3. Legg inn bankens registreringsnummer i **Bankregistreringsnr.**, og fyll ut **SWIFT-kode**

### Bankkontoer

For bankkontoer du bruker på salgsbilag:

- Hvis **Bankkontonr.** er utfylt, må **Bankregistreringsnr.** ha bankens registreringsnummer
- Hvis **IBAN** er utfylt, må også **SWIFT-kode** være utfylt

Bilaget kan ikke bokføres hvis noe av dette mangler.

KID brukes bare i den norske versjonen av Business Central.

## Svenske selskaper

### MVA-nummer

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

Svenske bilag sendes uten betalingsreferanse (OCR-nummer).
