---
sidebar_position: 5
---

# Vanlige feilmeldinger

## Exchange not found

Denne feilmeldingen tilsier som regel at mottakeren av bilaget ikke er registrert i Peppol-registeret. Bilaget må da sendes via en annen kanal som for eksempel e-post.

**Løsning**:
- Sjekk at kundens organisasjonsnummer og land/område er korrekt registrert
- Verifiser at kunden er registrert i Peppol-registeret
- Alternativt, bruk en annen dokumentsendingsprofil (f.eks. e-post) for denne kunden

## Organisasjonsnr. må være SE etterfulgt av 12 sifre

Hele meldingen er "Organisasjonsnr. i Selskapsopplysninger må være SE etterfulgt av 12 sifre: organisasjonsnummeret (10 sifre) og 2 sifre til." Den vises når et svensk selskap ikke har lagt inn hele MVA-nummeret.

**Løsning**: Legg inn hele MVA-nummeret i **Selskapsopplysninger**, for eksempel `SE777777777701`.

## Organisasjonsnummeret er ikke gyldig

Organisasjonsnummeret i det svenske selskapets MVA-nummer har feil kontrollsiffer.

**Løsning**: Sjekk om **Organisasjonsnr.** i **Selskapsopplysninger** er skrevet feil.

## Bankgironummeret eller Plusgironummeret har feil antall sifre

Et Bankgironummer må ha 7 til 8 sifre, og et Plusgironummer 2 til 8. Bare sifre, mellomrom og bindestrek er tillatt.

**Løsning**: Rett **Gironr.** (Bankgiro) eller **Plus Giro No.** (Plusgiro) i **Selskapsopplysninger**.

## Bankregistreringsnr. eller SWIFT-kode må ha en verdi

Bankopplysninger som trengs for EHF mangler i **Selskapsopplysninger** eller, for danske selskaper, på bankkontoen som er brukt på bilaget.

**Løsning**: Fyll ut feltet på stedet som er oppgitt i meldingen. Se [Danmark og Sverige](setup/denmark-sweden.md) for hva danske og svenske selskaper må fylle ut.
