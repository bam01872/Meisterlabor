/* ===== Version 19 · MIKP: Übungsaufgaben (3 je Thema), Zuordnung der Prüfungsaufgaben, Nachschlagen ===== */
Object.assign(CASEM,{'Stillstände auswerten':0,'Ausschuss bei Frästeilen':1,'Umbau einer Abfüllanlage':2,'Scannersystem im Lager':2,'Umzug der Linie zwischen den Jahren':2,'Ausschusszahlen präsentieren':3,'Lagerbolzen nach Zeichnung':3,'Workshop zur Rüstzeit':6,'Der Montag des Meisters':6,'Reklamation und 8D-Report':7,'Instandhaltung im Sprint':8,'Immer wieder derselbe Stillstand':9,'Lage oder Streuung?':10});
UEB.push(
/* 0 Datenerfassung & EDV-Systeme */
{f:'mikp',m:0,id:'mikp0-1',art:'e',t:'Stammdaten oder Bewegungsdaten?',txt:'Ordne jede Angabe aus dem ERP-System richtig zu.',opts:['Stammdaten','Bewegungsdaten'],it:[
 ['Artikelnummer und Bezeichnung eines Lagerbolzens',0,'Sie gehören fest zum Artikel und ändern sich selten.'],
 ['Kundenauftrag über 200 Gehäuse, Liefertermin 15.03.',1,'Ein Auftrag entsteht einmal und wird abgearbeitet.'],
 ['Anschrift und Zahlungsbedingungen eines Lieferanten',0,'Sie bleiben über viele Bestellungen gleich.'],
 ['Lagerentnahme von 50 Zylinderschrauben M8',1,'Eine Buchung verändert den Bestand, sie ist ein Vorgang.'],
 ['Rückmeldung der Frühschicht: 412 Teile gefertigt',1,'Die BDE-Rückmeldung gehört zu einem Auftrag und einer Schicht.'],
 ['Arbeitsplan mit Arbeitsgängen und Vorgabezeiten',0,'Der Arbeitsplan wird einmal angelegt und für jeden Auftrag genutzt.']]},
{f:'mikp',m:0,id:'mikp0-2',art:'b',t:'OEE einer Schicht',txt:'Eine Stanze hat in der Schicht eine geplante Belegungszeit von 480 Minuten. Sie stand 60 Minuten wegen Störungen. Die ideale Taktzeit beträgt 1 Minute je Teil. Gefertigt wurden 378 Teile, davon 360 Gutteile.',fr:[
 ['Wie hoch ist die Verfügbarkeit?',['80,0 %','85,0 %','87,5 %','90,0 %'],2],
 ['Wie hoch ist der Leistungsgrad?',['78,8 %','87,5 %','90,0 %','94,5 %'],2],
 ['Wie hoch ist die OEE?',['70 %','75 %','78,8 %','90 %'],1]],
 st:['Laufzeit = 480 min − 60 min = 420 min. Verfügbarkeit = 420 min ÷ 480 min = <b>87,5 %</b>.','Leistungsgrad = 378 Teile · 1 min ÷ 420 min = <b>90,0 %</b>.','Qualitätsgrad = 360 ÷ 378 = 95,2 %. OEE = 0,875 · 0,900 · 0,952 = <b>75 %</b>. Probe: 360 Gutteile · 1 min ÷ 480 min = 75 %.']},
{f:'mikp',m:0,id:'mikp0-3',art:'t',t:'Die Prüfdaten liegen nur auf einem PC',txt:'Die Messprotokolle der Koordinatenmessmaschine liegen nur auf dem PC neben der Maschine. Ein Mitarbeiter meint, das reiche, die Festplatte sei schließlich neu. Erkläre ihm, warum das nicht reicht und wie Du die Daten sicherst und schützt.',eh:[
 'Daten gehen nicht nur durch defekte Festplatten verloren, sondern auch durch Schadsoftware, Fehlbedienung, Diebstahl, Brand oder Wasser.',
 '3-2-1-Regel: drei Kopien der Daten, auf zwei verschiedenen Medien, eine Kopie an einem anderen Ort.',
 'Die Sicherung läuft automatisch und regelmäßig, z. B. täglich auf einen Server. Die Wiederherstellung wird ab und zu getestet.',
 'Zugriffsrechte vergeben: Nur Berechtigte dürfen Protokolle ändern oder löschen. Persönliche Passwörter, keine Sammelkonten.',
 'Die Protokolle sind Nachweise für den Kunden und für Audits, ein Verlust kann teuer werden.']},
/* 1 Statistik & Qualitätswerkzeuge */
{f:'mikp',m:1,id:'mikp1-1',art:'e',t:'Welches Werkzeug passt?',txt:'Wähle für jede Frage das passende Qualitätswerkzeug.',opts:['Pareto-Diagramm','Ishikawa-Diagramm','Regelkarte','Korrelationsdiagramm'],it:[
 ['Welche Fehlerart kommt am häufigsten vor, und wo fangen wir an?',0,'Das Pareto-Diagramm sortiert nach Häufigkeit und zeigt die wenigen wichtigen Ursachen.'],
 ['Welche möglichen Ursachen gibt es für Lunker im Gussteil?',1,'Das Ishikawa-Diagramm sammelt Ursachen geordnet nach Mensch, Maschine, Material, Methode, Mitwelt und Messung.'],
 ['Bleibt der Durchmesser während der Schicht stabil?',2,'Die Regelkarte überwacht einen laufenden Prozess mit Eingriffsgrenzen.'],
 ['Hängen Hallentemperatur und Maßabweichung zusammen?',3,'Das Korrelationsdiagramm trägt zwei Größen gegeneinander auf und zeigt, ob sie zusammenhängen.']]},
{f:'mikp',m:1,id:'mikp1-2',art:'b',t:'Sechs Messwerte',txt:'Du misst an sechs Teilen die Wanddicke: 12,4 mm; 12,6 mm; 12,5 mm; 12,8 mm; 12,3 mm; 12,4 mm.',fr:[
 ['Wie groß ist der Mittelwert?',['12,40 mm','12,45 mm','12,50 mm','12,60 mm'],2],
 ['Wie groß ist der Median?',['12,40 mm','12,45 mm','12,50 mm','12,55 mm'],1],
 ['Wie groß ist die Spannweite?',['0,4 mm','0,5 mm','0,6 mm','12,8 mm'],1]],
 st:['Summe = 75,0 mm. Mittelwert = 75,0 mm ÷ 6 = <b>12,50 mm</b>.','Geordnet: 12,3 · 12,4 · 12,4 · 12,5 · 12,6 · 12,8. Bei sechs Werten liegt der Median zwischen dem 3. und 4. Wert: (12,4 mm + 12,5 mm) ÷ 2 = <b>12,45 mm</b>.','Spannweite = 12,8 mm − 12,3 mm = <b>0,5 mm</b>.']},
{f:'mikp',m:1,id:'mikp1-3',art:'t',t:'Alles noch in der Toleranz?',txt:'Auf der Regelkarte für einen Durchmesser liegen die letzten sieben Werte jeweils etwas höher als der vorherige. Alle Werte sind noch innerhalb der Eingriffsgrenzen und weit innerhalb der Toleranz. Ein Kollege sagt: „Solange wir in der Toleranz sind, müssen wir nichts tun.“ Wie siehst Du das?',eh:[
 'Die Regelkarte überwacht den Prozess, nicht nur das einzelne Teil. Sie soll warnen, bevor Ausschuss entsteht.',
 'Sieben steigende Werte nacheinander sind ein Trend. Er ist zufällig sehr unwahrscheinlich und zeigt eine systematische Ursache.',
 'Mögliche Ursachen: Werkzeugverschleiß, Erwärmung der Maschine, neue Materialcharge.',
 'Handeln: Ursache suchen, z. B. Werkzeug prüfen oder Maschine nachstellen. Den Eingriff auf der Regelkarte vermerken.',
 'Wer erst an der Toleranzgrenze reagiert, hat schon Ausschuss oder Nacharbeit.']},
/* 2 Planung & Projektmanagement */
{f:'mikp',m:2,id:'mikp2-1',art:'e',t:'Lastenheft oder Pflichtenheft?',txt:'Für eine neue Absauganlage werden die Unterlagen erstellt. Wohin gehört die Angabe?',opts:['Lastenheft','Pflichtenheft'],it:[
 ['Die Anlage soll vier Schweißplätze gleichzeitig absaugen.',0,'Das ist eine Anforderung des Auftraggebers: was und wofür.'],
 ['Der Ventilator hat 7,5 kW, die Rohre haben 250 mm Durchmesser.',1,'Das beschreibt die technische Umsetzung: wie und womit.'],
 ['Erstellt Dein Betrieb als Auftraggeber.',0,'Das Lastenheft kommt vom Auftraggeber.'],
 ['Erstellt der Anlagenbauer als Antwort auf die Anforderungen.',1,'Das Pflichtenheft kommt vom Auftragnehmer.'],
 ['Der Lärm am Arbeitsplatz darf 75 dB(A) nicht übersteigen.',0,'Auch eine Grenze, die eingehalten werden muss, ist eine Anforderung.']]},
{f:'mikp',m:2,id:'mikp2-2',art:'b',t:'Kleiner Netzplan',txt:'Ein Werkzeugwechselplatz wird umgebaut. A Planung 2 Tage. B Umbau 5 Tage, nach A. C Elektrik vorbereiten 3 Tage, nach A. D Abnahme 2 Tage, nach B und C.',fr:[
 ['Wie lang dauert das Projekt mindestens?',['7 Tage','9 Tage','10 Tage','12 Tage'],1],
 ['Welcher Weg ist kritisch?',['A–B–D','A–C–D','A–B–C–D','B–D'],0],
 ['Wie groß ist der Gesamtpuffer von C?',['0 Tage','1 Tag','2 Tage','3 Tage'],2]],
 st:['Vorwärts: A 0 bis 2. B 2 bis 7. C 2 bis 5. D beginnt, wenn B und C fertig sind, also am Tag 7, und endet am Tag 9. Projektdauer: <b>9 Tage</b>.','Über B: 2 + 5 + 2 = 9 Tage. Über C: 2 + 3 + 2 = 7 Tage. Der längere Weg <b>A–B–D</b> ist kritisch.','Rückwärts: D muss am Tag 7 beginnen. C darf also spätestens am Tag 7 enden und spätestens am Tag 4 beginnen. GP = SAZ − FAZ = 4 − 2 = <b>2 Tage</b>.']},
{f:'mikp',m:2,id:'mikp2-3',art:'t',t:'„Wir wollen die Qualität verbessern“',txt:'Die Werkleitung gibt Dir für Deine Abteilung das Ziel: „Wir wollen die Qualität verbessern.“ Formuliere daraus ein SMART-Ziel und erkläre, was jeder Buchstabe verlangt.',eh:[
 'S, spezifisch: genau sagen, was sich ändern soll, z. B. die Ausschussquote an Linie 3.',
 'M, messbar: eine Kennzahl mit Ausgangs- und Zielwert, z. B. von 4,0 % auf 2,5 %.',
 'A, attraktiv oder akzeptiert: Das Team trägt das Ziel mit, z. B. weil weniger Nacharbeit anfällt.',
 'R, realistisch: mit den vorhandenen Mitteln und der Zeit erreichbar.',
 'T, terminiert: ein fester Termin, z. B. bis 30.06.2027.',
 'Beispiel: „Bis 30.06.2027 sinkt die Ausschussquote an Linie 3 von 4,0 % auf höchstens 2,5 %.“']},
/* 3 Technische Unterlagen & Präsentation */
{f:'mikp',m:3,id:'mikp3-1',art:'e',t:'Wo steht das?',txt:'Ein neuer Mitarbeiter sucht eine Angabe. In welcher Unterlage findet er sie?',opts:['Stückliste','Arbeitsplan','Zeichnung'],it:[
 ['Auf welcher Maschine der zweite Arbeitsgang läuft',1,'Der Arbeitsplan legt Arbeitsgänge, Maschinen und Reihenfolge fest.'],
 ['Wie viele Zylinderschrauben M8 in die Baugruppe gehören',0,'Die Stückliste nennt alle Teile mit Menge.'],
 ['Welche Toleranz der Bohrungsdurchmesser hat',2,'Maße und Toleranzen stehen in der Zeichnung.'],
 ['Wie lange das Entgraten je Stück dauern darf',1,'Die Vorgabezeiten stehen im Arbeitsplan.'],
 ['Die Oberflächenangabe an der Lagerstelle',2,'Oberflächenangaben werden in der Zeichnung eingetragen.']]},
{f:'mikp',m:3,id:'mikp3-2',art:'b',t:'Maßstab richtig lesen',txt:'Eine Gesamtzeichnung hat den Maßstab 1:5. Eine Einzelheit zeigt eine kleine Bohrung im Maßstab 5:1.',fr:[
 ['Auf der Gesamtzeichnung misst Du 84 mm. Wie lang ist das Teil wirklich?',['16,8 mm','84 mm','420 mm','840 mm'],2],
 ['Die Bohrung hat in Wirklichkeit 3 mm. Wie groß ist sie in der Einzelheit gezeichnet?',['0,6 mm','3 mm','15 mm','30 mm'],2],
 ['Wonach wird gefertigt?',['nach dem gemessenen Zeichnungsmaß','nach der eingetragenen Maßzahl','nach dem größeren der beiden Werte','nach dem Maßstab der Gesamtzeichnung'],1]],
 st:['1:5 verkleinert. Wirklichkeit = 84 mm · 5 = <b>420 mm</b>.','5:1 vergrößert. Zeichnungsmaß = 3 mm · 5 = <b>15 mm</b>.','Die eingetragene Maßzahl gibt immer das wirkliche Maß an, unabhängig vom Maßstab. Abmessen auf der Zeichnung ist fehleranfällig.']},
{f:'mikp',m:3,id:'mikp3-3',art:'t',t:'15 Minuten für die neue Prüfanweisung',txt:'Du sollst den Schichtführern in 15 Minuten die neue Prüfanweisung für Schweißnähte vorstellen. Die Schichtführer stehen der Änderung skeptisch gegenüber. Wie bereitest Du die Präsentation vor?',eh:[
 'Ziel und Zielgruppe klären: Was sollen die Schichtführer danach wissen und tun? Was beschäftigt sie?',
 'Aufbau: Einleitung mit Anlass und Ziel, Hauptteil mit den Änderungen und ihrem Grund, Schluss mit Zusammenfassung und den nächsten Schritten.',
 'Folien: eine Kernaussage je Folie, wenig Text, große Schrift, Fotos von guten und schlechten Nähten statt langer Beschreibung.',
 'Einwände vorwegnehmen: Nutzen zeigen, z. B. weniger Reklamationen. Zeit für Fragen einplanen.',
 'Medien vorher testen und einen Probelauf mit der Uhr machen. Eine Kurzfassung der Anweisung zum Mitnehmen vorbereiten.']},
/* 4 Informationsfluss & Dokumentation */
{f:'mikp',m:4,id:'mikp4-1',art:'e',t:'Welches Symbol im Flussdiagramm?',txt:'Du zeichnest den Ablauf einer Reklamation als Flussdiagramm. Welches Symbol bekommt der Schritt?',opts:['Oval','Rechteck','Raute'],it:[
 ['Reklamation geht ein',0,'Start und Ende stehen im Oval.'],
 ['Liegt ein Garantiefall vor?',2,'Eine Entscheidung mit Ja und Nein steht in der Raute.'],
 ['Ersatzteil versenden',1,'Eine Tätigkeit steht im Rechteck.'],
 ['Ursache mit der Fertigung klären',1,'Auch das ist eine Tätigkeit.'],
 ['Vorgang abgeschlossen',0,'Das Ende steht im Oval.']]},
{f:'mikp',m:4,id:'mikp4-2',art:'b',t:'Wie viel Zeit schafft Wert?',txt:'Ein Gehäuse durchläuft Sägen (4 min), Fräsen (6 min) und Entgraten (2 min). Vor und zwischen den Arbeitsgängen liegt es insgesamt 1.440 Minuten im Pufferlager.',fr:[
 ['Wie groß ist die wertschöpfende Zeit?',['12 min','480 min','1.440 min','1.452 min'],0],
 ['Wie lang ist die Durchlaufzeit?',['12 min','1.428 min','1.440 min','1.452 min'],3],
 ['Welcher Anteil der Durchlaufzeit ist wertschöpfend?',['rund 0,8 %','rund 8 %','rund 12 %','rund 83 %'],0]],
 st:['Wertschöpfend sind nur die Bearbeitungszeiten: 4 min + 6 min + 2 min = <b>12 min</b>.','Durchlaufzeit = 12 min + 1.440 min = <b>1.452 min</b>, also etwa drei Arbeitstage.','Anteil = 12 min ÷ 1.452 min · 100 % = <b>0,8 %</b>. Die Wertstromanalyse macht diese Liegezeiten sichtbar.']},
{f:'mikp',m:4,id:'mikp4-3',art:'t',t:'Niemand wusste vom Werkzeugwechsel',txt:'Die Frühschicht hat an Maschine 4 das Werkzeug gewechselt. Die Spätschicht wusste davon nichts, hat das Erstteil nicht geprüft, und es entstanden 80 Ausschussteile. Wie organisierst Du die Information zwischen den Schichten?',eh:[
 'Für Änderungen an der Maschine gilt Bringschuld: Wer wechselt, informiert die nächste Schicht.',
 'Schichtbuch mit festen Feldern führen: Werkzeugwechsel, Störungen, offene Punkte, Prüfergebnisse.',
 'Kurze Übergabe am Arbeitsplatz zwischen den Schichtführern, etwa 5 bis 10 Minuten.',
 'Nach jedem Werkzeugwechsel ist eine Erstteilprüfung Pflicht. Sie wird dokumentiert.',
 'Eine Infotafel an der Linie zeigt den Stand auf einen Blick.',
 'Du prüfst in den ersten Wochen, ob die Übergabe wirklich stattfindet.']},
/* 5 Kreativ- & Entscheidungstechniken */
{f:'mikp',m:5,id:'mikp5-1',art:'e',t:'SWOT für Deine Abteilung',txt:'Ordne jede Aussage in die SWOT-Analyse Deiner Schweißerei ein.',opts:['Stärke','Schwäche','Chance','Risiko'],it:[
 ['Deine Schweißer sind sehr erfahren und mehrfach zertifiziert.',0,'Eine Eigenschaft der Abteilung selbst, die hilft: Stärke.'],
 ['Die Prüfmittel sind veraltet.',1,'Eine Eigenschaft der Abteilung selbst, die bremst: Schwäche.'],
 ['Ein großer Kunde sucht einen neuen Lieferanten für Edelstahlteile.',2,'Eine Entwicklung von außen, die Du nutzen kannst: Chance.'],
 ['Ein Wettbewerber eröffnet in der Nähe ein neues Werk.',3,'Eine Entwicklung von außen, die schaden kann: Risiko.'],
 ['Die Rüstzeiten an der Laserschneidanlage sind lang.',1,'Ein Mangel im eigenen Betrieb: Schwäche.']]},
{f:'mikp',m:5,id:'mikp5-2',art:'b',t:'Welcher Stapler?',txt:'Für das Lager stehen zwei Stapler zur Wahl. Gewichtung: Preis 50 %, Wartungsaufwand 30 %, Ergonomie 20 %. Punkte von 1 bis 10: Stapler A 6, 8, 7. Stapler B 8, 5, 9.',fr:[
 ['Wie hoch ist der Nutzwert von A?',['6,0','6,8','7,0','7,3'],1],
 ['Wie hoch ist der Nutzwert von B?',['6,8','7,1','7,3','7,6'],2],
 ['Welcher Stapler wird empfohlen?',['A','B','beide gleich','nicht bestimmbar'],1]],
 st:['A: 0,5 · 6 + 0,3 · 8 + 0,2 · 7 = 3,0 + 2,4 + 1,4 = <b>6,8</b>.','B: 0,5 · 8 + 0,3 · 5 + 0,2 · 9 = 4,0 + 1,5 + 1,8 = <b>7,3</b>.','B hat den höheren Nutzwert. Die Gewichte sollten vor der Bewertung feststehen, sonst wird das Ergebnis passend gerechnet.']},
{f:'mikp',m:5,id:'mikp5-3',art:'t',t:'Das Brainstorming läuft schief',txt:'Du leitest ein Brainstorming zur Frage „Wie verringern wir Suchzeiten in der Werkstatt?“. Ein erfahrener Kollege kommentiert jede Idee sofort mit „Das geht bei uns nicht“. Nach zehn Minuten sagt niemand mehr etwas. Was tust Du?',eh:[
 'Die Regeln noch einmal nennen und sichtbar aufhängen: keine Kritik, Menge vor Güte, Ideen anderer aufgreifen.',
 'Den Kollegen freundlich, aber klar bitten, seine Bedenken zu notieren. Sie kommen in der Bewertung zur Sprache.',
 'Die Methode wechseln, z. B. Brainwriting 6-3-5 oder Kartenabfrage. Dann kann jeder schreiben, ohne sofort bewertet zu werden.',
 'Alle Ideen sichtbar festhalten.',
 'Erst danach clustern und bewerten, z. B. mit Punkten oder einer Nutzwertanalyse.']},
/* 6 Moderation & Zeitmanagement */
{f:'mikp',m:6,id:'mikp6-1',art:'e',t:'Eisenhower am Dienstag',txt:'Ordne jede Aufgabe nach dem Eisenhower-Prinzip ein.',opts:['sofort selbst erledigen','terminieren','delegieren','streichen'],it:[
 ['Der Not-Halt an der Presse funktioniert nicht, die Schicht läuft.',0,'Wichtig und dringend: Gefahr für Menschen, sofort handeln.'],
 ['Qualifizierungsplan für Dein Team im nächsten Jahr erstellen',1,'Wichtig, aber nicht dringend: festen Termin im Kalender setzen.'],
 ['Büromaterial bestellen, heute fällig',2,'Dringend, aber nicht wichtig für Deine Führungsaufgabe: delegieren.'],
 ['Newsletter eines Messeveranstalters lesen',3,'Weder wichtig noch dringend: streichen.']]},
{f:'mikp',m:6,id:'mikp6-2',art:'b',t:'Der Tag nach ALPEN',txt:'Dein Arbeitstag hat 8 Stunden. Auf Deiner Liste stehen Aufgaben mit geschätzt 90, 60, 45, 30 und 45 Minuten. Du planst nach der Faustregel 60 zu 40.',fr:[
 ['Wie viel Zeit darfst Du fest verplanen?',['240 min','288 min','384 min','480 min'],1],
 ['Wie viel Zeit bleibt als Puffer für Unvorhergesehenes?',['96 min','192 min','240 min','288 min'],1],
 ['Passen die Aufgaben in den Plan?',['ja, 18 min bleiben frei','nein, 18 min fehlen','ja, es passt genau','nein, 210 min fehlen'],0]],
 st:['8 h = 480 min. Verplanbar: 480 min · 0,60 = <b>288 min</b>.','Puffer: 480 min · 0,40 = <b>192 min</b>.','Aufgaben: 90 + 60 + 45 + 30 + 45 = 270 min. 288 min − 270 min = <b>18 min</b> frei.']},
{f:'mikp',m:6,id:'mikp6-3',art:'t',t:'Die Besprechung läuft aus dem Ruder',txt:'Du moderierst eine Besprechung zum neuen Schichtplan. Ein Schichtführer redet ständig, zwei andere sagen gar nichts, und die Runde kommt immer wieder auf den Parkplatzmangel. Wie steuerst Du als Moderator?',eh:[
 'Zu Beginn Ziel, Tagesordnung, Zeitrahmen und Regeln nennen und sichtbar machen.',
 'Neutral bleiben: Du steuerst den Ablauf, nicht den Inhalt.',
 'Vielredner höflich unterbrechen, zusammenfassen und das Wort weitergeben, z. B. mit Redezeit oder Runden.',
 'Stille Teilnehmer direkt einbeziehen, z. B. mit Kartenabfrage oder Blitzlicht.',
 'Abschweifungen in einen Themenspeicher schreiben und später behandeln.',
 'Am Ende: Maßnahmenplan mit wer, was, bis wann, und ein Protokoll.']},
/* 7 Qualitätsmanagement */
{f:'mikp',m:7,id:'mikp7-1',art:'e',t:'Welche Qualitätskosten?',txt:'Ordne die Kosten der richtigen Gruppe zu.',opts:['Fehlerverhütungskosten','Prüfkosten','Fehlerkosten'],it:[
 ['Schulung der Mitarbeiter zur neuen Prüfanweisung',0,'Die Schulung soll Fehler von vornherein vermeiden.'],
 ['Wareneingangsprüfung von Blechen',1,'Prüfen kostet Geld, auch wenn kein Fehler gefunden wird.'],
 ['Nacharbeit an verkratzten Blenden',2,'Interne Fehlerkosten: Der Fehler ist schon passiert.'],
 ['FMEA für ein neues Produkt',0,'Die FMEA sucht Risiken, bevor sie zu Fehlern werden.'],
 ['Kalibrierung der Messmittel',1,'Die Kalibrierung gehört zur Prüfung.'],
 ['Gutschrift an einen Kunden wegen einer Reklamation',2,'Externe Fehlerkosten: Der Fehler wurde beim Kunden entdeckt.']]},
{f:'mikp',m:7,id:'mikp7-2',art:'b',t:'Zwei Fehler in der FMEA',txt:'In der FMEA einer Baugruppe stehen zwei Fehler. Fehler 1: Bedeutung 8, Auftreten 4, Entdeckung 5. Fehler 2: Bedeutung 6, Auftreten 7, Entdeckung 3.',fr:[
 ['Wie hoch ist die RPZ von Fehler 1?',['17','120','160','200'],2],
 ['Welcher Fehler wird zuerst bearbeitet?',['Fehler 1','Fehler 2','beide gleichzeitig','keiner'],0],
 ['Eine Maßnahme senkt das Auftreten von Fehler 1 auf 2. Wie hoch ist die neue RPZ?',['40','80','100','160'],1]],
 st:['RPZ = B · A · E = 8 · 4 · 5 = <b>160</b>.','Fehler 2: 6 · 7 · 3 = 126. Fehler 1 hat die höhere RPZ und die höhere Bedeutung: <b>zuerst Fehler 1</b>.','Neue RPZ = 8 · 2 · 5 = <b>80</b>. Die Bedeutung bleibt, nur Auftreten oder Entdeckung lassen sich senken.']},
{f:'mikp',m:7,id:'mikp7-3',art:'t',t:'Die Wareneingangsprüfung streichen?',txt:'Der Einkauf möchte die Wareneingangsprüfung für Schrauben streichen, um Kosten zu sparen. Die Schrauben werden in sicherheitsrelevanten Baugruppen verbaut. Nimm als Meister Stellung.',eh:[
 'Zehnerregel: Ein Fehler wird von Stufe zu Stufe etwa zehnmal teurer. Beim Kunden entdeckt ist er am teuersten.',
 'Die Prüfkosten sind gegen die möglichen Fehlerkosten abzuwägen: Nacharbeit, Stillstand, Reklamation, Rückruf, Haftung.',
 'Bei sicherheitsrelevanten Teilen ist ein Verzicht ohne Ersatz nicht vertretbar.',
 'Alternativen: Lieferantenbewertung und Prüfzeugnis des Lieferanten, reduzierte Stichprobe bei guter Lieferhistorie, Audit beim Lieferanten.',
 'Entscheidung nach Risiko treffen und im QM-System dokumentieren.']},
/* 8 Agiles Projektmanagement */
{f:'mikp',m:8,id:'mikp8-1',art:'e',t:'Wer macht das in Scrum?',txt:'Ordne jede Aufgabe der richtigen Scrum-Rolle zu.',opts:['Product Owner','Scrum Master','Entwicklungsteam'],it:[
 ['Er ordnet die Anforderungen im Product Backlog nach ihrem Nutzen.',0,'Der Product Owner verantwortet den Nutzen und das Backlog.'],
 ['Er räumt Hindernisse aus dem Weg, z. B. fehlende Testteile.',1,'Der Scrum Master sorgt für den Prozess und beseitigt Hindernisse.'],
 ['Es entscheidet selbst, wie die Aufgaben im Sprint umgesetzt werden.',2,'Das Team organisiert seine Arbeit selbst.'],
 ['Er entscheidet im Sprint Review, ob das Ergebnis den Nutzen bringt.',0,'Der Product Owner nimmt das Ergebnis aus Sicht des Nutzens ab.'],
 ['Er achtet darauf, dass das Daily Scrum nicht länger als 15 Minuten dauert.',1,'Der Scrum Master achtet auf die Regeln.']]},
{f:'mikp',m:8,id:'mikp8-2',art:'b',t:'Wie viele Sprints noch?',txt:'Im Product Backlog stehen noch 168 Story Points. In den letzten drei Sprints hat das Team 22, 26 und 24 Story Points geschafft. Ein Sprint dauert zwei Wochen.',fr:[
 ['Wie hoch ist die mittlere Velocity?',['22 SP','24 SP','26 SP','72 SP'],1],
 ['Wie viele Sprints braucht das Team noch?',['6','7','8','24'],1],
 ['Wie viele Wochen sind das?',['7','12','14','16'],2]],
 st:['Velocity = (22 + 26 + 24) SP ÷ 3 = <b>24 SP</b> je Sprint.','Anzahl Sprints = 168 SP ÷ 24 SP = <b>7 Sprints</b>.','7 Sprints · 2 Wochen = <b>14 Wochen</b>. Die Velocity ist eine Prognose und wird nach jedem Sprint neu betrachtet.']},
{f:'mikp',m:8,id:'mikp8-3',art:'t',t:'Klassisch oder agil?',txt:'Du sollst zwei Vorhaben planen. Erstens: eine neue Lackieranlage mit Genehmigung, festem Liefertermin und klaren technischen Vorgaben. Zweitens: eine App, mit der Mitarbeiter Störungen melden. Was die Nutzer genau brauchen, ist noch unklar. Welche Vorgehensweise empfiehlst Du jeweils?',eh:[
 'Lackieranlage: klassisch planen. Anforderungen sind klar, Genehmigung, Lieferung und Montage hängen voneinander ab, ein Netzplan mit Meilensteinen passt.',
 'App: agil, z. B. mit Scrum. Kurze Sprints, früh eine erste Version zeigen, Rückmeldungen der Nutzer einarbeiten.',
 'Agil passt, wenn sich Anforderungen ändern dürfen und Teilergebnisse schon nutzbar sind.',
 'Auch hybride Ansätze sind möglich: Termine und Beschaffung klassisch, Teilprojekte agil.',
 'In beiden Fällen: Stakeholder einbinden, z. B. Betriebsrat, Bediener und IT.']},
/* 9 Problemlösung: 5-Why & Analysemethoden */
{f:'mikp',m:9,id:'mikp9-1',art:'e',t:'Sofort, Korrektur oder Vorbeugung?',txt:'An einer Presse sind Teile mit falscher Biegung entstanden. Ordne jede Maßnahme ein.',opts:['Sofortmaßnahme','Korrekturmaßnahme','Vorbeugemaßnahme'],it:[
 ['Alle Teile der betroffenen Charge sperren und vollständig prüfen',0,'Das begrenzt den Schaden, beseitigt aber nicht die Ursache.'],
 ['Den verschlissenen Anschlag tauschen und den Einstellwert festlegen',1,'Das beseitigt die gefundene Ursache.'],
 ['Die Anschläge aller Pressen in den Wartungsplan aufnehmen',2,'Das verhindert ähnliche Fehler an anderen Maschinen.'],
 ['Den Kunden mit geprüften Ersatzteilen beliefern',0,'Auch das begrenzt den Schaden sofort.'],
 ['Den Erstteilprüfplan für alle Biegeteile ergänzen',2,'Das wirkt über den Einzelfall hinaus und beugt vor.']]},
{f:'mikp',m:9,id:'mikp9-2',art:'b',t:'Fehler pro Million',txt:'Vor einer Maßnahme gab es 18 fehlerhafte Teile bei 45.000 gelieferten. Nach der Maßnahme sind es 6 fehlerhafte bei 40.000 gelieferten.',fr:[
 ['Wie viele ppm waren es vorher?',['40 ppm','400 ppm','4.000 ppm','0,04 ppm'],1],
 ['Wie viele ppm sind es nachher?',['15 ppm','150 ppm','240 ppm','1.500 ppm'],1],
 ['Um wie viel Prozent ist die Fehlerrate gesunken?',['25,0 %','37,5 %','60,0 %','62,5 %'],3]],
 st:['ppm = 18 ÷ 45.000 · 1.000.000 = <b>400 ppm</b>.','ppm = 6 ÷ 40.000 · 1.000.000 = <b>150 ppm</b>.','Senkung = (400 − 150) ÷ 400 · 100 % = <b>62,5 %</b>. Weil die Liefermengen verschieden sind, vergleicht man Raten, nicht die reinen Fehlerzahlen.']},
{f:'mikp',m:9,id:'mikp9-3',art:'t',t:'Die Ursache ist der Mitarbeiter?',txt:'Ein Kollege hat nach einem Montagefehler eine 5-Why-Analyse gemacht. Sein Ergebnis: „Warum ist der Fehler entstanden? Weil der Mitarbeiter unaufmerksam war.“ Als Maßnahme schlägt er eine Abmahnung vor. Bewerte die Analyse.',eh:[
 'Die Analyse hört nach dem ersten Warum auf und sucht einen Schuldigen statt einer Ursache.',
 'Weiter fragen: Warum konnte die Unaufmerksamkeit zu einem Fehler führen? Z. B. weil die Teile verwechselbar sind und nichts den Fehler bemerkt.',
 'Die Ursache liegt oft im Prozess: fehlende Prüfung, unklare Anweisung, Zeitdruck, Ablenkung.',
 'Bessere Maßnahmen: Poka Yoke, Prüfschritt, klare Arbeitsanweisung, Arbeitsplatz gestalten.',
 'Die Ursache mit Daten belegen und die Wirksamkeit der Maßnahme prüfen.',
 'Eine Abmahnung verhindert den nächsten Fehler nicht und schadet der Offenheit, Fehler zu melden.']},
/* 10 Statistik vertieft & Diagramme lesen */
{f:'mikp',m:10,id:'mikp10-1',art:'e',t:'Welches Diagramm?',txt:'Wähle für jede Darstellung die passende Diagrammart.',opts:['Liniendiagramm','Säulendiagramm','Kreisdiagramm','Histogramm'],it:[
 ['Entwicklung der Ausschussquote über 12 Monate',0,'Ein Verlauf über die Zeit gehört ins Liniendiagramm.'],
 ['Verteilung von 200 Messwerten eines Durchmessers',3,'Das Histogramm zeigt Häufigkeiten in Klassen.'],
 ['Stückzahlen der drei Schichten im Vergleich',1,'Vergleiche von Kategorien zeigt man mit Säulen.'],
 ['Anteile von drei Kostenarten an den Gesamtkosten',2,'Wenige Anteile am Ganzen passen ins Kreisdiagramm.']]},
{f:'mikp',m:10,id:'mikp10-2',art:'b',t:'Normalverteilung und Prozentpunkte',txt:'Ein Durchmesser ist normalverteilt mit dem Mittelwert 50,00 mm und der Standardabweichung 0,02 mm. Außerdem ist die Ausschussquote von 2 % auf 3 % gestiegen.',fr:[
 ['Wo liegen die Eingriffsgrenzen bei ± 3σ?',['49,98 bis 50,02 mm','49,96 bis 50,04 mm','49,94 bis 50,06 mm','49,90 bis 50,10 mm'],2],
 ['Wie viele Teile liegen etwa zwischen 49,96 mm und 50,04 mm?',['68,3 %','95,4 %','99,7 %','100 %'],1],
 ['Wie beschreibst Du den Anstieg der Ausschussquote richtig?',['um 1 %','um 1 Prozentpunkt, also um 50 %','um 50 Prozentpunkte','um 3 %'],1]],
 st:['3σ = 3 · 0,02 mm = 0,06 mm. Grenzen: 50,00 mm ± 0,06 mm = <b>49,94 mm bis 50,06 mm</b>.','49,96 mm bis 50,04 mm sind ± 0,04 mm, also ± 2σ. Dort liegen etwa <b>95,4 %</b>.','3 % − 2 % = 1 Prozentpunkt. Bezogen auf 2 % ist das (3 − 2) ÷ 2 · 100 % = <b>50 %</b> mehr.']},
{f:'mikp',m:10,id:'mikp10-3',art:'t',t:'Mehr als halbiert?',txt:'Ein Lieferant zeigt Dir ein Säulendiagramm: Die Reklamationen seien „mehr als halbiert“. Die y-Achse beginnt bei 90. Die Säulen stehen für 98 und 94 Reklamationen. Was sagst Du dazu?',eh:[
 'Die y-Achse ist abgeschnitten. Dadurch wirkt die zweite Säule weniger als halb so hoch, obwohl der Wert kaum gesunken ist.',
 'Tatsächlich: (94 − 98) ÷ 98 · 100 % ≈ −4,1 %. Von halbiert kann keine Rede sein.',
 'Eine ehrliche Säulengrafik beginnt bei 0 und ist vollständig beschriftet: Titel, Achsen, Einheiten, Zeitraum.',
 'Die Bezugsgröße fehlt: Reklamationen je gelieferter Menge, z. B. in ppm, wären aussagekräftiger.',
 'Nach den Rohdaten und dem Zeitraum fragen, bevor Du eine Aussage übernimmst.']}
);
Object.assign(NS17,{
'Datenerfassung & EDV-Systeme':{blk:[['BDE / MDE','Betriebs- und Maschinendaten'],['ERP · PPS · MES','vom Plan bis in die Fertigung'],['3-2-1','3 Kopien, 2 Medien, 1 extern'],['V · L · Q','OEE']],grp:[['Systeme',[0,1]],['Daten',[2,3]],['Sicherheit',[4,6]],['Kennzahlen',[5,7]]]},
'Statistik & Qualitätswerkzeuge':{blk:[['x̄','Mittelwert'],['max − min','Spannweite'],['80 / 20','Pareto'],['6 M','Ishikawa']],grp:[['Lage und Streuung',[0,1,6]],['Diagramme',[2,7]],['Qualitätswerkzeuge',[3,4,5]]]},
'Planung & Projektmanagement':{blk:[['Zeit · Kosten · Qualität','magisches Dreieck'],['GP = 0','kritischer Weg'],['SMART','Ziele formulieren'],['W · S','Risikowert']],grp:[['Projekt aufsetzen',[0,1,6]],['Termine planen',[2,3,4,5]],['Risiken',[7]]]},
'Technische Unterlagen & Präsentation':{blk:[['1:2','verkleinert'],['2:1','vergrößert'],['Maßzahl','gilt immer'],['1 Folie','1 Kernaussage']],grp:[['Technische Unterlagen',[0,1,2,3]],['Präsentation',[4,5,6]]]},
'Informationsfluss & Dokumentation':{blk:[['Oval · Rechteck · Raute','Start, Tätigkeit, Entscheidung'],['Bringschuld','Sender liefert'],['Holschuld','Empfänger besorgt'],['2 Jahre','Arbeitszeitnachweise']],grp:[['Prozesse darstellen',[0,1,2]],['Information weitergeben',[3,6]],['Dokumentieren',[4,5,7]]]},
'Kreativ- & Entscheidungstechniken':{blk:[['6-3-5','Brainwriting'],['Σ Gewicht · Punkte','Nutzwert'],['innen / außen','SWOT'],['wichtig / dringend','Eisenhower']],grp:[['Ideen finden',[0,1,2]],['Entscheiden',[3,4,5,6]]]},
'Moderation & Zeitmanagement':{blk:[['Ablauf, nicht Inhalt','Rolle des Moderators'],['ALPEN','Tagesplanung'],['60 / 40','verplanen / Puffer'],['80 / 20','Pareto-Prinzip']],grp:[['Moderieren',[0,1,2]],['Zeit steuern',[3,4,5,6]]]},
'Qualitätsmanagement':{blk:[['B · A · E','RPZ'],['≥ 1,33','übliches cp und cpk'],['× 10','Zehnerregel'],['3 Jahre','Gültigkeit des Zertifikats']],grp:[['Qualitätsmanagementsystem',[0,1,2,3,4,5]],['Qualitätskosten',[6,7]],['Methoden',[8,9,10,11]]]},
'Agiles Projektmanagement':{blk:[['PO · SM · Team','Scrum-Rollen'],['≤ 1 Monat','Sprint'],['15 min','Daily Scrum'],['Rest ÷ Velocity','Anzahl Sprints']],grp:[['Klassisch oder agil',[0,1,2,8]],['Scrum',[3,4,5,6]],['Kanban',[7]],['Projektumfeld',[9,10]]]},
'Problemlösung: 5-Why & Analysemethoden':{blk:[['5 · Warum','zur Ursache'],['6 M','Ishikawa'],['8 D','Reklamation'],['PDCA','Plan, Do, Check, Act']],grp:[['Problem beschreiben',[0,4]],['Ursachen finden',[1,2,3]],['Abstellen und prüfen',[5,6,7,9]],['Typische Fehler',[8]]]},
'Statistik vertieft & Diagramme lesen':{blk:[['± 1σ · 2σ · 3σ','68,3 · 95,4 · 99,7 %'],['x̄ ± 3σ','Eingriffsgrenzen'],['Prozentpunkte','sind nicht Prozent'],['Korrelation','ist nicht Kausalität']],grp:[['Kennwerte',[0,1,4]],['Normalverteilung',[2,3]],['Diagramme',[5,6,8]],['Richtig deuten',[7,9,10]]]}
});
