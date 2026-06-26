/* =========================================================================
   curriculum-deep2.js — APPLICATION DEPTH LAYER
   --------------------------------------------------------------------------
   Loaded after curriculum.js and curriculum-deep.js. Where the first depth
   layer added "why it works", this layer adds "how to actually DO it":
   practical step-by-step methods, decision frameworks, memorable takeaways,
   and a concrete "Action steps this week" list on EVERY lesson — plus an
   extra knowledge check. Together the three layers are designed so that a
   learner who completes all modules can genuinely manage their own money.

   Uses the same global helpers (B, q, L) from curriculum.js.
   ========================================================================= */

const DEEP2 = {};

/* helper: a compact "Action steps" block */
function ACT(items){ return B.ol(items); }

/* ===================== MODULE 1 — Financial Mindset & Goals ===================== */
Object.assign(DEEP2, {
  "1.1": {
    blocks: [
      B.h("In practice: control the few habits, not every rupee","व्यवहार में: कुछ आदतों को संभालें, हर रुपये को नहीं"),
      B.p("You make hundreds of money choices a week, but most are automatic repeats — the same morning chai, the same data top-up. You don't have the energy to consciously decide each one forever, and you don't need to. The trick is to find the 3–4 habits that repeat daily and fix THEM once. Change a daily habit and you've changed 365 decisions a year with a single act of willpower.",
          "आप हफ़्ते में सैकड़ों पैसे के चुनाव करते हैं, पर ज़्यादातर स्वचालित दोहराव हैं। हर एक को हमेशा सोच-समझकर तय करने की ऊर्जा नहीं — और ज़रूरत भी नहीं। 3–4 रोज़ दोहराई आदतें खोजें और उन्हें एक बार ठीक करें।"),
      B.idea("'Decide once' beats 'decide daily': carry a water bottle (no daily drink buys), pre-load a tiffin, set an auto-transfer to savings. Good defaults make good outcomes effortless.",
             "'एक बार तय करें' रोज़ तय करने से बेहतर: पानी की बोतल रखें, टिफ़िन तैयार रखें, बचत में ऑटो-ट्रांसफ़र लगाएँ। अच्छे डिफ़ॉल्ट मेहनत के बिना अच्छे परिणाम देते हैं।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Track every rupee for 3 days (your UPI history does most of this).","3 दिन हर रुपया ट्रैक करें (UPI हिस्ट्री मदद करेगी)।"),
           L("Circle your single biggest repeated 'leak'.","अपना सबसे बड़ा दोहराया 'रिसाव' चिह्नित करें।"),
           L("Replace it with one 'decide-once' default (bottle, tiffin, or auto-save).","उसे एक 'एक-बार तय' डिफ़ॉल्ट से बदलें।")])
    ],
    quiz: [
      q(L("The smartest place to spend your limited willpower is on:","सीमित इच्छाशक्ति खर्च करने की सबसे समझदार जगह:"),
        [L("Agonising over every single purchase","हर खरीद पर परेशान होना"), L("Fixing the few daily habits that repeat hundreds of times","कुछ रोज़ दोहराई आदतें ठीक करना"),
         L("Never spending anything","कभी कुछ न खर्चना"), L("Earning luck","भाग्य कमाना")], 1,
        L("Change one daily habit and you change hundreds of decisions a year.","एक रोज़ की आदत बदलें, साल के सैकड़ों फैसले बदलें।"))
    ]
  },
  "1.2": {
    blocks: [
      B.h("Build your personal 'survival number'","अपना व्यक्तिगत 'जीवन-यापन आँकड़ा' बनाएँ"),
      B.p("Most budgets fail because people quietly relabel wants as 'needs'. Cut through it once: write down only your true needs for a month — the things whose absence causes real harm (food, rent, transport to work/school, basic phone, essential medicine) — with a rupee amount next to each. Add them up. That total is your 'survival number': the minimum you must cover every month. Knowing it makes you calmer in a crisis and clearer about what's really optional.",
          "ज़्यादातर बजट इसलिए टूटते हैं क्योंकि लोग चाहतों को 'ज़रूरत' कह देते हैं। एक बार साफ़ करें: सिर्फ़ अपनी असली मासिक ज़रूरतें लिखें (खाना, किराया, काम/स्कूल का आना-जाना, बेसिक फ़ोन, ज़रूरी दवा) और हर के सामने राशि। जोड़ें — यही आपका 'जीवन-यापन आँकड़ा' है।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("List your genuine monthly needs with rupee amounts.","अपनी असली मासिक ज़रूरतें राशि सहित लिखें।"),
           L("Total them — that's your survival number.","जोड़ें — यही आपका जीवन-यापन आँकड़ा।"),
           L("Everything not on the list now competes inside your 'wants' budget.","सूची से बाहर सब 'चाहत' बजट में मुक़ाबला करे।")])
    ],
    quiz: [
      q(L("Your 'survival number' is:","आपका 'जीवन-यापन आँकड़ा' है:"),
        [L("Your total income","कुल आय"), L("The minimum cost of your true needs each month","हर महीने असली ज़रूरतों की न्यूनतम लागत"),
         L("Your wants budget","चाहत बजट"), L("Your savings","बचत")], 1,
        L("It's the monthly minimum your real needs cost — your financial floor.","यह आपकी असली ज़रूरतों की मासिक न्यूनतम लागत है।"))
    ]
  },
  "1.3": {
    blocks: [
      B.h("Price tags in 'hours of your life'","'जीवन के घंटों' में कीमत"),
      B.p("A powerful trick: convert a price into the hours you must work to afford it. If you earn ₹125 a day for ~8 hours, that's about ₹16/hour. So ₹2,000 sneakers 'cost' roughly 125 hours — over two weeks of work. Suddenly the question isn't 'can I afford ₹2,000?' but 'is this worth two weeks of my effort?' That reframe quietly cancels a lot of impulse buys.",
          "एक ताक़तवर तरीका: कीमत को उसे पाने के लिए काम के घंटों में बदलें। अगर आप ~8 घंटे में ₹125 कमाते हैं, यानी ~₹16/घंटा, तो ₹2,000 के जूते ~125 घंटे = दो हफ़्ते से ज़्यादा काम। सवाल बदल जाता है: 'क्या यह मेरी दो हफ़्ते की मेहनत के लायक़ है?'"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Work out your rough hourly earning (daily pay ÷ hours).","अपनी मोटी प्रति-घंटा कमाई निकालें।"),
           L("For your next big want, divide its price by that — see the hours.","अगली बड़ी चाहत की कीमत उससे भाग दें — घंटे देखें।"),
           L("Ask: is it worth that many hours of my life?","पूछें: क्या यह उतने घंटों के लायक़ है?")])
    ],
    quiz: [
      q(L("Converting a price into 'hours of work' mainly helps you:","कीमत को 'काम के घंटों' में बदलना मदद करता है:"),
        [L("Earn more","ज़्यादा कमाने"), L("Feel the real cost and resist impulse buys","असली लागत महसूस कर आवेग रोकने"),
         L("Pay less tax","कम टैक्स"), L("Avoid working","काम टालने")], 1,
        L("Seeing a purchase as hours of your effort makes its true cost vivid.","खरीद को मेहनत के घंटों में देखना असली लागत साफ़ करता है।"))
    ]
  },
  "1.4": {
    blocks: [
      B.h("Engineer your environment, don't rely on willpower","माहौल बनाएँ, इच्छाशक्ति पर निर्भर न रहें"),
      B.p("Self-control is far easier when you design your surroundings. Add friction to spending: remove saved cards from shopping apps, uninstall the apps you binge on, and use cash for 'wants' so spending feels real. Remove friction from saving: set an automatic transfer on income day. You're not trying to be more disciplined — you're making the good choice the easy one.",
          "जब आप अपना माहौल डिज़ाइन करते हैं तो आत्म-नियंत्रण आसान होता है। खर्च में रुकावट जोड़ें: ऐप से सेव कार्ड हटाएँ, बार-बार खर्च कराने वाले ऐप अनइंस्टॉल करें, 'चाहत' के लिए नक़दी इस्तेमाल करें। बचत से रुकावट हटाएँ: आय-दिन ऑटो-ट्रांसफ़र।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Delete your saved card from one shopping app.","एक शॉपिंग ऐप से सेव कार्ड हटाएँ।"),
           L("Set up (or ask your bank about) an auto-transfer to savings.","बचत में ऑटो-ट्रांसफ़र लगाएँ/बैंक से पूछें।"),
           L("Try a 48-hour wait rule on your next non-essential buy.","अगली गैर-ज़रूरी खरीद पर 48-घंटे नियम आज़माएँ।")])
    ],
    quiz: [
      q(L("The most reliable way to improve self-control with money is to:","पैसे में आत्म-नियंत्रण सुधारने का सबसे भरोसेमंद तरीका:"),
        [L("Try harder each day","रोज़ ज़्यादा कोशिश"), L("Design your environment — add friction to spending, remove it from saving","माहौल डिज़ाइन करें"),
         L("Earn more first","पहले ज़्यादा कमाएँ"), L("Avoid all shops","सब दुकानें टालें")], 1,
        L("Good defaults beat daily willpower — make the smart choice the easy one.","अच्छे डिफ़ॉल्ट रोज़ की इच्छाशक्ति से बेहतर हैं।"))
    ]
  },
  "1.5": {
    blocks: [
      B.h("Write three goals on three timelines","तीन समयसीमाओं पर तीन लक्ष्य"),
      B.p("A complete plan usually has one goal on each horizon. Make each SMART and reduce it to a monthly number you can automate:",
          "एक पूरी योजना में आम तौर पर हर अवधि का एक लक्ष्य होता है। हर को SMART बनाएँ और मासिक राशि में बदलें:"),
      B.table([L("Horizon","अवधि"),L("Example goal","उदाहरण"),L("Monthly","मासिक")],[
        [L("Short (<1 yr)","छोटा (<1 साल)"),L("₹6,000 emergency fund in 6 months","6 माह में ₹6,000 आपात फंड"),L("₹1,000","₹1,000")],
        [L("Medium (1–5 yr)","मध्यम (1–5 साल)"),L("₹24,000 for a course in 2 years","2 साल में ₹24,000 कोर्स"),L("₹1,000","₹1,000")],
        [L("Long (>5 yr)","दीर्घ (>5 साल)"),L("Start a PPF/SIP for the future","भविष्य के लिए PPF/SIP"),L("₹500+","₹500+")]
      ]),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Write one short, one medium and one long-term goal.","एक छोटा, एक मध्यम, एक दीर्घ लक्ष्य लिखें।"),
           L("Convert each to a monthly amount.","हर को मासिक राशि में बदलें।"),
           L("Save the short-term one in our Savings Calculator.","छोटा लक्ष्य Savings Calculator में सेव करें।")])
    ],
    quiz: [
      q(L("A well-rounded plan usually has goals across:","एक संतुलित योजना में लक्ष्य होते हैं:"),
        [L("Only the next week","सिर्फ़ अगले हफ़्ते"), L("Short, medium AND long timelines","छोटी, मध्यम और दीर्घ अवधि"),
         L("Only retirement","सिर्फ़ रिटायरमेंट"), L("No timeline","कोई समयसीमा नहीं")], 1,
        L("One goal each for short, medium and long term keeps you balanced.","हर अवधि का एक लक्ष्य संतुलन रखता है।"))
    ]
  },
  "1.6": {
    blocks: [
      B.h("The reverse-calendar method","उल्टा-कैलेंडर तरीका"),
      B.p("Work backwards from the finish line. (1) Mark the deadline on a calendar. (2) Divide the total by the number of months to get a monthly target, then by ~4.3 for a weekly one. (3) Set the monthly amount to move automatically. (4) Build in ONE 'skip month' for emergencies so a single bad month doesn't break the plan. A goal split into a tiny weekly number stops feeling scary.",
          "अंतिम रेखा से उल्टा चलें। (1) कैलेंडर पर समयसीमा अंकित करें। (2) कुल को महीनों से भाग कर मासिक लक्ष्य, फिर ~4.3 से साप्ताहिक। (3) मासिक राशि अपने-आप हटने को लगाएँ। (4) एक 'स्किप महीना' रखें।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Pick a real goal and mark its deadline on a calendar.","एक असली लक्ष्य चुन समयसीमा अंकित करें।"),
           L("Divide into a weekly amount and write it where you'll see it.","साप्ताहिक राशि निकाल कहीं दिखने वाली जगह लिखें।"),
           L("Decide in advance which month you'd 'skip' if needed.","पहले से तय करें ज़रूरत पर कौन सा महीना 'स्किप' करेंगे।")])
    ],
    quiz: [
      q(L("Building one planned 'skip month' into a savings goal helps because:","योजना में एक 'स्किप महीना' रखना मदद करता है क्योंकि:"),
        [L("It means you save less overall","कुल कम बचत"), L("One unavoidable bad month won't make you abandon the whole plan","एक बुरा महीना पूरी योजना नहीं तुड़वाता"),
         L("Goals don't need plans","लक्ष्यों को योजना नहीं चाहिए"), L("It removes the deadline","समयसीमा हटाता है")], 1,
        L("Planned slack keeps a single setback from ending the habit.","योजनाबद्ध छूट एक झटके को आदत खत्म नहीं करने देती।"))
    ]
  },
  "1.7": {
    blocks: [
      B.h("Your monthly 10-minute money review","आपकी मासिक 10-मिनट मनी समीक्षा"),
      B.p("Financially capable people run a tiny, regular review — not a guilt session, a steering session. Once a month, answer four questions: What did I save this month? What was my biggest leak? What went well? What's ONE thing I'll change next month? Ten minutes of honest review, repeated, is what slowly turns money chaos into control.",
          "वित्तीय रूप से सक्षम लोग छोटी, नियमित समीक्षा करते हैं — अपराधबोध नहीं, दिशा-निर्धारण। महीने में एक बार चार सवाल: इस महीने क्या बचाया? सबसे बड़ा रिसाव? क्या अच्छा रहा? अगले महीने एक चीज़ क्या बदलूँगा?"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Put a recurring 'money review' reminder in your phone for month-end.","फ़ोन में महीने-अंत 'मनी समीक्षा' रिमाइंडर लगाएँ।"),
           L("Run the four questions for last month.","पिछले महीने के लिए चार सवाल चलाएँ।"),
           L("Write the ONE change you'll make this month.","इस महीने का एक बदलाव लिखें।")])
    ],
    quiz: [
      q(L("A monthly money review should mainly produce:","मासिक मनी समीक्षा से मुख्यतः निकलना चाहिए:"),
        [L("Guilt about mistakes","ग़लतियों का अपराधबोध"), L("One concrete change to try next month","अगले महीने आज़माने का एक ठोस बदलाव"),
         L("A reason to quit","छोड़ने का कारण"), L("Nothing","कुछ नहीं")], 1,
        L("Reviews are for steering — end each with one improvement.","समीक्षा दिशा के लिए है — हर के अंत में एक सुधार।"))
    ]
  }
});

/* ===================== MODULE 2 — Money, Income & Goals ===================== */
Object.assign(DEEP2, {
  "2.1": {
    blocks: [
      B.h("Use money's functions as a personal checklist","पैसे के कार्यों को व्यक्तिगत चेकलिस्ट बनाएँ"),
      B.p("Money's four jobs aren't just theory — they're a checklist for handling your own money well. Medium of exchange: keep some easily spendable (a bit in your account/UPI). Store of value: keep savings somewhere it holds value (a bank, not idle cash that inflation eats). Unit of account: write things in rupees so you can compare. Deferred payment: only take on future payments (loans) you can actually meet.",
          "पैसे के चार काम सिर्फ़ सिद्धांत नहीं — आपके पैसे को संभालने की चेकलिस्ट हैं। विनिमय: कुछ आसानी से खर्च-योग्य रखें। मूल्य-भंडार: बचत वहाँ रखें जहाँ मूल्य बना रहे। मापन: रुपयों में लिखें। भावी भुगतान: सिर्फ़ वही ऋण लें जो चुका सकें।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Make sure some money is easy to reach for daily spends.","रोज़ के खर्च के लिए कुछ पैसा सुलभ रखें।"),
           L("Move savings out of idle cash into a bank account.","बचत बेकार नक़दी से बैंक खाते में डालें।"),
           L("Before any 'pay later' offer, check you can meet the future payment.","किसी 'बाद में चुकाएँ' से पहले जाँचें कि भावी भुगतान कर सकेंगे।")])
    ],
    quiz: [
      q(L("Keeping savings as idle cash at home mainly fails money's role as a:","बचत को घर में बेकार नक़दी रखना पैसे की किस भूमिका में विफल:"),
        [L("Medium of exchange","विनिमय माध्यम"), L("Store of value (inflation erodes it)","मूल्य-भंडार (महँगाई घटाती है)"),
         L("Unit of account","मापन इकाई"), L("Colour","रंग")], 1,
        L("Idle cash loses value to inflation — a poor store of value.","बेकार नक़दी महँगाई से मूल्य खोती है।"))
    ]
  },
  "2.2": {
    blocks: [
      B.h("Get fluent with UPI safely","UPI में सुरक्षित दक्षता पाएँ"),
      B.p("Digital money is only an advantage if you use it confidently AND safely. Practical habits: keep a small balance in the UPI-linked account (not your whole savings), set a UPI transaction limit, check the receiver's name before paying, and keep app + phone locked. Your transaction history is a free, automatic expense tracker — open it weekly.",
          "डिजिटल पैसा तभी फ़ायदा है जब आप आत्मविश्वास से और सुरक्षित इस्तेमाल करें। आदतें: UPI-खाते में छोटा बैलेंस रखें (पूरी बचत नहीं), लेन-देन सीमा लगाएँ, भुगतान से पहले नाम जाँचें, ऐप+फ़ोन लॉक रखें। हिस्ट्री मुफ़्त ट्रैकर है।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Set or check your UPI transaction limit in the app.","ऐप में UPI लेन-देन सीमा लगाएँ/जाँचें।"),
           L("Keep only a small balance in the UPI-linked account.","UPI-खाते में सिर्फ़ छोटा बैलेंस रखें।"),
           L("Review your payment history once this week.","इस हफ़्ते भुगतान हिस्ट्री देखें।")])
    ],
    quiz: [
      q(L("A safe habit for the account linked to your everyday UPI is to:","रोज़ के UPI खाते के लिए सुरक्षित आदत:"),
        [L("Keep your entire life savings in it","पूरी बचत उसमें रखना"), L("Keep only a small balance there","सिर्फ़ छोटा बैलेंस रखना"),
         L("Share its PIN with friends","PIN दोस्तों से साझा"), L("Disable the lock screen","लॉक हटाना")], 1,
        L("Limit what's exposed: keep day-to-day UPI balances small.","जोखिम सीमित करें: रोज़ का UPI बैलेंस छोटा रखें।"))
    ]
  },
  "2.3": {
    blocks: [
      B.h("Know your real monthly take-home","अपनी असली मासिक हाथ-आय जानें"),
      B.p("For irregular or gig income, don't guess — average it. Add up everything you actually received over the last 2–3 months and divide to get a realistic monthly average; budget on the LOW side of that. For costs of earning (fuel, data, materials), subtract them first. The number you plan with should be money that truly reaches you, in a typical month.",
          "अनियमित/गिग आय के लिए अंदाज़ा न लगाएँ — औसत निकालें। पिछले 2–3 महीने में असल में जो मिला जोड़ें और भाग दें; उसके कम पक्ष पर बजट बनाएँ। कमाने की लागत (ईंधन, डेटा, सामग्री) पहले घटाएँ।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Add up your actual income for the last 2–3 months.","पिछले 2–3 महीने की असल आय जोड़ें।"),
           L("Divide for a monthly average; subtract your costs of earning.","मासिक औसत निकालें; कमाने की लागत घटाएँ।"),
           L("Budget on a slightly lower 'safe' figure.","थोड़ी कम 'सुरक्षित' राशि पर बजट बनाएँ।")])
    ],
    quiz: [
      q(L("For irregular/gig income, the safest figure to budget on is:","अनियमित/गिग आय के लिए बजट की सबसे सुरक्षित राशि:"),
        [L("Your single best month ever","अब तक का सबसे अच्छा महीना"), L("A slightly-below-average of your recent take-home","हाल की हाथ-आय का थोड़ा कम औसत"),
         L("What you hope to earn","जो उम्मीद हो"), L("Double your average","औसत का दोगुना")], 1,
        L("Planning a little below your average builds a safety margin for lean months.","औसत से थोड़ा कम योजना सुरक्षा देती है।"))
    ]
  },
  "2.4": {
    blocks: [
      B.h("A simple plan to raise your active income","सक्रिय आय बढ़ाने की सरल योजना"),
      B.p("Active income rises when each hour becomes more valuable. Three realistic levers for a young earner: (1) build a specific in-demand skill (a course, a certification, a trade), (2) get reliable enough to be trusted with better-paid work, and (3) move toward work that pays for results, not just time. Pick ONE skill to build over the next few months.",
          "सक्रिय आय तब बढ़ती है जब हर घंटा ज़्यादा क़ीमती हो। तीन यथार्थ विकल्प: (1) माँग में विशिष्ट कौशल बनाएँ, (2) इतने भरोसेमंद बनें कि बेहतर काम मिले, (3) समय नहीं, परिणाम के बदले भुगतान वाले काम की ओर बढ़ें।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Name one in-demand skill worth building in your field.","अपने क्षेत्र में एक माँग वाला कौशल चुनें।"),
           L("Find one free/low-cost way to start learning it.","उसे सीखने का एक मुफ़्त/सस्ता तरीका खोजें।"),
           L("Block 2 hours this week to begin.","इस हफ़्ते शुरू करने को 2 घंटे रखें।")])
    ],
    quiz: [
      q(L("To lift the ceiling on active income, the key long-term move is to:","सक्रिय आय की सीमा बढ़ाने का मुख्य दीर्घकालिक कदम:"),
        [L("Sleep less and work more hours","कम सोना, ज़्यादा घंटे"), L("Build a valuable, in-demand skill so each hour pays more","माँग वाला क़ीमती कौशल बनाना"),
         L("Wait for a raise","वृद्धि का इंतज़ार"), L("Spend less on food","खाने पर कम")], 1,
        L("Skill raises the value of every hour — the only way past the time ceiling.","कौशल हर घंटे का मूल्य बढ़ाता है।"))
    ]
  },
  "2.5": {
    blocks: [
      B.h("Plant your first passive-income seed","अपनी पहली निष्क्रिय-आय का बीज बोएँ"),
      B.p("Don't wait for a big idea — start with the simplest seed available: money in an interest-earning account, then later a small SIP or recurring deposit. As that base grows, you can add others (renting out an asset, a one-time digital product). The point now is to PLANT something, however small, so the habit of money-makes-money begins.",
          "बड़े विचार का इंतज़ार न करें — सबसे सरल बीज से शुरू करें: ब्याज वाले खाते में पैसा, फिर बाद में छोटी SIP या RD। आधार बढ़ने पर और जोड़ें। अभी का मक़सद कुछ बोना है, चाहे छोटा।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Move some savings into an interest-earning account/FD/RD.","कुछ बचत ब्याज वाले खाते/FD/RD में डालें।"),
           L("Note the interest you'll earn — your first passive rupees.","कमाया जाने वाला ब्याज लिखें — पहली निष्क्रिय कमाई।"),
           L("Set a reminder to add to it next month.","अगले महीने जोड़ने का रिमाइंडर लगाएँ।")])
    ],
    quiz: [
      q(L("The best first step toward passive income for most people is to:","ज़्यादातर के लिए निष्क्रिय आय का सबसे अच्छा पहला कदम:"),
        [L("Buy property","संपत्ति खरीदना"), L("Put savings somewhere that earns interest, and grow it","बचत ब्याज वाली जगह रखना और बढ़ाना"),
         L("Become an influencer overnight","रातोंरात इन्फ़्लुएंसर बनना"), L("Do nothing","कुछ न करना")], 1,
        L("Interest-earning savings is the simplest seed everyone can plant first.","ब्याज वाली बचत सबसे सरल पहला बीज है।"))
    ]
  },
  "2.6": {
    blocks: [
      B.h("Increase your value, don't just compare salaries","वेतन की तुलना नहीं, अपना मूल्य बढ़ाएँ"),
      B.p("Since pay follows value and scarcity, the productive question isn't 'why does she earn more?' but 'how do I become more valuable and harder to replace?' Look at what's in demand around you, and aim to combine two skills (e.g., a trade + basic digital/English) — combinations are rarer than single skills, so they pay more.",
          "चूँकि वेतन मूल्य और दुर्लभता पर निर्भर है, उत्पादक सवाल है 'मैं ज़्यादा क़ीमती और मुश्किल-से-बदलने योग्य कैसे बनूँ?' दो कौशल मिलाएँ (जैसे एक हुनर + बेसिक डिजिटल/अंग्रेज़ी) — संयोजन दुर्लभ होते हैं, इसलिए ज़्यादा दिलाते हैं।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("List skills in demand in your area or field.","अपने क्षेत्र में माँग वाले कौशल लिखें।"),
           L("Pick a second skill to pair with your main one.","अपने मुख्य कौशल के साथ दूसरा चुनें।"),
           L("Take one small step to start learning it.","सीखने का एक छोटा कदम उठाएँ।")])
    ],
    quiz: [
      q(L("A reliable way to earn more is to:","ज़्यादा कमाने का भरोसेमंद तरीका:"),
        [L("Resent higher earners","ज़्यादा कमाने वालों से जलना"), L("Become more valuable — combine in-demand, scarce skills","ज़्यादा क़ीमती बनें — माँग वाले दुर्लभ कौशल मिलाएँ"),
         L("Hope for luck","भाग्य की उम्मीद"), L("Work for free forever","हमेशा मुफ़्त काम")], 1,
        L("Raising and combining valuable skills makes you harder to replace.","क़ीमती कौशल बढ़ाना-मिलाना आपको मुश्किल-से-बदलने योग्य बनाता है।"))
    ]
  },
  "2.7": {
    blocks: [
      B.h("Set up your auto-split today","आज अपना ऑटो-बँटवारा लगाएँ"),
      B.p("Turn the Spend·Save·Share idea into a real system: the day income arrives, automatically move the Save portion to a separate account, keep the Share portion aside, and live on the rest. Start with whatever you can — even 10% saved automatically beats 30% you keep meaning to save. Increase the percentage by 1–2 points whenever your income rises.",
          "Spend·Save·Share को असली सिस्टम बनाएँ: आय आते ही Save हिस्सा अलग खाते में, Share हिस्सा अलग, बाक़ी पर जिएँ। जो हो सके उससे शुरू करें — 10% अपने-आप बचा 30% 'सोचते रहने' से बेहतर है।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Pick your Spend/Save/Share percentages.","अपने Spend/Save/Share प्रतिशत चुनें।"),
           L("Set the Save portion to move automatically on income day.","Save हिस्सा आय-दिन अपने-आप हटने को लगाएँ।"),
           L("Save the plan in our Income Planner tool.","योजना Income Planner में सेव करें।")])
    ],
    quiz: [
      q(L("The best way to make Spend·Save·Share actually work is to:","Spead·Save·Share को सच में चलाने का सबसे अच्छा तरीका:"),
        [L("Decide at month-end what's left","महीने-अंत में जो बचे तय करना"), L("Auto-move the Save portion the moment income arrives","आय आते ही Save हिस्सा अपने-आप हटाना"),
         L("Never actually save","कभी सच में न बचाना"), L("Spend first, plan never","पहले खर्च, कभी योजना नहीं")], 1,
        L("Automating the split removes the monthly willpower battle.","बँटवारा स्वचालित करना मासिक संघर्ष हटाता है।"))
    ]
  }
});

/* ===================== MODULE 3 — Budgeting & Smart Spending ===================== */
Object.assign(DEEP2, {
  "3.1": {
    blocks: [
      B.h("Pick a budgeting method you'll actually keep","ऐसा बजट तरीका चुनें जो टिके"),
      B.p("The 'best' budget is the one you'll stick to. Three popular methods: (1) 50-30-20 — split income into needs/wants/savings; simple, great for beginners. (2) Envelope/jar method — put cash (or labelled UPI sub-amounts) into categories; when an envelope's empty, you stop. Perfect for irregular income. (3) Zero-based — give every rupee a job until income minus all jobs = 0; most precise. Try one for a month before switching.",
          "'सबसे अच्छा' बजट वही जो आप निभाएँ। तीन तरीके: (1) 50-30-20 — आय को ज़रूरत/चाहत/बचत में बाँटें। (2) लिफ़ाफ़ा/जार — श्रेणियों में नक़दी; खाली होने पर रुकें (अनियमित आय के लिए बढ़िया)। (3) ज़ीरो-बेस्ड — हर रुपये को काम दें जब तक आय शून्य न हो।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Pick ONE method to try for a month.","एक महीने आज़माने को एक तरीका चुनें।"),
           L("Build it in our Budget Builder and save it.","Budget Builder में बनाकर सेव करें।"),
           L("Re-check it at month-end before judging it.","महीने-अंत में आँकने से पहले दोबारा देखें।")])
    ],
    quiz: [
      q(L("The envelope/jar method is especially useful for people with:","लिफ़ाफ़ा/जार तरीका खासकर किनके लिए:"),
        [L("A fixed salary only","सिर्फ़ निश्चित वेतन"), L("Irregular income, because empty = stop spending","अनियमित आय, खाली = खर्च बंद"),
         L("No income","कोई आय नहीं"), L("Unlimited money","असीमित पैसा")], 1,
        L("When an envelope is empty you stop — a natural brake for irregular income.","लिफ़ाफ़ा खाली तो रुकें — अनियमित आय के लिए सहज ब्रेक।"))
    ]
  },
  "3.2": {
    blocks: [
      B.h("Find your cash-flow gap and close it","नकदी-प्रवाह का अंतर खोजकर पाटें"),
      B.p("Capability means knowing your monthly gap (income − expenses) and steering it. If it's positive, give the surplus a job (savings/goal) so it doesn't quietly get spent. If it's negative, list expenses largest-to-smallest and attack the top 2–3 first — big items move the needle far more than skipping a ₹10 snack. Re-measure next month: did the gap improve?",
          "सक्षमता यानी अपना मासिक अंतर (आय − खर्च) जानना और संभालना। धनात्मक हो तो अधिशेष को काम दें। ऋणात्मक हो तो खर्च बड़े-से-छोटे लिखें और ऊपर के 2–3 पर पहले हमला करें — बड़े मद ₹10 नाश्ता छोड़ने से कहीं ज़्यादा असर।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Calculate this month's income − expenses.","इस महीने आय − खर्च निकालें।"),
           L("If positive, assign the surplus to a goal; if negative, list your 3 biggest expenses.","धनात्मक: अधिशेष लक्ष्य को; ऋणात्मक: 3 सबसे बड़े खर्च लिखें।"),
           L("Choose one big expense to reduce.","घटाने को एक बड़ा खर्च चुनें।")])
    ],
    quiz: [
      q(L("To improve negative cash flow fastest, focus first on:","ऋणात्मक नकदी-प्रवाह तेज़ी से सुधारने को पहले ध्यान दें:"),
        [L("Cutting the smallest ₹10 items","सबसे छोटे ₹10 मद"), L("Your 2–3 biggest expenses","2–3 सबसे बड़े खर्च"),
         L("Nothing","कुछ नहीं"), L("Borrowing more","और उधार")], 1,
        L("Trimming a few large expenses moves the needle far more than tiny ones.","कुछ बड़े खर्च घटाना छोटों से ज़्यादा असर।"))
    ]
  },
  "3.3": {
    blocks: [
      B.h("Audit your fixed costs once a year","साल में एक बार फिक्स्ड खर्च जाँचें"),
      B.p("Fixed costs feel 'unchangeable', so people never revisit them — that's exactly why they hide savings. Once a year, review every recurring charge: mobile/data plan, subscriptions, rent, insurance, any auto-payments. Cancel what you don't use, downgrade what you over-bought, and renegotiate what you can. A single fixed-cost cut keeps paying you back every month for a year.",
          "फिक्स्ड खर्च 'न बदलने योग्य' लगते हैं, इसलिए लोग दोबारा नहीं देखते — यहीं बचत छिपी है। साल में एक बार हर आवर्ती शुल्क देखें: मोबाइल/डेटा, सब्सक्रिप्शन, किराया, बीमा, ऑटो-भुगतान। बेकार रद्द करें, ज़्यादा खरीदा घटाएँ।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("List every recurring/fixed charge you pay.","हर आवर्ती/फिक्स्ड शुल्क लिखें।"),
           L("Cancel or downgrade at least one.","कम-से-कम एक रद्द/घटाएँ।"),
           L("Note the yearly amount you just saved.","बचाई सालाना राशि लिखें।")])
    ],
    quiz: [
      q(L("Reviewing your fixed costs once a year is powerful because:","साल में फिक्स्ड खर्च जाँचना ताक़तवर क्योंकि:"),
        [L("They can never change","वे कभी नहीं बदलते"), L("Cutting one keeps saving you money every month afterwards","एक घटाना हर महीने बचाता रहता है"),
         L("They are tiny","वे छोटे हैं"), L("It is required by law","कानूनन ज़रूरी")], 1,
        L("A fixed-cost cut compounds across every month of the year.","फिक्स्ड खर्च की कटौती हर महीने जुड़ती है।"))
    ]
  },
  "3.4": {
    blocks: [
      B.h("From tracking to categories to insight","ट्रैकिंग से श्रेणियों से अंतर्दृष्टि तक"),
      B.p("Tracking only helps if you turn the numbers into categories you can see. After a week, group spends into 5–6 buckets (food, transport, phone, fun, others) and find the % each takes. Most people get one genuine surprise — 'a third of my money went on eating out?!' That surprise is the insight that changes behaviour. Use our Vampire Expense tool to price your worst habit per year.",
          "ट्रैकिंग तभी मदद करे जब आँकड़ों को दिखने वाली श्रेणियों में बदलें। हफ़्ते बाद खर्च को 5–6 श्रेणियों में बाँटें और हर का % निकालें। ज़्यादातर को एक चौंकाने वाली बात मिलती है — वही व्यवहार बदलती है।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Group last week's spends into 5–6 categories.","पिछले हफ़्ते के खर्च 5–6 श्रेणियों में बाँटें।"),
           L("Find which category took the biggest share.","देखें कौन सी श्रेणी सबसे बड़ी।"),
           L("Run that habit through the Vampire Expense tool.","उस आदत को Vampire Expense टूल में डालें।")])
    ],
    quiz: [
      q(L("Tracking spending becomes useful mainly when you:","खर्च ट्रैकिंग तब उपयोगी जब आप:"),
        [L("Forget the numbers","आँकड़े भूल जाएँ"), L("Group spends into categories and see the percentages","खर्च को श्रेणियों में बाँट % देखें"),
         L("Only track income","सिर्फ़ आय ट्रैक"), L("Track for one day","एक दिन ट्रैक")], 1,
        L("Categories + percentages reveal the surprise that changes habits.","श्रेणियाँ + % वह चौंक दिखाती हैं जो आदत बदले।"))
    ]
  },
  "3.5": {
    blocks: [
      B.h("Build, then automate, your first real budget","अपना पहला असली बजट बनाएँ, फिर स्वचालित करें"),
      B.p("A budget on paper does nothing until it drives your accounts. After you build it: (1) move your savings amount out automatically on income day, (2) keep needs money where you pay bills from, (3) put 'wants' money somewhere visible so you can see it run down. The aim is a budget that mostly runs itself, so staying on track doesn't depend on remembering.",
          "काग़ज़ का बजट तब तक बेकार जब तक आपके खातों को न चलाए। बनाने के बाद: (1) बचत आय-दिन अपने-आप हटे, (2) ज़रूरत का पैसा बिल वाले खाते में, (3) 'चाहत' का पैसा दिखने वाली जगह। लक्ष्य: ख़ुद चलने वाला बजट।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Build a budget in Budget Builder and save it.","Budget Builder में बजट बनाकर सेव करें।"),
           L("Automate the savings transfer for income day.","बचत ट्रांसफ़र आय-दिन के लिए स्वचालित करें।"),
           L("Pick where each category's money will live.","हर श्रेणी का पैसा कहाँ रहेगा तय करें।")])
    ],
    quiz: [
      q(L("A budget only really works once you:","बजट तभी सच में चलता है जब आप:"),
        [L("Write it and forget it","लिखकर भूल जाएँ"), L("Let it drive your accounts (e.g. auto-save on income day)","उसे अपने खातों को चलाने दें"),
         L("Make it perfect on paper","काग़ज़ पर परफेक्ट बनाएँ"), L("Never check it","कभी न देखें")], 1,
        L("Automation turns a paper plan into real behaviour.","स्वचालन काग़ज़ी योजना को असली व्यवहार बनाता है।"))
    ]
  },
  "3.6": {
    blocks: [
      B.h("Set up defences against spending traps","खर्च के जालों के खिलाफ़ बचाव लगाएँ"),
      B.p("You can't out-willpower a system designed to make you spend — so build counter-systems. Unsubscribe from sale emails/notifications, don't save cards in apps, mute shopping influencers, and use a 'one-in-one-out' rule for clothes/gadgets. For 'limited-time' panic, remember the deal almost always returns — scarcity is usually fake.",
          "खर्च कराने वाली व्यवस्था को इच्छाशक्ति से नहीं हराया जा सकता — पलट-व्यवस्था बनाएँ। सेल ईमेल/नोटिफ़िकेशन बंद करें, ऐप में कार्ड सेव न करें, शॉपिंग इन्फ़्लुएंसर म्यूट करें। 'सीमित समय' की घबराहट — डील अक्सर लौटती है।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Turn off sale notifications from 2 shopping apps.","2 शॉपिंग ऐप के सेल नोटिफ़िकेशन बंद करें।"),
           L("Unsubscribe from one marketing email list.","एक मार्केटिंग ईमेल सूची से हटें।"),
           L("Adopt a 'wait for the next sale' rule for non-essentials.","गैर-ज़रूरी के लिए 'अगली सेल का इंतज़ार' नियम।")])
    ],
    quiz: [
      q(L("The best defence against engineered spending traps is to:","बनी-बनाई खर्च-व्यवस्था का सबसे अच्छा बचाव:"),
        [L("Rely on willpower alone","सिर्फ़ इच्छाशक्ति"), L("Build counter-systems (mute ads, remove saved cards, wait rules)","पलट-व्यवस्था बनाएँ"),
         L("Shop more to learn","सीखने को ज़्यादा खरीदें"), L("Ignore your budget","बजट अनदेखा करें")], 1,
        L("Beat a system with a system — reduce the triggers around you.","व्यवस्था को व्यवस्था से हराएँ — आसपास के ट्रिगर घटाएँ।"))
    ]
  },
  "3.7": {
    blocks: [
      B.h("A repeatable buy/skip decision rule","दोहराने योग्य खरीद/छोड़ निर्णय नियम"),
      B.p("Capable spenders use a quick checklist before bigger buys: Does it serve a need or a real priority? Will I still want it in a week? What's the cost-per-use (price ÷ likely uses)? What goal am I delaying? If it passes, buy it guilt-free — smart spending is about buying the RIGHT things well, not buying nothing. For durable items, paying more for something used 200 times can be cheaper per use than a cheap item used 10 times.",
          "सक्षम खर्चकर्ता बड़ी खरीद से पहले जल्दी चेकलिस्ट इस्तेमाल करते हैं: ज़रूरत/प्राथमिकता? हफ़्ते बाद भी चाहिए? प्रति-उपयोग लागत? कौन सा लक्ष्य टल रहा? पास हो तो बेझिझक खरीदें। टिकाऊ चीज़ों में ज़्यादा देना प्रति-उपयोग सस्ता हो सकता है।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Apply the checklist to your next ₹500+ purchase.","अगली ₹500+ खरीद पर चेकलिस्ट लगाएँ।"),
           L("Compare cost-per-use of a cheap vs durable option.","सस्ते बनाम टिकाऊ की प्रति-उपयोग लागत तुलना करें।"),
           L("Buy the better value — or skip both.","बेहतर मूल्य खरीदें — या दोनों छोड़ें।")])
    ],
    quiz: [
      q(L("Smart spending mainly means:","समझदार खर्च का मुख्य अर्थ:"),
        [L("Never spending on wants","चाहतों पर कभी खर्च नहीं"), L("Buying the right things well, aligned to your priorities","सही चीज़ें अच्छे से, प्राथमिकताओं के अनुसार"),
         L("Always buying the cheapest","हमेशा सबसे सस्ता"), L("Spending fast","तेज़ खर्च")], 1,
        L("It's intentional, value-aligned buying — not deprivation.","यह सोच-समझकर, मूल्य-अनुरूप खरीद है।"))
    ]
  },
  "3.8": {
    blocks: [
      B.h("Turn your budget into a living document","अपने बजट को जीवंत दस्तावेज़ बनाएँ"),
      B.p("A budget should change as your life does — a raise, a new expense, a finished goal. Each month, compare planned vs actual for two or three categories that matter most, shift money where it's genuinely needed, and roll any unspent 'wants' money into savings. Over a few months this loop — plan, live, review, adjust — is exactly what financial control feels like in practice.",
          "बजट को ज़िंदगी के साथ बदलना चाहिए — वृद्धि, नया खर्च, पूरा लक्ष्य। हर महीने 2–3 अहम श्रेणियों में योजना बनाम असल देखें, पैसा ज़रूरत के अनुसार खिसकाएँ, बचा 'चाहत' पैसा बचत में डालें। यह चक्र ही असल में वित्तीय नियंत्रण है।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Compare planned vs actual for your top 2 categories.","अपनी ऊपर की 2 श्रेणियों में योजना बनाम असल देखें।"),
           L("Adjust next month's amounts accordingly.","अगले महीने की राशि उसी अनुसार बदलें।"),
           L("Sweep any leftover 'wants' money into savings.","बचा 'चाहत' पैसा बचत में डालें।")])
    ],
    quiz: [
      q(L("What does ongoing financial control look like in practice?","असल में लगातार वित्तीय नियंत्रण कैसा दिखता है?"),
        [L("Writing one perfect budget once","एक बार परफेक्ट बजट लिखना"), L("A monthly loop of plan → live → review → adjust","मासिक चक्र: योजना → जिएँ → समीक्षा → बदलाव"),
         L("Never looking at money","पैसे को कभी न देखना"), L("Spending whatever's there","जो हो खर्च करना")], 1,
        L("Control is a repeating loop, not a one-time perfect plan.","नियंत्रण एक दोहराता चक्र है, एक बार की योजना नहीं।"))
    ]
  }
});

/* ===================== MODULE 4 — Savings, Interest & Emergency Funds ===================== */
Object.assign(DEEP2, {
  "4.1": {
    blocks: [
      B.h("Name what each rupee of savings is FOR","हर बचत-रुपये का मक़सद बताएँ"),
      B.p("Unlabelled savings get spent; labelled savings stick. Give your savings names — 'emergency', 'exam fees', 'phone' — even if they sit in the same account, by tracking the amounts separately. A goal with a name and a deadline is far harder to raid for a random want, because spending it now means breaking a promise to a specific future plan.",
          "बिना नाम की बचत खर्च हो जाती है; नाम वाली टिकती है। अपनी बचत को नाम दें — 'आपात', 'परीक्षा फीस', 'फ़ोन' — चाहे एक ही खाते में हों, राशि अलग ट्रैक करें। नाम और समयसीमा वाले लक्ष्य को तोड़ना मुश्किल होता है।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Give each chunk of your savings a name and goal.","अपनी बचत के हर हिस्से को नाम और लक्ष्य दें।"),
           L("Track the named amounts (a note or our Goal Tracker).","नाम वाली राशि ट्रैक करें (नोट/Goal Tracker)।"),
           L("Add the next ₹100 to a named goal, not a vague pile.","अगले ₹100 किसी नामित लक्ष्य में डालें।")])
    ],
    quiz: [
      q(L("Giving each part of your savings a name and goal mainly helps you:","बचत के हर हिस्से को नाम-लक्ष्य देना मदद करता है:"),
        [L("Earn more interest","ज़्यादा ब्याज"), L("Resist spending it on random wants","बेमतलब चाहतों पर खर्च रोकने"),
         L("Avoid banks","बैंक टालने"), L("Pay tax","टैक्स देने")], 1,
        L("A named, deadline'd goal is much harder to raid impulsively.","नाम-समयसीमा वाला लक्ष्य तोड़ना मुश्किल।"))
    ]
  },
  "4.2": {
    blocks: [
      B.h("Set the auto-transfer — the single best money move","ऑटो-ट्रांसफ़र लगाएँ — सबसे अच्छा कदम"),
      B.p("If you do only one thing from this whole module, do this: set up an automatic transfer to savings for the day your income arrives. Even ₹500. It quietly removes the monthly 'should I save this month?' debate, protects savings from impulse spending, and proves to yourself that you ARE a saver. Start small; raise it whenever income grows.",
          "इस पूरे मॉड्यूल से सिर्फ़ एक काम करें तो यह: आय-दिन बचत में ऑटो-ट्रांसफ़र लगाएँ। ₹500 भी। यह 'इस महीने बचाऊँ?' बहस हटाता है, आवेग से बचत बचाता है, और साबित करता है कि आप बचतकर्ता हैं।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Ask your bank/app to set a standing transfer to savings.","बैंक/ऐप से बचत में स्टैंडिंग ट्रांसफ़र लगवाएँ।"),
           L("Pick an amount you won't miss, even ₹500.","ऐसी राशि चुनें जो खटके नहीं, ₹500 भी।"),
           L("Schedule it for the day income lands.","आय आने के दिन शेड्यूल करें।")])
    ],
    quiz: [
      q(L("If you could make only ONE money change, the highest-impact one is usually to:","सिर्फ़ एक बदलाव कर सकें तो सबसे असरदार:"),
        [L("Read more news","ज़्यादा समाचार"), L("Automate a savings transfer on income day","आय-दिन बचत ऑटो-ट्रांसफ़र"),
         L("Buy a stock tip","शेयर टिप खरीदना"), L("Take a loan","ऋण लेना")], 1,
        L("Automating 'pay yourself first' is the highest-leverage single habit.","'पहले खुद को देना' स्वचालित करना सबसे असरदार आदत है।"))
    ]
  },
  "4.3": {
    blocks: [
      B.h("Use the right account for the right money","सही पैसे के लिए सही खाता"),
      B.p("A capable saver uses more than one home for money: a current/everyday account for spending, a SEPARATE savings account (ideally at a slight distance — different bank or no linked card) for the emergency fund so it's not one tap away, and longer-term money in an FD/RD/PPF. Separation is a feature, not a hassle — the small friction of moving money back is what protects it.",
          "सक्षम बचतकर्ता एक से ज़्यादा 'घर' इस्तेमाल करता है: रोज़ के खर्च का खाता, आपात फंड के लिए अलग बचत खाता (थोड़ी दूरी पर), और दीर्घकालिक पैसा FD/RD/PPF में। अलगाव सुविधा है, परेशानी नहीं।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Keep your emergency fund in a separate account.","आपात फंड अलग खाते में रखें।"),
           L("Avoid linking a debit card to that account.","उस खाते से डेबिट कार्ड न जोड़ें।"),
           L("Move long-term money toward an FD/RD/PPF.","दीर्घकालिक पैसा FD/RD/PPF की ओर ले जाएँ।")])
    ],
    quiz: [
      q(L("Keeping your emergency fund slightly 'out of easy reach' is:","आपात फंड को थोड़ा 'सुलभ नहीं' रखना है:"),
        [L("A mistake","ग़लती"), L("A useful feature — friction stops you spending it casually","उपयोगी — रुकावट लापरवाह खर्च रोके"),
         L("Illegal","अवैध"), L("Pointless","बेकार")], 1,
        L("A little friction protects the fund from impulse withdrawals.","थोड़ी रुकावट फंड को आवेगी निकासी से बचाती है।"))
    ]
  },
  "4.4": {
    blocks: [
      B.h("Read any interest rate before you say yes","हाँ कहने से पहले कोई भी ब्याज दर पढ़ें"),
      B.p("Interest is the hinge between saving and borrowing, so learn to read it both ways. When SAVING, a higher rate (and more frequent compounding) is good. When BORROWING, that same higher rate is the enemy. Always check whether a rate is per year or per month — '3%' per month is ~36–43% a year. The same number can be a friend or a trap depending on direction.",
          "ब्याज बचत और उधार के बीच कब्ज़ा है, इसलिए दोनों तरफ़ पढ़ना सीखें। बचत में ऊँची दर अच्छी; उधार में वही दुश्मन। हमेशा जाँचें दर सालाना है या मासिक — '3%' मासिक ~36–43% सालाना। एक ही संख्या दोस्त या जाल।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Find the interest rate on your savings account.","अपने बचत खाते की ब्याज दर खोजें।"),
           L("For any loan/EMI offer, confirm if the rate is per year or month.","किसी ऋण/EMI की दर सालाना या मासिक पुष्टि करें।"),
           L("Compute simple interest on one example to practise.","अभ्यास को एक उदाहरण पर साधारण ब्याज निकालें।")])
    ],
    quiz: [
      q(L("A lender quotes '3% interest' — the crucial thing to check is:","ऋणदाता '3% ब्याज' कहे — ज़रूरी जाँच:"),
        [L("The font size","फ़ॉन्ट आकार"), L("Whether it's per month or per year","मासिक है या सालाना"),
         L("The colour","रंग"), L("Nothing","कुछ नहीं")], 1,
        L("3%/month is ~36–43%/year — direction and period change everything.","3%/माह ~36–43%/साल — अवधि सब बदल देती है।"))
    ]
  },
  "4.5": {
    blocks: [
      B.h("Start early — time is the ingredient you can't buy","जल्दी शुरू करें — समय ख़रीदा नहीं जा सकता"),
      B.p("Compounding rewards time more than amount, so the most valuable thing you have as a young person is years. Starting a small monthly saving/investment at 19 instead of 29 can end up worth dramatically more, purely because it compounds for an extra decade. You can't add those years back later, so the practical takeaway is simple: start now, even tiny.",
          "चक्रवृद्धि राशि से ज़्यादा समय को इनाम देती है, इसलिए युवा होने पर सबसे क़ीमती चीज़ साल हैं। 29 की जगह 19 में छोटी मासिक बचत/निवेश शुरू करना नाटकीय रूप से ज़्यादा हो सकता है। वे साल बाद में नहीं जोड़ सकते — इसलिए अभी शुरू करें।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Try the Compound idea in our Savings Calculator/Inflation tool.","Savings/Inflation टूल में चक्रवृद्धि विचार आज़माएँ।"),
           L("Start ANY recurring saving now, however small.","कोई भी आवर्ती बचत अभी शुरू करें, चाहे छोटी।"),
           L("Commit to increasing it a little each year.","हर साल थोड़ा बढ़ाने का संकल्प लें।")])
    ],
    quiz: [
      q(L("The biggest reason to start saving/investing young is that:","जवानी में बचत/निवेश शुरू करने का सबसे बड़ा कारण:"),
        [L("Young people earn most","युवा सबसे ज़्यादा कमाते हैं"), L("Extra years of compounding can't be added back later","चक्रवृद्धि के अतिरिक्त साल बाद में नहीं जोड़ सकते"),
         L("It's required","ज़रूरी है"), L("It avoids tax forever","हमेशा टैक्स बचाता")], 1,
        L("Time is the one ingredient you can't buy back — start now.","समय वह है जो ख़रीदा नहीं जा सकता — अभी शुरू करें।"))
    ]
  },
  "4.6": {
    blocks: [
      B.h("Match each goal to the right savings home","हर लक्ष्य को सही बचत-घर से मिलाएँ"),
      B.p("A simple rule of thumb by timeline: money needed within ~1 year → savings account / liquid; 1–3 years → RD or short FD; 3+ years and you can accept some ups and downs → consider a SIP into a mutual fund. Matching the home to the timeline means short-term money stays safe and long-term money is allowed to grow.",
          "समयसीमा के अनुसार सरल नियम: ~1 साल में चाहिए → बचत खाता/तरल; 1–3 साल → RD या छोटी FD; 3+ साल और उतार-चढ़ाव स्वीकार्य → म्यूचुअल फंड SIP। घर को समयसीमा से मिलाना अल्पकालिक को सुरक्षित और दीर्घकालिक को बढ़ने देता है।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("List your goals with their timelines.","अपने लक्ष्य समयसीमा सहित लिखें।"),
           L("Assign each a savings home using the rule of thumb.","हर को नियम से एक बचत-घर दें।"),
           L("Open or plan the right product for your nearest goal.","सबसे नज़दीकी लक्ष्य के लिए सही उत्पाद खोलें/योजना बनाएँ।")])
    ],
    quiz: [
      q(L("Money you'll need in about 1 year is best kept:","~1 साल में चाहिए पैसा सबसे अच्छा कहाँ:"),
        [L("In volatile stocks","अस्थिर शेयरों में"), L("Safe and liquid (savings account / short term)","सुरक्षित व तरल"),
         L("Locked for 15 years","15 साल लॉक"), L("As cash at home","घर में नक़दी")], 1,
        L("Short-horizon money must stay safe and accessible.","अल्प-अवधि पैसा सुरक्षित-सुलभ रहे।"))
    ]
  },
  "4.7": {
    blocks: [
      B.h("Build your emergency fund on a ladder","आपात फंड सीढ़ी पर बनाएँ"),
      B.p("Make the emergency fund un-scary by climbing rungs: ₹1,000 (a small repair or doctor visit) → ₹5,000 (a bigger surprise) → one month of your 'survival number' → eventually 2–3 months. Keep it separate, and write down what counts as a real emergency (illness, essential repair, job loss) versus what doesn't (a sale, a trip), so you only break it for the real thing.",
          "आपात फंड को सीढ़ी से डर-रहित बनाएँ: ₹1,000 → ₹5,000 → 'जीवन-यापन आँकड़े' का एक महीना → अंततः 2–3 महीने। अलग रखें, और लिखें असली आपात क्या है (बीमारी, ज़रूरी मरम्मत, नौकरी जाना) बनाम क्या नहीं।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Set your first rung (e.g. ₹1,000) and a monthly amount.","पहला चरण (जैसे ₹1,000) और मासिक राशि तय करें।"),
           L("Plan it in our Emergency Fund Planner.","Emergency Fund Planner में योजना बनाएँ।"),
           L("Write your personal 'what counts as an emergency' list.","अपनी 'क्या आपात है' सूची लिखें।")])
    ],
    quiz: [
      q(L("Defining in advance what counts as a 'real emergency' helps you:","पहले से 'असली आपात' तय करना मदद करता है:"),
        [L("Spend the fund faster","फंड तेज़ी से खर्च"), L("Only break the fund for genuine emergencies","सिर्फ़ असली आपात में फंड तोड़ना"),
         L("Avoid saving","बचत टालना"), L("Earn interest","ब्याज कमाना")], 1,
        L("A clear rule stops you raiding the fund for non-emergencies.","साफ़ नियम गैर-आपात में फंड तोड़ने से रोके।"))
    ]
  },
  "4.8": {
    blocks: [
      B.h("Wire saving into your routine for life","बचत को जीवन की दिनचर्या में जोड़ें"),
      B.p("Lasting saving is a system, not a mood. Anchor it to an event that always happens (income day, every Sunday), keep the action small enough to never skip, make it automatic, and reward yourself by watching a tracker fill up. Done for a few months, saving stops feeling like effort and starts feeling like who you are — and that identity is what keeps you financially steady for decades.",
          "टिकाऊ बचत मूड नहीं, सिस्टम है। हमेशा होने वाली घटना से बाँधें (आय-दिन, हर रविवार), क्रिया छोटी रखें, स्वचालित करें, ट्रैकर भरते देख इनाम पाएँ। कुछ महीनों बाद बचत मेहनत नहीं, आपकी पहचान बन जाती है।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Anchor saving to a fixed weekly/monthly cue.","बचत को तय साप्ताहिक/मासिक संकेत से बाँधें।"),
           L("Make the amount automatic and small.","राशि स्वचालित और छोटी रखें।"),
           L("Track it visibly and celebrate each milestone.","दिखाकर ट्रैक करें और हर पड़ाव मनाएँ।")])
    ],
    quiz: [
      q(L("The most durable way to keep saving for years is to:","सालों बचत बनाए रखने का सबसे टिकाऊ तरीका:"),
        [L("Wait to feel motivated each time","हर बार प्रेरणा का इंतज़ार"), L("Anchor a small automatic save to a regular cue","नियमित संकेत से छोटी ऑटो-बचत बाँधना"),
         L("Save a huge amount once","एक बार भारी बचत"), L("Keep it secret from yourself","ख़ुद से छुपाना")], 1,
        L("A cue-anchored, automatic habit outlasts fluctuating motivation.","संकेत से बँधी ऑटो-आदत बदलते उत्साह से टिकती है।"))
    ]
  }
});

/* ===================== MODULE 5 — Banking Basics & Digital Safety ===================== */
Object.assign(DEEP2, {
  "5.1": {
    blocks: [
      B.h("Get banked, then use the bank fully","बैंक से जुड़ें, फिर पूरा उपयोग करें"),
      B.p("Being 'banked' is step one; using the bank's tools is what builds capability. Beyond storing money, your bank gives you: free digital payments (UPI/NEFT), automatic transfers (to save without thinking), statements (a record that helps you get loans later), and a safe place that earns interest. Treat your bank as a financial toolkit, not just a locker.",
          "'बैंक से जुड़ना' पहला कदम; उपकरण इस्तेमाल करना सक्षमता बनाता है। पैसा रखने के अलावा बैंक देता है: मुफ़्त डिजिटल भुगतान, ऑटो-ट्रांसफ़र, स्टेटमेंट (भविष्य के ऋण में मदद), और ब्याज वाली सुरक्षित जगह।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Make sure your account has working UPI/net-banking.","सुनिश्चित करें खाते में UPI/नेट-बैंकिंग चले।"),
           L("Download your last bank statement and read it.","पिछला बैंक स्टेटमेंट पढ़ें।"),
           L("Set up one automatic transfer (even ₹100) to savings.","एक ऑटो-ट्रांसफ़र (₹100 भी) बचत में लगाएँ।")])
    ],
    quiz: [
      q(L("Beyond storing cash, a key benefit of using your bank fully is:","नक़दी रखने के अलावा बैंक के पूरे उपयोग का मुख्य लाभ:"),
        [L("Free shopping","मुफ़्त खरीदारी"), L("A statement record that helps you qualify for loans later","स्टेटमेंट रिकॉर्ड जो भविष्य के ऋण में मदद"),
         L("Guaranteed riches","गारंटीड दौलत"), L("No need to save","बचत की ज़रूरत नहीं")], 1,
        L("A clean banking record helps lenders trust you when you need credit.","साफ़ बैंकिंग रिकॉर्ड ऋणदाताओं का भरोसा बनाता है।"))
    ]
  },
  "5.2": {
    blocks: [
      B.h("Open the right account and avoid silent fees","सही खाता खोलें और चुपके शुल्क टालें"),
      B.p("For personal use, open a basic savings account — ideally zero-balance (BSBDA/Jan Dhan) so you never get penalised for a low balance. Then dodge the 'silent fees' that drain accounts: avoid SMS-alert charges you don't need, debit-card annual fees you won't use, and minimum-balance penalties. Ask the bank to list ALL charges before opening.",
          "व्यक्तिगत उपयोग के लिए बेसिक बचत खाता खोलें — आदर्श रूप से ज़ीरो-बैलेंस (BSBDA/जन धन)। फिर 'चुपके शुल्क' टालें: बेकार SMS शुल्क, अनुपयोगी कार्ड शुल्क, न्यूनतम-बैलेंस जुर्माना। खोलने से पहले सभी शुल्क पूछें।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Check whether your account has a minimum-balance rule.","जाँचें खाते में न्यूनतम-बैलेंस नियम है या नहीं।"),
           L("Ask your bank for a full list of charges.","बैंक से सभी शुल्कों की सूची माँगें।"),
           L("Cancel any charge/feature you don't actually use.","कोई बेकार शुल्क/सुविधा रद्द करें।")])
    ],
    quiz: [
      q(L("A 'silent fee' that quietly drains low-income accounts is often the:","कम-आय खातों से चुपके पैसा निकालने वाला शुल्क अक्सर:"),
        [L("Interest you earn","कमाया ब्याज"), L("Minimum-balance penalty","न्यूनतम-बैलेंस जुर्माना"),
         L("Your own deposit","आपकी जमा"), L("UPI receipt","UPI रसीद")], 1,
        L("Minimum-balance penalties hit small savers hardest — a zero-balance account avoids them.","न्यूनतम-बैलेंस जुर्माना छोटे बचतकर्ताओं को सबसे ज़्यादा चुभता है।"))
    ]
  },
  "5.3": {
    blocks: [
      B.h("ATM/card safety as a fixed routine","ATM/कार्ड सुरक्षा एक तय दिनचर्या के रूप में"),
      B.p("Make safety automatic so you never have to think in the moment: always shield the keypad, never accept help from strangers, check the slot, take your card and receipt, and turn ON SMS/app alerts so you see every transaction instantly. Set a sensible daily withdrawal/spending limit in your app — if your card is ever misused, the limit caps the damage.",
          "सुरक्षा को स्वचालित बनाएँ: हमेशा कीपैड ढकें, अजनबी की मदद न लें, स्लॉट जाँचें, कार्ड-रसीद लें, और SMS/ऐप अलर्ट चालू रखें। ऐप में उचित दैनिक सीमा लगाएँ — कार्ड दुरुपयोग हो तो सीमा नुक़सान रोके।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Turn on instant transaction alerts (SMS/app).","तुरंत लेन-देन अलर्ट चालू करें।"),
           L("Set a daily card limit you're comfortable with.","आरामदायक दैनिक कार्ड सीमा लगाएँ।"),
           L("Practise the shield-the-keypad habit next withdrawal.","अगली निकासी पर कीपैड ढकने की आदत डालें।")])
    ],
    quiz: [
      q(L("Setting a daily card transaction limit helps because it:","दैनिक कार्ड सीमा लगाना मदद करता है क्योंकि:"),
        [L("Earns interest","ब्याज देता है"), L("Caps how much can be lost if your card is misused","कार्ड दुरुपयोग पर नुक़सान सीमित करता है"),
         L("Makes you rich","अमीर बनाता है"), L("Removes the PIN","PIN हटाता है")], 1,
        L("A limit means even a misused card can't drain everything at once.","सीमा से दुरुपयोग कार्ड सब एक बार में नहीं निकाल सकता।"))
    ]
  },
  "5.4": {
    blocks: [
      B.h("Make the 'PIN = send' rule a reflex","'PIN = भेजना' नियम को आदत बनाएँ"),
      B.p("The single habit that prevents most UPI fraud: you ONLY enter your PIN to SEND money — never to receive, claim, verify or refund. Build supporting reflexes too: read the receiver's name and amount before confirming, ignore unknown 'collect/request money' pings, and never scan a QR a stranger gives you 'to get paid'. If a transaction asks for your PIN, money is going OUT.",
          "ज़्यादातर UPI धोखाधड़ी रोकने वाली एक आदत: PIN सिर्फ़ पैसा भेजने के लिए — पाने/दावा/सत्यापन/रिफंड के लिए कभी नहीं। पुष्टि से पहले नाम-राशि पढ़ें, अनजान 'रिक्वेस्ट' अनदेखा करें, अजनबी का QR 'पैसा पाने' को स्कैन न करें।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Say the rule aloud: 'PIN only to SEND.'","नियम बोलें: 'PIN सिर्फ़ भेजने को।'"),
           L("On your next payment, verify name + amount first.","अगली बार नाम + राशि पहले जाँचें।"),
           L("Decline the next unknown 'collect request'.","अगली अनजान 'कलेक्ट रिक्वेस्ट' अस्वीकारें।")])
    ],
    quiz: [
      q(L("Any message telling you to 'enter your UPI PIN to RECEIVE money' is:","'पैसा पाने के लिए UPI PIN डालें' कहने वाला कोई भी संदेश:"),
        [L("Normal","सामान्य"), L("A scam — a PIN only ever sends money out","ठगी — PIN सिर्फ़ पैसा भेजता है"),
         L("A bank rule","बैंक नियम"), L("Required for refunds","रिफंड को ज़रूरी")], 1,
        L("Receiving never needs a PIN; the request is designed to make you pay.","पाने को PIN नहीं चाहिए; यह आपसे भुगतान कराने की चाल है।"))
    ]
  },
  "5.5": {
    blocks: [
      B.h("Lock down your accounts in 15 minutes","15 मिनट में अपने खाते सुरक्षित करें"),
      B.p("A short security setup protects you for years: use a long, unique password for banking (different from everything else), turn on two-factor/OTP login, enable instant alerts, and never log in via links in messages — open the official app or type the address yourself. Avoid banking on public Wi-Fi. These few settings stop the vast majority of account takeovers.",
          "छोटा सुरक्षा-सेटअप सालों बचाता है: बैंकिंग के लिए लंबा, अनूठा पासवर्ड; दो-कारक/OTP चालू; तुरंत अलर्ट; और संदेश के लिंक से कभी लॉगिन नहीं — आधिकारिक ऐप/खुद टाइप करें। सार्वजनिक Wi-Fi पर बैंकिंग न करें।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Change your banking password to a long, unique one.","बैंकिंग पासवर्ड लंबा, अनूठा बनाएँ।"),
           L("Turn on two-factor / OTP login.","दो-कारक/OTP लॉगिन चालू करें।"),
           L("Bookmark the official app/site; never use sent links.","आधिकारिक ऐप/साइट बुकमार्क करें; भेजे लिंक न इस्तेमाल करें।")])
    ],
    quiz: [
      q(L("The safest way to log in to your bank is to:","बैंक लॉगिन का सबसे सुरक्षित तरीका:"),
        [L("Click the link in an SMS","SMS के लिंक पर क्लिक"), L("Open the official app or type the address yourself","आधिकारिक ऐप/खुद पता टाइप"),
         L("Use public Wi-Fi","सार्वजनिक Wi-Fi"), L("Ask a stranger","अजनबी से पूछना")], 1,
        L("Never trust links in messages — reach your bank through official channels.","संदेश के लिंक पर भरोसा न करें।"))
    ]
  },
  "5.6": {
    blocks: [
      B.h("Run the 3-step scam test on every alarming message","हर डरावने संदेश पर 3-चरण जाँच"),
      B.p("Turn scam-spotting into a habit: when a message alarms or excites you, check (1) the HOOK — is it using fear or greed?, (2) the PRESSURE — is there an artificial deadline?, (3) the ASK — does it want a secret, a fee or a click? If you see hook + pressure + ask, it's a scam, full stop. Then verify through an official channel you found yourself, never the one in the message.",
          "ठगी पहचानना आदत बनाएँ: जब संदेश डराए/उत्साहित करे, जाँचें (1) हुक — डर/लालच?, (2) दबाव — बनावटी समयसीमा?, (3) माँग — राज़/फ़ीस/क्लिक? तीनों दिखें तो ठगी। फिर ख़ुद खोजे आधिकारिक माध्यम से जाँचें।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Try the Scam-Spotter tool on a message you've received.","मिले संदेश पर Scam-Spotter आज़माएँ।"),
           L("Memorise: hook + pressure + ask = scam.","याद करें: हुक + दबाव + माँग = ठगी।"),
           L("Save your bank's official number from your card/app.","बैंक का आधिकारिक नंबर कार्ड/ऐप से सेव करें।")])
    ],
    quiz: [
      q(L("After spotting a likely scam message, you should verify by:","संभावित ठगी पहचानने के बाद जाँचें:"),
        [L("Calling the number in the message","संदेश के नंबर पर कॉल"), L("Using an official channel you found yourself","ख़ुद खोजे आधिकारिक माध्यम से"),
         L("Replying with your OTP","OTP से जवाब"), L("Clicking the link","लिंक क्लिक")], 1,
        L("Always verify independently — the contact in the message may be the scammer.","हमेशा स्वतंत्र जाँचें — संदेश का संपर्क ठग हो सकता है।"))
    ]
  },
  "5.7": {
    blocks: [
      B.h("Have a 'fraud first hour' plan ready","'धोखाधड़ी पहला घंटा' योजना तैयार रखें"),
      B.p("Decide your response NOW, so panic doesn't cost you later. If you're defrauded: (1) call your bank immediately to block the card/account and report, (2) change passwords and your UPI PIN, (3) report to 1930 / cybercrime.gov.in fast — quick reports can freeze or reverse transfers. Save 1930 and your bank's number in your phone today, before you ever need them.",
          "अभी अपनी प्रतिक्रिया तय करें ताकि घबराहट बाद में महँगी न पड़े। ठगे जाएँ तो: (1) तुरंत बैंक को कॉल कर कार्ड/खाता ब्लॉक कराएँ, (2) पासवर्ड व UPI PIN बदलें, (3) 1930/cybercrime.gov.in पर जल्दी रिपोर्ट। आज ही 1930 और बैंक नंबर सेव करें।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Save 1930 and your bank's helpline in your contacts.","1930 और बैंक हेल्पलाइन सेव करें।"),
           L("Write your 3-step fraud response somewhere you'll find it.","अपनी 3-चरण प्रतिक्रिया कहीं लिखें।"),
           L("Tell one family member the plan too.","एक परिवार सदस्य को भी बताएँ।")])
    ],
    quiz: [
      q(L("The first thing to do if money is fraudulently taken is to:","धोखे से पैसा निकले तो पहला काम:"),
        [L("Wait and hope","इंतज़ार और उम्मीद"), L("Immediately call your bank to block and report, then 1930","तुरंत बैंक को कॉल कर ब्लॉक-रिपोर्ट, फिर 1930"),
         L("Tell no one","किसी को न बताना"), L("Pay the scammer more","ठग को और पैसा")], 1,
        L("Speed limits the loss — block, report to the bank, then 1930.","गति नुक़सान सीमित करती है।"))
    ]
  },
  "5.8": {
    blocks: [
      B.h("Inspect sender, ask and link — every time","हर बार: प्रेषक, माँग और लिंक जाँचें"),
      B.p("Make this a quick reflex on any money-related message: WHO (real banks use registered sender IDs, not personal mobile numbers or random WhatsApp), the ASK (a genuine alert just informs you — it doesn't demand a secret or a payment), and the LINK (official Indian government/bank sites, odd or misspelt addresses are fakes). Three glances, and most scams reveal themselves.",
          "किसी भी पैसे-संदेश पर त्वरित आदत: कौन (असली बैंक पंजीकृत सेंडर ID, निजी मोबाइल/रैंडम WhatsApp नहीं), माँग (असली अलर्ट सिर्फ़ सूचित करता है), लिंक (अजीब/ग़लत पते नक़ली)। तीन नज़रें, और ज़्यादातर ठगी उजागर।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Check the sender ID on your next bank SMS.","अगले बैंक SMS पर सेंडर ID जाँचें।"),
           L("Note: real alerts inform; they don't demand secrets.","नोट: असली अलर्ट सूचित करते हैं, राज़ नहीं माँगते।"),
           L("Teach this 3-check habit to a family member.","यह 3-जाँच आदत एक परिवार सदस्य को सिखाएँ।")])
    ],
    quiz: [
      q(L("A genuine bank alert message will usually:","असली बैंक अलर्ट आम तौर पर:"),
        [L("Demand your OTP","OTP माँगेगा"), L("Simply inform you, without asking for secrets or payment","सिर्फ़ सूचित करेगा, राज़/भुगतान नहीं माँगेगा"),
         L("Threaten you","धमकाएगा"), L("Come from a personal number","निजी नंबर से आएगा")], 1,
        L("Real alerts inform; demands for secrets/payments signal a scam.","असली अलर्ट सूचित करते हैं; माँग ठगी का संकेत।"))
    ]
  },
  "5.9": {
    blocks: [
      B.h("Choose and use banking services like a pro","बैंकिंग सेवाएँ समझदारी से चुनें और चलाएँ"),
      B.p("Capability is ongoing, not one decision. Pick an account with low/zero fees and a reliable free app, then run healthy habits: check your balance and statement regularly, keep alerts on, review for any charge you don't recognise, and keep one account purely for savings. Reviewing your statement each month is how you catch errors, fraud and your own leaks early.",
          "सक्षमता एक निर्णय नहीं, निरंतर है। कम/शून्य शुल्क और भरोसेमंद मुफ़्त ऐप वाला खाता चुनें, फिर स्वस्थ आदतें: बैलेंस-स्टेटमेंट नियमित देखें, अलर्ट चालू रखें, अनजान शुल्क जाँचें, एक खाता सिर्फ़ बचत के लिए।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Read this month's statement line by line.","इस महीने का स्टेटमेंट पंक्ति-दर-पंक्ति पढ़ें।"),
           L("Flag any charge or transaction you don't recognise.","कोई अनजान शुल्क/लेन-देन चिह्नित करें।"),
           L("Keep one account purely for savings.","एक खाता सिर्फ़ बचत के लिए रखें।")])
    ],
    quiz: [
      q(L("Reading your bank statement every month mainly helps you catch:","हर महीने स्टेटमेंट पढ़ना मुख्यतः पकड़ता है:"),
        [L("Nothing useful","कुछ नहीं"), L("Errors, fraud and your own spending leaks early","ग़लती, धोखाधड़ी और अपने रिसाव जल्दी"),
         L("More ads","ज़्यादा विज्ञापन"), L("Higher interest","ज़्यादा ब्याज")], 1,
        L("A monthly statement review catches problems while they're small.","मासिक समीक्षा समस्याएँ छोटी रहते पकड़ती है।"))
    ]
  }
});

/* ===================== MODULE 6 — Debt, Borrowing & Credit ===================== */
Object.assign(DEEP2, {
  "6.1": {
    blocks: [
      B.h("Borrow only for things that outlast the loan","सिर्फ़ ऐसी चीज़ों के लिए उधार जो ऋण से ज़्यादा टिकें"),
      B.p("Before any loan, picture finishing the repayments and ask: will the thing I bought still be giving me value then? A skill, a tool that earns, or a home usually will — borrowing can be worth it. A party, a gadget you'll have replaced, or a holiday won't — you'd be paying interest on a memory. This single test separates wealth-building debt from wealth-draining debt.",
          "किसी भी ऋण से पहले चुकौती पूरी होने की कल्पना करें और पूछें: तब भी ख़रीदी चीज़ मूल्य देगी? कौशल, कमाऊ औज़ार, घर — हाँ। पार्टी, बदला गैजेट, छुट्टी — नहीं। यही जाँच संपत्ति-बढ़ाने और संपत्ति-घटाने वाले कर्ज़ को अलग करती है।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("For any borrowing you're considering, apply the 'outlasts the loan?' test.","किसी विचाराधीन उधार पर 'ऋण से ज़्यादा टिकेगा?' जाँच लगाएँ।"),
           L("Write the total you'd repay, not just the EMI.","कुल चुकौती लिखें, सिर्फ़ EMI नहीं।"),
           L("If it fails the test, plan to save for it instead.","जाँच में फेल हो तो बचत की योजना बनाएँ।")])
    ],
    quiz: [
      q(L("Borrowing is most likely worthwhile when the thing bought:","उधार सबसे अधिक तब सही जब ख़रीदी चीज़:"),
        [L("Disappears quickly","जल्दी ख़त्म हो"), L("Still creates value after the loan is repaid","ऋण चुकने के बाद भी मूल्य दे"),
         L("Impresses friends","दोस्तों को प्रभावित करे"), L("Has a low EMI","कम EMI हो")], 1,
        L("Good debt buys lasting value; bad debt charges interest on something already gone.","अच्छा कर्ज़ टिकाऊ मूल्य खरीदता है।"))
    ]
  },
  "6.2": {
    blocks: [
      B.h("Always compare loans on total cost","ऋणों की तुलना हमेशा कुल लागत पर"),
      B.p("Lenders compete on monthly EMI because a small monthly number hides a big total. To compare two loans fairly, work out the TOTAL you'd repay on each (EMI × number of months) and the total interest. A longer loan with a comfy EMI can cost thousands more overall. Pick the shortest term whose EMI you can safely afford — even if your income dips.",
          "ऋणदाता मासिक EMI पर मुक़ाबला करते हैं क्योंकि छोटी मासिक संख्या बड़ा कुल छिपाती है। निष्पक्ष तुलना को हर पर कुल चुकौती (EMI × महीने) और कुल ब्याज निकालें। आरामदायक EMI वाला लंबा ऋण कुल हज़ारों ज़्यादा।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("For any loan, calculate EMI × months = total repaid.","किसी ऋण पर EMI × महीने = कुल निकालें।"),
           L("Compare total interest across two term options.","दो अवधि विकल्पों का कुल ब्याज तुलना करें।"),
           L("Use our Debt-Cost Visualiser to see it clearly.","Debt-Cost Visualiser से साफ़ देखें।")])
    ],
    quiz: [
      q(L("To compare two loans fairly, the key figure is:","दो ऋणों की निष्पक्ष तुलना का मुख्य आँकड़ा:"),
        [L("The monthly EMI alone","सिर्फ़ मासिक EMI"), L("The total amount repaid (and total interest)","कुल चुकौती (और कुल ब्याज)"),
         L("The lender's name","ऋणदाता का नाम"), L("The advert","विज्ञापन")], 1,
        L("Total repayment exposes the cheaper loan; EMI alone can mislead.","कुल चुकौती सस्ता ऋण दिखाती है।"))
    ]
  },
  "6.3": {
    blocks: [
      B.h("Shop for the lowest rate from a real lender","असली ऋणदाता से सबसे कम दर खोजें"),
      B.p("The interest rate is the price of a loan, so shop it like any price. Prefer banks and verified NBFCs over informal moneylenders and shady instant-loan apps that charge punishing rates. A few percentage points lower, on a multi-year loan, saves real money. And remember: the cheapest loan of all is the one you avoid by saving first.",
          "ब्याज दर ऋण की कीमत है, इसलिए किसी भी कीमत की तरह खोजें। अनौपचारिक साहूकार और संदिग्ध इंस्टैंट-लोन ऐप के बजाय बैंक व सत्यापित NBFC चुनें। कुछ प्रतिशत कम, बहु-वर्षीय ऋण पर, असली बचत। सबसे सस्ता ऋण वह जो बचत से टल जाए।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("If borrowing, get rates from at least two legitimate lenders.","उधार लें तो कम-से-कम दो वैध ऋणदाताओं की दर लें।"),
           L("Reject any 10%/month 'instant' app outright.","किसी 10%/माह 'इंस्टैंट' ऐप को सीधे अस्वीकारें।"),
           L("Ask whether saving first could avoid the loan.","पूछें क्या पहले बचत से ऋण टल सकता है।")])
    ],
    quiz: [
      q(L("When you must borrow, the interest rate should be treated as:","उधार लेना पड़े तो ब्याज दर को मानें:"),
        [L("Fixed by fate","भाग्य से तय"), L("A price to shop — compare lenders for the lowest","खोजने योग्य कीमत — सबसे कम के लिए तुलना"),
         L("Unimportant","महत्वहीन"), L("Always the same everywhere","हर जगह एक जैसी")], 1,
        L("Rates vary by lender; comparing them saves real money over years.","दरें भिन्न होती हैं; तुलना सालों में बचाती है।"))
    ]
  },
  "6.4": {
    blocks: [
      B.h("Keep total EMIs well under your income","कुल EMI आय से काफ़ी कम रखें"),
      B.p("A practical safety rule: all your loan EMIs together should stay comfortably below your income — many lenders won't lend if EMIs exceed roughly 40–50% of income, and you should aim lower. Before taking a loan, add up ALL existing EMIs plus the new one, and stress-test it: could you still pay if your income dropped 20% next month? If not, choose a smaller loan or a shorter want-list.",
          "व्यावहारिक सुरक्षा नियम: आपकी सारी EMI मिलाकर आय से काफ़ी कम रहें — कई ऋणदाता ~40–50% से ऊपर नहीं देते, और आपको कम रखना चाहिए। ऋण से पहले सारी मौजूदा + नई EMI जोड़ें, और परखें: 20% आय गिरे तब भी चुका सकेंगे?"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Add up all your current EMIs as a % of income.","सारी मौजूदा EMI को आय के % में जोड़ें।"),
           L("Stress-test a new EMI against a 20% income drop.","नई EMI को 20% आय-गिरावट पर परखें।"),
           L("Prefer the shortest term you can comfortably afford.","सबसे छोटी आरामदायक अवधि चुनें।")])
    ],
    quiz: [
      q(L("Before taking a new loan, a smart 'stress test' is to check whether you could still pay if:","नई EMI से पहले समझदार 'परख':"),
        [L("Prices fell","कीमतें गिरें"), L("Your income dropped, say, 20% next month","अगले महीने आय ~20% गिरे"),
         L("You won a prize","इनाम जीतें"), L("Nothing changed","कुछ न बदले")], 1,
        L("If a 20% income dip would break you, the loan/EMI is too big.","20% गिरावट तोड़ दे तो ऋण/EMI बहुत बड़ी।"))
    ]
  },
  "6.5": {
    blocks: [
      B.h("Build a strong credit score on purpose","सोच-समझकर मज़बूत क्रेडिट स्कोर बनाएँ"),
      B.p("A good credit score (CIBIL ~750+) unlocks cheaper loans for years, and you build it deliberately: pay every bill and EMI on time (the #1 factor), keep credit-card use well below the limit, don't apply for many loans at once, and keep older accounts open. You don't need to be rich — you need to be reliably on time. You can check your CIBIL score for free once a year.",
          "अच्छा क्रेडिट स्कोर (CIBIL ~750+) सालों सस्ते ऋण खोलता है, और इसे सोच-समझकर बनाएँ: हर बिल-EMI समय पर (#1 कारक), कार्ड उपयोग सीमा से काफ़ी कम, एक साथ कई ऋण न लें, पुराने खाते खुले रखें। अमीर नहीं, समय पर भरोसेमंद होना ज़रूरी।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Set reminders/auto-pay so no bill or EMI is ever late.","रिमाइंडर/ऑटो-पे लगाएँ ताकि कोई बिल/EMI देर न हो।"),
           L("Keep any credit-card spend well under its limit.","कार्ड खर्च सीमा से काफ़ी कम रखें।"),
           L("Check your free annual credit report once.","साल में एक बार मुफ़्त क्रेडिट रिपोर्ट देखें।")])
    ],
    quiz: [
      q(L("The single biggest factor in your credit score is:","क्रेडिट स्कोर का सबसे बड़ा कारक:"),
        [L("Your income","आय"), L("Paying bills and EMIs on time","बिल और EMI समय पर चुकाना"),
         L("Your age","उम्र"), L("Your city","शहर")], 1,
        L("On-time payment history matters more than how much you earn.","समय पर भुगतान आय से ज़्यादा मायने रखता है।"))
    ]
  },
  "6.6": {
    blocks: [
      B.h("Use a credit card like a debit card","क्रेडिट कार्ड को डेबिट कार्ड की तरह इस्तेमाल करें"),
      B.p("Credit cards are useful (safety, building credit, sometimes rewards) but dangerous if mismanaged. The golden rules: only charge what you could pay in cash today, set up auto-pay for the FULL statement (never just the minimum), and clear it before the due date so you pay zero interest. Used this way a card builds your score for free; used carelessly it charges 30–42% a year.",
          "क्रेडिट कार्ड उपयोगी (सुरक्षा, क्रेडिट बनाना, कभी इनाम) पर ग़लत इस्तेमाल पर ख़तरनाक। सुनहरे नियम: सिर्फ़ वह खर्च जो आज नक़द दे सकें, पूरे बिल का ऑटो-पे (न्यूनतम नहीं), देय तिथि से पहले चुकाएँ ताकि शून्य ब्याज।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("If you have a card, set auto-pay for the FULL balance.","कार्ड हो तो पूरे बिल का ऑटो-पे लगाएँ।"),
           L("Never spend on it what you couldn't pay in cash now.","उस पर वह न खर्चें जो अभी नक़द न दे सकें।"),
           L("Treat the credit limit as a danger line, not a target.","क्रेडिट सीमा को ख़तरे की रेखा मानें, लक्ष्य नहीं।")])
    ],
    quiz: [
      q(L("To use a credit card safely, you should auto-pay:","कार्ड सुरक्षित उपयोग को ऑटो-पे करें:"),
        [L("Only the minimum due","सिर्फ़ न्यूनतम देय"), L("The full statement balance every month","हर महीने पूरा बिल"),
         L("Nothing","कुछ नहीं"), L("Half","आधा")], 1,
        L("Paying the full balance avoids the 30–42% interest trap entirely.","पूरा बिल चुकाना ऊँचे ब्याज जाल से बचाता है।"))
    ]
  },
  "6.7": {
    blocks: [
      B.h("Add up your BNPL before it adds up against you","BNPL जोड़ें इससे पहले कि यह आपके खिलाफ़ जुड़े"),
      B.p("BNPL splits hide the total. The defence is to track every BNPL commitment as debt in one place and add up the monthly instalments due — that combined number is a real claim on next month's income. A good rule: don't BNPL anything you couldn't pay for in full today, and never stack multiple BNPLs you can't total in your head.",
          "BNPL की किश्तें कुल छिपाती हैं। बचाव: हर BNPL को एक जगह कर्ज़ की तरह ट्रैक करें और देय मासिक किश्तें जोड़ें। नियम: वह BNPL न करें जो आज पूरा न दे सकें, और कई BNPL ढेर न लगाएँ।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("List every active BNPL/instalment you owe.","हर सक्रिय BNPL/किश्त लिखें।"),
           L("Add up next month's total instalments.","अगले महीने की कुल किश्तें जोड़ें।"),
           L("Pause new BNPLs until the list shrinks.","सूची घटने तक नई BNPL रोकें।")])
    ],
    quiz: [
      q(L("A safe rule for BNPL is:","BNPL का सुरक्षित नियम:"),
        [L("Use it for everything","हर चीज़ के लिए"), L("Only use it for things you could fully pay for today","सिर्फ़ वह जो आज पूरा दे सकें"),
         L("Stack as many as possible","जितनी हो सके ढेर लगाएँ"), L("Ignore the totals","कुल अनदेखा करें")], 1,
        L("If you couldn't pay in full today, BNPL is just risky debt.","आज पूरा न दे सकें तो BNPL जोखिमी कर्ज़ है।"))
    ]
  },
  "6.8": {
    blocks: [
      B.h("Have an escape plan if debt grows","कर्ज़ बढ़े तो निकलने की योजना"),
      B.p("If you ever feel debt spiralling, act methodically, not emotionally: (1) STOP adding any new debt, (2) list every loan with its balance and interest rate, (3) pay minimums on all and throw every spare rupee at the HIGHEST-interest one first (the 'avalanche' method) until it's gone, then the next. Watching the costliest debt die first shrinks your total fastest and rebuilds momentum.",
          "कर्ज़ भँवर लगे तो भावना नहीं, विधि से: (1) नया कर्ज़ रोकें, (2) हर ऋण बैलेंस-दर सहित लिखें, (3) सब पर न्यूनतम, और हर अतिरिक्त रुपया सबसे ऊँचे ब्याज वाले पर ('एवलांच') जब तक ख़त्म न हो, फिर अगला।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("List all debts with balance + interest rate.","सारे कर्ज़ बैलेंस + दर सहित लिखें।"),
           L("Pay minimums on all; attack the highest-rate one.","सब पर न्यूनतम; सबसे ऊँची दर पर हमला।"),
           L("Stop taking on any new debt until it shrinks.","घटने तक नया कर्ज़ रोकें।")])
    ],
    quiz: [
      q(L("In the 'avalanche' payoff method, you put spare money toward the debt with the:","'एवलांच' तरीके में अतिरिक्त पैसा किस कर्ज़ पर:"),
        [L("Smallest balance","सबसे छोटा बैलेंस"), L("Highest interest rate","सबसे ऊँची ब्याज दर"),
         L("Nicest lender","सबसे अच्छा ऋणदाता"), L("Longest name","सबसे लंबा नाम")], 1,
        L("Killing the highest-rate debt first cuts total cost the fastest.","सबसे ऊँची दर पहले ख़त्म करना कुल लागत तेज़ी से घटाता है।"))
    ]
  },
  "6.9": {
    blocks: [
      B.h("Run the borrowing checklist every single time","हर बार उधार चेकलिस्ट चलाएँ"),
      B.p("Make responsible borrowing a fixed routine. Before signing anything: Do I truly need this now? Could I save instead? What's the TOTAL cost? Can I afford the EMI even if income drops? Is the lender legitimate and the rate fair? Have I read every fee and penalty? If any answer worries you, pause. The borrowers who stay safe aren't lucky — they just never skip the checklist.",
          "ज़िम्मेदार उधार को तय दिनचर्या बनाएँ। साइन से पहले: सच में अभी चाहिए? बचत कर सकता हूँ? कुल लागत? आय गिरे तब भी EMI? ऋणदाता वैध, दर उचित? हर शुल्क-जुर्माना पढ़ा? कोई जवाब चिंता दे तो रुकें।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Write the 6-question borrowing checklist on your phone.","6-सवाल चेकलिस्ट फ़ोन पर लिखें।"),
           L("Commit to running it before any future loan.","हर भावी ऋण से पहले चलाने का संकल्प।"),
           L("Identify your trusted, legitimate lenders in advance.","अपने भरोसेमंद वैध ऋणदाता पहले से तय करें।")])
    ],
    quiz: [
      q(L("Borrowers who avoid debt trouble mostly do so by:","कर्ज़ की मुसीबत से बचने वाले मुख्यतः:"),
        [L("Getting lucky","भाग्य से"), L("Never skipping a borrowing checklist before they sign","साइन से पहले चेकलिस्ट कभी न छोड़कर"),
         L("Borrowing the most","सबसे ज़्यादा उधार"), L("Ignoring terms","शर्तें अनदेखी कर")], 1,
        L("A consistent pre-borrowing checklist prevents most debt mistakes.","लगातार चेकलिस्ट ज़्यादातर कर्ज़-ग़लतियाँ रोकती है।"))
    ]
  }
});

/* ===================== MODULE 7 — Risk, Insurance & Scams ===================== */
Object.assign(DEEP2, {
  "7.1": {
    blocks: [
      B.h("Make your own risk list, then pick a tool for each","अपनी जोखिम सूची बनाएँ, फिर हर को उपकरण दें"),
      B.p("Capability means you've actually thought about what could go wrong and have a plan. List your top risks (illness, accident, phone/bike theft, job/income loss), then assign each one of the four tools: avoid, reduce, transfer (insure), or accept (buffer). Most real protection comes from cheap moves — a lock, a backup, an emergency fund — long before expensive ones.",
          "सक्षमता यानी आपने सोचा है क्या ग़लत हो सकता है और योजना है। अपने मुख्य जोखिम लिखें (बीमारी, दुर्घटना, फ़ोन/बाइक चोरी, आय जाना), फिर हर को चार उपकरणों में से एक दें: टालें, घटाएँ, बीमा, या स्वीकारें। ज़्यादातर सुरक्षा सस्ते कदमों से।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Write your top 4 personal financial risks.","अपने मुख्य 4 वित्तीय जोखिम लिखें।"),
           L("Assign each: avoid / reduce / insure / accept.","हर को दें: टालें/घटाएँ/बीमा/स्वीकारें।"),
           L("Do one cheap 'reduce' action today (a lock, a backup).","आज एक सस्ता 'घटाएँ' कदम करें।")])
    ],
    quiz: [
      q(L("Most everyday financial protection comes first from:","रोज़मर्रा की वित्तीय सुरक्षा पहले आती है:"),
        [L("Expensive insurance only","सिर्फ़ महँगे बीमा से"), L("Cheap habits — locks, backups, an emergency fund","सस्ती आदतों से — ताला, बैकअप, आपात फंड"),
         L("Borrowing","उधार से"), L("Luck","भाग्य से")], 1,
        L("Cheap 'avoid/reduce' steps prevent most losses before insurance is needed.","सस्ते कदम बीमा से पहले अधिकांश नुक़सान रोकते हैं।"))
    ]
  },
  "7.2": {
    blocks: [
      B.h("Insure the big stuff, self-fund the small stuff","बड़े का बीमा, छोटे को ख़ुद वहन"),
      B.p("Use likelihood × impact to spend your protection money wisely. Rare-but-ruinous events (hospitalisation, a serious accident, the loss of your income-earning vehicle) deserve insurance, because one of them could wipe out years of savings. Frequent-but-small costs (a cracked screen, a minor repair) are cheaper to pay from your emergency fund than to insure. Don't waste premiums on losses you could absorb.",
          "संभावना × प्रभाव से सुरक्षा-पैसा समझदारी से खर्चें। दुर्लभ पर विनाशकारी (अस्पताल, गंभीर दुर्घटना, कमाऊ वाहन का नुक़सान) — बीमा। बार-बार पर छोटा (टूटी स्क्रीन) — आपात फंड से चुकाना सस्ता।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Make a quick likelihood × impact grid of your risks.","अपने जोखिमों की संभावना × प्रभाव ग्रिड बनाएँ।"),
           L("Mark which deserve insurance vs your emergency fund.","कौन बीमा बनाम आपात फंड के लायक़ चिह्नित करें।"),
           L("Don't insure anything you could comfortably self-fund.","जो ख़ुद वहन कर सकें उसका बीमा न करें।")])
    ],
    quiz: [
      q(L("Spending premiums to insure a cheap, frequent loss (like a screen crack) is usually:","सस्ते, बार-बार नुक़सान का बीमा आम तौर पर:"),
        [L("A great idea","बढ़िया विचार"), L("A waste — better to self-fund small losses","बर्बादी — छोटा नुक़सान ख़ुद वहन बेहतर"),
         L("Legally required","कानूनन ज़रूरी"), L("Free","मुफ़्त")], 1,
        L("Insure the unaffordable; pay small, frequent losses yourself.","अवहनीय का बीमा करें; छोटे ख़ुद चुकाएँ।"))
    ]
  },
  "7.3": {
    blocks: [
      B.h("Read a policy before you buy it","ख़रीदने से पहले पॉलिसी पढ़ें"),
      B.p("Don't buy insurance blind. Before signing, find four things: the premium (what you pay and how often), the cover/sum insured (how much you'd get), the claim process (how you'd actually receive money), and — most important — the exclusions (what's NOT covered). Many claim disputes come from skipping the exclusions. Five minutes of reading prevents a nasty surprise at the worst moment.",
          "बीमा बिना देखे न ख़रीदें। साइन से पहले चार चीज़ें खोजें: प्रीमियम, कवर/बीमित राशि, दावा प्रक्रिया, और — सबसे ज़रूरी — अपवाद (क्या कवर नहीं)। कई दावा-विवाद अपवाद छोड़ने से होते हैं।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("For any policy you have/consider, find the 4 key items.","किसी पॉलिसी में 4 मुख्य चीज़ें खोजें।"),
           L("Read the exclusions section specifically.","अपवाद खंड ख़ास तौर पर पढ़ें।"),
           L("Note exactly how you'd file a claim.","दावा कैसे करेंगे ठीक से लिखें।")])
    ],
    quiz: [
      q(L("The most overlooked but important part of an insurance policy is the:","बीमा पॉलिसी का सबसे अनदेखा पर ज़रूरी हिस्सा:"),
        [L("Logo","लोगो"), L("Exclusions — what is NOT covered","अपवाद — क्या कवर नहीं"),
         L("Brochure colour","ब्रोशर रंग"), L("Agent's name","एजेंट का नाम")], 1,
        L("Exclusions decide when a claim is refused — always read them.","अपवाद तय करते हैं कब दावा अस्वीकृत — हमेशा पढ़ें।"))
    ]
  },
  "7.4": {
    blocks: [
      B.h("Get basic health cover — it's the biggest protection gap","बेसिक स्वास्थ्य कवर लें — सबसे बड़ी सुरक्षा खाई"),
      B.p("A single hospital bill is one of the top reasons families fall into debt in India, which makes health cover the highest-priority insurance for most people. Check first if your family qualifies for the free government scheme PM-JAY (Ayushman Bharat), which covers up to ₹5 lakh/year. If not, even a modest health policy turns a possibly ruinous bill into a small annual premium.",
          "भारत में परिवारों के कर्ज़ में गिरने का एक बड़ा कारण एक अस्पताल बिल है — इसलिए स्वास्थ्य कवर सबसे ज़रूरी बीमा। पहले जाँचें क्या परिवार मुफ़्त PM-JAY (आयुष्मान भारत) का पात्र है, जो ₹5 लाख/साल तक कवर करता है।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Check if your family qualifies for PM-JAY (Ayushman Bharat).","जाँचें परिवार PM-JAY का पात्र है या नहीं।"),
           L("If not, look up one affordable health policy.","नहीं तो एक किफ़ायती स्वास्थ्य पॉलिसी देखें।"),
           L("Know which hospitals near you accept it.","जानें पास के कौन अस्पताल इसे स्वीकारते हैं।")])
    ],
    quiz: [
      q(L("For most Indian families, the highest-priority insurance to sort out is:","ज़्यादातर भारतीय परिवारों के लिए सबसे प्राथमिक बीमा:"),
        [L("Phone insurance","फ़ोन बीमा"), L("Health cover (e.g. PM-JAY or a basic policy)","स्वास्थ्य कवर (PM-JAY या बेसिक पॉलिसी)"),
         L("Travel insurance","यात्रा बीमा"), L("None","कोई नहीं")], 1,
        L("A hospital bill is a top cause of debt — health cover protects against it.","अस्पताल बिल कर्ज़ का बड़ा कारण — स्वास्थ्य कवर बचाता है।"))
    ]
  },
  "7.5": {
    blocks: [
      B.h("Buy term life cover only if people depend on you","टर्म जीवन कवर तभी जब लोग आप पर निर्भर हों"),
      B.p("Life insurance is for the people who'd struggle without your income — children, a spouse, dependent parents. If that's you, buy simple TERM insurance: it's pure protection at the lowest cost, with no confusing 'investment' bundled in. Avoid expensive endowment/ULIP combos as a beginner — keep insurance and investing separate, so each does its job well and cheaply.",
          "जीवन बीमा उनके लिए जो आपकी आय बिना मुश्किल में होंगे — बच्चे, जीवनसाथी, निर्भर माता-पिता। तो सरल टर्म बीमा लें: कम लागत पर शुद्ध सुरक्षा, बिना उलझाने वाले 'निवेश' के। महँगे एंडोमेंट/ULIP से बचें — बीमा और निवेश अलग रखें।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Decide: does anyone depend on your income?","तय करें: कोई आपकी आय पर निर्भर है?"),
           L("If yes, compare simple term-insurance quotes.","हाँ तो सरल टर्म-बीमा तुलना करें।"),
           L("Keep insurance and investing as separate products.","बीमा और निवेश अलग उत्पाद रखें।")])
    ],
    quiz: [
      q(L("For someone who needs life cover, the most cost-effective choice is usually:","जिसे जीवन कवर चाहिए, सबसे किफ़ायती विकल्प:"),
        [L("An endowment/ULIP combo","एंडोमेंट/ULIP कॉम्बो"), L("Simple term insurance (pure cover, low cost)","सरल टर्म बीमा"),
         L("No cover","कोई कवर नहीं"), L("Two policies at once","एक साथ दो पॉलिसी")], 1,
        L("Term cover gives the most protection per rupee; keep investing separate.","टर्म कवर प्रति-रुपया सबसे ज़्यादा सुरक्षा देता है।"))
    ]
  },
  "7.6": {
    blocks: [
      B.h("Protect the assets that earn or shelter you","कमाने या आश्रय देने वाली संपत्ति बचाएँ"),
      B.p("Prioritise property cover by how badly its loss would hurt. The vehicle you earn with, your home, business stock — these are worth insuring because losing them stops your income or shelter. For a delivery rider, that means more than the legally-required third-party motor cover — protect the bike itself. Match the cover to what you genuinely couldn't afford to replace.",
          "संपत्ति कवर को नुक़सान की चोट के अनुसार प्राथमिकता दें। कमाऊ वाहन, घर, व्यापार माल — इनका बीमा इसलिए कि नुक़सान आय/आश्रय रोके। राइडर के लिए कानूनी थर्ड-पार्टी से आगे — बाइक ख़ुद बचाएँ।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("List your income-earning or essential assets.","कमाऊ या ज़रूरी संपत्ति लिखें।"),
           L("Check what cover (if any) each currently has.","हर का मौजूदा कवर जाँचें।"),
           L("Prioritise protecting what you couldn't replace.","जो न बदल सकें उसकी सुरक्षा प्राथमिक रखें।")])
    ],
    quiz: [
      q(L("Which asset is the top priority to insure for a delivery rider?","राइडर के लिए बीमा की सर्वोच्च प्राथमिकता कौन सी संपत्ति?"),
        [L("Their sunglasses","धूप के चश्मे"), L("The two-wheeler that earns their income","कमाऊ दोपहिया"),
         L("A spare phone case","फ़ोन कवर"), L("Nothing","कुछ नहीं")], 1,
        L("Protect income-producing assets you couldn't easily afford to replace.","कमाऊ संपत्ति बचाएँ जिसे बदलना मुश्किल।"))
    ]
  },
  "7.7": {
    blocks: [
      B.h("Slow down — your pause is the anti-scam superpower","धीमे हों — रुकना ही ठगी-रोधी शक्ति"),
      B.p("Because every scam relies on rushing you with fear, greed or urgency, your single best defence is a deliberate pause. Make it a rule: any message about money that makes your heart race gets a mandatory 10-minute (or overnight) pause before you do anything. Real banks, employers and prizes can wait. Scammers can't — the pressure to act 'right now' is itself the biggest red flag.",
          "हर ठगी डर, लालच या जल्दबाज़ी से हड़बड़ाती है, इसलिए सबसे अच्छा बचाव है सोचा-समझा रुकना। नियम बनाएँ: दिल धड़काने वाले हर पैसे-संदेश पर कुछ करने से पहले 10-मिनट (या रात भर) रुकें। असली बैंक/नौकरी/इनाम इंतज़ार कर सकते हैं।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Adopt a 'pause before acting on money messages' rule.","'पैसे-संदेश पर कार्रवाई से पहले रुकें' नियम अपनाएँ।"),
           L("Treat any 'act now!' pressure as a red flag itself.","'अभी करें!' दबाव को ख़ुद ख़तरा मानें।"),
           L("Verify via an official channel during the pause.","रुकने के दौरान आधिकारिक माध्यम से जाँचें।")])
    ],
    quiz: [
      q(L("The pressure to 'act right now' in a money message should be treated as:","पैसे-संदेश में 'अभी करें' दबाव को मानें:"),
        [L("A helpful reminder","मददगार रिमाइंडर"), L("A red flag in itself — pause and verify","ख़ुद ख़तरा — रुकें और जाँचें"),
         L("A reason to hurry","जल्दी का कारण"), L("Proof it's genuine","असली होने का सबूत")], 1,
        L("Manufactured urgency is the scammer's main weapon — slow down.","बनावटी जल्दबाज़ी ठग का मुख्य हथियार — धीमे हों।"))
    ]
  },
  "7.8": {
    blocks: [
      B.h("Apply the investment-scam test before you part with money","पैसा देने से पहले निवेश-ठगी जाँच लगाएँ"),
      B.p("Before any investment 'opportunity', run four checks: How exactly are the returns generated? What are the risks (a real investment always has some)? Who regulates it (SEBI for markets, RBI for deposits, IRDAI for insurance)? Can I explain it simply to someone else? 'Guaranteed' high, risk-free returns and pressure to recruit others are Ponzi hallmarks. No clear answers = keep your money.",
          "किसी भी निवेश 'अवसर' से पहले चार जाँच: रिटर्न ठीक कैसे बनता है? जोखिम क्या (असली निवेश में हमेशा होता है)? कौन नियंत्रित करता है (बाज़ार SEBI, जमा RBI, बीमा IRDAI)? सरल शब्दों में समझा सकता हूँ? 'गारंटीड' ऊँचा बिना-जोखिम और दूसरों को जोड़ने का दबाव पोंज़ी पहचान।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Memorise the 4 investment-scam questions.","4 निवेश-ठगी सवाल याद करें।"),
           L("Check any 'scheme' is registered with SEBI/RBI/IRDAI.","किसी 'योजना' की SEBI/RBI/IRDAI पंजीकरण जाँचें।"),
           L("Walk away from anything 'guaranteed' and high-return.","'गारंटीड' ऊँचे रिटर्न से दूर रहें।")])
    ],
    quiz: [
      q(L("A scheme that pressures you to recruit more investors and promises fixed high returns is:","दूसरों को जोड़ने का दबाव और तय ऊँचे रिटर्न वाली योजना:"),
        [L("A safe investment","सुरक्षित निवेश"), L("A classic Ponzi/pyramid scam","क्लासिक पोंज़ी/पिरामिड ठगी"),
         L("A government scheme","सरकारी योजना"), L("A bank FD","बैंक FD")], 1,
        L("Recruitment + 'guaranteed' high returns is the Ponzi signature.","भर्ती + 'गारंटीड' ऊँचा रिटर्न पोंज़ी पहचान।"))
    ]
  },
  "7.9": {
    blocks: [
      B.h("Assemble your personal protection plan","अपनी व्यक्तिगत सुरक्षा योजना बनाएँ"),
      B.p("Put the module together into one plan, built in order of cost-effectiveness: Layer 1 — free good habits (locks, strong passwords, careful spending, the scam pause). Layer 2 — an emergency fund for the common surprises. Layer 3 — insurance (health first, then life if you have dependents, then key assets). Layer 4 — ongoing scam awareness. Most people are dramatically safer after just Layers 1 and 2, which cost almost nothing.",
          "मॉड्यूल को एक योजना में जोड़ें, लागत-प्रभावशीलता के क्रम में: परत 1 — मुफ़्त अच्छी आदतें। परत 2 — आम आकस्मिकताओं के लिए आपात फंड। परत 3 — बीमा (पहले स्वास्थ्य, फिर निर्भर हों तो जीवन, फिर मुख्य संपत्ति)। परत 4 — सतत ठगी-जागरूकता।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Write your four-layer plan with one action per layer.","हर परत में एक कार्य के साथ योजना लिखें।"),
           L("Do the cheapest missing item first (a habit or the fund).","सबसे सस्ती छूटी चीज़ पहले करें।"),
           L("Review the plan once a year.","साल में एक बार योजना देखें।")])
    ],
    quiz: [
      q(L("When building protection, you should generally add layers in order of:","सुरक्षा बनाते समय परतें जोड़ें किस क्रम में:"),
        [L("Most expensive first","सबसे महँगी पहले"), L("Most cost-effective first (free habits, then emergency fund, then insurance)","सबसे लागत-प्रभावी पहले"),
         L("Random order","किसी भी क्रम"), L("Insurance only","सिर्फ़ बीमा")], 1,
        L("Cheap habits + an emergency fund protect you most, for almost nothing.","सस्ती आदतें + आपात फंड सबसे ज़्यादा बचाते हैं।"))
    ]
  }
});

/* ===================== MODULE 8 — Investing & Building Wealth ===================== */
Object.assign(DEEP2, {
  "8.1": {
    blocks: [
      B.h("Split your money by timeline: save vs invest","समयसीमा से पैसा बाँटें: बचत बनाम निवेश"),
      B.p("The practical decision is simple once you sort money by WHEN you need it. Short-term money (this year, your emergency fund) → SAVE it somewhere safe. Long-term money (5+ years: a house, a child's education, your old age) → INVEST it so it can outgrow inflation. Using only savings for everything quietly loses value over decades; using only investing for short-term needs is too risky. Match the approach to the timeline.",
          "व्यावहारिक निर्णय सरल है जब पैसे को 'कब चाहिए' से बाँटें। अल्पकालिक (इस साल, आपात फंड) → सुरक्षित बचाएँ। दीर्घकालिक (5+ साल: घर, शिक्षा, बुढ़ापा) → निवेश ताकि महँगाई से आगे बढ़े। हर चीज़ सिर्फ़ बचत से मूल्य खोती है; अल्पकालिक के लिए सिर्फ़ निवेश जोखिमी।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Sort your money goals into short vs long term.","अपने लक्ष्य अल्प बनाम दीर्घ में बाँटें।"),
           L("Keep short-term money safe; earmark long-term money to invest.","अल्प सुरक्षित रखें; दीर्घ निवेश के लिए तय करें।"),
           L("See inflation's effect in our Inflation Visualiser.","Inflation Visualiser में महँगाई का असर देखें।")])
    ],
    quiz: [
      q(L("The simplest rule for save-vs-invest is to decide based on:","बचत-बनाम-निवेश का सबसे सरल नियम तय करें:"),
        [L("Your mood","मूड"), L("When you'll need the money (timeline)","कब पैसा चाहिए (समयसीमा)"),
         L("What friends do","दोस्त क्या करते"), L("The weather","मौसम")], 1,
        L("Short-term → save safely; long-term → invest to beat inflation.","अल्प → सुरक्षित बचत; दीर्घ → निवेश।"))
    ]
  },
  "8.2": {
    blocks: [
      B.h("Pick risk to match your goal, not your mood","जोखिम लक्ष्य से मिलाएँ, मूड से नहीं"),
      B.p("Since higher returns always come with bigger ups and downs, choose how much risk by the goal's timeline and your ability to sleep at night. Money you need soon → low risk. Money you won't touch for 10+ years → you can ride out volatility in higher-growth assets. And remember the iron rule: anyone promising high returns with NO risk is lying — that single sentence will save you from most financial disasters.",
          "ऊँचे रिटर्न हमेशा बड़े उतार-चढ़ाव के साथ आते हैं, इसलिए जोखिम लक्ष्य की समयसीमा और चैन की नींद से चुनें। जल्द चाहिए → कम जोखिम। 10+ साल न छूना → उतार-चढ़ाव झेल सकते हैं। लोहे का नियम: बिना जोखिम ऊँचा रिटर्न का वादा झूठ है।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Match each goal's risk level to its timeline.","हर लक्ष्य का जोखिम समयसीमा से मिलाएँ।"),
           L("Reject any 'high return, no risk' pitch on sight.","'ऊँचा रिटर्न, बिना जोखिम' तुरंत अस्वीकारें।"),
           L("Choose a level you can stay calm with.","ऐसा स्तर चुनें जिसमें शांत रहें।")])
    ],
    quiz: [
      q(L("You should decide how much investment risk to take based mainly on:","कितना निवेश-जोखिम लें यह मुख्यतः किस पर तय करें:"),
        [L("Recent news headlines","ताज़ा सुर्ख़ियाँ"), L("Your goal's timeline and comfort level","लक्ष्य की समयसीमा और सहूलियत"),
         L("A stranger's tip","अजनबी की टिप"), L("Coin flip","सिक्का उछाल")], 1,
        L("Longer horizons can hold more risk; short ones need safety.","लंबी अवधि ज़्यादा जोखिम; छोटी सुरक्षा।"))
    ]
  },
  "8.3": {
    blocks: [
      B.h("Always think in REAL (after-inflation) returns","हमेशा असली (महँगाई-बाद) रिटर्न में सोचें"),
      B.p("Train yourself to subtract inflation from any return before judging it. A '7% FD' during 6% inflation is only ~1% real growth; a savings account at 3% during 6% inflation is actually LOSING ~3% of buying power a year. This is why money meant for far-off goals usually needs to grow faster than a savings account — to stay ahead of rising prices, not just to look like it's growing.",
          "किसी भी रिटर्न को आँकने से पहले महँगाई घटाना सीखें। 6% महँगाई में '7% FD' सिर्फ़ ~1% असली; 6% महँगाई में 3% बचत खाता असल में ~3%/साल ताक़त खो रहा। इसलिए दूर के लक्ष्यों का पैसा बचत खाते से तेज़ बढ़ना चाहिए।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Subtract inflation from your savings rate — what's the real return?","अपनी बचत दर से महँगाई घटाएँ — असली रिटर्न?"),
           L("Identify any money silently losing value to inflation.","महँगाई से चुपके मूल्य खोता पैसा पहचानें।"),
           L("Earmark long-term money to grow faster than inflation.","दीर्घकालिक पैसा महँगाई से तेज़ बढ़ने को तय करें।")])
    ],
    quiz: [
      q(L("A 7% FD return when inflation is 6% gives a REAL return of about:","6% महँगाई में 7% FD का असली रिटर्न लगभग:"),
        ["7%","1%","13%","0%"], 1,
        L("Real return = 7% − 6% = ~1%. Always subtract inflation.","असली = 7% − 6% = ~1%।"))
    ]
  },
  "8.4": {
    blocks: [
      B.h("Use FDs/RDs for safety, not for getting rich","FD/RD सुरक्षा के लिए, अमीर बनने के लिए नहीं"),
      B.p("Fixed and recurring deposits are excellent tools for the RIGHT job: parking short-to-medium money safely, holding part of an emergency fund, or saving a fixed monthly amount with discipline (RD). Just don't expect them to build long-term wealth — their returns are modest and may barely beat inflation. Use them as the safe, predictable base of your money, with growth assets layered on top for the long term.",
          "FD और RD सही काम के लिए बढ़िया: अल्प-मध्यम पैसा सुरक्षित रखना, आपात फंड का हिस्सा, या अनुशासन से तय मासिक बचत (RD)। बस इनसे दीर्घकालिक संपत्ति की उम्मीद न करें — रिटर्न मामूली। इन्हें सुरक्षित आधार बनाएँ, ऊपर वृद्धि-संपत्ति।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Use an FD/RD for a specific short-to-medium goal.","किसी अल्प-मध्यम लक्ष्य के लिए FD/RD इस्तेमाल करें।"),
           L("Don't park ALL long-term money in FDs.","सारा दीर्घकालिक पैसा FD में न रखें।"),
           L("Set up an RD for disciplined monthly saving.","अनुशासित मासिक बचत के लिए RD लगाएँ।")])
    ],
    quiz: [
      q(L("FDs and RDs are best used as:","FD और RD का सबसे अच्छा उपयोग:"),
        [L("Your only long-term wealth tool","एकमात्र दीर्घकालिक संपत्ति उपकरण"), L("A safe base for short-to-medium money","अल्प-मध्यम पैसे का सुरक्षित आधार"),
         L("A get-rich-quick scheme","जल्दी-अमीर योजना"), L("A loan","ऋण")], 1,
        L("They're the safe base; long-term growth needs other assets too.","ये सुरक्षित आधार; दीर्घकालिक वृद्धि को और संपत्ति भी।"))
    ]
  },
  "8.5": {
    blocks: [
      B.h("Start a small SIP — the realistic on-ramp","छोटी SIP शुरू करें — यथार्थ रास्ता"),
      B.p("For most beginners, the practical way into investing is a monthly SIP into a diversified mutual fund — a fixed amount (even ₹500) auto-invested every month. It needs no market expertise, builds the habit, and by buying at many different prices it smooths out the ups and downs. Started young and kept up, a small SIP can outgrow a much larger amount started a decade later, thanks to compounding.",
          "ज़्यादातर शुरुआती के लिए निवेश का व्यावहारिक रास्ता विविध म्यूचुअल फंड में मासिक SIP — तय राशि (₹500 भी) हर महीने अपने-आप। बाज़ार-विशेषज्ञता नहीं चाहिए, आदत बनती है, अलग कीमतों पर ख़रीदकर उतार-चढ़ाव संतुलित। जवानी में शुरू छोटी SIP दशक बाद बड़ी राशि से आगे।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Learn what a diversified mutual fund SIP is.","विविध म्यूचुअल फंड SIP समझें।"),
           L("Decide a small monthly amount you could invest.","छोटी मासिक निवेश राशि तय करें।"),
           L("Plan to start it after your emergency fund is in place.","आपात फंड बनने के बाद शुरू करने की योजना।")])
    ],
    quiz: [
      q(L("For most beginners, the practical way to start investing is:","ज़्यादातर शुरुआती के लिए निवेश शुरू करने का व्यावहारिक तरीका:"),
        [L("A big one-time lump sum into one stock","एक शेयर में बड़ी एकमुश्त"), L("A small monthly SIP into a diversified mutual fund","विविध फंड में छोटी मासिक SIP"),
         L("Borrowing to invest","निवेश को उधार"), L("Day-trading","डे-ट्रेडिंग")], 1,
        L("A small, automatic, diversified SIP is the low-stress beginner on-ramp.","छोटी, स्वचालित, विविध SIP शुरुआती रास्ता है।"))
    ]
  },
  "8.6": {
    blocks: [
      B.h("Know each asset's job in your plan","अपनी योजना में हर संपत्ति का काम जानें"),
      B.p("You don't need to pick individual stocks to be a capable investor — you need to know what each asset class is FOR. Stocks (or equity funds): long-term growth, with volatility. Bonds/debt funds: steadier income, lower growth. Cash/FD: safety and short-term needs. Gold: a small hedge. Real estate: growth + rent, but costly and illiquid. A simple, diversified mix beats chasing 'hot' single picks.",
          "सक्षम निवेशक बनने को अलग शेयर चुनने की ज़रूरत नहीं — हर संपत्ति वर्ग किसके लिए है यह जानें। शेयर/इक्विटी फंड: दीर्घकालिक वृद्धि, उतार-चढ़ाव। बॉन्ड/डेट: स्थिर आय, कम वृद्धि। नक़दी/FD: सुरक्षा। सोना: छोटा हेज। रियल एस्टेट: वृद्धि+किराया पर महँगा। सरल विविध मिश्रण 'हॉट' चुनावों से बेहतर।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Match each goal to a suitable asset class.","हर लक्ष्य को उपयुक्त संपत्ति वर्ग से मिलाएँ।"),
           L("Favour a simple diversified mix over single 'hot' picks.","अकेले 'हॉट' चुनाव के बजाय सरल विविध मिश्रण।"),
           L("Use a mutual fund to get instant diversification.","तुरंत विविधीकरण को म्यूचुअल फंड इस्तेमाल करें।")])
    ],
    quiz: [
      q(L("To be a capable investor, the key is to:","सक्षम निवेशक बनने की कुंजी:"),
        [L("Pick winning individual stocks","विजेता शेयर चुनना"), L("Understand what each asset class is for and stay diversified","हर वर्ग का काम समझ विविध रहना"),
         L("Chase whatever's trending","ट्रेंड के पीछे भागना"), L("Invest everything in one thing","सब एक में")], 1,
        L("Knowing each asset's role + diversification beats stock-picking.","हर संपत्ति का काम + विविधीकरण शेयर-चुनाव से बेहतर।"))
    ]
  },
  "8.7": {
    blocks: [
      B.h("Diversify by default — let a fund do it for you","डिफ़ॉल्ट रूप से विविध — फंड को करने दें"),
      B.p("Never bet your future on a single company, coin, or 'sure thing' a friend recommended — one failure shouldn't be able to wipe you out. The easy way to diversify is to use a mutual fund, which already spreads your money across dozens of holdings. Diversification can't remove all risk, and it won't rescue a bad or fraudulent product — but it stops any one mistake from being fatal.",
          "अपना भविष्य किसी एक कंपनी, कॉइन या दोस्त की 'पक्की' सलाह पर न लगाएँ — एक असफलता आपको ख़त्म न कर सके। विविधीकरण का आसान तरीका म्यूचुअल फंड, जो पहले से दर्जनों में फैलाता है। यह सारा जोखिम नहीं हटाता, पर एक ग़लती को घातक नहीं बनने देता।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Check no single investment dominates your money.","जाँचें कोई एक निवेश आपके पैसे पर हावी न हो।"),
           L("Prefer a diversified fund over single picks.","अकेले चुनाव से विविध फंड बेहतर।"),
           L("Ignore 'put it all in this one thing' tips.","'सब इसी में लगाओ' टिप अनदेखा करें।")])
    ],
    quiz: [
      q(L("The easiest way for a beginner to diversify is to:","शुरुआती के लिए विविधीकरण का सबसे आसान तरीका:"),
        [L("Buy one big stock","एक बड़ा शेयर"), L("Invest through a diversified mutual fund","विविध म्यूचुअल फंड से निवेश"),
         L("Put it all in crypto","सब क्रिप्टो में"), L("Lend to a friend","दोस्त को उधार")], 1,
        L("A fund spreads money across many holdings automatically.","फंड पैसा कई होल्डिंग में अपने-आप फैलाता है।"))
    ]
  },
  "8.8": {
    blocks: [
      B.h("Be boring, be consistent, stay invested","उबाऊ रहें, नियमित रहें, टिके रहें"),
      B.p("The behaviour that builds wealth is almost boring: invest a fixed amount regularly, leave it alone, and let compounding work over years. The wealth-killers are emotional — panic-selling when markets fall (locking in losses) and chasing whatever's hot (buying high). Reviewing once a year is plenty; checking daily just tempts you into mistakes. Time in the market beats timing the market.",
          "संपत्ति बनाने वाला व्यवहार लगभग उबाऊ है: तय राशि नियमित निवेश, छोड़ दें, सालों चक्रवृद्धि चलने दें। संपत्ति-नाशक भावनात्मक — गिरने पर घबराकर बेचना, हॉट के पीछे भागना। साल में एक बार समीक्षा काफ़ी; रोज़ देखना ग़लती की ओर ले जाता है।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Decide to review investments yearly, not daily.","रोज़ नहीं, साल में समीक्षा तय करें।"),
           L("Write a rule: 'I won't panic-sell on a dip.'","नियम लिखें: 'गिरावट पर घबराकर नहीं बेचूँगा।'"),
           L("Automate contributions so emotion stays out.","योगदान स्वचालित करें ताकि भावना दूर रहे।")])
    ],
    quiz: [
      q(L("The two big wealth-killers in investing are:","निवेश में दो बड़े संपत्ति-नाशक:"),
        [L("Patience and consistency","धैर्य और निरंतरता"), L("Panic-selling on dips and chasing 'hot' trends","गिरावट पर घबराकर बेचना और ट्रेंड के पीछे भागना"),
         L("Diversifying","विविधीकरण"), L("Investing monthly","मासिक निवेश")], 1,
        L("Emotional moves — panic-selling and trend-chasing — destroy returns.","भावनात्मक चालें रिटर्न नष्ट करती हैं।"))
    ]
  },
  "8.9": {
    blocks: [
      B.h("Follow the right order before you invest a rupee","एक रुपया निवेश से पहले सही क्रम"),
      B.p("Capable investing starts with a foundation, in this order: (1) a small emergency fund so you're never forced to sell at a bad time, (2) clear high-interest debt — paying off a 30% credit-card balance is a guaranteed 30% 'return', far better than chasing a risky 12%, (3) then start a small SIP matched to a long-term goal, and (4) raise it as your income grows. Get the order right and investing becomes safe and steady, not a gamble.",
          "सक्षम निवेश नींव से शुरू, इस क्रम में: (1) छोटा आपात फंड ताकि बुरे समय बेचना न पड़े, (2) ऊँचे ब्याज का कर्ज़ चुकाएँ — 30% कार्ड चुकाना गारंटीड 30% 'रिटर्न', जोखिमी 12% से कहीं बेहतर, (3) फिर दीर्घकालिक लक्ष्य से मेल छोटी SIP, (4) आय बढ़ने पर बढ़ाएँ।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Check off the foundation: emergency fund, then high-interest debt.","नींव जाँचें: आपात फंड, फिर ऊँचा-ब्याज कर्ज़।"),
           L("Only then plan a small goal-matched SIP.","तभी छोटी लक्ष्य-मेल SIP की योजना।"),
           L("Schedule a yearly review to raise contributions.","योगदान बढ़ाने को सालाना समीक्षा शेड्यूल करें।")])
    ],
    quiz: [
      q(L("Paying off a 30%-interest credit card vs chasing a risky 12% investment — the smarter move is:","30% कार्ड चुकाना बनाम जोखिमी 12% निवेश — समझदार कदम:"),
        [L("The risky 12% investment","जोखिमी 12% निवेश"), L("Clearing the 30% debt — a guaranteed, risk-free 30% 'return'","30% कर्ज़ चुकाना — गारंटीड 30% 'रिटर्न'"),
         L("Neither","कोई नहीं"), L("Borrow more","और उधार")], 1,
        L("Eliminating costly debt is a guaranteed return that beats risky investing.","महँगा कर्ज़ हटाना गारंटीड रिटर्न है।"))
    ]
  }
});

/* ===================== MODULE 9 — Government Schemes & Financial Inclusion ===================== */
Object.assign(DEEP2, {
  "9.1": {
    blocks: [
      B.h("Get your documents in order — they're the master keys","अपने दस्तावेज़ दुरुस्त करें — ये मास्टर चाबियाँ हैं"),
      B.p("Almost every account, benefit, scheme and fair loan starts with your documents, so getting them sorted is high-leverage. Make sure your Aadhaar details are correct and your mobile number is linked (you'll need it for OTPs), get a PAN if you'll earn or invest, and keep digital copies safely (e.g. in DigiLocker). Then guard them — your Aadhaar OTP and PAN should never be handed to unsolicited callers.",
          "लगभग हर खाता, लाभ, योजना और उचित ऋण आपके दस्तावेज़ों से शुरू होता है। आधार विवरण सही और मोबाइल नंबर लिंक रखें (OTP के लिए चाहिए), कमाएँ/निवेश करें तो PAN लें, और डिजिटल कॉपी सुरक्षित रखें (DigiLocker)। फिर बचाएँ — आधार OTP/PAN अनजान कॉल को न दें।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Check your Aadhaar has your current mobile number linked.","आधार में मौजूदा मोबाइल नंबर लिंक जाँचें।"),
           L("Get a PAN if you earn or plan to invest.","कमाएँ/निवेश की योजना हो तो PAN लें।"),
           L("Store safe digital copies (e.g. DigiLocker).","सुरक्षित डिजिटल कॉपी रखें (DigiLocker)।")])
    ],
    quiz: [
      q(L("Keeping your mobile number linked to Aadhaar matters because:","आधार से मोबाइल नंबर लिंक रखना ज़रूरी क्योंकि:"),
        [L("It earns interest","ब्याज देता है"), L("Many services and benefits need an OTP sent to that number","कई सेवाएँ/लाभ उस नंबर पर OTP माँगते हैं"),
         L("It's just for show","दिखावे के लिए"), L("It blocks all scams","सारी ठगी रोकता है")], 1,
        L("OTP-based verification needs your current number linked to Aadhaar.","OTP सत्यापन को आधार से मौजूदा नंबर चाहिए।"))
    ]
  },
  "9.2": {
    blocks: [
      B.h("Open the account, then put it to work","खाता खोलें, फिर काम पर लगाएँ"),
      B.p("A Jan Dhan/basic account is free and removes the minimum-balance worry — but its real value comes from using it: receive your income and any DBT benefits into it, turn on UPI for free payments, and set up even a tiny auto-save. The RuPay debit card's built-in accident cover is a bonus most people don't realise they have. The account is the doorway to the entire formal financial system.",
          "जन धन/बेसिक खाता मुफ़्त है और न्यूनतम-बैलेंस चिंता हटाता है — पर असली मूल्य उपयोग से: आय और DBT लाभ इसमें पाएँ, मुफ़्त भुगतान को UPI चालू करें, छोटी ऑटो-बचत लगाएँ। RuPay कार्ड का दुर्घटना कवर बोनस है। खाता पूरी औपचारिक व्यवस्था का द्वार है।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Route your income/benefits into your bank account.","आय/लाभ अपने बैंक खाते में लाएँ।"),
           L("Activate UPI for free digital payments.","मुफ़्त डिजिटल भुगतान को UPI चालू करें।"),
           L("Set even a ₹100 monthly auto-save.","₹100 मासिक ऑटो-बचत भी लगाएँ।")])
    ],
    quiz: [
      q(L("The biggest value of a basic bank account comes from:","बेसिक बैंक खाते का सबसे बड़ा मूल्य आता है:"),
        [L("Just having it unused","सिर्फ़ बिना उपयोग रखने से"), L("Actively using it — income, DBT, UPI, auto-save","सक्रिय उपयोग — आय, DBT, UPI, ऑटो-बचत"),
         L("Hiding it","छुपाने से"), L("Closing it","बंद करने से")], 1,
        L("An account only helps when you route money and benefits through it.","खाता तभी मदद करे जब पैसा-लाभ उससे गुज़रे।"))
    ]
  },
  "9.3": {
    blocks: [
      B.h("Match a government scheme to a real long-term goal","सरकारी योजना को असली दीर्घकालिक लक्ष्य से मिलाएँ"),
      B.p("Government savings schemes shine for patient, long-term money. Pick by purpose: PPF for a safe, tax-free, 15-year nest egg; Sukanya Samriddhi specifically for a daughter's education/future; a Post Office RD to build the habit of fixed monthly saving. They're low-risk and often beat a savings account — just don't put emergency money in them, because of the lock-in.",
          "सरकारी बचत योजनाएँ धैर्यवान, दीर्घकालिक पैसे के लिए चमकती हैं। मक़सद से चुनें: PPF सुरक्षित, कर-मुक्त, 15-साल कोष; सुकन्या समृद्धि बेटी की शिक्षा/भविष्य; पोस्ट ऑफ़िस RD तय मासिक बचत आदत। कम-जोखिम, अक्सर बचत खाते से बेहतर — पर आपात पैसा इनमें न डालें।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Pick one long-term goal and a scheme that fits it.","एक दीर्घकालिक लक्ष्य और उससे मेल योजना चुनें।"),
           L("Find out the minimum yearly amount to start.","शुरू करने की न्यूनतम सालाना राशि पता करें।"),
           L("Keep emergency money OUT of locked schemes.","आपात पैसा लॉक योजनाओं से बाहर रखें।")])
    ],
    quiz: [
      q(L("Government savings schemes like PPF are NOT suitable for:","PPF जैसी योजनाएँ इसके लिए उपयुक्त नहीं:"),
        [L("Long-term goals","दीर्घकालिक लक्ष्य"), L("Your emergency fund (they're locked in)","आपका आपात फंड (लॉक होती हैं)"),
         L("Tax-free growth","कर-मुक्त वृद्धि"), L("Patient saving","धैर्यवान बचत")], 1,
        L("Lock-ins make them great for long-term money but wrong for emergencies.","लॉक-इन से दीर्घकालिक के लिए बढ़िया, आपात के लिए ग़लत।"))
    ]
  },
  "9.4": {
    blocks: [
      B.h("Keep your account 'DBT-ready' and middleman-free","खाते को 'DBT-तैयार' और बिचौलिया-मुक्त रखें"),
      B.p("To make sure benefits reach you directly, keep your bank account active and properly Aadhaar-linked (this is what DBT uses to find you). Then protect that money: a government benefit is YOURS — no agent, officer or 'helper' is entitled to a cut to 'release' it. If anyone demands a fee or bribe, that's corruption; refuse, and report it. DBT exists precisely to cut these middlemen out.",
          "लाभ सीधे आप तक पहुँचे, इसके लिए बैंक खाता सक्रिय और आधार-लिंक रखें (DBT इसी से ढूँढता है)। फिर वह पैसा बचाएँ: सरकारी लाभ आपका है — किसी एजेंट/अधिकारी/'मददगार' का 'जारी करने' को हिस्सा नहीं बनता। फ़ीस/रिश्वत माँगे तो भ्रष्टाचार; मना करें, रिपोर्ट करें।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Confirm your account is active and Aadhaar-linked for DBT.","DBT को खाता सक्रिय व आधार-लिंक पुष्टि करें।"),
           L("Memorise: no fee is ever needed to receive YOUR benefit.","याद रखें: अपना लाभ पाने को कोई फ़ीस नहीं।"),
           L("Know where to report a bribe demand if it happens.","रिश्वत माँग पर रिपोर्ट कहाँ करें जानें।")])
    ],
    quiz: [
      q(L("DBT lands a benefit directly in your account, which means an agent's 'release fee' is:","DBT लाभ सीधे खाते में देता है, इसलिए एजेंट की 'रिलीज़ फ़ीस':"),
        [L("Normal and fair","सामान्य और उचित"), L("Corruption/a scam — never required","भ्रष्टाचार/ठगी — कभी ज़रूरी नहीं"),
         L("A government rule","सरकारी नियम"), L("A small tax","छोटा कर")], 1,
        L("The whole point of DBT is to remove middlemen and their cuts.","DBT का मक़सद ही बिचौलिए हटाना है।"))
    ]
  },
  "9.5": {
    blocks: [
      B.h("Lock in cheap protection through your bank","अपने बैंक से सस्ती सुरक्षा लें"),
      B.p("These schemes give big protection for tiny money and you usually enrol right through your bank account: PMSBY (accident cover, ~₹20/year), PMJJBY (life cover, ~₹436/year), APY (a guaranteed pension from small monthly contributions — start young to pay less), and PM-JAY for free hospital cover if eligible. For a low-income worker, signing up for these is one of the highest-value financial moves available.",
          "ये योजनाएँ छोटी राशि में बड़ी सुरक्षा देती हैं और आम तौर पर बैंक खाते से ही नामांकन: PMSBY (दुर्घटना, ~₹20/साल), PMJJBY (जीवन, ~₹436/साल), APY (छोटे मासिक से गारंटीड पेंशन — जवानी में कम), और पात्र हों तो PM-JAY मुफ़्त अस्पताल कवर।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Ask your bank to enrol you in PMSBY and PMJJBY.","बैंक से PMSBY और PMJJBY में नामांकन कराएँ।"),
           L("Consider starting APY young for a lower contribution.","कम योगदान को APY जवानी में शुरू करें।"),
           L("Check your PM-JAY eligibility.","अपनी PM-JAY पात्रता जाँचें।")])
    ],
    quiz: [
      q(L("Where do you usually enrol in schemes like PMSBY and PMJJBY?","PMSBY और PMJJBY में आम तौर पर नामांकन कहाँ?"),
        [L("Through a random agent","किसी एजेंट से"), L("Through your own bank account","अपने बैंक खाते से"),
         L("On social media","सोशल मीडिया पर"), L("You can't enrol","नामांकन नहीं हो सकता")], 1,
        L("These low-cost schemes are typically activated through your bank.","ये कम-लागत योजनाएँ बैंक से चालू होती हैं।"))
    ]
  },
  "9.6": {
    blocks: [
      B.h("Verify first, pay never — your anti-fraud rule for schemes","पहले जाँचें, फ़ीस कभी नहीं — योजनाओं का ठगी-रोधी नियम"),
      B.p("Make one rule your default for anything involving a government scheme, benefit or 'sarkari' loan: verify it yourself through an official .gov.in site or your bank branch in person, and never pay a fee, bribe or 'commission' to an agent to get something that is free or yours by right. Genuine help comes from banks, Bank Mitras and Common Service Centres — not from a stranger messaging you a link.",
          "किसी भी सरकारी योजना, लाभ या 'सरकारी' ऋण के लिए एक नियम डिफ़ॉल्ट बनाएँ: ख़ुद आधिकारिक .gov.in या बैंक शाखा में जाकर जाँचें, और जो मुफ़्त या आपका हक़ है उसे पाने को किसी एजेंट को फ़ीस/रिश्वत/'कमीशन' कभी न दें। असली मदद बैंक, बैंक मित्र, CSC से।"),
      B.h("✅ Action steps this week","✅ इस हफ़्ते के कदम"),
      ACT([L("Adopt 'verify on .gov.in / at the bank, pay no agent' as a rule.","'.gov.in/बैंक पर जाँचें, एजेंट को न दें' नियम अपनाएँ।"),
           L("Find the nearest Bank Mitra or CSC you could use.","पास का बैंक मित्र/CSC खोजें।"),
           L("Share this rule with a family member or friend.","यह नियम परिवार/दोस्त से साझा करें।")])
    ],
    quiz: [
      q(L("The safest default rule for any government scheme or benefit is:","किसी भी सरकारी योजना/लाभ का सबसे सुरक्षित नियम:"),
        [L("Pay an agent to be safe","सुरक्षित रहने को एजेंट को भुगतान"), L("Verify it officially yourself and never pay a fee/bribe","ख़ुद आधिकारिक जाँचें और कोई फ़ीस/रिश्वत न दें"),
         L("Trust any link sent to you","भेजे लिंक पर भरोसा"), L("Ignore all schemes","सारी योजनाएँ अनदेखी")], 1,
        L("Verify through official channels; legitimate benefits never need a bribe.","आधिकारिक जाँचें; असली लाभ को रिश्वत नहीं चाहिए।"))
    ]
  }
});

/* ===================== APPLY THE APPLICATION DEPTH LAYER ===================== */
(function applyDeep2(){
  function findLesson(id){
    for(const m of Curriculum.modules){
      const l = m.lessons.find(x=>x.id===id);
      if(l) return l;
    }
    return null;
  }
  Object.entries(DEEP2).forEach(([id, add])=>{
    const l = findLesson(id);
    if(!l) return;
    if(add.blocks) l.blocks = l.blocks.concat(add.blocks);
    if(add.quiz)   l.quiz   = l.quiz.concat(add.quiz);
    if(add.key)    l.key    = l.key.concat(add.key);
  });
})();

