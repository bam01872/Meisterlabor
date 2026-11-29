/* ===== Version 17 · ReHa: Übungsaufgaben (3 je Thema), Zuordnung der Prüfungsaufgaben, Nachschlagen ===== */
Object.assign(CASEM,{'Wiederholtes Zuspätkommen':0,'Kündigung im November':0,'Befristung und Schwangerschaft':1,'Schwanger in der Lackiererei':1,'Sonderschichten und Betriebsrat':2,'Unfall an der Presse':4,'Neuer Reiniger im Lager':4,'Azubi in der Spätschicht':7,'Spannvorrichtungen mit Rissen':8,'Umweltmanagement im Betrieb':9,'Rückruf eines Netzteils':10,'Datenpanne im Büro':11,'Aufhebungsvertrag und Zeugnis':12});
UEB.push(
/* 0 Arbeitsvertrag & Kündigung */
{f:'reha',m:0,id:'reha0-1',art:'e',t:'Wirksam oder nicht?',txt:'Die Metallbau Huber GmbH hat 60 Beschäftigte und einen Betriebsrat. Entscheide bei jeder Kündigung, ob sie formal wirksam ist.',opts:['wirksam','unwirksam'],it:[
 ['Die Personalleiterin schickt die Kündigung als PDF mit eingescannter Unterschrift per E-Mail.',1,'Eine eingescannte Unterschrift ersetzt nicht die eigenhändige Unterschrift auf dem Original (§ 623 BGB).'],
 ['Der Betriebsrat wurde angehört. Der Geschäftsführer übergibt das unterschriebene Original im Beisein einer Zeugin.',0,'Original mit Unterschrift, Zugang durch Übergabe mit Zeugin, Betriebsrat vorher angehört.'],
 ['Ein neuer Mitarbeiter ist im 4. Monat seiner sechsmonatigen Probezeit. Er erhält nach Anhörung des Betriebsrats eine schriftliche Kündigung mit 2 Wochen Frist.',0,'In der Probezeit gilt eine Frist von 2 Wochen (§ 622 Abs. 3 BGB). Das Kündigungsschutzgesetz greift erst nach 6 Monaten.'],
 ['Die Kündigung wird am Montag übergeben. Den Betriebsrat informiert die Personalabteilung am Dienstag.',1,'Der Betriebsrat muss vor der Kündigung angehört werden. Eine nachträgliche Information heilt das nicht (§ 102 BetrVG).']]},
{f:'reha',m:0,id:'reha0-2',art:'b',t:'Bis wann läuft das Arbeitsverhältnis?',txt:'Herr A. ist seit 9 Jahren im Betrieb. Er bekommt die ordentliche Kündigung des Arbeitgebers am Dienstag, 10.03.2026, persönlich übergeben. Im Vertrag steht nur „gesetzliche Kündigungsfristen“.',fr:[
 ['An welchem Tag endet das Arbeitsverhältnis frühestens?',['31.05.2026','10.06.2026','30.06.2026','30.09.2026'],2],
 ['Bis wann muss Herr A. spätestens Klage einreichen, wenn er sich wehren will?',['24.03.2026','31.03.2026','01.04.2026','10.04.2026'],1]],
 st:['Betriebszugehörigkeit 9 Jahre, also gilt die Stufe „ab 8 Jahren“: 3 Monate zum Monatsende (§ 622 Abs. 2 BGB).','Die Frist läuft ab Zugang am 10.03.2026. Drei Monate später ist der 10.06.2026.','Es geht nur zum Monatsende: Das Arbeitsverhältnis endet am <b>Dienstag, 30.06.2026</b>.','Klagefrist 3 Wochen ab Zugang (§ 4 KSchG): Der Zugangstag zählt nicht mit, die Frist endet am gleichen Wochentag drei Wochen später, am <b>Dienstag, 31.03.2026</b>.']},
{f:'reha',m:0,id:'reha0-3',art:'t',t:'Die Abmahnung vorbereiten',txt:'Ein Mitarbeiter Deiner Schicht kommt zum dritten Mal in vier Wochen ohne Entschuldigung zu spät. Die Personalleitung bittet Dich, die Abmahnung vorzubereiten. Nenne die Bestandteile einer Abmahnung und formuliere den Kernsatz für diesen Fall.',eh:[
 'Konkretes Fehlverhalten mit Datum und Uhrzeit beschreiben, z. B. „am 03.11., 10.11. und 24.11.2026 jeweils 20 bis 35 Minuten nach Schichtbeginn“.',
 'Die verletzte Pflicht benennen und das Verhalten rügen: pünktlicher Arbeitsbeginn nach dem Arbeitsvertrag.',
 'Warnung: Im Wiederholungsfall drohen arbeitsrechtliche Folgen bis zur Kündigung.',
 'Schriftlich zur Beweissicherung, Zugang dokumentieren, Kopie in die Personalakte.']},
/* 1 Arbeitszeit, Urlaub & Schutzrechte */
{f:'reha',m:1,id:'reha1-1',art:'e',t:'Passt der Schichtplan zum Arbeitszeitgesetz?',txt:'Du planst die Schichten für die nächste Woche. Prüfe jede Planung.',opts:['erlaubt','nicht erlaubt'],it:[
 ['Am Mittwoch arbeitet Frau S. 10 Stunden. Im Durchschnitt von 24 Wochen kommt sie auf 8 Stunden je Werktag.',0,'Bis zu 10 Stunden sind erlaubt, wenn der Durchschnitt von 8 Stunden in 6 Monaten oder 24 Wochen eingehalten wird (§ 3 ArbZG).'],
 ['Herr T. hat am Montag Spätschicht bis 22:00 Uhr und am Dienstag Frühschicht ab 6:00 Uhr.',1,'Zwischen 22:00 und 6:00 Uhr liegen nur 8 Stunden. Nötig sind mindestens 11 Stunden Ruhezeit (§ 5 ArbZG).'],
 ['Bei 7 Stunden Arbeit plant ihr zwei Pausen zu je 15 Minuten.',0,'Bei mehr als 6 bis 9 Stunden sind 30 Minuten Pause Pflicht. Blöcke von mindestens 15 Minuten sind erlaubt (§ 4 ArbZG).'],
 ['Bei 9,5 Stunden Arbeit bekommt das Team 30 Minuten Pause.',1,'Bei mehr als 9 Stunden sind 45 Minuten Pause Pflicht (§ 4 ArbZG).']]},
{f:'reha',m:1,id:'reha1-2',art:'b',t:'Wie viel Urlaub steht zu?',txt:'Rechne mit dem gesetzlichen Mindesturlaub nach dem Bundesurlaubsgesetz (24 Werktage bei 6 Arbeitstagen pro Woche).',fr:[
 ['Frau M. arbeitet in Teilzeit an 4 Tagen pro Woche. Wie viele Urlaubstage hat sie mindestens im Jahr?',['12 Tage','16 Tage','20 Tage','24 Tage'],1],
 ['Herr P. (5-Tage-Woche) beginnt am 01.09. Wie viele Urlaubstage hat er im Eintrittsjahr mindestens?',['5 Tage','6 Tage','7 Tage','20 Tage'],2]],
 st:['Umrechnung auf die Arbeitstage: 24 Werktage ÷ 6 × 4 Arbeitstage = <b>16 Urlaubstage</b> für Frau M.','Herr P. erfüllt die Wartezeit von 6 Monaten im Eintrittsjahr nicht mehr. Er bekommt Teilurlaub: 1/12 je vollem Monat (§ 5 BUrlG).','Jahresurlaub bei 5-Tage-Woche: 24 ÷ 6 × 5 = 20 Tage. September bis Dezember sind 4 volle Monate: 20 × 4 ÷ 12 = 6,67 Tage.','Bruchteile ab einem halben Tag werden aufgerundet: <b>7 Urlaubstage</b>.']},
{f:'reha',m:1,id:'reha1-3',art:'t',t:'Schwanger in der Montage',txt:'Eine Mitarbeiterin aus der Montage teilt Dir mit, dass sie schwanger ist. Sie hebt regelmäßig Teile mit 12 kg und arbeitet im Wechsel in der Spätschicht bis 22 Uhr. Was veranlasst Du?',eh:[
 'Die Aufsichtsbehörde unverzüglich benachrichtigen (§ 27 MuSchG).',
 'Die Gefährdungsbeurteilung für ihren Arbeitsplatz konkretisieren und Schutzmaßnahmen festlegen (§ 10 MuSchG).',
 'Kein regelmäßiges Heben schwerer Lasten mehr: Arbeitsplatz umgestalten, z. B. Hebehilfe oder andere Teile.',
 'Keine Arbeit zwischen 20 und 6 Uhr ohne Genehmigung der Behörde, also keine Spätschicht bis 22 Uhr (§ 5 MuSchG). Höchstens 8,5 Stunden täglich.',
 'Rangfolge: Arbeitsplatz umgestalten, sonst anderer Arbeitsplatz, erst zuletzt Beschäftigungsverbot (§ 13 MuSchG). Die Mitarbeiterin informieren, die Mitteilung vertraulich behandeln.']},
/* 2 Betriebsverfassung & Tarifrecht */
{f:'reha',m:2,id:'reha2-1',art:'e',t:'Welches Recht hat der Betriebsrat?',txt:'Ordne jedem Vorhaben das Beteiligungsrecht des Betriebsrats zu.',opts:['Mitbestimmung','Anhörung','Unterrichtung'],it:[
 ['Die Geschäftsleitung will eine Zeiterfassung per Chipkarte einführen.',0,'Technische Einrichtungen, die Verhalten oder Leistung überwachen können, sind mitbestimmungspflichtig (§ 87 Abs. 1 Nr. 6 BetrVG).'],
 ['Einem Mitarbeiter soll ordentlich gekündigt werden.',1,'Vor jeder Kündigung ist der Betriebsrat anzuhören, sonst ist sie unwirksam (§ 102 BetrVG).'],
 ['Für vier Wochen sollen in der Abteilung Überstunden gefahren werden.',0,'Die vorübergehende Verlängerung der Arbeitszeit ist mitbestimmungspflichtig (§ 87 Abs. 1 Nr. 3 BetrVG).'],
 ['Der Betrieb plant, eine neue Fräsmaschine zu kaufen.',2,'Bei der Planung technischer Anlagen ist der Betriebsrat rechtzeitig zu unterrichten und zu beraten (§ 90 BetrVG). Ein Mitbestimmungsrecht über den Kauf hat er nicht.']]},
{f:'reha',m:2,id:'reha2-2',art:'b',t:'Größe und Gremien',txt:'Die Kunststoff Weber GmbH hat einen Betrieb mit 85 wahlberechtigten Arbeitnehmern.',fr:[
 ['Wie viele Mitglieder hat der Betriebsrat?',['1','3','5','7'],2],
 ['Ab welcher Größe muss das Unternehmen einen Wirtschaftsausschuss bilden?',['ab 20 Arbeitnehmern','mehr als 100 ständig Beschäftigte','ab 200 Arbeitnehmern','ab 500 Arbeitnehmern'],1]],
 st:['Die Größe steht in § 9 BetrVG: 5 bis 20 Arbeitnehmer 1 Mitglied, 21 bis 50 drei, 51 bis 100 fünf, 101 bis 200 sieben.','85 wahlberechtigte Arbeitnehmer liegen in der Stufe 51 bis 100: <b>5 Mitglieder</b>.','Ein Wirtschaftsausschuss wird in Unternehmen mit <b>mehr als 100 ständig beschäftigten Arbeitnehmern</b> gebildet (§ 106 BetrVG). Die Weber GmbH braucht also keinen.']},
{f:'reha',m:2,id:'reha2-3',art:'t',t:'Tarifvertrag erklären',txt:'Ein Mitarbeiter kommt zu Dir: Im Tarifvertrag stehen 30 Urlaubstage, in seinem Arbeitsvertrag nur 28. Der Betrieb ist tarifgebunden, er ist Gewerkschaftsmitglied. Erkläre ihm, was gilt, und dazu Günstigkeitsprinzip und Friedenspflicht.',eh:[
 'Der Tarifvertrag ist ein Vertrag zwischen Gewerkschaft und Arbeitgeber oder Arbeitgeberverband und gilt bei beiderseitiger Tarifbindung unmittelbar und zwingend.',
 'Der Tarifvertrag setzt Mindestbedingungen. Eine schlechtere Regelung im Arbeitsvertrag gilt nicht, er hat Anspruch auf 30 Tage.',
 'Günstigkeitsprinzip: Abweichungen zugunsten des Arbeitnehmers sind erlaubt, z. B. 32 Tage im Arbeitsvertrag.',
 'Friedenspflicht: Während der Laufzeit des Tarifvertrags darf über die darin geregelten Punkte nicht gestreikt werden.']},
/* 3 Sozialversicherung & Entgelt */
{f:'reha',m:3,id:'reha3-1',art:'e',t:'Wer zahlt?',txt:'Ordne zu, welcher Träger der Sozialversicherung in der Regel zuständig ist.',opts:['Krankenkasse','Berufsgenossenschaft','Rentenversicherung','Agentur für Arbeit'],it:[
 ['Ein Mitarbeiter stürzt auf dem direkten Weg zur Arbeit mit dem Fahrrad.',1,'Wegeunfälle auf dem direkten Weg sind in der gesetzlichen Unfallversicherung versichert. Träger ist die Berufsgenossenschaft.'],
 ['Eine Mitarbeiterin ist seit 8 Wochen krank. Die Entgeltfortzahlung ist ausgelaufen.',0,'Nach 6 Wochen Entgeltfortzahlung durch den Arbeitgeber zahlt die Krankenkasse Krankengeld.'],
 ['Nach einer Bandscheibenoperation soll eine Reha die Erwerbsfähigkeit erhalten.',2,'Leistungen zur medizinischen Rehabilitation, die die Erwerbsfähigkeit erhalten sollen, trägt in der Regel die Rentenversicherung.'],
 ['Wegen eines Auftragseinbruchs wird in der Fertigung kurzgearbeitet.',3,'Kurzarbeitergeld zahlt die Agentur für Arbeit aus der Arbeitslosenversicherung.']]},
{f:'reha',m:3,id:'reha3-2',art:'b',t:'Arbeitnehmeranteil berechnen',txt:'Bruttoentgelt 3.200 € im Monat, kein Wohnsitz in Sachsen. Rechne mit den Sätzen 2026: RV 9,3 %, KV 7,3 % + 1,45 % Zusatzbeitrag, PV 1,8 %, AV 1,3 %.',fr:[
 ['Wie hoch ist der Arbeitnehmeranteil zur Sozialversicherung für eine Mutter von einem Kind?',['338,40 €','560,00 €','676,80 €','696,00 €'],2],
 ['Wie hoch ist er für einen kinderlosen 30-Jährigen mit gleichem Brutto?',['676,80 €','696,00 €','715,20 €','783,00 €'],1]],
 st:['Arbeitnehmeranteil mit Kind: 9,3 % + 8,75 % + 1,8 % + 1,3 % = 21,15 %.','3.200 € × 21,15 % = <b>676,80 €</b>.','Kinderlose ab 23 Jahren zahlen 0,6 % Zuschlag zur Pflegeversicherung allein: 21,15 % + 0,6 % = 21,75 %.','3.200 € × 21,75 % = <b>696,00 €</b>.']},
{f:'reha',m:3,id:'reha3-3',art:'t',t:'Die erste Abrechnung erklären',txt:'Ein neuer Mitarbeiter wundert sich über seine erste Abrechnung: „Warum bleibt vom Brutto so wenig übrig, und wer zahlt eigentlich was?“ Erkläre es ihm.',eh:[
 'Die fünf Zweige: Kranken-, Pflege-, Renten-, Arbeitslosen- und Unfallversicherung.',
 'Kranken-, Pflege-, Renten- und Arbeitslosenversicherung zahlen Arbeitnehmer und Arbeitgeber etwa je zur Hälfte, zusammen gut 21 % für den Arbeitnehmer.',
 'Die Unfallversicherung zahlt der Arbeitgeber allein.',
 'Dazu kommen Lohnsteuer nach Steuerklasse und gegebenenfalls Solidaritätszuschlag und Kirchensteuer.',
 'Netto = Brutto − Steuern − Arbeitnehmeranteile zur Sozialversicherung. Oberhalb der Beitragsbemessungsgrenze steigen die Beiträge nicht weiter.']},
/* 4 Arbeitsschutz & Arbeitssicherheit */
{f:'reha',m:4,id:'reha4-1',art:'e',t:'T, O oder P?',txt:'Ordne jede Maßnahme dem TOP-Prinzip zu.',opts:['technisch','organisatorisch','personenbezogen'],it:[
 ['Eine Absaugung direkt an der Schleifmaschine',0,'Die Gefahr wird an der Quelle durch Technik verringert.'],
 ['Gehörschutz in der Stanzerei',2,'Persönliche Schutzausrüstung kommt erst, wenn Technik und Organisation nicht reichen.'],
 ['Rotation, damit niemand länger als zwei Stunden am lauten Platz arbeitet',1,'Die Arbeit wird anders organisiert, die Lärmquelle bleibt.'],
 ['Zweihandschaltung an der Presse',0,'Die Schutzeinrichtung sorgt technisch dafür, dass die Hände außerhalb des Gefahrbereichs sind.'],
 ['Betriebsanweisung und jährliche Unterweisung',1,'Regeln und Information sind organisatorische Maßnahmen.']]},
{f:'reha',m:4,id:'reha4-2',art:'b',t:'Anzeige und Ersthelfer',txt:'Am Montag, 09.11.2026, klemmt sich ein Mitarbeiter die Hand. Er ist danach bis einschließlich Donnerstag, 12.11.2026, arbeitsunfähig.',fr:[
 ['Muss der Unfall der Berufsgenossenschaft angezeigt werden?',['Ja, innerhalb von 3 Tagen','Nein, aber Eintrag ins Verbandbuch','Nein, gar nichts zu tun'],1],
 ['In der Halle arbeiten 64 Versicherte gleichzeitig. Wie viele Ersthelfer brauchst Du dort mindestens?',['5','6','7','10'],2]],
 st:['Anzeigepflichtig ist ein Unfall bei Arbeitsunfähigkeit von <b>mehr als 3 Kalendertagen</b>. Der Unfalltag zählt nicht mit.','Arbeitsunfähig ist er am 10., 11. und 12.11., also genau 3 Tage. Das ist nicht mehr als 3: keine Unfallanzeige.','Jede Verletzung gehört aber ins Verbandbuch (5 Jahre aufbewahren).','In Produktionsbetrieben mit mehr als 20 anwesenden Versicherten sind 10 % als Ersthelfer nötig: 64 × 10 % = 6,4.','Aufgerundet auf ganze Personen: <b>7 Ersthelfer</b>.']},
{f:'reha',m:4,id:'reha4-3',art:'t',t:'Unterweisung an der Bandsäge',txt:'Eine neue Mitarbeiterin soll nächste Woche an der Bandsäge arbeiten. Du sollst sie unterweisen. Was gehört zu einer wirksamen Unterweisung?',eh:[
 'Vor Aufnahme der Tätigkeit unterweisen und danach regelmäßig, mindestens jährlich (§ 12 ArbSchG).',
 'Inhalt aus der Gefährdungsbeurteilung und der Betriebsanweisung der Maschine.',
 'Am Arbeitsplatz zeigen und vormachen, dann nachmachen lassen, in einer Sprache, die sie versteht.',
 'Schutzeinrichtungen, persönliche Schutzausrüstung, Verhalten bei Störungen und im Notfall erklären.',
 'Unterweisung mit Datum, Inhalt und Unterschrift dokumentieren und später prüfen, ob sie wirkt.']},
/* 5 Umwelt- & Wirtschaftsrecht */
{f:'reha',m:5,id:'reha5-1',art:'e',t:'Welche Stufe der Abfallhierarchie?',txt:'Ordne jede Maßnahme der Abfallhierarchie des Kreislaufwirtschaftsgesetzes zu.',opts:['Vermeidung','Wiederverwendung','Recycling','energetisch','Beseitigung'],it:[
 ['Der Kühlschmierstoff wird gepflegt und hält dadurch doppelt so lange.',0,'Es entsteht gar nicht erst Abfall. Vermeidung steht ganz oben.'],
 ['Defekte Paletten werden repariert und wieder eingesetzt.',1,'Ein Abfall wird geprüft und repariert, damit er wieder für den gleichen Zweck genutzt werden kann: Vorbereitung zur Wiederverwendung.'],
 ['Metallspäne gehen sortenrein zum Schrotthändler und werden eingeschmolzen.',2,'Aus dem Abfall wird wieder Rohstoff: Recycling.'],
 ['Holzreste werden in einem Heizkraftwerk verbrannt, um Energie zu gewinnen.',3,'Energetische Verwertung ist sonstige Verwertung. Sie kommt erst nach dem Recycling.'],
 ['Asbesthaltige Platten kommen auf eine dafür zugelassene Deponie.',4,'Was nicht verwertet werden kann, wird beseitigt. Das ist die letzte Stufe.']]},
{f:'reha',m:5,id:'reha5-2',art:'b',t:'Anlage und Altöl',txt:'Dein Betrieb betreibt eine Lackieranlage, die nach dem Bundes-Immissionsschutzgesetz genehmigt ist. In der Instandhaltung fällt Altöl an.',fr:[
 ['Die Lackieranlage soll wesentlich erweitert werden. Wer muss vorher zustimmen?',['der Betriebsrat','die zuständige Behörde','die Berufsgenossenschaft','niemand, das entscheidet der Betreiber'],1],
 ['Wie entsorgst Du das Altöl richtig?',['mit dem Restmüll','stark verdünnt in den Abfluss','getrennt sammeln, kennzeichnen, an einen zugelassenen Entsorger geben','im eigenen Heizkessel verbrennen'],2]],
 st:['Genehmigungsbedürftige Anlagen brauchen für eine wesentliche Änderung eine neue <b>Genehmigung der zuständigen Behörde</b> (BImSchG).','Altöl ist gefährlicher Abfall. Es wird getrennt und dicht gesammelt, gekennzeichnet und mit Nachweis an einen <b>zugelassenen Entsorger</b> gegeben (KrWG).','Ins Abwasser oder in den Boden darf es nie gelangen (Wasserhaushaltsgesetz).']},
{f:'reha',m:5,id:'reha5-3',art:'t',t:'Ein billigerer Reiniger',txt:'Ein Lieferant bietet einen deutlich billigeren Reiniger für die Teilewäsche an. Prüfe ihn aus Umwelt- und Rechtssicht. Worauf achtest Du?',eh:[
 'Sicherheitsdatenblatt anfordern und die Gefahrstoffeinstufung prüfen. Gibt es einen weniger gefährlichen Ersatzstoff?',
 'Wassergefährdung: dichte Lagerung mit Auffangwanne, kein Eintrag ins Abwasser (Wasserhaushaltsgesetz).',
 'Entsorgung von Resten und Gebinden nach dem Kreislaufwirtschaftsgesetz klären, gefährliche Abfälle getrennt sammeln.',
 'Lösemittelgehalt und Emissionen prüfen (Bundes-Immissionsschutzgesetz).',
 'Betriebsanweisung anpassen und die Beschäftigten unterweisen.']},
/* 6 Haftung, Direktionsrecht & Zeugnis */
{f:'reha',m:6,id:'reha6-1',art:'e',t:'Wie haftet der Mitarbeiter?',txt:'Bei betrieblich veranlasster Tätigkeit hängt die Haftung vom Grad des Verschuldens ab. Ordne zu.',opts:['gar nicht','anteilig','in der Regel voll'],it:[
 ['Ein Staplerfahrer fährt vorsichtig, rutscht aber auf einer frisch verschütteten Ölspur gegen ein Regal.',0,'Leichteste Fahrlässigkeit: Das kann jedem passieren. Der Arbeitgeber trägt den Schaden.'],
 ['Ein Mitarbeiter vergisst nach Schichtende, die Kühlmittelzufuhr zu schließen. Die Maschine wird beschädigt.',1,'Mittlere Fahrlässigkeit: Der Schaden wird nach den Umständen geteilt.'],
 ['Ein Mitarbeiter fährt den Stapler mit 1,1 Promille.',2,'Grobe Fahrlässigkeit: In der Regel haftet er voll. Bei sehr hohem Schaden im Verhältnis zum Verdienst kann die Haftung begrenzt werden.'],
 ['Ein Mitarbeiter zerbricht aus Ärger absichtlich ein Messwerkzeug.',2,'Vorsatz: volle Haftung.']]},
{f:'reha',m:6,id:'reha6-2',art:'b',t:'Was deckt das Direktionsrecht?',txt:'Im Arbeitsvertrag von Herrn F. steht als Tätigkeit „Maschinenbediener in der Fertigung“.',fr:[
 ['Du setzt ihn für zwei Wochen an eine gleichwertige Maschine in derselben Halle. Geht das?',['Ja, über das Direktionsrecht','Nur mit seiner Zustimmung oder einer Änderungskündigung'],0],
 ['Er soll dauerhaft als Lagerhelfer mit geringerer Vergütung arbeiten. Geht das einseitig?',['Ja, über das Direktionsrecht','Nur mit seiner Zustimmung oder einer Änderungskündigung'],1]],
 st:['Das Direktionsrecht (§ 106 GewO) erlaubt, Inhalt, Ort und Zeit der Arbeit nach billigem Ermessen zu bestimmen, im Rahmen des Arbeitsvertrags.','Eine gleichwertige Maschine in derselben Halle bleibt im Rahmen „Maschinenbediener“: <b>Direktionsrecht</b>.','Eine andere, geringer bezahlte Tätigkeit ändert den Vertrag. Dafür braucht es die <b>Zustimmung oder eine Änderungskündigung</b>.','Hinweis: Eine Versetzung für länger als einen Monat braucht in Unternehmen mit mehr als 20 Wahlberechtigten außerdem die Zustimmung des Betriebsrats (§ 99 BetrVG).']},
{f:'reha',m:6,id:'reha6-3',art:'t',t:'Stichpunkte für ein Zeugnis',txt:'Ein langjähriger Mitarbeiter verlässt den Betrieb. Die Personalabteilung bittet Dich um Stichpunkte für sein qualifiziertes Zeugnis. Was gehört hinein, was ist verboten?',eh:[
 'Angaben zur Person, Art und Dauer der Tätigkeit mit den wichtigsten Aufgaben.',
 'Leistung (Fachwissen, Arbeitsweise, Ergebnisse) und Verhalten gegenüber Vorgesetzten, Kollegen und Kunden.',
 'Wahr und wohlwollend formulieren (§ 109 GewO).',
 'Verboten sind versteckte Codes und Angaben zu Krankheiten, Betriebsratstätigkeit oder einzelnen Abmahnungen.',
 'Ausstellungsdatum und Unterschrift. Elektronisch nur mit Einwilligung und qualifizierter elektronischer Signatur.']},
/* 7 Ausbildung & Jugendarbeitsschutz */
{f:'reha',m:7,id:'reha7-1',art:'e',t:'Darf Lea das?',txt:'Lea ist 16 Jahre alt und Auszubildende in Deinem Betrieb. Prüfe die Planung nach dem Jugendarbeitsschutzgesetz.',opts:['erlaubt','nicht erlaubt'],it:[
 ['Freitag von 7:00 bis 15:30 Uhr mit 30 Minuten Pause, also 8 Stunden Arbeit.',1,'Bei mehr als 6 Stunden stehen Jugendlichen 60 Minuten Pause zu (§ 11 JArbSchG).'],
 ['Arbeit bis 20:00 Uhr in einem Betrieb mit nur einer Schicht.',0,'Jugendliche dürfen zwischen 6 und 20 Uhr beschäftigt werden (§ 14 JArbSchG).'],
 ['Nach einem Berufsschultag mit 6 Unterrichtsstunden zu 45 Minuten soll sie noch in den Betrieb kommen (einmal in der Woche).',1,'An einem Berufsschultag mit mehr als 5 Unterrichtsstunden darf sie einmal in der Woche nicht mehr beschäftigt werden (§ 9 JArbSchG).'],
 ['Ende am Donnerstag um 19:00 Uhr, Beginn am Freitag um 7:00 Uhr.',0,'Dazwischen liegen 12 Stunden Freizeit. Das ist genau das Minimum (§ 13 JArbSchG).']]},
{f:'reha',m:7,id:'reha7-2',art:'b',t:'Vergütung und Probezeit',txt:'Dein Betrieb ist nicht tarifgebunden. Ein Auszubildender beginnt seine Ausbildung im Jahr 2026.',fr:[
 ['Wie hoch ist die Mindestausbildungsvergütung im 2. Ausbildungsjahr?',['724 €','854 €','977 €','1.014 €'],1],
 ['Welche Probezeit darf im Ausbildungsvertrag stehen?',['2 Wochen','3 Monate','6 Monate','gar keine'],1]],
 st:['Mindestausbildungsvergütung bei Beginn 2026 (§ 17 BBiG): 724 € im 1. Jahr, im 2. Jahr 18 % mehr: 724 € × 1,18 = <b>854 €</b> (gerundet).','Die Probezeit beträgt mindestens 1 und höchstens 4 Monate (§ 20 BBiG). Von den Antworten passt nur <b>3 Monate</b>.']},
{f:'reha',m:7,id:'reha7-3',art:'t',t:'Der erste Ausbildungstag',txt:'Nächste Woche beginnt ein 16-jähriger Auszubildender bei Dir. Was musst Du vorher klären und am ersten Tag tun?',eh:[
 'Ausbildungsvertrag schriftlich vor Beginn, Eintragung bei der IHK beantragt.',
 'Bescheinigung über die ärztliche Erstuntersuchung liegt vor (§ 32 JArbSchG).',
 'Ausbilder benannt, betrieblicher Ausbildungsplan und Ausbildungsnachweis (Berichtsheft) erklärt.',
 'Unterweisung zu Unfall- und Gesundheitsgefahren vor der ersten Tätigkeit (§ 29 JArbSchG).',
 'Arbeits- und Pausenzeiten nach dem Jugendarbeitsschutzgesetz planen, eine Ansprechperson zur Seite stellen.']},
/* 8 Vertragsrecht & Gewährleistung */
{f:'reha',m:8,id:'reha8-1',art:'e',t:'Welcher Vertrag liegt vor?',txt:'Ordne zu: Wird eine Sache verkauft, ein Erfolg geschuldet oder nur eine Tätigkeit?',opts:['Kaufvertrag','Werkvertrag','Dienstvertrag'],it:[
 ['Eine Fachfirma soll die defekte Klimaanlage reparieren, damit sie wieder läuft.',1,'Geschuldet ist der Erfolg, die funktionierende Anlage.'],
 ['Ein Trainer schult Deine Mitarbeiter einen Tag lang in Tabellenkalkulation.',2,'Geschuldet ist die Schulung als Tätigkeit, nicht ein bestimmter Lernerfolg.'],
 ['Der Betrieb bestellt 500 Normschrauben beim Großhändler.',0,'Übergabe und Eigentum gegen Kaufpreis (§ 433 BGB).'],
 ['Ein Malerbetrieb streicht die Halle neu.',1,'Geschuldet ist das fertige Werk, die gestrichene Halle.']]},
{f:'reha',m:8,id:'reha8-2',art:'b',t:'Wann verjährt der Anspruch?',txt:'Zwei Fälle aus dem Einkauf.',fr:[
 ['Eine neue Maschine wird am Dienstag, 12.05.2026, geliefert. Bis wann verjähren die Mängelansprüche?',['12.05.2027','12.05.2028','31.12.2028','12.05.2031'],1],
 ['Eine Reparaturrechnung Deines Betriebs an einen Kunden ist am 15.03.2026 fällig. Wann verjährt die Zahlungsforderung?',['15.03.2028','31.12.2028','15.03.2029','31.12.2029'],3]],
 st:['Mängelansprüche beim Kauf beweglicher Sachen verjähren in 2 Jahren ab Ablieferung (§ 438 BGB): <b>12.05.2028</b>.','Die Zahlungsforderung unterliegt der regelmäßigen Verjährung von 3 Jahren (§ 195 BGB).','Sie beginnt mit dem Schluss des Jahres, in dem der Anspruch entstanden ist: 31.12.2026. Plus 3 Jahre: <b>31.12.2029</b>.']},
{f:'reha',m:8,id:'reha8-3',art:'t',t:'Lieferung drei Wochen zu spät',txt:'Ein Lieferant liefert bestellte Bauteile drei Wochen nach dem vereinbarten Termin. Die Montage stand zwei Tage still. Was muss vorliegen, damit Dein Betrieb Schadensersatz wegen Verzug verlangen kann, und was tust Du jetzt?',eh:[
 'Die Leistung war fällig und wurde nicht erbracht.',
 'Mahnung, außer der Liefertermin war nach dem Kalender bestimmt (dann ist sie entbehrlich, § 286 Abs. 2 BGB).',
 'Der Lieferant hat die Verspätung zu vertreten (das wird vermutet).',
 'Den Schaden nachweisen: Stillstandszeiten und Kosten dokumentieren.',
 'Einkauf und Geschäftsleitung schriftlich informieren. Bei weiteren Lieferungen eine Frist setzen, danach ist Rücktritt möglich.']},
/* 9 Umweltmanagement & Nachhaltigkeit */
{f:'reha',m:9,id:'reha9-1',art:'e',t:'Plan, Do, Check oder Act?',txt:'Der Betrieb führt ein Umweltmanagement nach ISO 14001 ein. Ordne die Schritte dem PDCA-Zyklus zu.',opts:['Plan','Do','Check','Act'],it:[
 ['Umweltaspekte erfassen und das Ziel festlegen: 10 % weniger Druckluftverbrauch.',0,'Planen: Ausgangslage, Ziele und Maßnahmen.'],
 ['Leckagen suchen und abdichten, die Mitarbeiter schulen.',1,'Umsetzen der geplanten Maßnahmen.'],
 ['Den Verbrauch messen und ein internes Audit durchführen.',2,'Prüfen, ob das Ziel erreicht ist.'],
 ['In der Managementbewertung das Ziel für das nächste Jahr anpassen.',3,'Handeln: aus dem Ergebnis lernen und verbessern.']]},
{f:'reha',m:9,id:'reha9-2',art:'b',t:'Was bringt die LED-Umrüstung?',txt:'In der Halle hängen 60 Leuchten mit je 150 W. Sie werden durch LED-Leuchten mit je 70 W ersetzt. Die Beleuchtung läuft 4.000 Stunden im Jahr, Strom kostet 0,22 €/kWh.',fr:[
 ['Wie viel Energie spart der Betrieb im Jahr?',['4.800 kWh','16800 kWh','19200 kWh','36 000 kWh'],2],
 ['Wie viel Geld spart er im Jahr?',['422,40 €','1.056,00 €','4.224,00 €','8.448,00 €'],2]],
 st:['Leistung je Leuchte gespart: 150 W − 70 W = 80 W.','Alle Leuchten: 60 × 80 W = 4.800 W = 4,8 kW.','Energie im Jahr: 4,8 kW × 4.000 h = <b>19200 kWh</b>.','Kosten: 19200 kWh × 0,22 €/kWh = <b>4.224,00 €</b> im Jahr.']},
{f:'reha',m:9,id:'reha9-3',art:'t',t:'Umweltaspekte in der Lackiererei',txt:'Dein Chef fragt, wo in Deiner Abteilung, der Lackiererei, die wichtigsten Umweltaspekte liegen und was Du sofort tun kannst.',eh:[
 'Lösemittel-Emissionen: auf lösemittelarme Lacke oder Wasserlacke umstellen.',
 'Lackreste und Gebinde sind gefährlicher Abfall: getrennt sammeln und an einen zugelassenen Entsorger geben.',
 'Energie für Trockner und Absaugung: im Leerlauf abschalten, Abwärme nutzen.',
 'Wassergefährdende Stoffe dicht lagern, mit Auffangwannen (Wasserhaushaltsgesetz).',
 'Mitarbeiter schulen und den Verbrauch mit Kennzahlen verfolgen.']},
/* 10 Produkthaftung */
{f:'reha',m:10,id:'reha10-1',art:'e',t:'Haftung nach dem Produkthaftungsgesetz?',txt:'Entscheide, ob der Hersteller nach dem Produkthaftungsgesetz haftet.',opts:['ja','nein'],it:[
 ['Ein fehlerhaftes Ladegerät verursacht einen Brand in einer Privatwohnung.',0,'Ein fehlerhaftes Produkt beschädigt eine andere, privat genutzte Sache: Gefährdungshaftung.'],
 ['Eine defekte Bohrmaschine geht kaputt, sonst entsteht kein Schaden.',1,'Für den Schaden am fehlerhaften Produkt selbst haftet der Hersteller nicht nach dem ProdHaftG. Hier helfen die Mängelrechte aus dem Kaufvertrag.'],
 ['Eine fehlerhafte Pumpe beschädigt die Produktionsanlage eines Kunden.',1,'Gewerblich genutzte Sachen sind ausgenommen. In Betracht kommt die Produzentenhaftung nach § 823 BGB, die Verschulden verlangt.'],
 ['Ein Warnhinweis fehlt, ein Nutzer verletzt sich deshalb.',0,'Instruktionsfehler: Das Produkt bietet nicht die Sicherheit, die man erwarten darf.']]},
{f:'reha',m:10,id:'reha10-2',art:'b',t:'Wie viel wird ersetzt?',txt:'Ein fehlerhafter Wasserkocher beschädigt in einer Wohnung Möbel. Der private Sachschaden beträgt 2.400 €.',fr:[
 ['Der Wasserkocher wurde am 15.10.2026 in Verkehr gebracht. Wie viel ersetzt der Hersteller nach dem ProdHaftG?',['0 €','1.200 €','1.900 €','2.400 €'],2],
 ['Ein baugleicher Wasserkocher wurde am 15.01.2027 in Verkehr gebracht. Wie viel ersetzt er jetzt?',['0 €','1.900 €','2.400 €','2.900 €'],2]],
 st:['Maßgeblich ist der Tag des Inverkehrbringens, nicht der Tag des Schadens.','Vor dem 09.12.2026: altes Recht mit 500 € Selbstbehalt. 2.400 € − 500 € = <b>1.900 €</b>.','Ab dem 09.12.2026: neues Produkthaftungsgesetz ohne Selbstbehalt: <b>2.400 €</b>.']},
{f:'reha',m:10,id:'reha10-3',art:'t',t:'Eine Schutzhaube löst sich',txt:'Ein Kunde meldet, dass sich bei Eurem Winkelschleifer die Schutzhaube löst. Noch ist niemand verletzt. Was tust Du als Meister?',eh:[
 'Meldung dokumentieren und die betroffene Charge oder Seriennummern ermitteln.',
 'Lagerbestand sperren und die Auslieferung stoppen.',
 'Qualitätsleitung und Geschäftsleitung sofort informieren.',
 'Ursache analysieren, z. B. mit 8D-Report oder 5-Why, und die Fertigung oder Prüfung anpassen.',
 'Produktbeobachtung: Warnung oder Rückruf vorbereiten, wenn eine Gefahr besteht.']},
/* 11 Datenschutz (DSGVO) im Betrieb */
{f:'reha',m:11,id:'reha11-1',art:'e',t:'Erlaubt oder Verstoß?',txt:'Prüfe die Fälle aus dem Meisterbüro nach der DSGVO.',opts:['erlaubt','Verstoß'],it:[
 ['Der Schichtplan mit Namen und Schichten hängt am Brett in der Halle.',0,'Die Angaben sind für die Arbeitsorganisation nötig. Krankheitsgründe oder Urlaubsziele gehören aber nicht darauf.'],
 ['Eine Liste mit Krankheitsdiagnosen liegt offen auf dem Schreibtisch im Meisterbüro.',1,'Gesundheitsdaten sind besonders geschützt (Art. 9). Diagnosen braucht der Betrieb gar nicht, und offen liegen dürfen sie schon gar nicht.'],
 ['Der Meister fragt in einer privaten Messenger-Gruppe, wer morgen krank ist.',1,'Private Messenger sind für Personalthemen tabu: Gesundheitsdaten, fremde Server, kein Zugriffsschutz.'],
 ['Die Personalabteilung speichert die Bankverbindung für die Lohnzahlung.',0,'Die Daten sind für die Erfüllung des Arbeitsvertrags nötig (Art. 6 Abs. 1 b).']]},
{f:'reha',m:11,id:'reha11-2',art:'b',t:'Frist und Bußgeld',txt:'Am Dienstag, 10.11.2026, um 14:00 Uhr erfährt die Geschäftsleitung, dass ein unverschlüsselter Laptop mit Personaldaten gestohlen wurde.',fr:[
 ['Bis wann muss die Meldung an die Aufsichtsbehörde spätestens raus?',['Mittwoch, 11.11., 14:00 Uhr','Freitag, 13.11., 14:00 Uhr','Montag, 16.11., 14:00 Uhr','Dienstag, 24.11.'],1],
 ['Ein Unternehmen mit 800 Mio. € Jahresumsatz begeht einen schweren Verstoß. Wie hoch kann das Bußgeld höchstens sein?',['10 Mio. €','16 Mio. €','20 Mio. €','32 Mio. €'],3]],
 st:['Meldung unverzüglich, möglichst binnen 72 Stunden nach Kenntnis (Art. 33 DSGVO). Die Frist läuft auch am Wochenende.','Dienstag 14:00 Uhr + 72 Stunden = <b>Freitag, 13.11.2026, 14:00 Uhr</b>.','Schwere Verstöße: bis 20 Mio. € oder 4 % des weltweiten Jahresumsatzes, je nachdem, was höher ist.','4 % von 800 Mio. € = 32 Mio. €. Das ist mehr als 20 Mio. €: höchstens <b>32 Mio. €</b>.']},
{f:'reha',m:11,id:'reha11-3',art:'t',t:'Auskunft verlangt',txt:'Ein Mitarbeiter will wissen, welche Daten der Betrieb über ihn gespeichert hat. Er fragt Dich, wie das geht. Was ist zu tun?',eh:[
 'Er hat ein Auskunftsrecht (Art. 15 DSGVO). Die Auskunft ist grundsätzlich binnen eines Monats zu erteilen.',
 'Den Antrag an die Personalabteilung und den Datenschutzbeauftragten weitergeben.',
 'Die Identität prüfen, damit keine Daten an Falsche gehen.',
 'Inhalt: welche Daten, Zwecke, Empfänger, Speicherdauer, Herkunft und seine Rechte. Die erste Kopie ist kostenlos.',
 'Den Vorgang dokumentieren.']},
/* 12 Arbeitsgericht & Beendigung */
{f:'reha',m:12,id:'reha12-1',art:'e',t:'Wie reagiert der Betrieb?',txt:'Was kommt in Betracht? Ordne jedem Fall die passende Reaktion zu.',opts:['fristlos möglich','nur ordentlich','zuerst abmahnen'],it:[
 ['Ein Mitarbeiter wird dabei erwischt, wie er Kupferkabel im Wert von 900 € aus dem Lager mitnimmt.',0,'Diebstahl zulasten des Arbeitgebers kann ein wichtiger Grund nach § 626 BGB sein. Die Umstände des Einzelfalls werden abgewogen.'],
 ['Ein Mitarbeiter kommt zum ersten Mal 15 Minuten zu spät.',2,'Ein erstmaliges, leichtes Fehlverhalten rechtfertigt keine Kündigung. Erst rügen und warnen.'],
 ['Ein Mitarbeiter schlägt im Streit einen Kollegen.',0,'Eine Tätlichkeit im Betrieb ist ein typischer wichtiger Grund.'],
 ['Wegen eines dauerhaften Auftragsrückgangs fällt ein Arbeitsplatz weg.',1,'Betriebsbedingte Gründe tragen nur eine ordentliche Kündigung mit Sozialauswahl.']]},
{f:'reha',m:12,id:'reha12-2',art:'b',t:'Abfindung und Frist',txt:'Zwei Fragen zur Beendigung.',fr:[
 ['Eine Mitarbeiterin ist seit 7 Jahren und 8 Monaten im Betrieb, Monatsverdienst 3.000 €. Sie erhält eine betriebsbedingte Kündigung mit Abfindungsangebot nach § 1a KSchG. Wie hoch ist die Abfindung?',['10.500 €','11.500 €','12.000 €','24.000 €'],2],
 ['Die Geschäftsleitung erfährt am Montag, 02.11.2026, von einem Diebstahl. Bis wann muss die fristlose Kündigung zugehen?',['Freitag, 06.11.2026','Montag, 16.11.2026','Mittwoch, 02.12.2026','sofort am 02.11.2026'],1]],
 st:['§ 1a KSchG: 0,5 Monatsverdienste je Beschäftigungsjahr. Mehr als 6 Monate werden auf ein volles Jahr aufgerundet: 7 Jahre 8 Monate → 8 Jahre.','0,5 × 3.000 € × 8 = <b>12.000 €</b>.','Die fristlose Kündigung muss binnen 2 Wochen ab Kenntnis zugehen (§ 626 Abs. 2 BGB).','Kenntnis am Montag, 02.11.2026, plus 2 Wochen: <b>Montag, 16.11.2026</b>.']},
{f:'reha',m:12,id:'reha12-3',art:'t',t:'Wie läuft ein Arbeitsgerichtsverfahren?',txt:'Ein Mitarbeiter hat eine Kündigung bekommen und fragt Dich, wie ein Verfahren vor dem Arbeitsgericht abläuft und was es kostet. Erkläre es ihm.',eh:[
 'Kündigungsschutzklage innerhalb von 3 Wochen nach Zugang (§ 4 KSchG).',
 'Zuerst eine Güteverhandlung vor dem Vorsitzenden. Scheitert sie, folgt der Kammertermin mit zwei ehrenamtlichen Richtern.',
 'Drei Instanzen: Arbeitsgericht, Landesarbeitsgericht, Bundesarbeitsgericht.',
 'In der ersten Instanz kein Anwaltszwang, und jede Seite trägt ihre Anwaltskosten selbst (§ 12a ArbGG).',
 'Häufig endet das Verfahren mit einem Vergleich, oft mit Abfindung.']}
);

/* Nachschlagen: Kacheln und Gliederung (Indizes in mod.pts) */
Object.assign(NS17,{
'Arbeitsvertrag & Kündigung':{blk:[['2 Wochen','Kündigungsfrist in der Probezeit'],['4 Wochen','Grundfrist zum 15. oder Monatsende'],['3 Wochen','Klagefrist ab Zugang'],['6 Monate','längste Probezeit, danach KSchG (ab 11 AN)'],['Schriftform','Kündigung, Aufhebung, Befristung'],['Anhören','Betriebsrat vor jeder Kündigung']],grp:[['Vertrag und Befristung',[0,10,1]],['Kündigen: Form, Zugang, Fristen',[5,6,2,3,4]],['Kündigungsschutz',[7,8,9]]]},
'Arbeitszeit, Urlaub & Schutzrechte':{blk:[['8 / 10 h','je Werktag, 10 h mit Ausgleich'],['11 h','Ruhezeit nach Schichtende'],['30 / 45 min','Pause ab 6 / ab 9 Stunden'],['24 Werktage','Mindesturlaub (20 bei 5-Tage-Woche)'],['6 Wochen','Entgeltfortzahlung'],['6 + 8 Wochen','Mutterschutz vor und nach Geburt']],grp:[['Arbeitszeit',[0,1,2,3,10]],['Urlaub und Krankheit',[4,5,6]],['Mutterschutz und Elternzeit',[7,8,9]],['Entgelt',[11]]]},
'Betriebsverfassung & Tarifrecht':{blk:[['5 AN','dann Betriebsrat möglich'],['4 Jahre','Amtszeit Betriebsrat'],['§ 87','soziale Angelegenheiten: Mitbestimmung'],['§ 102','Anhörung vor jeder Kündigung'],['> 100 AN','Wirtschaftsausschuss']],grp:[['Betriebsrat',[0,1,7,8,6]],['Rechte des Betriebsrats',[2,3]],['Tarifrecht',[4,5]]]},
'Sozialversicherung & Entgelt':{blk:[['5 Zweige','KV, PV, RV, AV, UV'],['21,15 %','Arbeitnehmeranteil mit Kind'],['+ 0,6 %','PV-Zuschlag Kinderlose ab 23'],['603 €','Minijob-Grenze 2026'],['UV','zahlt der Arbeitgeber allein']],grp:[['Zweige und Beiträge',[0,1,2,3,4,5]],['Minijob und Arbeitslosengeld',[6,7]],['Entgelt und Abzüge',[8,9,10]],['Unfallversicherung',[11]]]},
'Arbeitsschutz & Arbeitssicherheit':{blk:[['T vor O vor P','Rangfolge der Maßnahmen'],['> 3 Tage','arbeitsunfähig: Unfallanzeige'],['3 Tage','Frist für die Anzeige'],['> 20','Beschäftigte: Sicherheitsbeauftragte'],['10 %','Ersthelfer (Verwaltung 5 %)']],grp:[['Pflichten im Betrieb',[0,1,8,13,7]],['Organisation und Personen',[2,3,12]],['Nach einem Unfall',[4]],['Gefahrstoffe, Zeichen, Brand',[6,5,11]],['Maschinen und Arbeitsmittel',[9,10]]]},
'Umwelt- & Wirtschaftsrecht':{blk:[['5 Stufen','Abfallhierarchie: Vermeiden zuerst'],['BImSchG','Genehmigung für Anlagen'],['WHG','Anlagen dicht halten'],['72 h','Datenpanne melden']],grp:[['Umweltrecht',[0,1,2]],['Produkte',[3,4]],['Datenschutz',[5,6,7]]]},
'Haftung, Direktionsrecht & Zeugnis':{blk:[['§ 106 GewO','Direktionsrecht nach billigem Ermessen'],['leicht · mittel · grob','keine · anteilige · volle Haftung'],['§ 109 GewO','Zeugnis wahr und wohlwollend'],['GdB 50','schwerbehindert: 5 Tage Zusatzurlaub'],['5 %','Pflichtquote ab 20 Arbeitsplätzen']],grp:[['Weisung und Haftung',[0,1]],['Abmahnung und Personalakte',[3,4]],['Zeugnis',[2]],['Schutz vor Benachteiligung',[5,6,7]]]},
'Ausbildung & Jugendarbeitsschutz':{blk:[['1–4 Monate','Probezeit in der Ausbildung'],['724 €','Mindestvergütung 1. Jahr (2026)'],['8 h / 40 h','Höchstarbeitszeit Jugendliche'],['60 min','Pause bei mehr als 6 Stunden'],['12 h','Freizeit zwischen zwei Arbeitstagen']],grp:[['Ausbildungsvertrag',[0,3,4]],['Pflichten',[1,2]],['Jugendarbeitsschutz',[5,6,7,8]]]},
'Vertragsrecht & Gewährleistung':{blk:[['2 Jahre','Mängelansprüche ab Ablieferung'],['3 Jahre','regelmäßige Verjährung ab Jahresende'],['unverzüglich','prüfen und rügen (§ 377 HGB)'],['Nacherfüllung','zuerst, dann Rücktritt oder Minderung']],grp:[['Vertrag schließen',[0,1,2,7]],['Mängel und Fristen',[3,6,4,5]]]},
'Umweltmanagement & Nachhaltigkeit':{blk:[['ISO 14001','Umweltmanagement nach PDCA'],['EMAS','dazu öffentliche Umwelterklärung'],['ISO 50001','Energiemanagement'],['3 Säulen','Ökologie, Ökonomie, Soziales']],grp:[['Managementsysteme',[0,1,4,3]],['Umweltaspekte und Bewertung',[2,5,6]],['Praxis im Betrieb',[7,8]]]},
'Produkthaftung':{blk:[['ohne Verschulden','Haftung nach ProdHaftG'],['09.12.2026','Stichtag für neues Recht'],['500 €','Selbstbehalt nur nach altem Recht'],['10 Jahre','danach erlischt der Anspruch'],['§ 823 BGB','Produzentenhaftung mit Verschulden']],grp:[['Grundlagen',[0,1,2]],['Altes und neues Recht',[3,7,4]],['Produzentenhaftung und Beobachtung',[5,6]],['Als Meister',[8]]]},
'Datenschutz (DSGVO) im Betrieb':{blk:[['Art. 5','Grundsätze'],['Art. 6','Rechtsgrundlage nötig'],['Art. 9','Gesundheitsdaten: besonders geschützt'],['72 h','Datenpanne melden'],['1 Monat','Auskunft erteilen'],['20 Personen','dann Datenschutzbeauftragter']],grp:[['Grundlagen',[0,1,2,3]],['Rechte und Pflichten',[4,5,8]],['Wenn etwas passiert',[6,7]],['Im Alltag des Meisters',[9,10]]]},
'Arbeitsgericht & Beendigung':{blk:[['2 Wochen','fristlos ab Kenntnis'],['0,5 Gehälter','je Jahr Abfindung nach § 1a'],['12 Wochen','mögliche Sperrzeit nach Aufhebung'],['3 Instanzen','ArbG, LAG, BAG'],['3 Monate','vorher arbeitsuchend melden']],grp:[['Beendigung',[0,1,2,5]],['Vor Gericht',[3,4]],['Beim Ausscheiden',[7]],['Hinweisgeber',[6]]]}
});
