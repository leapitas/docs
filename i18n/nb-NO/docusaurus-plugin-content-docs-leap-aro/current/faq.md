---
sidebar_position: 6
---

# Spørsmål og feilsøking

## Må jeg logge inn i Altinn for å sende inn?

Nei. Når selskapet er [koblet til Altinn](setup/connect-altinn.md), sendes aksjonærregisteroppgaven fra Business Central. Altinn brukes bare én gang, når en person med riktig rolle i selskapet godkjenner tilkoblingen.

## Hvem kan godkjenne tilkoblingen i Altinn?

En person med riktig rolle i selskapet, for eksempel daglig leder eller styreleder. Vedkommende trenger ikke bruke Business Central: send **Godkjenningslenke** fra oppsettet.

## Det åpnet seg ikke noe Altinn-vindu da jeg valgte Koble til Altinn

Kopier **Godkjenningslenke** fra oppsettet eller trinnet **Selskapet** i veiviseren, og åpne den i en nettleser, eller send den til personen som skal godkjenne. Velg deretter **Kontroller tilkobling**.

## Tilkoblingen viser Tilkoblet et annet sted

En annen Business Central-installasjon har allerede koblet til selskapet. Et selskap kan bare være koblet til fra én installasjon om gangen. Send inn fra den installasjonen, eller kontakt Leap IT for å flytte tilkoblingen.

## Hent fra Skatteetaten fylte ikke ut fødselsnumre

Opplysningene fra Skatteetaten kan mangle fødselsnumre og organisasjonsnumre. Åpne aksjonærene det gjelder, og fyll dem ut. Oppsummeringen viser aksjonærene som mangler dem.

## Skatteetaten har ingen aksjonærregisteroppgave fra i fjor

**Hent fra Skatteetaten** bruker den siste aksjonærregisteroppgaven Skatteetaten har behandlet for selskapet. Hvis selskapet ikke har levert før, er det ingenting å hente. Legg da inn aksjonærene og aksjekapitalen ved inngangen til året selv.

## Jeg får ikke sendt inn: knappen mangler

Aksjonærregisteroppgaven kan først sendes inn fra 1. januar året etter inntektsåret. Frem til da står det i siste trinn i veiviseren når du kan sende inn. Oppgaven må også ha status **Klar**, som veiviseren setter når du velger **Neste** i oppsummeringen uten problemer.

## Veiviseren sier at selskapet ikke har lisens

Bestill lisensen under **Lisens** med **Bestill nå**, i oppsettet eller i veiviseren, og send inn på nytt. Hvis lisensen er utløpt, velger du **Forny nå**. Se [Lisens og bestilling](setup/license.md). Hvis du ikke får bestilt, kontakter du Leap IT.

## Veiviseren avviser en aksjetransaksjon

En endring avvises hvis den ville gi en aksjonær negativ beholdning på et tidspunkt. Kontroller dato og antall aksjer, og at aksjene ble ervervet før de ble solgt. For et salg bruker du **Kjøp/salg** med både tidligere og ny eier på én linje.

## Aksjene til aksjonærene stemmer ikke

Oppsummeringen sammenligner aksjene aksjonærene eier med aksjene fra kapitalen (inngående beholdning, stiftelse og nyemisjoner). Kontroller at hver nyemisjon har både nyemisjonslinjen og aksjetransaksjonene til tegnerne, og at ingen transaksjoner er ufullstendige.

## Aksjekapitalen er under 30 000 kroner

Skatteetaten avviser en aksjonærregisteroppgave der aksjekapitalen ved årets slutt, eller ved stiftelsen, er under 30 000 kroner. Kontroller antall aksjer og pålydende.

## Selskapet hadde en splitt, fondsemisjon eller kapitalnedsettelse

Disse hendelsene støttes ikke ennå. Send inn aksjonærregisteroppgaven for det året på en annen måte. Se [Begrensninger](intro.md#begrensninger).

## Kall til Skatteetaten feiler i en sandkasse

I et sandkassemiljø er utgående kall fra utvidelser blokkert som standard. I **Administrasjon av utvidelser** velger du **Enkel Aksjonærregisteroppgave**, velger **Konfigurer** og slår på **Tillat HttpClient-forespørsler**. En sandkasse bruker også testmiljøet til Skatteetaten, som bare tar imot testselskaper. Se [Oppsett for aksjonærregister](setup/setup.md#avansert).

## Noe annet gikk galt

Feilmeldinger avsluttes med en referanse. Kontakt Leap IT på [contact@leapit.no](mailto:contact@leapit.no) og oppgi referansen. **Meldingslogg** på aksjonærregisteroppgaven viser meldingene som er sendt til og mottatt fra Skatteetaten, som hjelper brukerstøtte med å finne problemet.
