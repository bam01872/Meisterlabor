/* ===== Version 18 · BeHa: Übungsaufgaben (3 je Thema), Zuordnung der Prüfungsaufgaben, Nachschlagen ===== */
Object.assign(CASEM,{'Angebot für Auftrag':4,'Auftrag mit Maschinenkosten':4,'Rohrschellen in drei Größen':4,'Zusatzauftrag und Fremdbezug':5,'Werkstattgründung und Rechtsform':1,'Eigenfertigung oder Fremdbezug':9,'Zuschläge aus dem BAB':9,'Neue Software verändert die Arbeit':11,'Skonto oder Kontokorrent':8,'Neue Presse: lohnt sich der Tausch?':8,'Bilanz eines Zulieferers':8,'Akkord in der Vormontage':3,'Schrauben im Lager':7});
UEB.push(
/* 0 Wirtschaftliche Grundlagen & Kennzahlen */
{f:'beha',m:0,id:'beha0-1',art:'e',t:'Minimal- oder Maximalprinzip?',txt:'Ordne jede Vorgabe aus Deiner Abteilung dem ökonomischen Prinzip zu.',opts:['Minimalprinzip','Maximalprinzip'],it:[
 ['Aus dem vorhandenen Blechvorrat sollen möglichst viele Halter gestanzt werden.',1,'Der Einsatz (Blech) ist gegeben, das Ergebnis soll möglichst groß sein.'],
 ['Ein Auftrag über 500 Gehäuse soll mit möglichst wenig Energie gefertigt werden.',0,'Das Ergebnis (500 Gehäuse) ist gegeben, der Einsatz soll möglichst klein sein.'],
 ['Mit dem festen Schulungsbudget sollen möglichst viele Mitarbeiter geschult werden.',1,'Gegebenes Budget, möglichst großes Ergebnis.'],
 ['Die Lieferung zum Kunden soll mit möglichst geringen Transportkosten erfolgen.',0,'Die Leistung (Lieferung) steht fest, die Kosten sollen möglichst gering sein.']]},
{f:'beha',m:0,id:'beha0-2',art:'b',t:'Drei Kennzahlen für die Linie',txt:'Deine Montagelinie hat im Februar 2.640 Baugruppen in 165 Stunden gefertigt (Januar: 2.400 in 160 Stunden). Der Ertrag der Linie im Februar betrug 84.000 €, der Aufwand 70.000 €. In der Linie sind 175.000 € Kapital gebunden.',fr:[
 ['Wie hoch ist die Produktivität im Februar?',['15 Stück/h','16 Stück/h','16,5 Stück/h','17 Stück/h'],1],
 ['Wie hoch ist die Wirtschaftlichkeit im Februar?',['0,83','1,2','1,4','14.000 €'],1],
 ['Wie hoch ist die Rentabilität des gebundenen Kapitals im Februar?',['8 %','12 %','20 %','48 %'],0]],
 st:['Produktivität = Menge ÷ Einsatz = 2.640 Stück ÷ 165 h = <b>16 Stück/h</b>. Im Januar waren es 2.400 Stück ÷ 160 h = 15 Stück/h.','Wirtschaftlichkeit = Ertrag ÷ Aufwand = 84.000 € ÷ 70.000 € = <b>1,2</b>. Größer als 1: Der Ertrag übersteigt den Aufwand.','Gewinn = 84.000 € − 70.000 € = 14.000 €. Rentabilität = 14.000 € ÷ 175.000 € × 100 % = <b>8 %</b>.']},
{f:'beha',m:0,id:'beha0-3',art:'t',t:'Mehr Stück, weniger Gewinn?',txt:'Dein Team hat die Stückzahl je Stunde deutlich gesteigert. Trotzdem sagt der Controller, die Linie sei weniger wirtschaftlich als im Vorjahr. Ein Mitarbeiter fragt Dich, wie das sein kann. Erkläre es mit den Begriffen Produktivität, Wirtschaftlichkeit und Rentabilität.',eh:[
 'Produktivität ist eine Mengenkennzahl, z. B. Stück je Stunde. Preise und Kosten kommen darin nicht vor.',
 'Wirtschaftlichkeit ist eine Wertkennzahl: Ertrag ÷ Aufwand. Steigen Material-, Energie- oder Lohnkosten stärker als die Menge, sinkt sie trotz höherer Produktivität.',
 'Rentabilität setzt den Gewinn ins Verhältnis zum eingesetzten Kapital, z. B. nach einer teuren Investition sinkt sie zunächst.',
 'Folgerung: Neben der Menge auch Kosten wie Ausschuss, Energie und Material verbessern.']},
/* 1 Unternehmensformen & Organisation */
{f:'beha',m:1,id:'beha1-1',art:'e',t:'Wer haftet wie?',txt:'Entscheide, ob die Person mit ihrem Privatvermögen unbeschränkt haftet.',opts:['unbeschränkt','beschränkt'],it:[
 ['Die Inhaberin eines Einzelunternehmens (e. K.)',0,'Der Einzelunternehmer haftet mit seinem ganzen Vermögen.'],
 ['Ein Gesellschafter einer OHG',0,'In der OHG haften alle Gesellschafter unbeschränkt, unmittelbar und gesamtschuldnerisch.'],
 ['Der Kommanditist einer KG',1,'Der Kommanditist haftet nur bis zur Höhe seiner Einlage.'],
 ['Der Komplementär einer KG',0,'Der Komplementär haftet wie ein OHG-Gesellschafter unbeschränkt.'],
 ['Ein Gesellschafter einer GmbH',1,'Gehaftet wird nur mit dem Gesellschaftsvermögen. Der Gesellschafter riskiert seine Einlage.']]},
{f:'beha',m:1,id:'beha1-2',art:'b',t:'Welche Organisation liegt vor?',txt:'Drei Beobachtungen aus Betrieben.',fr:[
 ['Jeder Mitarbeiter hat genau einen Vorgesetzten, Weisungen laufen nur über diesen Weg.',['Einliniensystem','Mehrliniensystem','Matrixorganisation','Spartenorganisation'],0],
 ['Eine Konstrukteurin erhält Weisungen von ihrem Abteilungsleiter und vom Projektleiter des Kundenauftrags.',['Einliniensystem','Stab-Liniensystem','Matrixorganisation','Spartenorganisation'],2],
 ['Ein Meister führt 3 Schichtführer, jeder Schichtführer 12 Mitarbeiter. Wie groß ist die Leitungsspanne des Meisters?',['3','12','36','39'],0]],
 st:['Ein Vorgesetzter für jeden, ein Weisungsweg: <b>Einliniensystem</b>.','Zwei Weisungslinien, eine nach Funktion (Abteilung) und eine nach Projekt: <b>Matrixorganisation</b>.','Die Leitungsspanne zählt nur die <b>direkt</b> unterstellten Personen. Der Meister führt 3 Schichtführer: Leitungsspanne <b>3</b>. Die 36 Mitarbeiter unterstehen den Schichtführern.']},
{f:'beha',m:1,id:'beha1-3',art:'t',t:'Von der Werkstatt zur Fertigungsinsel',txt:'Dein Betrieb fertigt Hydraulikventile in kleinen Serien in Werkstattfertigung: Drehen, Fräsen und Bohren stehen in getrennten Hallen. Die Durchlaufzeit beträgt drei Wochen. Die Leitung überlegt eine Fertigungsinsel (Gruppenfertigung). Stelle Vor- und Nachteile für die Besprechung zusammen.',eh:[
 'Werkstattfertigung: gleichartige Maschinen zusammen, flexibel für viele Teile, aber lange Transportwege und Liegezeiten.',
 'Fertigungsinsel: alle Maschinen für eine Teilefamilie an einem Ort. Kurze Wege, deutlich kürzere Durchlaufzeit, weniger Bestände.',
 'Das Team plant und steuert selbst: mehr Verantwortung, Abwechslung und Motivation.',
 'Nachteile: Umbau und Investition, Maschinen teils doppelt nötig, Mitarbeiter müssen mehrere Maschinen beherrschen (Qualifizierung).',
 'Der Betriebsrat ist zu beteiligen, z. B. bei Gruppenarbeit (§ 87 Abs. 1 Nr. 13 BetrVG) und bei der Planung der Arbeitsabläufe (§ 90 BetrVG).']},
/* 2 Organisationsentwicklung & KVP */
{f:'beha',m:2,id:'beha2-1',art:'e',t:'Welche Verschwendung ist das?',txt:'Bei einem Rundgang durch die Fertigung notierst Du Beobachtungen. Ordne sie den Arten der Verschwendung (Muda) zu.',opts:['Transport','Wartezeit','Bestände','Bewegung','Fehler'],it:[
 ['Der Stapler bringt die Teile zweimal quer durch die Halle zum Zwischenlager und zurück.',0,'Teile werden bewegt, ohne dass Wert entsteht: Transport.'],
 ['Der Monteur sucht bei jedem Wechsel den passenden Drehmomentschlüssel im Nachbarschrank.',3,'Der Mensch bewegt sich unnötig: Bewegung. Abhilfe: Werkzeug am Platz (5S).'],
 ['Die Fräse steht, weil das Rohmaterial noch nicht freigegeben ist.',1,'Maschine und Mitarbeiter warten: Wartezeit.'],
 ['Vor der Lackiererei stehen Teile für drei Wochen.',2,'Zu viel Material zwischen den Schritten bindet Kapital und Fläche: Bestände.'],
 ['4 % der Gehäuse müssen nachgeschliffen werden.',4,'Nacharbeit und Ausschuss sind Fehler.']]},
{f:'beha',m:2,id:'beha2-2',art:'b',t:'Methoden richtig einsetzen',txt:'Drei Fragen aus Eurem KVP-Team.',fr:[
 ['Die neue Rüstmethode wird zwei Wochen lang an einer Maschine erprobt. Welche PDCA-Phase ist das?',['Plan','Do','Check','Act'],1],
 ['In einem Six-Sigma-Projekt sucht das Team mit Messdaten nach der Ursache für schwankende Bohrungsmaße. Welche DMAIC-Phase ist das?',['Define','Measure','Analyze','Improve'],2],
 ['Ein Verbesserungsvorschlag spart 8.400 € im Jahr. Die Prämie beträgt 15 % der Jahreseinsparung. Wie hoch ist sie?',['840,00 €','1.260,00 €','1.680,00 €','8.400,00 €'],1]],
 st:['Erproben im kleinen Rahmen gehört zu <b>Do</b>. Danach wird im Check geprüft, ob es wirkt, und im Act zum Standard gemacht.','Define legt das Problem fest, Measure erfasst die Daten, <b>Analyze</b> sucht mit den Daten die Ursache, Improve verbessert, Control sichert ab.','Prämie = 8.400 € × 15 % = <b>1.260,00 €</b>.']},
{f:'beha',m:2,id:'beha2-3',art:'t',t:'Einen 5S-Tag vorbereiten',txt:'Am Montagearbeitsplatz liegen Werkzeuge verstreut, alte Vorrichtungen stehen herum, niemand fühlt sich zuständig. Du sollst mit dem Team einen 5S-Tag durchführen. Beschreibe die fünf Schritte am Beispiel und wie das Ergebnis erhalten bleibt.',eh:[
 'Sortieren: Nicht Benötigtes entfernen, z. B. alte Vorrichtungen mit roter Karte kennzeichnen.',
 'Systematisieren: Fester Platz für jedes Werkzeug, z. B. Schattenbrett, häufig Gebrauchtes griffbereit.',
 'Säubern: Arbeitsplatz und Maschinen reinigen und dabei Mängel erkennen.',
 'Standardisieren: Den Zustand mit Fotos und einer Checkliste festhalten.',
 'Selbstdisziplin: Regelmäßige kurze Audits, Team beteiligen, Erfolge sichtbar machen (Foto vorher und nachher).']},
/* 3 Entgeltmethoden */
{f:'beha',m:3,id:'beha3-1',art:'e',t:'Welche Lohnform passt?',txt:'Entscheide für jeden Arbeitsplatz, welche Lohnform am besten passt.',opts:['Zeitlohn','Akkordlohn','Prämienlohn'],it:[
 ['Instandhalter mit wechselnden, schwer planbaren Reparaturen',0,'Die Arbeit lässt sich nicht im Voraus messen. Akkord wäre ungerecht und gefährlich für die Qualität.'],
 ['Montage gleicher Stecker in Handarbeit, die Zeiten sind gemessen, die Menge hängt vom Mitarbeiter ab',1,'Akkordfähig und akkordreif: wiederholte, messbare Arbeit, Menge beeinflussbar.'],
 ['Bedienung einer getakteten Anlage, Ziel ist weniger Ausschuss',2,'Die Menge gibt der Takt vor. Eine Prämie für Qualität setzt den richtigen Anreiz.'],
 ['Prüfer im Messraum, Genauigkeit ist wichtiger als Tempo',0,'Bei Prüfaufgaben soll kein Mengendruck entstehen.']]},
{f:'beha',m:3,id:'beha3-2',art:'b',t:'Verdienst im Zeitakkord',txt:'Tariflicher Grundlohn 17,50 € je Stunde, Akkordzuschlag 20 %. Die Vorgabezeit beträgt 6 Minuten je Stück. Herr L. fertigt in einer 8-Stunden-Schicht 96 Stück.',fr:[
 ['Wie hoch ist der Minutenfaktor?',['0,29 €/min','0,35 €/min','0,36 €/min','0,42 €/min'],1],
 ['Was verdient Herr L. in der Schicht?',['168,00 €','176,40 €','201,60 €','210,00 €'],2],
 ['Wie hoch ist sein Zeitgrad?',['100 %','110 %','120 %','125 %'],2]],
 st:['Akkordrichtsatz = 17,50 €/h × 1,20 = 21,00 €/h. Minutenfaktor = 21,00 € ÷ 60 min = <b>0,35 €/min</b>.','Vorgabezeit gesamt = 96 Stück × 6 min = 576 min. Verdienst = 576 min × 0,35 €/min = <b>201,60 €</b>.','Zeitgrad = vorgegebene Zeit ÷ gebrauchte Zeit = 576 min ÷ 480 min = <b>120 %</b>. Probe: 21,00 €/h × 1,2 × 8 h = 201,60 €.']},
{f:'beha',m:3,id:'beha3-3',art:'t',t:'Warum verdient er mehr?',txt:'Ein Maschinenbediener fragt Dich, warum sein Kollege an der Nachbaranlage in einer höheren Entgeltgruppe ist, obwohl beide gleich fleißig sind. Erkläre ihm Arbeitsbewertung und Leistungsbeurteilung.',eh:[
 'Die Arbeitsbewertung bewertet die Anforderungen des Arbeitsplatzes, nicht die Person.',
 'Summarisch wird die Tätigkeit als Ganzes eingestuft (Rangfolge, Lohngruppen). Analytisch werden Anforderungsarten einzeln mit Punkten bewertet, z. B. Können, Verantwortung, Belastung, Umgebungseinflüsse.',
 'Der Arbeitsplatz des Kollegen kann höhere Anforderungen haben, z. B. mehr Verantwortung oder schwierigere Einrichtung.',
 'Die Leistungsbeurteilung bewertet dagegen die Person (Menge, Qualität, Zusammenarbeit) und kann zu einer Leistungszulage führen.',
 'Der Betriebsrat bestimmt bei Entlohnungsgrundsätzen mit (§ 87 Abs. 1 Nr. 10 BetrVG) und wirkt bei der Eingruppierung mit (§ 99 BetrVG).']},
/* 4 Kostenrechnung & Kalkulation */
{f:'beha',m:4,id:'beha4-1',art:'e',t:'Einzel- oder Gemeinkosten?',txt:'Entscheide, ob die Kosten einem Auftrag direkt zugerechnet werden können.',opts:['Einzelkosten','Gemeinkosten'],it:[
 ['Stahlblech, das für einen bestimmten Auftrag entnommen wird',0,'Mit dem Materialentnahmeschein direkt dem Auftrag zurechenbar: Fertigungsmaterial.'],
 ['Gehalt des Meisters',1,'Der Meister arbeitet für alle Aufträge. Seine Kosten werden über Zuschläge verteilt.'],
 ['Lohn des Schweißers, der seine Zeit je Auftrag aufschreibt',0,'Über die Zeiterfassung direkt zurechenbar: Fertigungslohn.'],
 ['Miete der Fertigungshalle',1,'Die Miete fällt für alle Aufträge gemeinsam an.'],
 ['Strom der Fertigung ohne eigenen Zähler je Auftrag',1,'Ohne Messung je Auftrag nur über einen Schlüssel verteilbar.']]},
{f:'beha',m:4,id:'beha4-2',art:'b',t:'Bis zum Barverkaufspreis',txt:'Für einen Auftrag gelten: Materialeinzelkosten 400 €, Materialgemeinkosten 15 %, Fertigungslöhne 250 €, Fertigungsgemeinkosten 120 %, Verwaltungs- und Vertriebsgemeinkosten 10 % auf die Herstellkosten, Gewinn 5 % auf die Selbstkosten.',fr:[
 ['Wie hoch sind die Herstellkosten?',['650,00 €','1.010,00 €','1.111,00 €','1.166,55 €'],1],
 ['Wie hoch sind die Selbstkosten?',['1.010,00 €','1.061,00 €','1.111,00 €','1.166,55 €'],2],
 ['Wie hoch ist der Barverkaufspreis?',['1.111,00 €','1.160,50 €','1.166,55 €','1.222,10 €'],2]],
 st:['Materialkosten = 400 € + 15 % = 460,00 €. Fertigungskosten = 250 € + 120 % = 250 € + 300 € = 550,00 €.','Herstellkosten = 460,00 € + 550,00 € = <b>1.010,00 €</b>.','Selbstkosten = 1.010,00 € + 10 % = <b>1.111,00 €</b>.','Barverkaufspreis = 1.111,00 € + 5 % Gewinn = 1.111,00 € + 55,55 € = <b>1.166,55 €</b>.']},
{f:'beha',m:4,id:'beha4-3',art:'t',t:'Warum kalkulatorische Kosten?',txt:'Der Inhaber Eures kleinen Betriebs fragt, warum in der Kalkulation ein Unternehmerlohn und Zinsen auf das Eigenkapital stehen, obwohl er sich kein Gehalt überweist und keine Zinsen zahlt. Erkläre es ihm.',eh:[
 'Die Kostenrechnung soll den tatsächlichen Werteverzehr für die Leistung erfassen, die Buchführung nur die Aufwände mit Zahlungen oder Belegen.',
 'Zusatzkosten ohne Aufwand in der Buchführung: Unternehmerlohn (seine Arbeit hat einen Wert wie das Gehalt eines angestellten Geschäftsführers) und Zinsen auf das Eigenkapital (das Geld könnte anderswo Zinsen bringen).',
 'Anderskosten: Die kalkulatorische Abschreibung kann in der Höhe von der bilanziellen abweichen, z. B. nach Wiederbeschaffungswert.',
 'Ziel: vollständige und vergleichbare Kalkulation, damit die Preise wirklich alle Kosten decken.']},
/* 5 Break-even, Deckungsbeitrag & Entscheidungen */
{f:'beha',m:5,id:'beha5-1',art:'e',t:'Zusatzauftrag annehmen?',txt:'Ein Bauteil hat variable Stückkosten von 18 € und Vollkosten von 25 € je Stück. Die Fixkosten sind durch die laufenden Aufträge gedeckt. Entscheide jeweils.',opts:['annehmen','ablehnen'],it:[
 ['Ein neuer Kunde bietet 22 € je Stück, die Anlage hat freie Kapazität.',0,'Deckungsbeitrag 22 € − 18 € = 4 € je Stück. Jedes Stück erhöht den Gewinn.'],
 ['Ein Kunde bietet 17 € je Stück, die Anlage hat freie Kapazität.',1,'Der Preis liegt unter den variablen Kosten. Jedes Stück bringt 1 € Verlust.'],
 ['Ein Kunde bietet 24 € je Stück. Die Anlage ist voll, dafür müsste ein regulärer Auftrag mit 9 € Deckungsbeitrag je Stück bei gleicher Fertigungszeit weichen.',1,'Der Zusatzauftrag bringt nur 6 € je Stück, der verdrängte Auftrag 9 €.'],
 ['Ein Kunde bietet 21 € je Stück bei freier Kapazität. Ihr wisst sicher, dass Euer Stammkunde dann für seine 10.000 Stück ebenfalls 21 € statt 30 € verlangt.',1,'Der zusätzliche Deckungsbeitrag ist viel kleiner als der Verlust beim Stammkunden.']]},
{f:'beha',m:5,id:'beha5-2',art:'b',t:'Wann verdient der Betrieb Geld?',txt:'Ein Ventil wird für 60 € verkauft. Die variablen Stückkosten betragen 36 €, die Fixkosten 72.000 € im Jahr. Geplant sind 4.000 Stück.',fr:[
 ['Wie hoch ist die Break-even-Menge?',['1.200 Stück','2.000 Stück','3.000 Stück','4.000 Stück'],2],
 ['Wie hoch ist der Gewinn bei 4.000 Stück?',['12.000 €','24.000 €','96.000 €','168.000 €'],1],
 ['Wie groß ist der Sicherheitsabstand, bezogen auf die Planmenge?',['20 %','25 %','33 %','75 %'],1]],
 st:['Deckungsbeitrag je Stück = 60 € − 36 € = 24 €.','Break-even-Menge = 72.000 € ÷ 24 €/Stück = <b>3.000 Stück</b>.','Gewinn = 4.000 Stück × 24 € − 72.000 € = 96.000 € − 72.000 € = <b>24.000 €</b>.','Sicherheitsabstand = 4.000 − 3.000 = 1.000 Stück. 1.000 ÷ 4.000 × 100 % = <b>25 %</b>: So weit darf die Menge sinken, bevor Verlust entsteht.']},
{f:'beha',m:5,id:'beha5-3',art:'t',t:'Engpass an der Laseranlage',txt:'Die Laseranlage ist voll ausgelastet. Produkt A bringt 40 € Deckungsbeitrag je Stück und braucht 20 Minuten auf der Anlage, Produkt B bringt 30 € und braucht 10 Minuten. Der Vertrieb will A bevorzugen, weil es mehr Deckungsbeitrag bringt. Was rätst Du? Begründe.',eh:[
 'Bei einem Engpass zählt der Deckungsbeitrag je Engpasseinheit, nicht je Stück.',
 'A: 40 € ÷ 20 min = 2 € je Minute. B: 30 € ÷ 10 min = 3 € je Minute.',
 'B zuerst einplanen, die restliche Zeit für A nutzen. So wird der Deckungsbeitrag der Anlage am größten.',
 'Prüfen: Lieferzusagen an Kunden, Mindestmengen, ob sich der Engpass erweitern lässt (Zusatzschicht, Fremdvergabe).']},
/* 6 Markt & Volkswirtschaft */
{f:'beha',m:6,id:'beha6-1',art:'e',t:'Welche Marktform?',txt:'Ordne den Märkten die Marktform auf der Anbieterseite zu.',opts:['Monopol','Oligopol','Polypol'],it:[
 ['Die Stadtwerke sind einziger Anbieter von Leitungswasser in der Stadt.',0,'Ein einziger Anbieter: Monopol.'],
 ['Wenige große Hersteller liefern weltweit Flugzeugtriebwerke.',1,'Wenige Anbieter, die sich gegenseitig beobachten: Oligopol.'],
 ['In einer Großstadt bieten viele Bäckereien Brötchen an.',2,'Viele Anbieter, keiner bestimmt allein den Preis: Polypol.'],
 ['Drei große Konzerne betreiben fast alle Tankstellen im Land.',1,'Wenige Anbieter teilen den Markt: Oligopol.']]},
{f:'beha',m:6,id:'beha6-2',art:'b',t:'Preis und Kaufkraft',txt:'Drei Fragen zu Markt und Geldwert.',fr:[
 ['Die Nachfrage nach Wärmepumpen steigt stark, das Angebot bleibt zunächst gleich. Was passiert mit dem Gleichgewichtspreis?',['er steigt','er sinkt','er bleibt gleich'],0],
 ['Viele neue Anbieter drängen auf den Markt für Solarmodule, die Nachfrage bleibt gleich. Was passiert mit dem Preis?',['er steigt','er sinkt','er bleibt gleich'],1],
 ['Die Inflationsrate beträgt 3 %. Dein Gehalt steigt um 5 %. Wie stark steigt Deine Kaufkraft ungefähr?',['um 2 %','um 3 %','um 5 %','um 8 %'],0]],
 st:['Mehr Nachfrage bei gleichem Angebot: Die Käufer überbieten sich, der Gleichgewichtspreis <b>steigt</b>.','Mehr Angebot bei gleicher Nachfrage: Die Anbieter unterbieten sich, der Preis <b>sinkt</b>.','Reale Veränderung ≈ nominale Veränderung − Inflationsrate = 5 % − 3 % = <b>2 %</b>.']},
{f:'beha',m:6,id:'beha6-3',art:'t',t:'Warum mischt sich der Staat ein?',txt:'Eine Auszubildende fragt Dich: „Wir haben doch freie Marktwirtschaft. Warum gibt es dann Mindestlohn, Kündigungsschutz und ein Kartellamt?“ Erkläre ihr die soziale Marktwirtschaft.',eh:[
 'Grundlage ist der freie Markt: Wettbewerb, Privateigentum, Vertragsfreiheit. Preise bilden sich aus Angebot und Nachfrage.',
 'Der Staat sichert den Wettbewerb, z. B. verbietet das Bundeskartellamt Preisabsprachen und Monopolmissbrauch.',
 'Sozialer Ausgleich schützt Schwächere: Sozialversicherung, Mindestlohn, Kündigungsschutz.',
 'Mit Fiskalpolitik (Steuern, Ausgaben) und der Geldpolitik der EZB werden die Ziele des magischen Vierecks verfolgt.']},
/* 7 Beschaffung, Lager & Logistik */
{f:'beha',m:7,id:'beha7-1',art:'e',t:'A, B oder C?',txt:'Ordne die Teilegruppen nach der ABC-Analyse ein.',opts:['A-Teile','B-Teile','C-Teile'],it:[
 ['Motoren und Hydraulikzylinder: 15 % der Positionen, 75 % des Jahresbedarfswerts',0,'Wenige Positionen, hoher Wertanteil: A-Teile.'],
 ['Schrauben, Muttern, Scheiben: 55 % der Positionen, 5 % des Werts',2,'Viele Positionen, geringer Wertanteil: C-Teile.'],
 ['Lager und Dichtungen: 30 % der Positionen, 20 % des Werts',1,'Mittlerer Anteil bei Menge und Wert: B-Teile.'],
 ['Für welche Gruppe lohnen sich genaue Bedarfsplanung, Angebotsvergleich und enge Bestandskontrolle?',0,'Bei A-Teilen steckt das meiste Geld. Hier lohnt sich der Aufwand.']]},
{f:'beha',m:7,id:'beha7-2',art:'b',t:'Meldebestand und Umschlag',txt:'Für Dichtringe gelten: Tagesverbrauch 40 Stück, Lieferzeit 6 Arbeitstage, Mindestbestand 120 Stück. Der Jahresverbrauch beträgt 9.600 Stück, der durchschnittliche Lagerbestand 800 Stück.',fr:[
 ['Wie hoch ist der Meldebestand?',['240 Stück','360 Stück','400 Stück','480 Stück'],1],
 ['Wie hoch ist die Umschlagshäufigkeit?',['8','10','12','15'],2],
 ['Wie lange liegt ein Dichtring durchschnittlich im Lager (360 Tage)?',['12 Tage','30 Tage','36 Tage','45 Tage'],1]],
 st:['Meldebestand = Tagesverbrauch × Lieferzeit + Mindestbestand = 40 × 6 + 120 = <b>360 Stück</b>.','Umschlagshäufigkeit = Jahresverbrauch ÷ Ø Lagerbestand = 9.600 ÷ 800 = <b>12</b>.','Ø Lagerdauer = 360 Tage ÷ 12 = <b>30 Tage</b>.']},
{f:'beha',m:7,id:'beha7-3',art:'t',t:'Just-in-Time für Gehäuse?',txt:'Der Einkauf schlägt vor, die Gehäuse für Eure Montage künftig Just-in-Time anliefern zu lassen und das Lager dafür aufzulösen. Was spricht dafür, was muss gegeben sein, und wie sicherst Du Dich ab?',eh:[
 'Vorteile: geringe Bestände, weniger gebundenes Kapital, weniger Lagerfläche und Handling.',
 'Voraussetzungen: zuverlässiger Lieferant in der Nähe, gleichbleibende Qualität, gleichmäßiger und planbarer Bedarf, schneller Informationsaustausch.',
 'Risiken: Stau, Streik oder Ausfall beim Lieferanten stoppen sofort die Montage.',
 'Absicherung: kleiner Sicherheitsbestand, zweiter Lieferant, Qualitätssicherungsvereinbarung, Vertragsstrafen bei Lieferverzug.']},
/* 8 Bilanz, Finanzierung & Investition */
{f:'beha',m:8,id:'beha8-1',art:'e',t:'Wohin in der Bilanz?',txt:'Ordne die Posten der Bilanz zu.',opts:['Anlagevermögen','Umlaufvermögen','Eigenkapital','Fremdkapital'],it:[
 ['CNC-Fräsmaschine',0,'Dient dem Betrieb dauerhaft: Anlagevermögen.'],
 ['Rohstoffe im Lager',1,'Werden verbraucht und umgesetzt: Umlaufvermögen.'],
 ['Darlehen der Hausbank mit 8 Jahren Laufzeit',3,'Geld von Dritten: langfristiges Fremdkapital.'],
 ['Forderungen an Kunden',1,'Kurzfristig erwartete Zahlungen: Umlaufvermögen.'],
 ['Einlagen der Gesellschafter',2,'Kapital der Eigentümer: Eigenkapital.']]},
{f:'beha',m:8,id:'beha8-2',art:'b',t:'Kennzahlen einer Bilanz',txt:'Bilanz der Metallbau Kern GmbH in Tausend €: Anlagevermögen 600, Vorräte 200, Forderungen 150, flüssige Mittel 50. Eigenkapital 300, langfristiges Fremdkapital 400, kurzfristiges Fremdkapital 300. Außerdem plant Kern eine Maschine für 80.000 €, die im Jahr 12.000 € Gewinn und 8.000 € Abschreibungen zurückfließen lässt.',fr:[
 ['Wie hoch ist die Eigenkapitalquote?',['30 %','43 %','50 %','75 %'],0],
 ['Wie hoch ist die Liquidität 2. Grades?',['16,7 %','66,7 %','133,3 %','200 %'],1],
 ['Nach wie vielen Jahren hat sich die Maschine amortisiert?',['4 Jahre','6,7 Jahre','8 Jahre','10 Jahre'],0]],
 st:['Gesamtkapital = 300 + 400 + 300 = 1.000 Tausend €. Eigenkapitalquote = 300 ÷ 1.000 × 100 % = <b>30 %</b>.','Liquidität 2. Grades = (flüssige Mittel + Forderungen) ÷ kurzfristiges Fremdkapital = (50 + 150) ÷ 300 × 100 % = <b>66,7 %</b>. Unter 100 %: Die kurzfristigen Schulden sind ohne Vorräte nicht gedeckt.','Rückfluss = Gewinn + Abschreibung = 12.000 € + 8.000 € = 20.000 € im Jahr. Amortisationsdauer = 80.000 € ÷ 20.000 €/Jahr = <b>4 Jahre</b>.']},
{f:'beha',m:8,id:'beha8-3',art:'t',t:'Gabelstapler kaufen oder leasen?',txt:'Für das Lager wird ein neuer Gabelstapler gebraucht. Die Geschäftsleitung bittet Dich, Kauf und Leasing gegenüberzustellen.',eh:[
 'Kauf: Der Stapler gehört dem Betrieb, er wird abgeschrieben. Hohe Auszahlung am Anfang, Kapital ist gebunden, eventuell ist ein Kredit nötig.',
 'Leasing: keine große Anfangsauszahlung, die Liquidität bleibt erhalten, die Raten sind planbar und oft ist Service enthalten.',
 'Über die ganze Laufzeit ist Leasing meist teurer als ein Kauf mit Eigenmitteln.',
 'Entscheiden nach Gesamtkosten, Liquidität, Nutzungsdauer und technischem Fortschritt. Langfristige Güter langfristig finanzieren (Fristenkongruenz).']},
/* 9 Teilkosten, Kostenstellen & BAB */
{f:'beha',m:9,id:'beha9-1',art:'e',t:'Worauf wird zugeschlagen?',txt:'Ordne jeder Gemeinkostenart die Zuschlagsgrundlage zu.',opts:['Fertigungsmaterial','Fertigungslöhne','Herstellkosten'],it:[
 ['Materialgemeinkosten',0,'Kosten für Einkauf und Lager hängen am Material.'],
 ['Fertigungsgemeinkosten',1,'Kosten der Fertigung werden auf die Fertigungslöhne bezogen.'],
 ['Verwaltungsgemeinkosten',2,'Verwaltung und Vertrieb werden auf die Herstellkosten bezogen.'],
 ['Vertriebsgemeinkosten',2,'Wie die Verwaltung auf die Herstellkosten.']]},
{f:'beha',m:9,id:'beha9-2',art:'b',t:'Was zuerst auf die Engpassmaschine?',txt:'Drei Produkte laufen über dieselbe, voll ausgelastete Maschine. X: Preis 50 €, variable Kosten 30 €, 10 Minuten. Y: Preis 80 €, variable Kosten 50 €, 20 Minuten. Z: Preis 36 €, variable Kosten 24 €, 4 Minuten.',fr:[
 ['Welches Produkt hat den höchsten Deckungsbeitrag je Stück?',['X','Y','Z'],1],
 ['Wie hoch ist der Deckungsbeitrag je Maschinenminute von X?',['1,50 €','2,00 €','3,00 €','20,00 €'],1],
 ['Welches Produkt wird zuerst eingeplant?',['X','Y','Z'],2]],
 st:['Deckungsbeiträge je Stück: X 50 € − 30 € = 20 €, Y 80 € − 50 € = 30 €, Z 36 € − 24 € = 12 €. Am höchsten: <b>Y</b>.','Je Minute: X 20 € ÷ 10 min = <b>2,00 €/min</b>, Y 30 € ÷ 20 min = 1,50 €/min, Z 12 € ÷ 4 min = 3,00 €/min.','Beim Engpass zählt der Deckungsbeitrag je Minute: zuerst <b>Z</b>, dann X, dann Y.']},
{f:'beha',m:9,id:'beha9-3',art:'t',t:'Unter Selbstkosten verkaufen?',txt:'Ein Kunde bietet für 500 Stück einen Preis, der unter Euren Selbstkosten, aber über den variablen Kosten liegt. Die Anlage hat freie Kapazität. Der Vertriebsleiter will ablehnen: „Wir verkaufen nicht unter Selbstkosten.“ Was sagst Du dazu?',eh:[
 'Die Vollkostenrechnung verteilt auch die Fixkosten auf jedes Stück. Die Teilkostenrechnung trennt variable und fixe Kosten.',
 'Die Fixkosten fallen kurzfristig ohnehin an, ob der Auftrag kommt oder nicht.',
 'Liegt der Preis über den variablen Stückkosten, bringt jedes Stück einen positiven Deckungsbeitrag und verbessert das Ergebnis.',
 'Grenzen: nur bei freier Kapazität, Folgen für andere Kunden und das Preisgefüge beachten. Langfristig müssen alle Kosten gedeckt sein.']},
/* 10 Konjunktur & Wirtschaftspolitik */
{f:'beha',m:10,id:'beha10-1',art:'e',t:'Welche Phase?',txt:'Ordne die Lage Deines Betriebs der Konjunkturphase zu.',opts:['Aufschwung','Boom','Abschwung','Rezession'],it:[
 ['Der Auftragseingang steigt, die Kurzarbeit endet, erste Neueinstellungen',0,'Die Wirtschaft erholt sich: Aufschwung.'],
 ['Volle Auftragsbücher, Fachkräfte fehlen, Preise und Löhne steigen stark',1,'Hochkonjunktur: Kapazitäten am Limit, Preisdruck.'],
 ['Die Aufträge gehen zurück, die Lager füllen sich, Investitionen werden verschoben',2,'Die Nachfrage lässt nach: Abschwung.'],
 ['Das BIP schrumpft zwei Quartale nacheinander, viele Betriebe melden Kurzarbeit an',3,'Rezession.']]},
{f:'beha',m:10,id:'beha10-2',art:'b',t:'Inflation und Leitzins',txt:'Der Verbraucherpreisindex steigt von 120,0 auf 123,6 Punkte.',fr:[
 ['Wie hoch ist die Inflationsrate?',['2,9 %','3 %','3,6 %','23,6 %'],1],
 ['Die Tariflöhne steigen um 4 %. Wie hoch ist die reale Steigerung ungefähr?',['1 %','3 %','4 %','7 %'],0],
 ['Die EZB will die Inflation bremsen. Was tut sie typischerweise?',['Leitzins senken','Leitzins erhöhen','Steuern erhöhen','Staatsausgaben erhöhen'],1]],
 st:['Inflationsrate = (123,6 − 120,0) ÷ 120,0 × 100 % = 3,6 ÷ 120,0 × 100 % = <b>3 %</b>.','Real ≈ nominal − Inflation = 4 % − 3 % = <b>1 %</b>.','Höhere Zinsen verteuern Kredite, die Nachfrage sinkt, der Preisanstieg wird gebremst: <b>Leitzins erhöhen</b>. Steuern und Staatsausgaben gehören zur Fiskalpolitik des Staates, nicht zur EZB.']},
{f:'beha',m:10,id:'beha10-3',art:'t',t:'Die Aufträge brechen ein',txt:'Die Branche rutscht in eine Rezession, Euer Auftragseingang sinkt um 30 %. Die Geschäftsleitung bittet Dich um Vorschläge für Deine Abteilung mit 40 Beschäftigten.',eh:[
 'Zuerst Puffer nutzen: Arbeitszeitkonten und Urlaub abbauen, Leiharbeit und befristete Verträge zurückfahren.',
 'Kurzarbeit: Arbeitsausfall bei der Agentur für Arbeit anzeigen, der Betriebsrat bestimmt mit (§ 87 Abs. 1 Nr. 3 BetrVG).',
 'Die ruhige Zeit für Qualifizierung, Instandhaltung und KVP nutzen.',
 'Kosten prüfen und Investitionen priorisieren, aber Fachkräfte halten, weil sie im Aufschwung wieder gebraucht werden.',
 'Offen mit dem Team sprechen, damit Gerüchte und Angst nicht die Arbeit lähmen.']},
/* 11 Change Management & Prozessoptimierung */
{f:'beha',m:11,id:'beha11-1',art:'e',t:'Auftauen, Verändern, Einfrieren',txt:'Eure Fertigung stellt von der Plantafel auf ein digitales Planungssystem um. Ordne die Schritte den Phasen nach Lewin zu.',opts:['Auftauen','Verändern','Einfrieren'],it:[
 ['In einer Teamrunde zeigt der Meister, wie oft die Plantafel veraltet war und was das gekostet hat.',0,'Die Notwendigkeit wird klar gemacht, das Alte wird in Frage gestellt.'],
 ['Die ersten Schichtführer werden geschult, eine Linie arbeitet als Pilot mit dem System.',1,'Das Neue wird eingeführt und ausprobiert.'],
 ['Die neuen Abläufe kommen in die Arbeitsanweisung, die Plantafel wird abgebaut.',2,'Das Neue wird zum Standard und gesichert.'],
 ['Mitarbeiter sammeln in einem Workshop, was sie an der bisherigen Planung stört.',0,'Beteiligung macht die Veränderung verständlich: Auftauen.']]},
{f:'beha',m:11,id:'beha11-2',art:'b',t:'Wo steckt die Zeit?',txt:'Ein Auftrag durchläuft die Fertigung so: Bearbeitung 40 Minuten, Transport 20 Minuten, Liegezeit vor der nächsten Station 300 Minuten, Prüfung 20 Minuten.',fr:[
 ['Wie lang ist die Durchlaufzeit?',['80 min','300 min','360 min','380 min'],3],
 ['Welcher Anteil der Durchlaufzeit ist Bearbeitung?',['5,3 %','10,5 %','21,1 %','50 %'],1],
 ['Wo liegt der größte Hebel für eine kürzere Durchlaufzeit?',['schneller bearbeiten','Transport verkürzen','Liegezeit verringern','Prüfung streichen'],2]],
 st:['Durchlaufzeit = 40 + 20 + 300 + 20 = <b>380 min</b>.','Anteil Bearbeitung = 40 min ÷ 380 min × 100 % = <b>10,5 %</b>. Nur in dieser Zeit entsteht Wert.','Die Liegezeit macht 300 ÷ 380 = 79 % aus: <b>Liegezeit verringern</b>, z. B. durch kleinere Lose und bessere Abstimmung zwischen den Stationen.']},
{f:'beha',m:11,id:'beha11-3',art:'t',t:'Ärger an der Schnittstelle',txt:'Zwischen Fertigung und Versand gibt es ständig Ärger: Fertige Teile stehen tagelang, weil der Versand nichts davon weiß, und Begleitpapiere fehlen. Wie gehst Du vor, um die Schnittstelle zu verbessern?',eh:[
 'Ist-Ablauf mit beiden Bereichen aufnehmen, z. B. als Flussdiagramm, und die Übergabe genau ansehen.',
 'Zuständigkeiten klar regeln: Wer liefert was, bis wann, in welcher Form?',
 'Übergabe standardisieren: Fertigmeldung im System, feste Übergabefläche, Checkliste für Begleitpapiere.',
 'Kennzahlen festlegen und verfolgen, z. B. Liegezeit bis Versand und fehlende Papiere.',
 'Regelmäßige kurze Abstimmung beider Bereiche, Verbesserungen gemeinsam erarbeiten.']}
);

/* Nachschlagen: Kacheln und Gliederung (Indizes in mod.pts) */
Object.assign(NS17,{
'Wirtschaftliche Grundlagen & Kennzahlen':{blk:[['Min / Max','ökonomisches Prinzip'],['Menge ÷ Einsatz','Produktivität'],['Ertrag ÷ Aufwand','Wirtschaftlichkeit'],['Gewinn ÷ Kapital','Rentabilität × 100 %']],grp:[['Grundbegriffe',[0,1]],['Kennzahlen',[2,3,4]],['Markt und Wirtschaftspolitik',[5,6]]]},
'Unternehmensformen & Organisation':{blk:[['unbeschränkt','Einzelunternehmen, OHG, Komplementär'],['25.000 €','Stammkapital GmbH'],['50.000 €','Grundkapital AG'],['1 Vorgesetzter','Einliniensystem']],grp:[['Rechtsformen',[0,1,2,3]],['Aufbauorganisation',[4,5]],['Abläufe und Funktionen',[6,7,8]],['Fertigung',[9]]]},
'Organisationsentwicklung & KVP':{blk:[['PDCA','Plan, Do, Check, Act'],['5S','Sortieren bis Selbstdisziplin'],['7 Muda','Arten der Verschwendung'],['DMAIC','Six Sigma']],grp:[['Verbessern in kleinen Schritten',[0,1,2]],['Methoden',[3,4]],['Mitarbeiter einbinden',[5,6]]]},
'Entgeltmethoden':{blk:[['Zeitlohn','nach Arbeitszeit'],['Akkord','nach Menge'],['÷ 60','Minutenfaktor aus dem Akkordrichtsatz'],['15–25 %','üblicher Akkordzuschlag']],grp:[['Lohnformen',[0,1,2,3]],['Bewerten',[4,5]],['Beteiligung',[6]]]},
'Kostenrechnung & Kalkulation':{blk:[['GK ÷ EK','Zuschlagssatz × 100 %'],['HK','Material- plus Fertigungskosten'],['SK','HK plus Verwaltung und Vertrieb'],['A ÷ 2','Kapital für kalkulatorische Zinsen']],grp:[['Kostenrechnung in drei Stufen',[0,1,2]],['Kalkulation',[3,4]],['Maschinen und kalkulatorische Kosten',[5,6,7]]]},
'Break-even, Deckungsbeitrag & Entscheidungen':{blk:[['p − kv','Deckungsbeitrag je Stück'],['Kf ÷ db','Break-even-Menge'],['kv','kurzfristige Preisuntergrenze'],['je Engpass','Deckungsbeitrag je Maschinenminute']],grp:[['Deckungsbeitrag',[0,1]],['Gewinnschwelle',[2,6]],['Entscheiden',[3,4,5]]]},
'Markt & Volkswirtschaft':{blk:[['1 · wenige · viele','Monopol, Oligopol, Polypol'],['2 Quartale','BIP sinkt: Rezession'],['VPI','misst die Inflation'],['EZB','Leitzins, Geldpolitik']],grp:[['Markt und Preis',[0,1]],['Wirtschaft messen',[2,3,4]],['Staat und Ordnung',[5,6]]]},
'Beschaffung, Lager & Logistik':{blk:[['ABC','Einteilung nach Wertanteil'],['TV × LZ + MB','Meldebestand'],['360 ÷ U','Lagerdauer in Tagen'],['JIT · Kanban','Bedarf ohne großes Lager']],grp:[['Beschaffen',[0,1]],['Bestände',[2,3,4]],['Optimieren',[5,6]]]},
'Bilanz, Finanzierung & Investition':{blk:[['Aktiva = Passiva','Bilanz'],['EK ÷ GK','Eigenkapitalquote'],['1. · 2. · 3. Grad','Liquidität'],['A ÷ Rückfluss','Amortisationsdauer']],grp:[['Bilanz und GuV',[0,1,2,3]],['Finanzierung',[4,7]],['Investition',[5,6]]]},
'Teilkosten, Kostenstellen & BAB':{blk:[['Was? Wo? Wofür?','drei Stufen der Kostenrechnung'],['BAB','verteilt die Gemeinkosten'],['p − kv','Deckungsbeitrag'],['Kf ÷ (pF − kv)','kritische Menge Make or Buy']],grp:[['Kostenstellen und BAB',[0,1,2,3]],['Teilkostenrechnung',[4,5,6]],['Entscheiden',[7,8]],['Typische Fehler',[9]]]},
'Konjunktur & Wirtschaftspolitik':{blk:[['4 Phasen','Aufschwung, Boom, Abschwung, Rezession'],['4 Ziele','magisches Viereck'],['Leitzins','steuert die EZB'],['nominal − Inflation','reale Veränderung']],grp:[['Konjunktur',[0,1,2]],['Ziele und Politik',[3,4,5]],['Markt',[6]],['Im Betrieb',[7,8]]]},
'Change Management & Prozessoptimierung':{blk:[['3 Phasen','Lewin: Auftauen, Verändern, Einfrieren'],['8 Schritte','Kotter'],['7 Muda','Arten der Verschwendung'],['10–25 %','Prämie aus der Jahreseinsparung']],grp:[['Veränderung begleiten',[0,1,2,3,4]],['Prozesse verbessern',[5,6,7,8]],['Erfolg',[9]]]}
});
