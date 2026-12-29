// Two practice tests in the style of the A1 exam (own texts, not official ones). r = index of the right option, or true/false.
window.MOCKS = [
{ H1: [
  { d: ["Entschuldigung, wie viel kostet der Pullover?", "Der blaue? Der kostet neunundzwanzig Euro fünfzig.", "Und der rote?", "Der rote ist im Angebot. Nur neunzehn Euro neunzig.", "Gut, dann nehme ich den roten."], q: "Was kostet der rote Pullover?", o: ["29,50 €", "19,90 €", "9,90 €"], r: 1 },
  { d: ["Wann fährt der nächste Zug nach Ulm?", "Um zehn Uhr zwölf. Aber der Zug hat heute zwanzig Minuten Verspätung.", "Ach so. Und von welchem Gleis?", "Von Gleis acht."], q: "Von welchem Gleis fährt der Zug?", o: ["Gleis 8", "Gleis 10", "Gleis 12"], r: 0 },
  { d: ["Gehen wir am Samstag ins Kino, Jonas?", "Am Samstag kann ich nicht, da arbeite ich. Aber am Sonntag habe ich Zeit.", "Super, dann am Sonntag um sieben!", "Ja, um sieben vor dem Kino."], q: "Wann gehen sie ins Kino?", o: ["Am Freitag", "Am Samstag", "Am Sonntag"], r: 2 },
  { d: ["Guten Tag, was möchten Sie trinken?", "Haben Sie Apfelsaft?", "Nein, leider nicht. Aber wir haben Orangensaft.", "Nein, danke. Dann nehme ich einen Tee, bitte."], q: "Was trinkt der Gast?", o: ["Apfelsaft", "Orangensaft", "Tee"], r: 2 },
  { d: ["Entschuldigung, wo ist hier die Apotheke?", "Gehen Sie geradeaus und dann die zweite Straße links. Die Apotheke ist neben der Post.", "Vielen Dank!"], q: "Wo ist die Apotheke?", o: ["Neben der Post", "Neben der Bank", "Neben dem Bahnhof"], r: 0 },
  { d: ["Praxis Doktor Lang, guten Morgen.", "Guten Morgen, ich brauche einen Termin. Ich habe Zahnschmerzen.", "Da sind Sie hier leider falsch. Bitte rufen Sie einen Zahnarzt an.", "Ach so, danke."], q: "Was tut dem Patienten weh?", o: ["Der Kopf", "Ein Zahn", "Der Bauch"], r: 1 }],
 H2: [
  { d: ["Liebe Kundinnen und Kunden, unser Geschäft schließt in zehn Minuten. Bitte gehen Sie jetzt zur Kasse. Morgen sind wir ab acht Uhr wieder für Sie da."], q: "Das Geschäft öffnet morgen um 8 Uhr.", r: true },
  { d: ["Achtung an Gleis drei! Der Zug nach Karlsruhe fährt heute von Gleis fünf ab."], q: "Der Zug nach Karlsruhe fährt heute von Gleis 3 ab.", r: false },
  { d: ["Frau Sommer, gebucht nach Wien, bitte kommen Sie sofort zum Ausgang B zwölf."], q: "Frau Sommer soll zum Ausgang kommen.", r: true },
  { d: ["Liebe Fahrgäste, wir machen jetzt dreißig Minuten Pause. Im Restaurant bekommen Sie Kaffee und Kuchen. Um fünfzehn Uhr fahren wir weiter."], q: "Die Pause dauert eine Stunde.", r: false }],
 H3: [
  { d: ["Hallo Lena, hier ist Tom. Ich komme heute später, mein Bus ist weg. Ich bin um halb sieben bei dir. Bis dann!"], q: "Wann kommt Tom?", o: ["Um 17:30 Uhr", "Um 18:30 Uhr", "Um 19:30 Uhr"], r: 1 },
  { d: ["Guten Tag, hier ist die Autowerkstatt Braun. Ihr Auto ist fertig. Sie können es heute bis achtzehn Uhr abholen."], q: "Was soll der Kunde tun?", o: ["Das Auto abholen", "Ein Auto kaufen", "Morgen anrufen"], r: 0 },
  { d: ["Hallo Mama, hier ist Nina. Kannst du bitte noch Brot kaufen? Milch und Eier habe ich schon. Danke!"], q: "Was soll die Mutter kaufen?", o: ["Milch", "Eier", "Brot"], r: 2 },
  { d: ["Guten Tag, hier ist die Firma Becker. Wir haben eine neue Telefonnummer. Sie ist: vier, sieben, eins, neun, null, drei."], q: "Wie ist die neue Nummer?", o: ["47 19 03", "47 91 03", "41 79 03"], r: 0 },
  { d: ["Hi Paul, hier ist Mia. Wir treffen uns nicht im Café, das ist heute geschlossen. Komm bitte in den Park. Tschüss!"], q: "Wo treffen sie sich?", o: ["Im Café", "Im Park", "Am Bahnhof"], r: 1 }],
 L1: [
  { t: "Liebe Sabine,\ndanke für deine Einladung! Ich komme gern zu deiner Party am Freitag. Ich muss aber bis 19 Uhr arbeiten und bin erst um 20 Uhr da. Soll ich einen Salat mitbringen? Mein Bruder ist gerade bei mir. Kann er auch mitkommen?\nLiebe Grüße\nOlga", q: [["Olga kommt am Freitag zur Party.", true], ["Olga arbeitet am Freitag bis 20 Uhr.", false], ["Olga möchte ihren Bruder mitbringen.", true]] },
  { t: "Hallo Herr Kaya,\nam Montag gibt es leider keinen Deutschkurs. Unsere Lehrerin ist krank. Am Mittwoch beginnt der Kurs wie immer um 18 Uhr, aber in Raum 12. Bitte bringen Sie das neue Buch mit.\nViele Grüße\nSprachschule Linde", q: [["Der Kurs am Montag fällt aus.", true], ["Am Mittwoch beginnt der Kurs später.", false]] }],
 L2: [
  { q: "Sie möchten am Sonntag frühstücken gehen.", o: ["Café Morgenrot: Frühstück Montag bis Samstag, 8 bis 11 Uhr. Sonntag geschlossen.", "Hotel Seeblick: Großes Frühstück, jeden Sonntag 9 bis 13 Uhr. Auch ohne Zimmer."], r: 1 },
  { q: "Sie suchen eine kleine Wohnung für eine Person.", o: ["4-Zimmer-Wohnung, 110 m², mit Garten, ideal für Familien.", "1-Zimmer-Wohnung, 30 m², Küche und Bad, ab sofort frei."], r: 1 },
  { q: "Sie arbeiten bis 17 Uhr und möchten Deutsch lernen.", o: ["Deutsch A1: Montag und Mittwoch, 18 bis 20 Uhr.", "Deutsch A1 intensiv: Montag bis Freitag, 9 bis 13 Uhr."], r: 0 },
  { q: "Sie möchten wissen, wann heute ein Zug nach München fährt.", o: ["Bahn und Bus: Fahrplan, Tickets, Verspätungen.", "Willkommen in München: Hotels, Museen, Stadtplan."], r: 0 },
  { q: "Sie möchten ein billiges, gebrauchtes Fahrrad kaufen.", o: ["Radhaus Nord: Die neuen Modelle sind da! Ab 800 €.", "Zweite Hand: Alte Fahrräder, repariert, ab 50 €."], r: 1 }],
 L3: [
  { p: "An der Tür einer Arztpraxis", t: "Praxis vom 1. bis 15. August geschlossen. Im Notfall gehen Sie bitte zu Dr. Roth, Gartenstraße 4.", q: "Am 10. August ist die Praxis offen.", r: false },
  { p: "In der Bäckerei", t: "Frische Brötchen! Montag bis Samstag ab 6 Uhr, sonntags ab 8 Uhr.", q: "Am Sonntag gibt es um 7 Uhr Brötchen.", r: false },
  { p: "Im Treppenhaus", t: "Fahrräder bitte nicht in den Flur stellen! Platz ist im Keller.", q: "Fahrräder sollen in den Keller.", r: true },
  { p: "Am Bahnhof", t: "Aufzug kaputt. Bitte benutzen Sie die Treppe.", q: "Sie müssen die Treppe nehmen.", r: true },
  { p: "Im Lesesaal der Bibliothek", t: "Essen und Trinken verboten!", q: "Hier dürfen Sie Kaffee trinken.", r: false }],
 F: { t: "Ihre Freundin Elena Rossi möchte einen Schwimmkurs machen. Sie wohnt in 70174 Stuttgart, Parkstraße 9. Sie ist 28 Jahre alt und arbeitet als Köchin. Sie möchte den Kurs am Samstag machen und bar bezahlen. Füllen Sie das Formular für sie aus.", title: "Anmeldung Schwimmkurs", given: [["Vorname", "Elena"], ["Straße, Hausnummer", "Parkstraße 9"]], f: [["Familienname", ["Rossi"]], ["Postleitzahl", ["70174"]], ["Beruf", ["Köchin", "Koechin"]], ["Kurstag", ["Samstag", "am Samstag"]], ["Zahlung (bar / Karte)", ["bar"]]] },
 W: { t: "Ihr Kollege Martin macht am Samstag ein Grillfest. Sie kommen gern, aber später. Schreiben Sie Martin eine E-Mail.", p: ["Danken Sie für die Einladung.", "Warum kommen Sie später?", "Was bringen Sie mit?"], m: "Lieber Martin,\nvielen Dank für die Einladung! Ich komme gern, aber erst um 18 Uhr, denn ich muss am Samstag arbeiten. Ich bringe einen Nudelsalat und Getränke mit. Bis Samstag!\nViele Grüße\nSara" },
 S2: [["Einkaufen", "Supermarkt", "Wo ist hier ein Supermarkt?", "Wann gehen Sie einkaufen?", "Ich gehe am Samstag einkaufen."], ["Wochenende", "Freunde", "Treffen Sie am Wochenende Freunde?", "Was machen Sie am Sonntag?", "Am Sonntag schlafe ich lange und dann koche ich."]],
 S3: [["ein Stift", "Können Sie mir bitte einen Stift geben?", "Können Sie bitte das Fenster aufmachen?", "Ja, natürlich, gern."], ["ein Glas Wasser", "Ich möchte bitte ein Glas Wasser.", "Bitte rauchen Sie hier nicht!", "Oh, Entschuldigung. Das wusste ich nicht."]] },
{ H1: [
  { d: ["Hallo Anna! Wie alt ist deine Tochter jetzt?", "Lisa ist sechs. Sie geht seit September in die Schule.", "Und dein Sohn?", "Ben ist erst drei."], q: "Wie alt ist Lisa?", o: ["3 Jahre", "6 Jahre", "9 Jahre"], r: 1 },
  { d: ["Wie kommst du zur Arbeit? Mit dem Auto?", "Nein, das Auto braucht meine Frau. Im Sommer fahre ich mit dem Fahrrad.", "Und jetzt im Winter?", "Jetzt nehme ich die U-Bahn."], q: "Wie kommt der Mann im Winter zur Arbeit?", o: ["Mit dem Auto", "Mit dem Fahrrad", "Mit der U-Bahn"], r: 2 },
  { d: ["Guten Tag, ich möchte die Schuhe umtauschen. Sie sind zu klein.", "Welche Größe brauchen Sie denn?", "Neununddreißig, bitte. Die hier sind achtunddreißig.", "Moment, ich hole sie."], q: "Welche Größe braucht die Kundin?", o: ["38", "39", "40"], r: 1 },
  { d: ["Hotel Krone, guten Abend.", "Guten Abend. Mein Schlüssel funktioniert nicht. Ich bin in Zimmer zweihundertvierzehn.", "Kommen Sie bitte zur Rezeption, Sie bekommen einen neuen."], q: "Welche Zimmernummer hat der Gast?", o: ["204", "214", "240"], r: 1 },
  { d: ["Was isst du zum Frühstück, Marek?", "Unter der Woche nichts, nur Kaffee. Aber am Wochenende esse ich Brötchen mit Käse.", "Keine Eier?", "Nein, Eier mag ich nicht."], q: "Was isst Marek am Wochenende?", o: ["Brötchen", "Eier", "Nichts"], r: 0 },
  { d: ["Frau Neumann, wann beginnt morgen die Besprechung?", "Um neun, wie immer. Ach nein, morgen erst um elf. Der Chef hat vorher einen Termin.", "Gut, also um elf."], q: "Wann beginnt morgen die Besprechung?", o: ["Um 9 Uhr", "Um 10 Uhr", "Um 11 Uhr"], r: 2 }],
 H2: [
  { d: ["Liebe Gäste, das Schwimmbad schließt heute schon um achtzehn Uhr. Morgen haben wir wieder bis zwanzig Uhr geöffnet."], q: "Das Schwimmbad ist heute bis 20 Uhr offen.", r: false },
  { d: ["Heute im Angebot: ein Kilo Äpfel für nur einen Euro neunzig. Das Obst finden Sie direkt am Eingang."], q: "Äpfel sind heute billiger.", r: true },
  { d: ["Nächste Station: Marktplatz. Hier können Sie in die Linien eins und zwei umsteigen. Bitte links aussteigen."], q: "Am Marktplatz kann man umsteigen.", r: true },
  { d: ["Der kleine Leon sucht seine Eltern. Er ist vier Jahre alt und trägt eine gelbe Jacke. Bitte kommen Sie zur Information im ersten Stock."], q: "Die Eltern sollen zur Kasse kommen.", r: false }],
 H3: [
  { d: ["Guten Tag, hier ist die Praxis Doktor Weiß. Ihr Termin am Dienstag geht leider nicht. Können Sie am Donnerstag um neun kommen? Bitte rufen Sie uns an."], q: "Wann ist der neue Termin?", o: ["Am Dienstag", "Am Mittwoch", "Am Donnerstag"], r: 2 },
  { d: ["Hallo Eva, hier ist Karin. Ich bin krank und kann heute nicht kommen. Kannst du bitte mit meinem Hund spazieren gehen?"], q: "Was soll Eva tun?", o: ["Zum Arzt gehen", "Mit dem Hund rausgehen", "Karin besuchen"], r: 1 },
  { d: ["Hallo Papa, ich bin schon am Flughafen. Du musst mich nicht abholen, ich nehme ein Taxi. Bis gleich!"], q: "Wie kommt die Person nach Hause?", o: ["Mit dem Taxi", "Mit dem Bus", "Mit dem Vater"], r: 0 },
  { d: ["Hier ist die Personalagentur Hoffmann. Wir haben eine Stelle für Sie, im Lager, zwanzig Stunden pro Woche. Rufen Sie uns bitte bis Freitag zurück."], q: "Wie viele Stunden sind es pro Woche?", o: ["12", "20", "25"], r: 1 },
  { d: ["Hallo Lukas, zum Geburtstag von Oma kaufe ich Blumen. Kannst du bitte den Kuchen mitbringen? Danke!"], q: "Was soll Lukas mitbringen?", o: ["Blumen", "Einen Kuchen", "Ein Buch"], r: 1 }],
 L1: [
  { t: "Hallo Nadia,\nich bin jetzt seit zwei Wochen in Leipzig. Meine Wohnung ist klein, aber schön und nicht teuer. Die Arbeit im Hotel macht Spaß, nur das frühe Aufstehen ist schwer: Ich beginne um 6 Uhr! Am Wochenende habe ich frei. Besuchst du mich im Mai?\nViele Grüße\nDaria", q: [["Daria wohnt seit zwei Wochen in Leipzig.", true], ["Die Wohnung kostet viel Geld.", false], ["Daria arbeitet auch am Wochenende.", false]] },
  { t: "Liebe Nachbarn,\nam Samstag ziehe ich in den dritten Stock ein. Von 9 bis 14 Uhr ist es leider etwas laut. Am Abend um 19 Uhr möchte ich Sie alle zu einem Glas Wein einladen.\nHerzliche Grüße\nFelix Baumann", q: [["Felix Baumann ist ein neuer Nachbar.", true], ["Die Nachbarn sollen um 9 Uhr zu Felix kommen.", false]] }],
 L2: [
  { q: "Sie suchen Arbeit nur am Wochenende.", o: ["Café sucht Hilfe, Samstag und Sonntag, 13 € pro Stunde.", "Büro sucht Mitarbeiter, Montag bis Freitag, Vollzeit."], r: 0 },
  { q: "Ihr Kind ist acht und möchte Fußball spielen.", o: ["SV Blau: Fußball für Erwachsene, dienstags 20 Uhr.", "TSV Grün: Fußball für Kinder von 6 bis 10 Jahren, mittwochs 16 Uhr."], r: 1 },
  { q: "Sie möchten heute Abend zu Hause Pizza essen, aber nicht kochen.", o: ["Pizzeria Roma: Wir bringen Ihre Pizza nach Hause, täglich bis 22 Uhr.", "Kochschule: Pizza selbst machen, nächster Kurs im Juni."], r: 0 },
  { q: "Sie brauchen einen Arzt und sprechen nur Englisch.", o: ["Praxis Dr. Vogel: Sprechstunde Montag bis Freitag. Wir sprechen Deutsch.", "Praxis Dr. Shah: Wir sprechen Deutsch, Englisch und Hindi."], r: 1 },
  { q: "Sie möchten mit dem Bus billig nach Prag fahren.", o: ["Flugreisen Prag: Hotel und Flug ab 199 €.", "Reisebus Prag: jeden Freitag, 25 € pro Person."], r: 1 }],
 L3: [
  { p: "An der Tür eines Geschäfts", t: "Wir sind umgezogen! Sie finden uns jetzt in der Königstraße 20.", q: "Das Geschäft hat eine neue Adresse.", r: true },
  { p: "Im Restaurant", t: "Mittagessen 12 bis 14 Uhr. Montag Ruhetag.", q: "Am Montag können Sie hier zu Mittag essen.", r: false },
  { p: "In der Straßenbahn", t: "Bitte kaufen Sie Ihr Ticket vor der Fahrt. In der Bahn gibt es keine Tickets.", q: "Sie können in der Bahn ein Ticket kaufen.", r: false },
  { p: "In der Sprachschule", t: "Der Kurs A1 ist heute in Raum 5, nicht in Raum 3.", q: "Der A1-Kurs ist heute in Raum 5.", r: true },
  { p: "Im Park", t: "Hunde bitte an die Leine!", q: "Hunde dürfen nicht in den Park.", r: false }],
 F: { t: "Ihr Freund Omar Haddad möchte in der Stadtbibliothek Bücher ausleihen. Er ist am 14.03.1998 in Kairo geboren und wohnt in der Bergstraße 27 in 70565 Stuttgart. Er ist Student. Er möchte den Ausweis für ein Jahr. Füllen Sie das Formular für ihn aus.", title: "Bibliotheksausweis", given: [["Familienname", "Haddad"], ["Straße, Hausnummer", "Bergstraße 27"]], f: [["Vorname", ["Omar"]], ["Geburtsort", ["Kairo"]], ["Wohnort", ["Stuttgart", "70565 Stuttgart"]], ["Beruf", ["Student"]], ["Wie lange?", ["ein Jahr", "1 Jahr", "für ein Jahr", "1 Jahr lang", "12 Monate"]]] },
 W: { t: "Sie haben am Donnerstag Deutschkurs, aber Sie können nicht kommen. Schreiben Sie Ihrer Lehrerin, Frau Schulz, eine E-Mail.", p: ["Warum schreiben Sie?", "Warum können Sie nicht kommen?", "Fragen Sie nach den Hausaufgaben."], m: "Liebe Frau Schulz,\nich kann am Donnerstag leider nicht zum Deutschkurs kommen. Ich habe um 17 Uhr einen Termin beim Arzt. Welche Hausaufgaben muss ich machen? Vielen Dank für Ihre Hilfe.\nMit freundlichen Grüßen\nSara Beispiel" },
 S2: [["Arbeit", "Kollegen", "Sind Ihre Kollegen nett?", "Wann beginnt Ihre Arbeit?", "Meine Arbeit beginnt um acht Uhr."], ["Essen und Trinken", "Frühstück", "Was essen Sie zum Frühstück?", "Trinken Sie gern Kaffee?", "Ja, ich trinke jeden Morgen einen Kaffee."]],
 S3: [["das Handy", "Bitte machen Sie Ihr Handy aus.", "Können Sie mir bitte helfen?", "Ja, gern. Was kann ich tun?"], ["die Tür", "Können Sie bitte die Tür zumachen?", "Haben Sie vielleicht einen Regenschirm für mich?", "Nein, leider nicht. Tut mir leid."]] },
];
