# Gefedereerde productpaspoorten

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

Kim Duc Tran · Xianyi Zeng · Xuemei Ding · [Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran)

## Kunnen vier fabrieken de koolstoffactor van een vijfde voorspellen?

Vier textielfabrieken leren samen een koolstoffactor voor het verven. Een nieuwe fabriek werkt anders. Vergelijk het voorspellingsinterval van de vier partners met een lokaal herijkt interval voordat u de paspoortwaarde gebruikt.

[Open het lab](https://kimphuctran.github.io/task-relative-intelligence/experiments/federated-product-passports/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/task-relative-intelligence/raw/refs/heads/master/experiments/federated-product-passports/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*Transferring textile process impact factors between suppliers for use in digital product passports*  
Kim Duc Tran, Xianyi Zeng, Xuemei Ding en Kim Phuc Tran · **In beoordeling**

[![Koolstoffactoren van 40 nieuwe verfpartijen](preview.webp)](https://kimphuctran.github.io/task-relative-intelligence/experiments/federated-product-passports/?lang=nl)

### Achtergrond van het onderzoek

In **2020** ging Kim Phuc Tran een project voor federatief leren in de zorg leiden en sloot hij zich aan bij de Tex-CARE-leerstoel voor circulaire mode. Hoe kan een textielleverancier de onzekerheid controleren van een milieuschatting die in andere fabrieken is geleerd?

Het eerdere manuscript heette *FedLCA-DPP: Federated environmental-factor estimation with calibrated uncertainty and tamper-evident evidence for textile digital product passports*.

## Een eerste experiment

Zet het nieuwe proces vast en probeer 120 lokale kalibratiepartijen. Verandert de gedeelde schatting? Vergelijk het aantal gemiste partijen en de intervalbreedte.

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Gedeelde schatting | Voorspellingsinterval | Testdekking | Interpretatie |
|---|---:|---:|---:|---|
| Nieuw proces | 2.05 | 1.65–2.54 | 52.5% | Het gezamenlijke interval mist het doel van de nieuwe fabriek |
| Lokale herijking | 2.05 | 1.50–2.79 | 92.5% | Lokale kalibratie haalt het doel in deze steekproef |
| Vergelijkbaar proces | 2.05 | 1.65–2.54 | 95% | Het gezamenlijke interval haalt het doel in deze steekproef |

Het gezamenlijke interval is 0.89 kg CO₂e per kg breed en mist 19 van 40 partijen. Controleer lokale gegevens en de proceseenheid voordat u de paspoortwaarde gebruikt.

## Onderzoeksvraag en aannames

De fabrieken en partijen zijn fictief. De resultaten gelden alleen voor dit voorbeeld.

Een gedeeld model kan een plausibele schatting geven en toch de variatie bij een nieuwe leverancier missen. Deze simulatie onderscheidt gefedereerde training van lokale onzekerheidstoetsen voor een digitaal productpaspoort.

```text
w = Σ nᵢwᵢ / Σ nᵢ    ·    Interval = 2 × exp(w ± q)
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Verschillen tussen fabrieken | 0–30 % | 12 % |
| Verschuiving nieuwe fabriek | -40–60 % | 28 % |
| Beoogde dekking | 80–95 % | 90 % |
| Lokale kalibratiepartijen | 0–160 | 0 |

Elke fabriek schat de gemiddelde logverhouding wᵢ ten opzichte van een fictieve factor 2. Eén aggregatieronde weegt de gemiddelden met 30, 40, 50 en 60 trainingspartijen. De factoren wijken −d, −d/3, d/3 en d af van 2, met d als instelling voor fabrieksverschillen. Ook de verschuiving van de nieuwe fabriek geldt ten opzichte van 2. Alle partijen hebben gesimuleerde logruis met standaardafwijking 0,08.

Rangschik absolute logfouten op 40 aparte partijen per partner of op lokale kalibratiepartijen indien beschikbaar. Straal q is de fout op oplopende rang ceil((N + 1) × doelfractie) van N fouten. De dekking op 40 testpartijen is beschrijvend. Overdracht kan uitwisselbaarheid schenden. Het interval betreft één procesfactor en certificeert geen voetafdruk of onderliggende gegevens.

De cijfers komen uit gesimuleerde scenario’s die een onderzoeksvraag illustreren. Ze zijn geen empirische schattingen en tonen de effectiviteit in de praktijk niet aan.

## Uitvoeren en controleren

Sla `index.html` op en open het bestand in een browser. Alle berekeningen en exports gebeuren lokaal. Na het downloaden zijn geen installatie, account, internetverbinding of gegevensupload nodig.

Gebruik Node.js 18 of hoger om het model, de drie voorbeeldscenario’s en de 81 parametercombinaties te controleren.

```bash
node model.test.js
node scenarios.test.js
```

De zelfstandige pagina bevat dezelfde berekening als `model.js`. Voer na een wijziging in het model `node sync.js` uit om de ingesloten versie bij te werken. De tabel en de schermafbeelding in de README tonen de oorspronkelijke instellingen.

[Bekijk de onderzoekssoftware](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Bekijk alle 17 interactieve onderzoekslabs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=nl)
