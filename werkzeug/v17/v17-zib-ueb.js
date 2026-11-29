/* ===== Version 20 · ZiB: Übungsaufgaben (3 je Thema), Zuordnung der Prüfungsaufgaben, Nachschlagen ===== */
Object.assign(CASEM,{'Neuer Mitarbeiter in der Montage':0,'Einführung eines neuen Schichtmodells':1,'Vom Kollegen zum Meister':2,'Zwei Gruppen werden eine':3,'Kritikgespräch nach Fehlerhäufung':4,'Streit in der Frühschicht':5,'Zwei Stellen für die Montage':6,'Hoher Krankenstand in der Gruppe':7,'Neuer Kollege mit Hörbehinderung':7,'Mitarbeiterjahresgespräch vorbereiten':8,'Delegation, die nicht funktioniert':9,'Fehler vertuscht':10,'Beschwerde über einen Kollegen':12});
UEB.push(
/* 0 Mitarbeiterentwicklung & Unterweisung */
{f:'zib',m:0,id:'zib0-1',art:'e',t:'Welche Stufe der Unterweisung?',txt:'Du unterweist eine neue Kollegin an der Abkantpresse. Ordne jeden Schritt der Vier-Stufen-Methode zu.',opts:['1 Vorbereiten','2 Vormachen und erklären','3 Nachmachen lassen','4 Üben und kontrollieren'],it:[
 ['Du klärst, was sie schon kann, und legst Werkstück und Schutzbrille bereit.',0,'Ziel, Arbeitsplatz und Vorwissen klären gehört zur Vorbereitung.'],
 ['Du biegst ein Teil und sagst bei jedem Schritt, worauf es ankommt.',1,'Vormachen und dabei die Kernpunkte erklären.'],
 ['Sie biegt selbst ein Teil und erklärt Dir dabei, was sie tut.',2,'Nachmachen lassen und erklären lassen zeigt, ob sie es verstanden hat.'],
 ['Sie fertigt allein zehn Teile, Du prüfst sie und gibst Rückmeldung.',3,'Selbstständig üben und das Ergebnis kontrollieren.']]},
{f:'zib',m:0,id:'zib0-2',art:'e',t:'On, near oder off the job?',txt:'Ordne jede Maßnahme der Personalentwicklung richtig zu.',opts:['on the job','near the job','off the job'],it:[
 ['Job Rotation zwischen Vor- und Endmontage',0,'Gelernt wird direkt bei der Arbeit an verschiedenen Plätzen.'],
 ['Zweitägiges Seminar zur Hydraulik beim Hersteller',2,'Lernen außerhalb des Arbeitsplatzes.'],
 ['Ein erfahrener Kollege begleitet als Mentor die ersten Monate',1,'Nah an der Arbeit, aber nicht die Arbeit selbst.'],
 ['Unterweisung an der neuen Maschine',0,'Lernen am eigenen Arbeitsplatz.'],
 ['Qualitätszirkel, in dem das Team Fehlerursachen bespricht',1,'In Arbeitsnähe, aber getrennt von der laufenden Arbeit.']]},
{f:'zib',m:0,id:'zib0-3',art:'t',t:'Lernen mit 55',txt:'Ein erfahrener Dreher, 55 Jahre, soll an einer neuen CNC-Maschine arbeiten. Er sagt: „In meinem Alter lerne ich das nicht mehr.“ Wie gestaltest Du die Qualifizierung?',eh:[
 'Ernst nehmen und Mut machen: Erwachsene lernen anders, aber nicht schlechter.',
 'An seine Erfahrung anknüpfen: Was er über Werkstoffe und Spanen weiß, bleibt wichtig.',
 'Den Nutzen zeigen, z. B. weniger Rüsten oder bessere Maßhaltigkeit.',
 'Mit allen Sinnen lernen: vormachen, selbst ausprobieren, schriftliche Kurzanleitung.',
 'Eigenes Lerntempo zulassen, in kleinen Schritten wiederholen, Erfolge loben.',
 'Rückmeldung einplanen und den Lernerfolg gemeinsam prüfen.']},
/* 1 Motivation */
{f:'zib',m:1,id:'zib1-1',art:'e',t:'Hygienefaktor oder Motivator?',txt:'Ordne jeden Punkt nach Herzberg zu.',opts:['Hygienefaktor','Motivator'],it:[
 ['Gehalt',0,'Fehlt es, entsteht Unzufriedenheit. Mehr davon motiviert aber nicht dauerhaft.'],
 ['Anerkennung für eine gute Leistung',1,'Sie betrifft die Arbeit selbst und kann echte Zufriedenheit erzeugen.'],
 ['Saubere und helle Arbeitsplätze',0,'Gute Arbeitsbedingungen verhindern Unzufriedenheit.'],
 ['Verantwortung für eine eigene Anlage',1,'Verantwortung ist ein Motivator.'],
 ['Sicherer Arbeitsplatz',0,'Sicherheit gehört zu den Hygienefaktoren.'],
 ['Möglichkeit, sich weiterzuentwickeln',1,'Wachstum und Entwicklung motivieren.']]},
{f:'zib',m:1,id:'zib1-2',art:'e',t:'Welche Stufe bei Maslow?',txt:'Welches Bedürfnis nach Maslow steht im Vordergrund?',opts:['Grundbedürfnisse','Sicherheit','soziale Bedürfnisse','Wertschätzung','Selbstverwirklichung'],it:[
 ['Ein Leiharbeiter fragt immer wieder, ob sein Vertrag verlängert wird.',1,'Es geht um einen sicheren Arbeitsplatz.'],
 ['Eine neue Kollegin sitzt in der Pause allein und möchte dazugehören.',2,'Zugehörigkeit zur Gruppe ist ein soziales Bedürfnis.'],
 ['Ein Facharbeiter ärgert sich, dass seine Verbesserung unter dem Namen des Vorgesetzten lief.',3,'Er möchte für seine Leistung anerkannt werden.'],
 ['Ein Mitarbeiter möchte eine eigene Vorrichtung konstruieren, weil ihn das reizt.',4,'Er möchte seine Fähigkeiten entfalten.'],
 ['In der Nachtschicht gibt es keine Möglichkeit, etwas Warmes zu essen.',0,'Essen und Erholung sind Grundbedürfnisse.']]},
{f:'zib',m:1,id:'zib1-3',art:'t',t:'Mehr Geld, gleiche Lustlosigkeit',txt:'Ein erfahrener Mitarbeiter hat vor drei Monaten eine Gehaltserhöhung bekommen. Trotzdem macht er wieder nur das Nötigste. Ein Kollege meint: „Dann braucht er eben noch mehr Geld.“ Wie siehst Du das?',eh:[
 'Gehalt ist nach Herzberg ein Hygienefaktor. Es beseitigt Unzufriedenheit, motiviert aber nicht dauerhaft.',
 'Mehr Geld wirkt extrinsisch und oft nur kurz.',
 'Im Gespräch klären, was ihn stört und was ihn reizen würde.',
 'Motivatoren nutzen: Verantwortung, Anerkennung, anspruchsvollere Aufgaben (Job Enrichment), Weiterbildung.',
 'Anerkennung zeitnah und konkret geben, wenn er etwas gut macht.']},
/* 2 Führung */
{f:'zib',m:2,id:'zib2-1',art:'e',t:'Welcher Führungsstil?',txt:'Ordne das Verhalten des Meisters dem Führungsstil nach Lewin zu.',opts:['autoritär','kooperativ','laissez-faire'],it:[
 ['Der Meister legt den Schichtplan fest und gibt ihn bekannt, ohne zu fragen.',0,'Er entscheidet allein.'],
 ['Der Meister bespricht mit der Gruppe, wie die Urlaubsplanung laufen soll, und entscheidet dann gemeinsam mit ihr.',1,'Die Mitarbeiter werden einbezogen.'],
 ['Der Meister lässt die Gruppe machen und meldet sich kaum.',2,'Er greift nicht ein und gibt keine Richtung vor.'],
 ['Bei einem Brand ordnet der Meister die sofortige Räumung an.',0,'In Notfällen ist eine klare Anweisung richtig.']]},
{f:'zib',m:2,id:'zib2-2',art:'e',t:'Situativ führen',txt:'Welcher Stil nach Hersey und Blanchard passt zum Mitarbeiter?',opts:['Telling (anweisen)','Selling (überzeugen)','Participating (beteiligen)','Delegating (delegieren)'],it:[
 ['Ein Azubi im ersten Jahr, unsicher und noch ohne Erfahrung',0,'Geringe Fähigkeit und geringe Sicherheit: genau anleiten.'],
 ['Eine motivierte Kollegin, die die neue Anlage noch nicht kennt',1,'Hohe Motivation, geringe Fähigkeit: erklären und begründen.'],
 ['Ein erfahrener Einrichter, der seit dem letzten Umbau wenig Lust hat',2,'Hohe Fähigkeit, geringe Motivation: einbeziehen.'],
 ['Ein Vorarbeiter, der fähig und motiviert ist',3,'Hohe Fähigkeit und hohe Motivation: Aufgaben übertragen.']]},
{f:'zib',m:2,id:'zib2-3',art:'t',t:'„Der Meister macht es sich bequem“',txt:'Ein Kollege wirft Dir vor, Du würdest es Dir mit dem kooperativen Stil bequem machen: „Früher hat der Meister einfach entschieden.“ Erkläre, warum Du kooperativ führst und wann Du trotzdem allein entscheidest.',eh:[
 'Kooperativ heißt: Mitarbeiter werden einbezogen, die Verantwortung für die Entscheidung bleibt beim Meister.',
 'Vorteile: Erfahrung der Mitarbeiter wird genutzt, Entscheidungen werden besser getragen, Motivation steigt.',
 'Nachteile: Es dauert länger, und nicht jeder will mitreden.',
 'Allein entscheiden bei Gefahr, Eile oder klaren Vorgaben, z. B. Arbeitsschutz.',
 'Der Stil passt sich der Lage und den Mitarbeitern an (situatives Führen).',
 'Vorbild sein: Entscheidungen erklären und fair behandeln.']},
/* 3 Gruppe & Arbeitsorganisation */
{f:'zib',m:3,id:'zib3-1',art:'e',t:'Welche Gruppenphase?',txt:'Ordne jede Beobachtung einer Phase nach Tuckman zu.',opts:['Forming','Storming','Norming','Performing'],it:[
 ['Die neue Gruppe ist höflich und vorsichtig, alle warten auf Anweisungen.',0,'Orientierung und Unsicherheit am Anfang.'],
 ['Zwei Kollegen streiten offen darüber, wer die Maschine einrichten darf.',1,'Konflikte um Rollen und Einfluss.'],
 ['Die Gruppe hat sich auf Regeln für Pausen und Aufräumen geeinigt.',2,'Regeln und Wir-Gefühl entstehen.'],
 ['Die Gruppe verteilt Aufgaben selbst und erreicht ihre Ziele ohne Hilfe.',3,'Die Gruppe arbeitet selbstständig und leistungsfähig.']]},
{f:'zib',m:3,id:'zib3-2',art:'e',t:'Formelle oder informelle Gruppe?',txt:'Entscheide für jede Gruppe.',opts:['formell','informell'],it:[
 ['Die Spätschicht der Lackiererei',0,'Sie ist von der Organisation festgelegt.'],
 ['Kollegen, die jeden Freitag zusammen zum Mittagessen gehen',1,'Sie finden sich aus Sympathie zusammen.'],
 ['Das Projektteam für die neue Linie',0,'Es wird vom Betrieb eingesetzt.'],
 ['Die Raucher, die sich in der Pause treffen',1,'Gemeinsame Gewohnheit, keine Vorgabe.'],
 ['Der Qualitätszirkel der Montage',0,'Er ist organisatorisch eingerichtet.']]},
{f:'zib',m:3,id:'zib3-3',art:'t',t:'Gruppenarbeit einführen?',txt:'Die Werkleitung möchte in der Endmontage teilautonome Gruppenarbeit einführen. Die Gruppe soll Arbeitsverteilung, Urlaubsplanung und kleine Störungen selbst regeln. Nenne Vor- und Nachteile und was Du als Meister beachten musst.',eh:[
 'Vorteile: höhere Flexibilität, Mitarbeiter können sich vertreten, mehr Verantwortung und Motivation, schnellere Lösungen vor Ort.',
 'Nachteile: Abstimmung kostet Zeit, Konflikte in der Gruppe, nicht jeder will Verantwortung, Gefahr von Gruppendruck.',
 'Qualifizierung planen, damit jeder mehrere Plätze beherrscht.',
 'Klare Ziele und Grenzen festlegen: was die Gruppe entscheidet, was beim Meister bleibt.',
 'Betriebsrat beteiligen: Bei der Durchführung von Gruppenarbeit hat er ein Mitbestimmungsrecht (§ 87 Abs. 1 Nr. 13 BetrVG).',
 'Die Rolle des Meisters wandelt sich vom Anweisen zum Begleiten.']},
/* 4 Kommunikation & Feedback */
{f:'zib',m:4,id:'zib4-1',art:'e',t:'Vier Seiten einer Nachricht',txt:'Der Kollege sagt: „Die Kiste mit den Schrauben ist schon wieder leer.“ Welche Seite steckt in der Deutung?',opts:['Sachinhalt','Selbstoffenbarung','Beziehung','Appell'],it:[
 ['Die Kiste enthält keine Schrauben mehr.',0,'Die reine Information.'],
 ['Ich bin genervt.',1,'Was der Sprecher über sich verrät.'],
 ['Du kümmerst Dich nie um den Nachschub.',2,'Was er vom anderen hält.'],
 ['Füll sie bitte auf.',3,'Was der andere tun soll.']]},
{f:'zib',m:4,id:'zib4-2',art:'e',t:'Ich- oder Du-Botschaft?',txt:'Entscheide für jeden Satz.',opts:['Ich-Botschaft','Du-Botschaft'],it:[
 ['Du bist immer unpünktlich.',1,'Ein Vorwurf mit Verallgemeinerung.'],
 ['Ich mache mir Sorgen, wenn die Übergabe fehlt, weil dann Fehler passieren.',0,'Wahrnehmung und Wirkung aus eigener Sicht.'],
 ['Mir ist aufgefallen, dass Du heute zweimal ohne Schutzbrille gearbeitet hast.',0,'Beschreibend, aus der eigenen Wahrnehmung.'],
 ['Du denkst wohl, Regeln gelten für Dich nicht.',1,'Eine Unterstellung, die zum Gegenangriff einlädt.']]},
{f:'zib',m:4,id:'zib4-3',art:'t',t:'Feedback für den Azubi',txt:'Dein Azubi hat eine Baugruppe sauber montiert, aber zweimal das Drehmoment nicht dokumentiert. Gib ihm Feedback nach den Regeln.',eh:[
 'Zeitnah und unter vier Augen.',
 'Mit dem Positiven beginnen, konkret: „Die Baugruppe ist sauber und vollständig montiert.“',
 'Beschreiben statt bewerten: „Zweimal fehlte die Eintragung des Drehmoments.“',
 'Wirkung als Ich-Botschaft: „Mir ist das wichtig, weil wir ohne Nachweis die Teile nicht ausliefern dürfen.“',
 'Ihn Stellung nehmen lassen und gemeinsam eine Lösung finden, z. B. Checkliste.',
 'Wertschätzend abschließen und später nachfragen.']},
/* 5 Konflikte lösen */
{f:'zib',m:5,id:'zib5-1',art:'e',t:'Welche Konfliktart?',txt:'Ordne jeden Konflikt zu.',opts:['Sachkonflikt','Beziehungskonflikt','Verteilungskonflikt','Rollenkonflikt'],it:[
 ['Zwei Einrichter sind uneinig, welches Spannmittel besser ist.',0,'Es geht um die richtige fachliche Lösung.'],
 ['Zwei Kollegen können sich seit einem Streit nicht mehr leiden.',1,'Die persönliche Beziehung ist gestört.'],
 ['Drei Mitarbeiter wollen in derselben Woche Urlaub.',2,'Es geht um eine knappe Ressource.'],
 ['Der neue Vorarbeiter soll seine früheren Kollegen kontrollieren.',3,'Er steckt zwischen zwei Erwartungen.']]},
{f:'zib',m:5,id:'zib5-2',art:'e',t:'Welche Konfliktstrategie?',txt:'Ordne das Verhalten der Strategie nach Thomas und Kilmann zu.',opts:['Wettbewerb','Anpassung','Vermeidung','Kompromiss','Zusammenarbeit'],it:[
 ['Der Meister schiebt das Thema seit Wochen auf.',2,'Der Konflikt wird nicht angegangen.'],
 ['Beide geben etwas nach und teilen die Frühschichten hälftig.',3,'Jeder bekommt einen Teil.'],
 ['Ein Kollege setzt sich durch, der andere verliert.',0,'Einer gewinnt auf Kosten des anderen.'],
 ['Beide suchen gemeinsam eine Lösung, die für jeden passt.',4,'Win-win: Interessen beider Seiten werden erfüllt.'],
 ['Eine Kollegin gibt nach, um Ruhe zu haben.',1,'Sie stellt die eigenen Interessen zurück.']]},
{f:'zib',m:5,id:'zib5-3',art:'t',t:'Wann brauchst Du Hilfe von außen?',txt:'Ein Konflikt in Deiner Gruppe hat sich zugespitzt: Zwei Lager bilden sich, es wird hinter dem Rücken geredet, einer droht mit einer Beschwerde bei der Geschäftsleitung. Ordne die Lage nach Glasl ein und sage, wie Du vorgehst.',eh:[
 'Koalitionen und Drohungen zeigen eine fortgeschrittene Stufe (Win-lose, etwa Stufe 4 bis 6).',
 'Je höher die Stufe, desto schwerer die Lösung ohne Dritte.',
 'Sofort eingreifen: Einzelgespräche, Sachverhalt klären, beide Sichtweisen hören.',
 'Ein moderiertes Gespräch versuchen. Reicht das nicht, Mediation durch einen neutralen Dritten anbieten.',
 'Der Mediator entscheidet nicht, er hilft den Parteien, selbst eine Lösung zu finden.',
 'Vereinbarungen festhalten und nachfassen.']},
/* 6 Personalplanung & -auswahl */
{f:'zib',m:6,id:'zib6-1',art:'e',t:'Darf man das fragen?',txt:'Im Vorstellungsgespräch für eine Stelle als Elektriker. Ist die Frage zulässig?',opts:['zulässig','unzulässig'],it:[
 ['Welche Erfahrung haben Sie mit Steuerungen?',0,'Fragen zur Qualifikation sind zulässig.'],
 ['Sind Sie schwanger?',1,'Unzulässig, sonst wäre das eine Benachteiligung wegen des Geschlechts.'],
 ['Sind Sie in der Gewerkschaft?',1,'Vor der Einstellung unzulässig.'],
 ['Welcher Religion gehören Sie an?',1,'Unzulässig, kein Bezug zur Tätigkeit in einem normalen Betrieb.'],
 ['Haben Sie eine Elektrofachkraft-Ausbildung abgeschlossen?',0,'Die Ausbildung ist für die Stelle nötig.']]},
{f:'zib',m:6,id:'zib6-2',art:'b',t:'Wie viele Leute braucht die Linie?',txt:'Für eine neue Linie werden 9 Vollzeitkräfte netto gebraucht. Erfahrungsgemäß fallen 10 % der Zeit durch Urlaub über dem Plan, Krankheit und Weiterbildung aus. Heute sind dafür 7 Vollzeitkräfte vorgesehen.',fr:[
 ['Wie hoch ist der Bruttopersonalbedarf?',['9 Kräfte','9,9, also 10 Kräfte','11 Kräfte','12 Kräfte'],1],
 ['Wie groß ist der Einstellungsbedarf?',['2 Kräfte','3 Kräfte','4 Kräfte','10 Kräfte'],1],
 ['Was ist bei der Auswahl zuerst festzulegen?',['das Gehalt','das Anforderungsprofil','der Starttermin','die Zahl der Bewerber'],1]],
 st:['Brutto = 9 · 1,10 = 9,9. Aufgerundet: <b>10 Vollzeitkräfte</b>.','Einstellungsbedarf = 10 − 7 = <b>3 Vollzeitkräfte</b>.','Das <b>Anforderungsprofil</b> legt fest, was die Stelle verlangt. Daran werden alle Bewerber gemessen.']},
{f:'zib',m:6,id:'zib6-3',art:'t',t:'Die Stellenanzeige',txt:'Ein Kollege entwirft eine Anzeige: „Wir suchen einen jungen, belastbaren Schlosser (m) mit Deutsch als Muttersprache für unser dynamisches Team.“ Was ist daran problematisch, und wie formulierst Du sie besser?',eh:[
 '„jungen“ benachteiligt Ältere (Alter).',
 '„(m)“ schließt andere Geschlechter aus (Geschlecht).',
 '„Deutsch als Muttersprache“ kann wegen der ethnischen Herkunft benachteiligen. Zulässig ist, gute Deutschkenntnisse zu verlangen, wenn die Arbeit sie braucht.',
 'Eine solche Anzeige ist ein Indiz für eine Benachteiligung nach AGG und kann zu Entschädigungsansprüchen führen (§§ 15, 22 AGG).',
 'Besser: „Schlosser (m/w/d) mit Erfahrung im Stahlbau und guten Deutschkenntnissen“. Aufgaben und Anforderungen beschreiben.']},
/* 7 Gesundheit, Fehlzeiten & Inklusion */
{f:'zib',m:7,id:'zib7-1',art:'e',t:'Das Rückkehrgespräch',txt:'Ein Mitarbeiter kommt nach drei Tagen Krankheit zurück. Ist die Frage oder das Verhalten im Rückkehrgespräch angemessen?',opts:['angemessen','nicht angemessen'],it:[
 ['„Schön, dass Du wieder da bist. Geht es Dir besser?“',0,'Fürsorge und Interesse zeigen.'],
 ['„Was hattest Du denn genau?“',1,'Die Diagnose muss er nicht nennen.'],
 ['„Hat die Arbeit etwas mit der Erkrankung zu tun?“',0,'Das hilft, betriebliche Ursachen zu finden.'],
 ['„Ich habe gehört, Du warst am Wochenende auf einer Feier.“',1,'Das ist ein Verhör und unterstellt etwas.'],
 ['Du informierst ihn, was sich in den drei Tagen geändert hat.',0,'Information erleichtert den Wiedereinstieg.']]},
{f:'zib',m:7,id:'zib7-2',art:'e',t:'BEM anbieten?',txt:'Muss der Arbeitgeber ein betriebliches Eingliederungsmanagement anbieten?',opts:['ja','nein'],it:[
 ['Ein Mitarbeiter war in den letzten 12 Monaten fünfmal je eine Woche krank.',1,'Zusammen 5 Wochen, das ist nicht mehr als 6 Wochen. Ein BEM ist noch nicht vorgeschrieben.'],
 ['Eine Mitarbeiterin war am Stück 8 Wochen krank.',0,'Mehr als 6 Wochen innerhalb von 12 Monaten: BEM anbieten.'],
 ['Ein Mitarbeiter war 3 Wochen im Frühjahr und 4 Wochen im Herbst krank.',0,'Zusammen 7 Wochen in 12 Monaten: Es zählt die Summe, nicht ein Stück.'],
 ['Ein Mitarbeiter war in 12 Monaten 4 Wochen krank.',1,'Weniger als 6 Wochen: kein BEM nötig, ein Gespräch kann trotzdem sinnvoll sein.']]},
{f:'zib',m:7,id:'zib7-3',art:'t',t:'Verdacht auf Alkohol',txt:'Ein Mitarbeiter riecht morgens nach Alkohol und arbeitet unsicher an der Säge. Kollegen erzählen, das sei nicht das erste Mal. Was tust Du sofort, und wie geht es danach weiter?',eh:[
 'Sofort: Ihn von der gefährlichen Arbeit abziehen. Wer erkennbar nicht sicher arbeiten kann, darf nicht weiterarbeiten (Fürsorgepflicht, DGUV Vorschrift 1).',
 'Sicher nach Hause bringen lassen, nicht selbst fahren lassen. Den Vorfall mit Zeugen dokumentieren.',
 'Nicht diagnostizieren, sondern das beobachtete Verhalten beschreiben.',
 'Gespräch nach einem Stufenplan, wenn er wieder nüchtern ist: Beobachtungen ansprechen, Hilfe anbieten (Betriebsarzt, Suchtberatung), Erwartungen und Folgen klar nennen.',
 'Personalabteilung und, wenn vorhanden, Betriebsvereinbarung zum Thema Sucht beachten.']},
/* 8 Beurteilung & Potenzialerkennung */
{f:'zib',m:8,id:'zib8-1',art:'e',t:'Welcher Beurteilungsfehler?',txt:'Erkenne den Fehler in der Beurteilung.',opts:['Halo-Effekt','Recency-Effekt','Tendenz zur Mitte','Sympathiefehler'],it:[
 ['Weil er so freundlich ist, bekommt er auch bei der Qualität eine gute Note.',3,'Persönliche Sympathie färbt die Beurteilung.'],
 ['Sie hat letzte Woche eine Störung super gelöst, das ganze Jahr wird deshalb sehr gut bewertet.',1,'Nur das letzte Ereignis zählt.'],
 ['Alle Mitarbeiter bekommen in allen Punkten „befriedigend“.',2,'Der Beurteiler meidet klare Urteile.'],
 ['Weil seine Schweißnähte schön aussehen, wird auch seine Pünktlichkeit gut bewertet.',0,'Ein Merkmal überstrahlt alle anderen.']]},
{f:'zib',m:8,id:'zib8-2',art:'b',t:'Gewichtete Beurteilung',txt:'Eine Mitarbeiterin wird nach drei Merkmalen beurteilt (Punkte 1 bis 5): Arbeitsqualität 4 Punkte, Gewicht 50 %. Zusammenarbeit 5 Punkte, Gewicht 30 %. Selbstständigkeit 3 Punkte, Gewicht 20 %.',fr:[
 ['Wie hoch ist der gewichtete Gesamtwert?',['4,0','4,1','4,2','4,5'],1],
 ['Was bedeutet das Ergebnis?',['Sie liegt etwas über „gut“ (4).','Sie liegt unter dem Durchschnitt.','Sie erreicht die Höchstnote.','Ohne Gewichtung kein Ergebnis.'],0],
 ['Was gehört unbedingt zur Beurteilung dazu?',['eine Rangliste im Aushang','ein Gespräch mit Entwicklungszielen','eine Gehaltsänderung','ein Vergleich mit Kollegen'],1]],
 st:['0,5 · 4 + 0,3 · 5 + 0,2 · 3 = 2,0 + 1,5 + 0,6 = <b>4,1</b>.','4,1 von 5 Punkten: etwas über „gut“. Die Stärke liegt in der Zusammenarbeit, Entwicklungsfeld ist die Selbstständigkeit.','Eine Beurteilung wird im Gespräch erläutert. Die Mitarbeiterin darf Stellung nehmen, gemeinsam werden <b>Entwicklungsziele</b> vereinbart.']},
{f:'zib',m:8,id:'zib8-3',art:'t',t:'Wer wird Vorarbeiter?',txt:'Du sollst aus Deiner Gruppe einen künftigen Vorarbeiter vorschlagen. Zwei Kollegen kommen in Frage: der fachlich beste Schweißer und eine Kollegin, die oft zwischen anderen vermittelt. Wie gehst Du bei der Potenzialeinschätzung vor?',eh:[
 'Anforderungen der Stelle klären: Fachwissen, aber auch Führung, Kommunikation, Verantwortungsbereitschaft.',
 'Fachliche Leistung allein sagt nichts über Führungspotenzial.',
 'Beobachtungen aus mehreren Situationen sammeln, z. B. Einarbeitung von Neuen, Vertretung, Umgang mit Konflikten.',
 'Mit beiden über ihre Ziele sprechen: Wer will die Rolle überhaupt?',
 'Entwicklungsmaßnahmen anbieten, z. B. Vertretung auf Probe oder Seminar.',
 'Beurteilungsfehler vermeiden und nach dem AGG gleich behandeln.']},
/* 9 Führungsmethoden, Delegation & Zielvereinbarung */
{f:'zib',m:9,id:'zib9-1',art:'e',t:'Delegieren oder selbst machen?',txt:'Darfst Du die Aufgabe als Meister delegieren?',opts:['delegierbar','nicht delegierbar'],it:[
 ['Die Materialbestellung für die nächste Woche',0,'Eine Routineaufgabe.'],
 ['Das Beurteilungsgespräch mit einem Mitarbeiter',1,'Beurteilen ist Führungsaufgabe.'],
 ['Die Auswertung der Stillstandszeiten vorbereiten',0,'Eine Vorbereitungsaufgabe.'],
 ['Eine Abmahnung aussprechen lassen',1,'Disziplinarmaßnahmen bleiben beim Vorgesetzten.'],
 ['Die Einarbeitung eines Neuen an der Säge',0,'Ein erfahrener Kollege kann das als Pate übernehmen.']]},
{f:'zib',m:9,id:'zib9-2',art:'e',t:'Welche Führungsmethode?',txt:'Welche Methode wendet der Meister an?',opts:['by Objectives','by Exception','by Delegation'],it:[
 ['Er vereinbart mit der Gruppe: Ausschuss bis Juni unter 2 %. Wie, entscheidet die Gruppe.',0,'Führen durch Ziele, der Weg bleibt offen.'],
 ['Er greift nur ein, wenn die Stückzahl unter 90 % des Plans fällt.',1,'Eingreifen nur bei Abweichungen.'],
 ['Er überträgt dem Vorarbeiter die Schichtplanung samt Entscheidungsrecht.',2,'Aufgabe, Kompetenz und Verantwortung werden übertragen.']]},
{f:'zib',m:9,id:'zib9-3',art:'t',t:'Zielvereinbarung statt Zielvorgabe',txt:'Die Werkleitung schreibt Dir: „Sagen Sie Ihren Leuten, dass die Rüstzeiten runter müssen.“ Wie machst Du daraus eine Zielvereinbarung mit der Gruppe?',eh:[
 'Zielvorgabe kommt von oben, Zielvereinbarung wird gemeinsam besprochen. Vereinbarte Ziele werden eher getragen.',
 'Ist-Zustand zeigen: z. B. 45 Minuten Rüstzeit im Schnitt.',
 'Mit der Gruppe ein SMART-Ziel vereinbaren, z. B. „Bis Ende März sinkt die Rüstzeit an Presse 3 auf höchstens 30 Minuten.“',
 'Den Weg der Gruppe überlassen und Mittel bereitstellen, z. B. Zeit für einen Workshop.',
 'Zwischentermine vereinbaren und die Zielerreichung gemeinsam prüfen.',
 'Erfolge anerkennen.']},
/* 10 Fragetechniken & Fehlerkultur */
{f:'zib',m:10,id:'zib10-1',art:'e',t:'Welche Frageart?',txt:'Ordne jede Frage zu.',opts:['offene Frage','geschlossene Frage','Alternativfrage','Suggestivfrage'],it:[
 ['Wie ist die Störung entstanden?',0,'W-Frage, sie öffnet das Gespräch.'],
 ['Hast Du die Maschine abgeschaltet?',1,'Antwort ja oder nein.'],
 ['Willst Du lieber Früh- oder Spätschicht?',2,'Zwei Möglichkeiten zur Wahl.'],
 ['Du siehst doch auch, dass das so nicht geht?',3,'Die Antwort wird nahegelegt.']]},
{f:'zib',m:10,id:'zib10-2',art:'b',t:'Kanäle im Team',txt:'Deine Gruppe wächst von 6 auf 10 Mitarbeiter. Die Zahl der Kommunikationswege berechnet sich mit n · (n − 1) ÷ 2.',fr:[
 ['Wie viele Kommunikationswege gibt es bei 6 Personen?',['12','15','30','36'],1],
 ['Wie viele sind es bei 10 Personen?',['20','45','90','100'],1],
 ['Was folgt daraus?',['Der Abstimmungsaufwand wächst viel stärker als die Teamgröße.','Der Aufwand wächst genau mit der Teamgröße.','Größere Teams brauchen weniger Abstimmung.','Die Zahl der Wege ist ohne Bedeutung.'],0]],
 st:['6 · 5 ÷ 2 = <b>15</b> Wege.','10 · 9 ÷ 2 = <b>45</b> Wege.','Das Team wächst um zwei Drittel, die Wege verdreifachen sich. Daher braucht ein größeres Team feste Abläufe, z. B. Teamrunden oder eine Infotafel.']},
{f:'zib',m:10,id:'zib10-3',art:'t',t:'Keiner meldet Beinaheunfälle',txt:'In Deiner Abteilung wird seit einem Jahr kein einziger Beinaheunfall gemeldet. Du weißt aber, dass es welche gibt. Wie förderst Du eine offene Fehler- und Meldekultur?',eh:[
 'Ursache klären: Angst vor Ärger, Aufwand beim Melden, oder es passiert nichts nach einer Meldung.',
 'Selbst Vorbild sein und eigene Fehler offen ansprechen.',
 'Für Meldungen danken, nicht nach Schuldigen suchen, sondern nach Ursachen im System.',
 'Das Melden einfach machen, z. B. Karte oder kurzes Formular.',
 'Rückmeldung geben, was aus der Meldung geworden ist, und Lessons Learned im Team teilen.',
 'Grenzen klar nennen: Vorsätzliche Verstöße gegen Sicherheitsregeln haben Folgen.']},
/* 11 Betriebsklima & Mitarbeiterbindung */
{f:'zib',m:11,id:'zib11-1',art:'e',t:'Job Enlargement, Enrichment oder Rotation?',txt:'Ordne jede Maßnahme zu.',opts:['Job Enlargement','Job Enrichment','Job Rotation'],it:[
 ['Die Monteurin baut künftig nicht nur das Gehäuse, sondern auch den Deckel ein.',0,'Mehr Aufgaben der gleichen Art.'],
 ['Der Mitarbeiter plant und prüft seine Aufträge jetzt selbst.',1,'Anspruchsvollere Aufgaben mit mehr Verantwortung.'],
 ['Die Gruppe wechselt jede Woche zwischen Säge, Fräse und Entgraten.',2,'Planmäßiger Wechsel der Arbeitsplätze.'],
 ['Der Einrichter übernimmt die Einarbeitung neuer Kollegen.',1,'Mehr Verantwortung, höherer Anspruch.']]},
{f:'zib',m:11,id:'zib11-2',art:'e',t:'Belastung oder Beanspruchung?',txt:'Ordne jede Angabe zu.',opts:['Belastung','Beanspruchung'],it:[
 ['Lärm von 85 dB(A) an der Presse',0,'Belastung wirkt von außen auf alle gleich.'],
 ['Ein Kollege bekommt davon Kopfschmerzen, ein anderer nicht.',1,'Beanspruchung ist die Wirkung auf den einzelnen Menschen.'],
 ['Hoher Termindruck in der Woche vor der Messe',0,'Eine äußere Anforderung.'],
 ['Eine Kollegin schläft vor lauter Druck schlecht.',1,'Die Wirkung auf sie selbst.']]},
{f:'zib',m:11,id:'zib11-3',art:'t',t:'Die Befragung ohne Folgen',txt:'Vor einem Jahr gab es eine Mitarbeiterbefragung. Die Ergebnisse wurden nie vorgestellt. Jetzt soll eine neue Befragung stattfinden, und in der Pause sagt jemand: „Da mache ich nicht mehr mit, bringt eh nichts.“ Was tust Du als Meister?',eh:[
 'Den Unmut ernst nehmen: Eine Befragung ohne Rückmeldung schadet dem Vertrauen.',
 'Bei der Leitung darauf drängen, dass Ergebnisse diesmal vorgestellt werden.',
 'Mit der Gruppe die Ergebnisse für den eigenen Bereich besprechen und gemeinsam zwei bis drei Maßnahmen vereinbaren.',
 'Zeigen, was umgesetzt wird, und auch sagen, was nicht geht und warum.',
 'Anonymität zusichern und erklären, wie sie gewahrt wird.']},
/* 12 Der Einzelne im Betrieb */
{f:'zib',m:12,id:'zib12-1',art:'e',t:'Mobbing oder nicht?',txt:'Liegt nach der Beschreibung Mobbing vor?',opts:['eher Mobbing','eher kein Mobbing'],it:[
 ['Zwei Kollegen streiten sich einmal heftig über die Schichtübergabe.',1,'Ein einzelner Streit ist ein Konflikt, kein Mobbing.'],
 ['Eine Kollegin wird seit Monaten nicht mehr gegrüßt und von Informationen ausgeschlossen.',0,'Systematisch, wiederholt und über längere Zeit.'],
 ['Der Meister kritisiert einmal sachlich eine fehlerhafte Arbeit.',1,'Sachliche Kritik ist Führungsaufgabe.'],
 ['Einem Kollegen wird seit Wochen immer wieder das Werkzeug versteckt, die Gruppe lacht.',0,'Wiederholtes Schikanieren, die Gruppe macht mit.']]},
{f:'zib',m:12,id:'zib12-2',art:'e',t:'Welche Lebensphase?',txt:'Was steht in der Lebensphase meist im Vordergrund?',opts:['Berufseinstieg','Familienphase','späte Berufsphase'],it:[
 ['Viel Rückmeldung und Orientierung im Betrieb',0,'Junge Beschäftigte brauchen Orientierung.'],
 ['Vereinbarkeit von Beruf und Kinderbetreuung',1,'Arbeitszeit und Flexibilität werden wichtig.'],
 ['Erfahrung weitergeben, Belastungen anpassen',2,'Erfahrungswissen sichern, altersgerecht gestalten.']]},
{f:'zib',m:12,id:'zib12-3',art:'t',t:'Jung und Alt in einer Gruppe',txt:'In Deiner Gruppe arbeiten drei Kollegen über 58 und vier unter 25. Die Jüngeren finden die Älteren „langsam“, die Älteren die Jüngeren „unzuverlässig“. Wie nutzt Du die Unterschiede?',eh:[
 'Verhalten beurteilen, nicht Personen oder Altersgruppen. Vorurteile offen ansprechen.',
 'Stärken sichtbar machen: Erfahrung und Sorgfalt bei den Älteren, Technikaffinität und Tempo bei den Jüngeren.',
 'Gemischte Tandems bilden, in denen beide voneinander lernen.',
 'Wissen der Älteren vor dem Ruhestand sichern, z. B. in Arbeitsanweisungen.',
 'Arbeit altersgerecht gestalten: Ergonomie, Belastungswechsel.',
 'Gemeinsame Ziele und klare Regeln für alle.']}
);
Object.assign(NS17,{
'Mitarbeiterentwicklung & Unterweisung':{blk:[['4 Stufen','Unterweisung'],['Soll − Ist','Qualifizierungsbedarf'],['on · off the job','Lernorte'],['SMART','Ziele vereinbaren']],grp:[['Entwickeln',[0,1,6]],['Unterweisen',[2]],['Gespräche und Ziele',[3,4,5]]]},
'Motivation':{blk:[['5 Stufen','Maslow'],['Hygiene / Motivator','Herzberg'],['X / Y','McGregor'],['zeitnah, konkret','Lob']],grp:[['Theorien',[0,1,2]],['Antrieb',[3,5]],['Arbeit gestalten',[4]]]},
'Führung':{blk:[['autoritär · kooperativ · laissez-faire','Lewin'],['Reifegrad','situatives Führen'],['Aufgabe + Kompetenz + Verantwortung','Delegation'],['Vorbild','Rolle des Meisters']],grp:[['Führungsstile',[0,1,2]],['Führungsmethoden',[3,4]],['Rolle des Meisters',[5,6]]]},
'Gruppe & Arbeitsorganisation':{blk:[['Forming bis Performing','Tuckman'],['formell / informell','Gruppenarten'],['Initiator bis Mitläufer','Rollen'],['Licht, Lärm, Klima','Ergonomie']],grp:[['Die Gruppe',[0,1,2,6]],['Gruppenarbeit und Klima',[3,4]],['Arbeitsplatz',[5]]]},
'Kommunikation & Feedback':{blk:[['4 Seiten','Schulz von Thun'],['Inhalt + Beziehung','Watzlawick'],['Ich statt Du','Botschaften'],['W-Fragen','öffnen das Gespräch']],grp:[['Modelle',[0,1,2]],['Gesprächstechniken',[3,4,6,7]],['Feedback',[5]]]},
'Konflikte lösen':{blk:[['Sache · Beziehung · Verteilung','Konfliktarten'],['9 Stufen','Glasl'],['Win-win','Zusammenarbeit'],['neutral','Mediator']],grp:[['Konflikte erkennen',[0,1,6]],['Konflikte lösen',[2,3,4]],['Kritik üben',[5]]]},
'Personalplanung & -auswahl':{blk:[['netto + Ausfall','Bruttobedarf'],['Anforderungsprofil','vor der Auswahl'],['§ 99 BetrVG','Betriebsrat bei Einstellung'],['AGG','Eignung zählt']],grp:[['Bedarf und Beschaffung',[0,1]],['Auswahl und Fragerecht',[2,3,4,5,6]],['Mitbestimmung und Einarbeitung',[7,8]]]},
'Gesundheit, Fehlzeiten & Inklusion':{blk:[['> 6 Wochen in 12 Monaten','BEM anbieten'],['keine Diagnose','Rückkehrgespräch'],['ansprechen','nicht diagnostizieren'],['Prävention','Gesundheitsmanagement']],grp:[['Fehlzeiten',[0,2]],['Eingliederung und Sucht',[1,3]],['Gesund arbeiten',[4,5]],['Vielfalt',[6]]]},
'Beurteilung & Potenzialerkennung':{blk:[['Halo · Recency · Mitte','Beurteilungsfehler'],['360 Grad','Rundum-Feedback'],['Soll − Ist','Qualifizierungsbedarf'],['on · near · off','Entwicklung']],grp:[['Beurteilen',[0,1,2,3]],['Potenzial und Entwicklung',[4,5,6,8]],['Gespräch und Fairness',[7,9]]]},
'Führungsmethoden, Delegation & Zielvereinbarung':{blk:[['MbO','Führen durch Ziele'],['Kongruenz','Aufgabe = Kompetenz = Verantwortung'],['unter 4 Augen','Kritikgespräch'],['Führungsspanne','direkt Unterstellte']],grp:[['Führen mit Zielen',[0,1,2,8]],['Delegieren',[3,4,5]],['Lob und Kritik',[6,7]],['Organisation',[9,10]]]},
'Fragetechniken & Fehlerkultur':{blk:[['offen / geschlossen','Fragearten'],['n · (n − 1) ÷ 2','Kommunikationswege'],['Einwand / Vorwand','Widerstand'],['ohne Angst','Fehler melden']],grp:[['Fragen und Zuhören',[0,1,2,3]],['Kommunikation im Betrieb',[4,5,9,10]],['Fehlerkultur',[6,7,8]]]},
'Betriebsklima & Mitarbeiterbindung':{blk:[['Abgänge ÷ Bestand','Fluktuation × 100 %'],['anonym + Rückmeldung','Befragung'],['Enlargement · Enrichment','Arbeit gestalten'],['Onboarding','erste Wochen zählen']],grp:[['Betriebsklima',[0,1,2,4]],['Arbeit gestalten',[5,6]],['Mitarbeiter halten',[3,7,8,9]]]},
'Der Einzelne im Betrieb':{blk:[['Verhalten, nicht Person','beurteilen'],['Tandem','Wissenstransfer'],['systematisch, wiederholt','Mobbing'],['§§ 84, 85 BetrVG','Beschwerderecht']],grp:[['Persönlichkeit und Lebensphasen',[0,1,2]],['Erfahrung nutzen',[3,4]],['Schutz und Beschwerde',[5,6,7]]]}
});
