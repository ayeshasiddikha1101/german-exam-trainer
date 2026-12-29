// Picture dictionary, scenes, projects, magazines, exam training. All made for this book.
// One picture for each word of the lesson, in the same order; "-" = no picture
window.PIC = Object.fromEntries(`24 📛 🙋 👨‍👩‍👧 💬 🔤 ✍️ 🌅 🌆 👋 ⏱️ 👩 👨 🙏 ⬆️
25 🌍 🗣️ 💼 👨‍🍳 👩‍🏫 🛍️ 🏠 ✈️ 💬 🧰 ❓ ✨ 🤏 ☕
26 👨‍👩‍👧‍👦 👫 👩 👨 👦 👧 🧒 👶 👩‍👧 👨‍👦 👴👵 💍 🙋 🖼️
27 🔢 ☎️ 🏷️ 💶 💎 👍💶 📓 📖 ➕ 💳 💵 🪙 💯 ☝️
28 🍞 🧀 🥛 🥚 🍎 🥔 🥕 🍇 🥩 🐟 🍲 🍚 🍴 🥤
29 🛒 📝 🤲 ☕ 🍰 🥐 🍬 🍾 🍕 ⚖️ 🧾 🥗 🚫 ⚡
30 🪑🍽️ 🪑 🛏️ 🚪 📚 💡 🏠 🎨 🔴 🟡 🐘 🐭 🛋️ 🔍
31 🕐 📅 1️⃣ 3️⃣ 🏖️ 🌅 🌤️ 🌙 🌓 ◔ ▶️ 🆓 🌃 👌
32 ⏰ 🥣 ▶️ 🧹 📺 📞 😴 👩‍🏫 🌅 🥇 ➡️ ♾️ 🎲 🥱
33 🎯 🛋️ 💪 🏊 💃 📖 🚲 🎧 🎲 🤝 🧑‍🤝‍🧑 🎬 🔁 ❤️
34 🏢 🖥️ 🖨️ 📁 📧 📱 🖊️ 📄 📋 📤 ⚙️ 👜 🪵 ⚡
35 🚌 🚆 🚉 🚏 🛤️ 🎫 ⏳ 🚶➡️🚌 🚌➡️🚶 🔀 🏁 🔄 ✅ 👣
36 🗓️ 📅 🌷 ☀️ 🍂 ❄️ 🧳 🏖️ 🎂 📷 ⬅️ ⏪ 😋 🔁
37 👨‍⚕️ 💊🏪 🙂 🧣 🫃 🧍 🌡️ 😷 🤕 💊 📃 😣 ☝️ 💪
38 🏠 🛏️ 💶 🔐 🧾 🍳 🛁 🌇 🔦 🛗 🧑‍💼 🔑 👀 📍
39 🛣️ 🏘️ 🚦 ✖️ 🏛️ 📮 ⛪ 🚪 ⬆️ ⬅️ ➡️ 👥 ↔️ 🔭
40 💔 ♨️ 💧 ⚡ 👨‍🔧 ⚠️ 📅 🤝 🔧 ❌ ⏭️ 👌 ⏩ ⏪
41 🏠👥 🧑‍🤝‍🧑 🧺 🗑️ 🍽️ 🫧 🧽 🧹 🚮 🤦 🤫 📢 💩 🙋
42 📜 ❗ ✅ ⛔ 👍 🚬 🅿️ 👕 👉 ♻️ 📦 ☕ 🌳 🙉
43 👨‍💼 👩‍💼 🧑‍💼 💇 👓 👀 😊 🤗 😂 😐 🧘 🥱 🧑‍🏫 📥
44 👗 👖 👔 👚 🩱 🧥 🧥🧣 👟 📏 🪞 🤏 👍 💸 💼
45 🌦️ ☀️ 🌧️ ❄️ 💨 🌡️ ☔ 🥶 🥵 🏞️ ☂️ 📌 💡 🆓
46 🗓️ 🎉 🎁 💌 📨 🧺 🥳 🗺️ 💪 🌱 🥇 🥉 🎊 😄
47 🏙️ 🏘️ 🧺 📚 🏊 🏛️ 🛝 🌳 🚗 😍 🔐 🙏 👉 ↪️
48 ⭐ 💭 🎯 🎓 🔮 💰 👩‍⚕️ 🌍 ❗ 🤷 🚫 ⏭️ ✈️ 🤞`.split("\n").map((l) => { const [i, ...p] = l.trim().split(/ +/); return [i, p]; }));
window.PIC[41][12] = "@dirty"; window.PIC[44][4] = "@skirt";
for (const [i, o] of Object.entries({ 24: { 0: "📛", 1: "📛1️⃣", 2: "👨‍👩‍👧📛", 13: "⬆️" }, 25: { 10: "🌍❓", 7: "🌍➡️🏠", 9: "👷💼" }, 27: { 13: "☝️1️⃣" }, 29: { 12: "☕🚫🥛" }, 30: { 13: "🔍✅" }, 32: { 3: "🧸➡️📦" }, 31: { 2: "📅1️⃣", 3: "📅3️⃣", 9: "🕒" }, 38: { 12: "🚪👀" }, 39: { 11: "🏠👉🏠", 12: "🏠🌳🏠" }, 41: { 5: "🍽️🫧", 7: "🧸➡️📦" }, 42: { 8: "👆📱" }, 45: { 8: "🌞😎" }, 46: { 0: "📅🔢" } })) Object.assign(window.PIC[i], o);
// The opening picture of each lesson
window.SCENE = { 24: "🏫 👋 😊", 25: "🌍 👨‍🍳 👩‍🏫", 26: "👵 👨‍👩‍👧 📱", 27: "🏪 📓 💶", 30: "🛋️ 💡 🪑", 34: "🏢 🖨️ 📧", 33: "🎸 🏊 🎬", 31: "🕐 📅 ☕", 28: "🍞 🧀 🥕", 29: "☕ 🍰 🧾", 35: "🚉 🚆 🎫", 32: "⏰ 🥣 🌙", 36: "🧳 ⛪ 📷", 47: "🌳 🏙️ 🏊", 39: "🚦 🗺️ 🏛️", 38: "🏠 🔑 🛏️", 40: "♨️ 🔧 📞", 48: "💭 🎓 🌍", 37: "👨‍⚕️ 🌡️ 💊", 41: "🧽 🍽️ 🗑️", 43: "👓 🧑‍💼 😊", 42: "⛔ 📦 👟", 44: "👗 🪞 👔", 45: "☀️ 🌧️ 🏞️", 46: "🎂 🎁 🎉" };
// A small task away from the screen for each lesson
window.PROJECT = Object.fromEntries(`24|Greet three people today: once in the morning, once in the daytime, once in the evening.
25|Ask one person where they come from and which languages they speak.
26|Show someone a photo and say who is in it: Das ist mein ..., das ist meine ...
27|Read five prices in a shop quietly in German. Ask the price of one thing.
30|Name ten things in your room aloud with their article. Put a paper label on five of them.
34|Say your e-mail address aloud three times without stopping.
33|Ask someone "Was machst du gern in deiner Freizeit?" and ask one more question.
31|Ask a stranger for the time: "Entschuldigung, wie spät ist es?"
28|Read ten food labels in the supermarket. Say each word with its article.
29|Order something in a café or bakery only in German. Use "Ich möchte".
35|Listen to one announcement at a station. Write down the line, the platform or the minutes.
32|Tell someone your day in five sentences. Use zuerst, dann and danach.
36|Ask someone "Was hast du am Wochenende gemacht?" and tell them one thing you did.
47|Show someone your favourite place in town and say: Hier gefällt mir ...
39|Ask a stranger the way to a pharmacy and repeat the way back to them.
38|Read three room ads online. Write down the rent, the size and one question for each.
40|Ask for help once today: "Könnten Sie mir bitte kurz helfen?"
48|Ask one person "Was willst du dieses Jahr noch machen?" and tell them your own plan.
37|Go to a pharmacy and ask: "Haben Sie etwas gegen Husten?" or ask for a price.
41|Ask a flatmate or friend for one thing in German, with bitte and mal.
43|Describe one person you know to a friend in four sentences.
42|Find five signs with "verboten", "erlaubt" or "bitte nicht". Write them down.
44|Ask in a clothes shop: "Haben Sie das auch in Größe ...?"
45|Start one small talk about the weather and wait for the answer.
46|Ask two people "Wann hast du Geburtstag?" and write the dates down.`.split("\n").map((l) => l.split("|")));
// Magazine page of each module: title | text | three questions (R/F) | project
window.MAG = [
  { t: "Hallo sagen in vier Städten", p: "🌊 🏔️ 🏰 🥨", x: "In Deutschland sagt man nicht überall „Guten Tag“. Meike wohnt in Hamburg. Sie sagt „Moin“, am Morgen und auch am Abend. Sepp kommt aus München. Er sagt „Servus“, zum Kommen und zum Gehen. In Stuttgart hört man oft „Grüß Gott“. Und Reto aus Zürich sagt „Grüezi“. Alle vier verstehen auch ein einfaches „Hallo“.", q: [["F", "Meike sagt nur am Morgen „Moin“."], ["R", "„Servus“ sagt man auch zum Gehen."], ["R", "„Hallo“ verstehen alle."]], pr: "Ask three people how they say hello at home. Write the words down with the country or city." },
  { t: "Mein liebstes Ding", p: "☕ 🚲 📻 🧣", x: "Drei Leute zeigen ein Ding. Amir: „Das ist meine Teekanne. Sie ist klein, blau und schon sehr alt.“ Britta: „Mein Fahrrad! Es ist nicht schön, aber es ist schnell. Es hat nur fünfzig Euro gekostet.“ Olga: „Ich habe ein altes Radio. Es ist aus Holz und funktioniert noch. Neue Radios finde ich langweilig.“", q: [["R", "Die Teekanne ist blau."], ["F", "Das Fahrrad war teuer."], ["F", "Das Radio ist kaputt."]], pr: "Take a photo of your favourite thing. Describe it in four sentences: colour, size, material, price." },
  { t: "Was essen Studierende am Abend?", p: "🍝 🥪 🍲 🎬", x: "Wir haben vier Studierende gefragt. Yusuf kocht am Montag einen großen Topf Suppe und isst drei Tage davon. Clara mag Brot mit Käse, das geht schnell. Tim kann nicht kochen, er bestellt oft Pizza. Und Mai trifft am Freitag um halb sieben ihre Freunde. Sie kochen zusammen Nudeln und sehen danach einen Film.", q: [["R", "Yusuf isst die Suppe an drei Tagen."], ["F", "Tim kocht gern Pizza."], ["R", "Mai kocht am Freitag nicht allein."]], pr: "Write a recipe in German with five words for food and three verbs (nehmen, kochen, essen ...)." },
  { t: "Ein Tag ohne Handy", p: "📵 🗺️ 🚆 😌", x: "Nele hat am Sonntag ihr Handy zu Hause gelassen. Sie ist um neun Uhr zum Bahnhof gegangen und mit dem Zug nach Tübingen gefahren. Dort hat sie eine Karte aus Papier gekauft. Sie hat zwei Leute nach dem Weg gefragt und lange am Fluss gesessen. „Zuerst war ich nervös“, sagt sie, „aber am Abend war ich sehr ruhig.“", q: [["F", "Nele ist mit dem Auto gefahren."], ["R", "Sie hat eine Karte gekauft."], ["R", "Am Abend war Nele ruhig."]], pr: "Spend two hours without your phone. Then write four sentences: Ich bin ... Ich habe ..." },
  { t: "Vier Zimmer, vier Ideen", p: "🪴 🛏️ 📦 🎨", x: "Kleine Zimmer können schön sein. Jonas hat sein Bett oben, der Schreibtisch steht unter dem Bett. Bei Fatma gibt es viele Pflanzen, denn sie hat keinen Balkon. Elias hat keine Möbel gekauft: Sein Tisch und sein Regal sind aus alten Kisten. Und Marie hat eine Wand gelb gemacht. „Jetzt scheint bei mir immer die Sonne“, sagt sie.", q: [["R", "Der Schreibtisch von Jonas steht unter dem Bett."], ["F", "Fatma hat einen Balkon."], ["R", "Elias hat Möbel aus Kisten."]], pr: "Draw your dream room. Write the German words on the drawing and say where things are." },
  { t: "Fünf Minuten für dich", p: "🧘 🚶 💧 😴", x: "Du sitzt den ganzen Tag am Computer? Diese Tipps sind kostenlos. Steh jede Stunde einmal auf. Trink ein großes Glas Wasser. Geh in der Pause nach draußen, auch bei Regen. Mach am Abend das Handy früh aus. Und das Wichtigste: Du musst nicht alles heute machen. Morgen ist auch noch ein Tag.", q: [["F", "Die Tipps kosten Geld."], ["R", "Man soll auch bei Regen nach draußen gehen."], ["F", "Man soll am Abend lange das Handy benutzen."]], pr: "Give a friend three tips in German for a healthy week. Use the du-form: Trink ..., Geh ..., Mach ..." },
  { t: "Das Haus Nummer 12", p: "🏢 👵 🎺 🐈", x: "In unserem Haus wohnen sechs Familien. Frau Pohl ist achtzig und kennt alle. Sie nimmt Pakete für uns an und erzählt gern von früher. Herr Lang spielt Trompete, aber nur bis zwanzig Uhr, das ist die Regel. Die Katze von Familie Demir schläft oft vor meiner Tür. Einmal im Jahr feiern wir zusammen im Hof. Jeder bringt etwas zu essen mit.", q: [["R", "Frau Pohl nimmt Pakete an."], ["F", "Herr Lang darf in der Nacht Trompete spielen."], ["R", "Im Hof gibt es einmal im Jahr ein Fest."]], pr: "Describe your neighbours or classmates in five sentences. No real names needed." },
  { t: "So feiern wir", p: "🎂 🪔 🌙 🎄", x: "Feste sind überall anders. Lucía aus Mexiko feiert ihren Geburtstag mit viel Musik, oft bis zum Morgen. Bei Priya in Indien gibt es im Herbst ein Fest mit tausend Lichtern. Emre freut sich auf das Fest nach dem Ramadan, dann besucht er alle Tanten. Und bei Familie Huber gibt es am 24. Dezember immer Kartoffelsalat mit Würstchen, denn das ist einfach und alle haben Zeit.", q: [["R", "Lucía feiert mit Musik."], ["F", "Das Fest mit den Lichtern ist im Frühling."], ["F", "Familie Huber kocht am 24. Dezember sehr lange."]], pr: "Tell someone about a festival in your country: when, what you eat, who comes." },
];
// German at work: which conversation belongs to which module
const W2 = (id, dt, D, Q, P) => ({ id, dt, D: D.map(([who, de, en]) => ({ who, de, en })), Q, P });
window.JOB = [window.WORK[34], window.WORK[44], window.WORK[40],
  W2("w63", "Stuck on the train", [["A", "Firma Nordlicht, Berger, guten Morgen.", "Nordlicht company, Berger, good morning."], ["B", "Guten Morgen, Herr Berger, hier ist Lina Costa. Ich komme heute leider später.", "Good morning, Mr Berger, this is Lina Costa. Unfortunately I'm coming later today."], ["A", "Was ist passiert?", "What happened?"], ["B", "Mein Zug ist nicht gekommen. Der nächste fährt um 8:40 Uhr.", "My train didn't come. The next one leaves at 8:40."], ["A", "Wann sind Sie dann hier?", "When will you be here then?"], ["B", "Ich komme um Viertel nach neun an. Können wir die Besprechung später anfangen?", "I arrive at quarter past nine. Can we start the meeting later?"], ["A", "Ja, kein Problem. Wir fangen um halb zehn an.", "Yes, no problem. We'll start at half past nine."]], [["Why is Lina late?", "Her train didn't come", "She got up late", "She is ill"], ["When does Lina arrive?", "9:15", "8:40", "9:45"], ["When does the meeting start?", "9:30", "10:30", "9:00"]], [["Ich komme heute leider später.", "Unfortunately I'm coming later today."], ["Mein Zug hat Verspätung.", "My train is late."], ["Ich bin in zwanzig Minuten da.", "I'll be there in twenty minutes."]]),
  W2("w64", "A visitor at reception", [["A", "Guten Tag, ich habe einen Termin bei Frau Sommer.", "Hello, I have an appointment with Mrs Sommer."], ["B", "Guten Tag, herzlich willkommen. Wie ist Ihr Name, bitte?", "Hello and welcome. What is your name, please?"], ["A", "Adel, von der Firma Blumen Keller.", "Adel, from the company Blumen Keller."], ["B", "Danke. Das Büro von Frau Sommer ist im dritten Stock. Der Aufzug ist dort links.", "Thank you. Mrs Sommer's office is on the third floor. The lift is over there on the left."], ["A", "Und oben?", "And upstairs?"], ["B", "Oben gehen Sie rechts, es ist die zweite Tür neben der Küche.", "Upstairs you go right, it's the second door next to the kitchen."], ["A", "Vielen Dank. Gibt es hier auch eine Toilette?", "Thank you. Is there also a toilet here?"], ["B", "Ja, gleich hinter Ihnen.", "Yes, right behind you."]], [["Who does the visitor want to see?", "Mrs Sommer", "Mr Keller", "Mrs Adel"], ["Where is the office?", "Third floor", "Second floor", "Ground floor"], ["Where is the lift?", "On the left", "On the right", "Next to the kitchen"]], [["Ich habe einen Termin bei Frau Sommer.", "I have an appointment with Mrs Sommer."], ["Bitte nehmen Sie Platz.", "Please take a seat."], ["Frau Sommer kommt gleich.", "Mrs Sommer is coming in a moment."]]),
  window.WORK[50], window.WORK[59], window.WORK[56]];
// Exam training: one exam part for each module. d = to hear, x = to read, q = questions, c = speaking cards, w = writing
window.EXAM = [
  { part: "Sprechen, part 1", t: "Introduce yourself", tip: "You always start with this part, so learn it by heart. Speak slowly. After it you spell a name and say a number.", c: [["Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby", "Ich heiße Lina Costa. Ich bin 28 Jahre alt. Ich komme aus Brasilien und wohne in Stuttgart. Ich spreche Portugiesisch und Englisch und lerne Deutsch. Ich bin Lehrerin. Ich tanze gern."], ["Spell: Costa", "C, O, S, T, A."], ["Say the number: 0711 45 38 20", "null sieben eins eins, fünfundvierzig, achtunddreißig, zwanzig"]] },
  { part: "Hören, part 3", t: "Phone messages", tip: "Read the question first. You hear each message twice. Listen only for the thing in the question: a number, a time or a place.", q: [["Which number should you call?", "0711 84 26", "0711 48 26", "0711 84 62", "Guten Tag, hier ist Möbelhaus Klein. Ihr Tisch ist da. Bitte rufen Sie uns an: null sieben eins eins, vierundachtzig, sechsundzwanzig."], ["How much is the lamp now?", "35 euros", "53 euros", "45 euros", "Hallo, hier ist Britta. Die Lampe kostet heute nicht fünfundvierzig, sondern nur fünfunddreißig Euro. Soll ich sie kaufen?"], ["What doesn't work?", "The printer", "The phone", "The computer", "Hallo, hier ist Tom aus dem Büro. Der Computer ist jetzt in Ordnung, aber der Drucker funktioniert nicht. Kannst du kommen?"]] },
  { part: "Lesen, part 1", t: "Short e-mails", tip: "Read the sentences first, then the text. The words are often different, but the meaning is the same.", x: "Hallo Clara,\nam Samstag koche ich für alle! Kommst du? Wir fangen um 19 Uhr an, aber du kannst auch früher kommen und mir helfen. Es gibt Nudeln und Salat, denn Mai isst kein Fleisch. Bring bitte etwas zu trinken mit.\nBis dann, Yusuf", q: [["Yusuf lädt Clara zum Essen ein.", "Richtig", "Falsch"], ["Es gibt Fleisch.", "Falsch", "Richtig"], ["Clara soll Getränke mitbringen.", "Richtig", "Falsch"]] },
  { part: "Hören, part 2", t: "Announcements", tip: "You hear announcements only once. Don't panic if you miss a word. The platform and the time usually come at the end.", q: [["Der Zug nach Ulm fährt heute von Gleis 5.", "Richtig", "Falsch", "Achtung an Gleis drei: Der Zug nach Ulm fährt heute von Gleis fünf."], ["Der Bus kommt pünktlich.", "Falsch", "Richtig", "Liebe Fahrgäste, der Bus Nummer zweiundvierzig hat heute zehn Minuten Verspätung."], ["Man muss am Rathaus umsteigen.", "Richtig", "Falsch", "Diese Bahn endet heute am Rathaus. Bitte steigen Sie dort in die Linie sieben um."]] },
  { part: "Lesen, part 2", t: "Which website helps?", tip: "Look for one word that does not fit. Often both texts have the right topic, but only one has the right detail.", q: [["You are looking for a room in Stuttgart from May, with furniture.", "www.zimmer-frei.example: Möblierte Zimmer in Stuttgart, ab 1. Mai", "www.wohnen-sued.example: Wohnungen in Stuttgart ab Mai, ohne Möbel"], ["You want to go swimming on Sunday morning.", "www.bad-west.example: Schwimmbad, So 8 bis 13 Uhr", "www.bad-nord.example: Schwimmbad, Mo bis Sa 8 bis 20 Uhr"], ["You want to visit the city museum and pay nothing.", "www.stadtmuseum.example: Am ersten Samstag im Monat kostenlos", "www.kunsthaus.example: Eintritt 8 Euro, Studierende 5 Euro"]] },
  { part: "Schreiben, part 2", t: "A short message", tip: "Write one or two sentences for each point, about 30 words. Don't forget the greeting and your name at the end.", w: "You have an appointment with Dr. Vogt on Tuesday, but you can't come. Write to the practice: why you write, the reason, ask for a new appointment.", m: "Sehr geehrte Damen und Herren,\nich habe am Dienstag um 10 Uhr einen Termin bei Dr. Vogt. Leider kann ich nicht kommen, denn ich muss arbeiten. Haben Sie am Donnerstag einen Termin frei?\nVielen Dank und freundliche Grüße\nLina Costa" },
  { part: "Lesen, part 3", t: "Signs", tip: "Signs use few words. Look for nur (only), nicht, ab (from) and bis (until). They change everything.", q: [["Am Eingang: „Bitte klingeln. Die Tür ist ab 18 Uhr geschlossen.“ – Um 17 Uhr ist die Tür offen.", "Richtig", "Falsch"], ["In der Küche: „Geschirr bitte sofort spülen!“ – Man soll das Geschirr am Abend spülen.", "Falsch", "Richtig"], ["Im Hof: „Parken nur für Bewohner“ – Gäste dürfen hier parken.", "Falsch", "Richtig"]] },
  { part: "Sprechen, parts 2 and 3", t: "Ask and request", tip: "Short and polite is best. For a request use Können Sie, Kann ich or Geben Sie mir bitte. Then react: Ja, gern. / Hier, bitte.", c: [["Thema Kleidung, Wort: Größe. Ask a question.", "Welche Größe haben Sie?"], ["Thema Feste, Wort: Geschenk. Ask a question.", "Was für ein Geschenk möchtest du?"], ["Picture: ☂️. Ask for it politely.", "Können Sie mir bitte einen Regenschirm geben?"], ["Picture: 🎂. Ask for a piece.", "Kann ich bitte ein Stück Kuchen haben?"]] },
];
// Grammar tables that belong to each module (numbers in GRAM)
window.MODGRAM = [[0, 1, 2, 4], [3, 5, 6], [10, 8], [7, 9], [11, 13], [12, 14, 10], [12, 11, 9], [15, 16, 17]];
