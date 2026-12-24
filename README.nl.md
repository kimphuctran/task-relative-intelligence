# Taakgebonden intelligentie

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Wanneer presteren twee inspecteurs bij veranderende omstandigheden beter dan de terugvaloptie?

Twee beeldmodellen hebben hetzelfde foutpercentage op een referentielijn. Controleer dezelfde producten met beide modellen om te zien hoe vaak er precies één fout zit. Kan een eerlijke muntworp op een nieuwe lijn goedkoper zijn dan handmatige controle?

[Open het lab](https://kimphuctran.github.io/task-relative-intelligence/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/task-relative-intelligence/raw/refs/heads/master/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*Robust expert selection under dependence uncertainty*  
Kim Phuc Tran · **In beoordeling**

[![Hoogste verwachte kosten bij verandering van de doellijn](preview.webp)](https://kimphuctran.github.io/task-relative-intelligence/?lang=nl)

### Achtergrond van het onderzoek

De statistische basis ligt in onderzoek naar procesbewaking en meetfouten uit **2014**. Hier is bepalend of twee inspecteurs dezelfde onderdelen verkeerd beoordelen.

Een eerdere versie heette *Task-Relative Intelligence: Dependence Uncertainty, Robust Coverage and Verification Limits*. In de [onderzoeksversie](https://github.com/kimphuctran/robust-expert-selection) worden meer methoden voor de selectie van experts vergeleken.

## Een eerste experiment

Begin met het gepaarde voorbeeld. Houd het fout- en verschilpercentage gelijk en beperk de controle tot 50 producten. Aan welke kant van de lijn voor handmatige controle komt de strategie uit?

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Minimumverschil | Omslagpunt | Hoogste gepaarde kosten | Interpretatie |
|---|---:|---:|---:|---|
| Meerwaarde van paren | 26.13% | 0.462 | 45.93 | Alleen gepaarde gegevens tonen winst aan |
| Kleine verschuiving | 26.13% | 0.462 | 33.39 | Eén model verslaat al de handmatige controle |
| Overlappende fouten | 0.13% | 0.264 | 55.87 | Handmatige controle kan het paar evenaren of verslaan |

Bij 0.36 nat bedragen de maximale kosten per 100 met gepaarde gegevens 45.93 en met alleen foutpercentages 55.90. Handmatige controle kost 50. De controle begrenst hoe vaak beide modellen tegelijk falen.

## Onderzoeksvraag en aannames

Taakgebonden intelligentie beoordeelt een strategie in het licht van de beslissing. Dit voorbeeld laat zien hoe gepaarde gegevens over gedeelde fouten bepalen welke verschuivingen een vaste strategie aankan.

```text
d = max(0, d̂ − √(ln 20 / (2n)))   ·   ρ* = −ln[d + 2√((p − d/2)(1 − p − d/2))]
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Fouten per model | 15–40 % | 18 % |
| Waargenomen verschil | 0–30 % | 30 % |
| Gepaarde producten | 50–3000 | 1000 |
| Verschuivingsbudget | 0–0.6 nats | 0.36 nats |

Elk model heeft een bekende referentiefoutkans p. Een fout kost één punt en handmatige controle een half punt per product. De gepaarde controle meet de fractie d̂ waarvoor precies één model faalt. De eenzijdige 95%-Hoeffdinggrens d veronderstelt n onafhankelijke referentieproducten en een vooraf vastgelegde steekproefgrootte.

De gezamenlijke foutverdeling mag op de doellijn binnen het Kullback–Leiblerbudget afwijken van een mogelijke referentieverdeling. De ongunstigste koppeling gebruikt het kleinste toegestane verschil. Bij ρ* kan de eerlijke loting voor het eerst evenveel kosten als controle. Aparte controles laten d = 0 toe. Deze simulatie betreft één taak.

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

## Verwante experimenten in deze repository

- [Gefedereerde productpaspoorten](https://kimphuctran.github.io/task-relative-intelligence/experiments/federated-product-passports/?lang=nl) · Kunnen vier fabrieken de koolstoffactor van een vijfde voorspellen? [Broncode en aannames](https://github.com/kimphuctran/task-relative-intelligence/tree/master/experiments/federated-product-passports)  
  Bijbehorend manuscript · [*Transferring textile process impact factors between suppliers for use in digital product passports*](https://github.com/kimphuctran/task-relative-intelligence/tree/master/experiments/federated-product-passports#related-manuscript)  
  Kim Duc Tran, Xianyi Zeng, Xuemei Ding en Kim Phuc Tran

[Bekijk alle 17 interactieve onderzoekslabs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=nl)
