/* =========================================================================
   curriculum-deep.js — DEPTH LAYER
   --------------------------------------------------------------------------
   Loaded AFTER data/curriculum.js. It appends extra teaching blocks, worked
   examples, India-specific case studies and additional quiz questions to each
   lesson so learners get concrete, in-depth understanding — without touching
   the original lesson definitions. Keyed by lesson id.

   Uses the same global helpers (B, q, L) defined in curriculum.js.
   ========================================================================= */

const DEEP = {};

/* ===================== MODULE 1 — Financial Mindset ===================== */
Object.assign(DEEP, {
  "1.1": {
    blocks: [
      B.h("Going deeper: the 5-year snowball","और गहराई से: 5 साल का स्नोबॉल"),
      B.p("The reason small decisions matter so much is repetition. A single ₹100 choice is tiny — but you don't make it once, you make it ~365 times a year, year after year. Direction, not size, decides where you end up.",
          "छोटे फैसले इसलिए मायने रखते हैं क्योंकि वे दोहराए जाते हैं। एक ₹100 का फैसला छोटा है — पर आप इसे साल में ~365 बार करते हैं। दिशा, न कि आकार, तय करती है कि आप कहाँ पहुँचते हैं।"),
      B.table([L("After","बाद में"),L("Spend ₹100/day","रोज़ ₹100 खर्च"),L("Save ₹100/day","रोज़ ₹100 बचत")],[
        [L("1 year","1 वर्ष"),L("−₹36,500","−₹36,500"),L("+₹36,500","+₹36,500")],
        [L("3 years","3 वर्ष"),L("−₹109,500","−₹109,500"),L("+₹109,500","+₹109,500")],
        [L("5 years","5 वर्ष"),L("−₹182,500","−₹182,500"),L("+₹182,500","+₹182,500")]
      ]),
      B.idea("The gap between the two columns after 5 years is ₹3,65,000 — created by the SAME ₹100, just pointed in opposite directions.",
             "5 साल बाद दोनों कॉलम का अंतर ₹3,65,000 है — वही ₹100, बस उल्टी दिशा में।"),
      B.caseb("Ravi, a 19-year-old delivery rider in Gurugram, always felt 'broke' by the 20th of the month. He tracked his spending for one week and found ₹90/day going on tea, snacks and small data top-ups. He moved half of it (₹45/day) to a savings account. A year later he had ~₹16,000 — enough to fix his bike and take more orders.",
             "रवि, गुरुग्राम का 19 वर्षीय डिलीवरी राइडर, हर महीने 20 तारीख तक 'खाली' महसूस करता था। एक हफ़्ते का हिसाब रखने पर पाया कि रोज़ ₹90 चाय, नाश्ते और डेटा पर जा रहे हैं। उसने आधा (₹45/दिन) बचत खाते में डाला और साल भर में ~₹16,000 जुटा लिए।")
    ],
    quiz: [
      q(L("Over 5 years, the difference between saving vs spending ₹100/day is about:","5 साल में रोज़ ₹100 बचाने बनाम खर्च करने का अंतर लगभग:"),
        ["₹36,500","₹1,82,500","₹3,65,000","₹1,000"], 2,
        L("Each side moves ₹1,82,500, so the gap between them is about ₹3,65,000.","हर तरफ़ ₹1,82,500, इसलिए अंतर लगभग ₹3,65,000।")),
      q(L("Ravi's main fix was to:","रवि का मुख्य कदम था:"),
        [L("Earn a higher salary","ज़्यादा वेतन कमाना"), L("Notice his spending and redirect part of it","अपना खर्च देखकर उसका हिस्सा मोड़ना"),
         L("Take a loan","कर्ज़ लेना"), L("Stop eating","खाना बंद करना")], 1,
        L("Awareness + redirecting a small daily amount did it — no extra income needed.","जागरूकता + छोटी दैनिक राशि मोड़ना ही काफ़ी था।"))
    ]
  },
  "1.2": {
    blocks: [
      B.h("A sharper test: need, want, or 'upgrade'?","तेज़ जाँच: ज़रूरत, चाहत, या 'अपग्रेड'?"),
      B.p("Most overspending hides in 'upgrades' — a real need met in a more expensive way than necessary. Food is a need; a daily ₹250 food-delivery order is an upgrade. Transport is a need; a cab when a bus works is an upgrade. Spotting upgrades is where real money is saved.",
          "ज़्यादातर फ़िज़ूलखर्ची 'अपग्रेड' में छिपी होती है — असली ज़रूरत को ज़रूरत से महँगे तरीके से पूरा करना। खाना ज़रूरत है; रोज़ ₹250 की डिलीवरी अपग्रेड है। बस चलने पर कैब अपग्रेड है।"),
      B.table([L("Need","ज़रूरत"),L("Reasonable","उचित"),L("Upgrade (watch this)","अपग्रेड (ध्यान दें)")],[
        [L("Eat lunch","दोपहर का खाना"),L("Home tiffin ₹40","घर का टिफ़िन ₹40"),L("Daily delivery ₹250","रोज़ डिलीवरी ₹250")],
        [L("Reach college","कॉलेज पहुँचना"),L("Bus pass","बस पास"),L("Daily cab","रोज़ कैब")],
        [L("Stay connected","जुड़े रहना"),L("₹239 plan","₹239 प्लान"),L("Latest phone on EMI","नया फ़ोन EMI पर")]
      ]),
      B.warn("Advertising works by turning wants into feelings of 'need'. The moment something feels urgent or like 'everyone has it', pause — that feeling was often manufactured to make you spend.",
             "विज्ञापन चाहतों को 'ज़रूरत' जैसा महसूस कराते हैं। जब कुछ अचानक ज़रूरी या 'सबके पास है' जैसा लगे, रुकें — वह भावना अक्सर खर्च कराने के लिए बनाई जाती है।")
    ],
    quiz: [
      q(L("Eating lunch is a need. Ordering ₹250 delivery daily instead of a ₹40 tiffin is best called:","खाना ज़रूरत है। ₹40 टिफ़िन की जगह रोज़ ₹250 डिलीवरी क्या है?"),
        [L("A pure need","शुद्ध ज़रूरत"), L("An 'upgrade' — a need met expensively","एक 'अपग्रेड' — ज़रूरत महँगे ढंग से"),
         L("Always wrong","हमेशा ग़लत"), L("Free","मुफ़्त")], 1,
        L("The need is lunch; the costly way of meeting it is the upgrade where money leaks.","ज़रूरत खाना है; महँगा तरीका अपग्रेड है जहाँ पैसा रिसता है।"))
    ]
  },
  "1.3": {
    blocks: [
      B.h("Opportunity cost has a number","अवसर लागत का एक आँकड़ा होता है"),
      B.p("You can often put a rupee value on what you give up. That makes choices clearer. If you spend ₹3,000 on a game today, the opportunity cost isn't just 'no game money left' — it's whatever that ₹3,000 could have become: a month closer to a ₹20,000 phone, or a small emergency cushion.",
          "आप अक्सर जो छोड़ते हैं उस पर रुपये की कीमत लगा सकते हैं। आज ₹3,000 गेम पर खर्च करने की अवसर लागत सिर्फ़ 'गेम का पैसा गया' नहीं — वह ₹3,000 जो बन सकता था, वह है।"),
      B.eg("Choice: buy ₹3,000 headphones now, OR keep saving for exam coaching. Opportunity cost of buying = one month's coaching fee delayed, plus the small interest that ₹3,000 would have earned. Suddenly the headphones 'cost' much more than ₹3,000.",
           "विकल्प: अभी ₹3,000 हेडफ़ोन, या परीक्षा कोचिंग के लिए बचत। खरीदने की अवसर लागत = एक महीने की कोचिंग फीस में देरी + ब्याज। हेडफ़ोन की असली 'कीमत' ₹3,000 से कहीं ज़्यादा है।"),
      B.idea("Before a non-essential buy, name the next best thing that money could do. If the purchase still wins, buy it with a clear conscience.",
             "किसी गैर-ज़रूरी खरीद से पहले, उस पैसे का अगला सबसे अच्छा उपयोग बताएँ। अगर फिर भी खरीद जीते, तो बेझिझक खरीदें।")
    ],
    quiz: [
      q(L("The true 'cost' of a purchase includes:","किसी खरीद की असली 'कीमत' में शामिल है:"),
        [L("Only the price tag","सिर्फ़ कीमत"), L("The price PLUS the next best use of that money","कीमत + उस पैसे का अगला सबसे अच्छा उपयोग"),
         L("Nothing extra","कुछ अतिरिक्त नहीं"), L("Only the tax","सिर्फ़ टैक्स")], 1,
        L("Opportunity cost adds the value of what you gave up to the sticker price.","अवसर लागत त्यागी गई चीज़ का मूल्य कीमत में जोड़ती है।"))
    ]
  },
  "1.4": {
    blocks: [
      B.h("Why waiting is so powerful","इंतज़ार इतना ताक़तवर क्यों है"),
      B.p("Delaying a purchase does three things at once: it often kills the urge entirely (a lot of 'wants' fade in a day), it gives you time to compare and find it cheaper, and it lets the money keep working (in savings or toward a goal). Patience is not 'missing out' — it's stacking three advantages.",
          "खरीद टालना तीन काम एक साथ करता है: अक्सर इच्छा ही खत्म हो जाती है, तुलना का समय मिलता है, और पैसा काम करता रहता है। धैर्य 'चूकना' नहीं — तीन फ़ायदे जोड़ना है।"),
      B.ol([L("Feel the urge → start a 24–48 hour timer.","इच्छा हो → 24–48 घंटे का टाइमर शुरू करें।"),
            L("Write down what goal this money is meant for.","लिखें कि यह पैसा किस लक्ष्य के लिए है।"),
            L("If you still want it after the timer AND it fits your budget, buy it.","टाइमर के बाद भी चाहिए और बजट में हो, तो खरीदें।")]),
      B.caseb("Two friends each get ₹500/week. Aman spends ₹250 on treats; Bilal spends ₹100. Neither earns more, but after 6 months Bilal has ₹3,600 more — purely from waiting and choosing. That ₹3,600 paid his exam form fees while Aman borrowed for his.",
             "दो दोस्तों को ₹500/हफ़्ता मिलता है। अमन ₹250 ट्रीट पर, बिलाल ₹100। कोई ज़्यादा नहीं कमाता, पर 6 महीने में बिलाल के पास ₹3,600 ज़्यादा — सिर्फ़ इंतज़ार और चुनाव से।")
    ],
    quiz: [
      q(L("Delaying a non-essential purchase by a day mainly helps because:","गैर-ज़रूरी खरीद एक दिन टालना मदद करता है क्योंकि:"),
        [L("Prices always rise","कीमतें हमेशा बढ़ती हैं"), L("The urge often fades and you can compare options","इच्छा अक्सर खत्म होती है और तुलना कर सकते हैं"),
         L("Shops give free items","दुकानें मुफ़्त देती हैं"), L("It is required by law","कानून ज़रूरी है")], 1,
        L("Most impulse 'wants' weaken within a day, and waiting gives time to find better value.","ज़्यादातर आवेगी चाहतें एक दिन में कमज़ोर पड़ती हैं।"))
    ]
  },
  "1.5": {
    blocks: [
      B.h("Turn every vague wish into a plan","हर अस्पष्ट इच्छा को योजना बनाएँ"),
      B.p("A SMART goal is really a wish with the maths filled in. Always convert the target into a per-month and per-week number — that is the part you actually act on. 'Save ₹24,000 in a year' becomes ₹2,000/month becomes about ₹65/day. The big number motivates; the small number is doable.",
          "SMART लक्ष्य असल में गणित भरी हुई इच्छा है। लक्ष्य को हमेशा प्रति-माह और प्रति-सप्ताह में बदलें। '₹24,000 साल में' = ₹2,000/माह = ~₹65/दिन।"),
      B.table([L("Vague wish","अस्पष्ट इच्छा"),L("SMART version","SMART रूप")],[
        [L("\"Save for a phone\"","\"फ़ोन के लिए बचत\""),L("\"₹15,000 in 10 months = ₹1,500/month\"","\"₹15,000, 10 माह = ₹1,500/माह\"")],
        [L("\"Build some savings\"","\"कुछ बचत\""),L("\"₹6,000 emergency fund in 6 months = ₹1,000/month\"","\"₹6,000 आपात फंड, 6 माह = ₹1,000/माह\"")]
      ]),
      B.warn("If the monthly number is impossible for your income, the goal isn't 'wrong' — just stretch the deadline or lower the target until the monthly figure is realistic. A plan you can keep beats a perfect plan you abandon.",
             "अगर मासिक राशि आपकी आय से असंभव है, तो लक्ष्य 'ग़लत' नहीं — समयसीमा बढ़ाएँ या लक्ष्य घटाएँ। टिकने वाली योजना, छोड़ी गई 'परफेक्ट' योजना से बेहतर है।")
    ],
    quiz: [
      q(L("The most useful step after setting a goal amount and deadline is to:","लक्ष्य राशि और समयसीमा तय करने के बाद सबसे उपयोगी कदम:"),
        [L("Forget about it","भूल जाना"), L("Convert it into a monthly and weekly amount","मासिक व साप्ताहिक राशि में बदलना"),
         L("Double the target","लक्ष्य दोगुना करना"), L("Tell no one","किसी को न बताना")], 1,
        L("The per-week number is what you actually act on day to day.","साप्ताहिक राशि ही रोज़ अमल में आती है।"))
    ]
  },
  "1.6": {
    blocks: [
      B.h("Make progress visible","प्रगति दिखाई दे"),
      B.p("Goals fail silently when you can't see them. Pick ONE visible tracker: a savings 'thermometer' you colour in, a calendar where you tick each saving day, or a note on your phone. Seeing the line move is what keeps the habit alive on low-motivation days.",
          "लक्ष्य चुपचाप टूटते हैं जब वे दिखते नहीं। एक दिखने वाला ट्रैकर चुनें: रंग भरने वाला थर्मामीटर, कैलेंडर, या फ़ोन नोट। रेखा बढ़ते देखना ही कम-उत्साह वाले दिनों में आदत बचाता है।"),
      B.idea("Build in 'life happens' room from the start: plan to hit your goal in, say, 11 months but tell yourself 12 is fine. One bad month then doesn't break the plan.",
             "शुरू से 'ज़िंदगी होती है' की गुंजाइश रखें: 11 महीने का प्लान बनाएँ पर 12 भी ठीक मानें। एक बुरा महीना योजना नहीं तोड़ेगा।")
    ],
    quiz: [
      q(L("A good way to keep a long savings goal alive is to:","लंबे बचत लक्ष्य को जीवित रखने का अच्छा तरीका:"),
        [L("Hide it and hope","छुपाकर उम्मीद करना"), L("Use a visible tracker and allow some slack in the timeline","दिखने वाला ट्रैकर और समय में थोड़ी छूट"),
         L("Only save if you feel like it","मन हो तभी बचत"), L("Make the deadline as tight as possible","समयसीमा जितनी सख़्त हो"),], 1,
        L("Visibility sustains motivation, and built-in slack survives a bad month.","दृश्यता उत्साह बनाए रखती है, और छूट बुरे महीने को झेलती है।"))
    ]
  },
  "1.7": {
    blocks: [
      B.h("Your 'money story' can be rewritten","आपकी 'पैसा कहानी' दोबारा लिखी जा सकती है"),
      B.p("Most people carry a hidden 'money story' from childhood — 'we're always short', 'money is stressful', 'saving is for rich people'. These beliefs quietly drive decisions. A growth mindset means noticing the story and choosing a new line: 'I am someone who learns and improves with money.' Habits, not background, decide outcomes over time.",
          "ज़्यादातर लोग बचपन से छिपी 'पैसा कहानी' ढोते हैं — 'हम हमेशा तंग हैं', 'बचत अमीरों के लिए है'। ये मान्यताएँ चुपचाप फैसले चलाती हैं। विकास मानसिकता यानी कहानी को पहचानकर नई पंक्ति चुनना: 'मैं पैसे के साथ सीखता और सुधरता हूँ।'"),
      B.caseb("After one bad month where she overspent her savings, Meena's first thought was 'I always fail at this.' She rewrote it: 'What triggered it? A festival sale. Next month I'll set a festival budget in advance.' That single reframe — from verdict to lesson — is the whole skill.",
             "एक बुरे महीने के बाद मीना का पहला विचार था 'मैं हमेशा असफल होती हूँ।' उसने इसे बदला: 'क्या कारण था? त्योहार सेल। अगली बार पहले से त्योहार बजट बनाऊँगी।' फैसले से सबक तक — यही पूरा कौशल है।")
    ],
    quiz: [
      q(L("A growth mindset treats a money mistake as:","विकास मानसिकता पैसे की ग़लती को मानती है:"),
        [L("Proof you'll always fail","सबूत कि आप हमेशा असफल होंगे"), L("Information about a trigger you can plan for next time","अगली बार के लिए कारण की जानकारी"),
         L("Someone else's fault","किसी और की ग़लती"), L("A reason to quit","छोड़ने का कारण")], 1,
        L("Reframing 'I failed' into 'what triggered this?' is the core growth-mindset move.","'मैं असफल' को 'कारण क्या था?' में बदलना ही मुख्य कदम है।"))
    ]
  }
});

/* ===================== MODULE 2 — Money, Income & Goals ===================== */
Object.assign(DEEP, {
  "2.1": {
    blocks: [
      B.h("Money is trust you can carry","पैसा वह भरोसा है जिसे आप ले जा सकते हैं"),
      B.p("A ₹100 note has almost no value as paper — it works because everyone trusts everyone else will accept it. That's the real invention: shared trust that lets strangers trade without knowing each other. UPI is the same trust, now digital — your phone proves the money is real so a shopkeeper accepts it instantly.",
          "₹100 के नोट का काग़ज़ के रूप में कोई मूल्य नहीं — यह इसलिए चलता है क्योंकि सब भरोसा करते हैं कि बाक़ी इसे स्वीकारेंगे। यही असली आविष्कार है: साझा भरोसा। UPI वही भरोसा है, अब डिजिटल।"),
      B.idea("This is why scams attack trust, not money: a fake 'bank' message or fake UPI request tries to borrow that trust to move real money out of your account.",
             "इसीलिए ठगी भरोसे पर हमला करती है, पैसे पर नहीं: नक़ली 'बैंक' संदेश उसी भरोसे को उधार लेकर आपका असली पैसा निकालता है।")
    ],
    quiz: [
      q(L("Fundamentally, money works because:","मूल रूप से पैसा चलता है क्योंकि:"),
        [L("Paper is valuable","काग़ज़ मूल्यवान है"), L("People trust others will accept it","लोग भरोसा करते हैं कि बाक़ी इसे लेंगे"),
         L("The government prints a lot","सरकार बहुत छापती है"), L("It is shiny","यह चमकीला है")], 1,
        L("Shared trust in acceptance is what gives money its value.","स्वीकृति में साझा भरोसा ही पैसे को मूल्य देता है।"))
    ]
  },
  "2.2": {
    blocks: [
      B.h("Why India went digital so fast","भारत इतनी तेज़ी से डिजिटल क्यों हुआ"),
      B.p("Digital money removed three old problems at once: you don't need exact change, you don't risk carrying cash, and a record is created automatically (useful for budgeting and proof of payment). With UPI, even a tea stall can accept ₹10 instantly and for free — which is why digital payments spread to small towns and street vendors, not just cities.",
          "डिजिटल पैसे ने तीन पुरानी समस्याएँ एक साथ हटाईं: सही खुल्ले की ज़रूरत नहीं, नक़दी का जोखिम नहीं, और रिकॉर्ड अपने-आप बनता है। UPI से चाय की दुकान भी ₹10 तुरंत और मुफ़्त ले सकती है।")
    ],
    quiz: [
      q(L("One real advantage of UPI over cash for a small vendor is:","छोटे विक्रेता के लिए UPI का एक असली फ़ायदा:"),
        [L("It needs exact change","सही खुल्ले की ज़रूरत"), L("It is instant, free and creates a record","तुरंत, मुफ़्त और रिकॉर्ड बनाता है"),
         L("It can be faked easily","आसानी से नक़ली होता है"), L("It only works in big cities","सिर्फ़ बड़े शहरों में")], 1,
        L("Instant, low-cost, recorded payments are why UPI reached small vendors.","तुरंत, कम-लागत, रिकॉर्डेड भुगतान ने UPI को छोटे विक्रेताओं तक पहुँचाया।"))
    ]
  },
  "2.3": {
    blocks: [
      B.h("Gross vs take-home: the number that matters","सकल बनाम हाथ में आने वाला: असली आँकड़ा"),
      B.p("When you earn, the 'offer' figure and the money that actually reaches you can differ. Deductions (PF, tax, fees) or costs of earning (fuel for a delivery job, materials for a small business) come out first. Always budget on take-home income — what truly lands in your hand or account — not the headline number.",
          "कमाई में 'ऑफ़र' राशि और हाथ में आने वाला पैसा अलग हो सकते हैं। कटौतियाँ (PF, टैक्स, फ़ीस) या कमाने की लागत (ईंधन, सामग्री) पहले निकलती हैं। हमेशा हाथ में आने वाली आय पर बजट बनाएँ।"),
      B.eg("A delivery rider 'earns' ₹900 in a day but spends ₹150 on fuel and ₹50 on phone data to work. Real (net) income = ₹700. Budgeting on ₹900 would quietly create a ₹200/day hole.",
           "एक राइडर दिन में ₹900 'कमाता' है पर ₹150 ईंधन और ₹50 डेटा खर्च करता है। असली आय = ₹700। ₹900 पर बजट ₹200/दिन का गड्ढा बनाएगा।")
    ],
    quiz: [
      q(L("You should build your budget on:","आपको बजट बनाना चाहिए:"),
        [L("The headline/offer amount","ऑफ़र राशि पर"), L("Take-home income after deductions and costs of earning","कटौती व लागत के बाद हाथ में आने वाली आय पर"),
         L("What you hope to earn","जो उम्मीद हो"), L("Your friend's income","दोस्त की आय पर")], 1,
        L("Only net, take-home income is real money you can plan with.","सिर्फ़ हाथ में आने वाली आय ही असली योजना-योग्य पैसा है।"))
    ]
  },
  "2.4": {
    blocks: [
      B.h("Active income: trading hours for money","सक्रिय आय: घंटों के बदले पैसा"),
      B.p("Active income is powerful because it starts immediately and is reliable — but it has a hard ceiling: there are only 24 hours in a day, and you can't work all of them. This is exactly why people also try to build skills (which raise the value of each hour) and, later, some passive income (which isn't tied to hours).",
          "सक्रिय आय ताक़तवर है क्योंकि तुरंत शुरू और भरोसेमंद होती है — पर इसकी सीमा है: दिन में सिर्फ़ 24 घंटे। इसीलिए लोग कौशल बढ़ाते हैं (हर घंटे का मूल्य बढ़ता है) और बाद में कुछ निष्क्रिय आय बनाते हैं।"),
      B.idea("Raising your skill is the fastest realistic way to earn more from active income — a skilled electrician's hour is worth far more than an unskilled one's, for the same effort.",
             "कौशल बढ़ाना सक्रिय आय से ज़्यादा कमाने का सबसे तेज़ यथार्थ तरीका है — कुशल इलेक्ट्रिशियन का घंटा कहीं ज़्यादा क़ीमती है।")
    ],
    quiz: [
      q(L("The fastest realistic way to earn more from active income is usually to:","सक्रिय आय से ज़्यादा कमाने का सबसे तेज़ यथार्थ तरीका:"),
        [L("Work 24 hours a day","दिन में 24 घंटे काम"), L("Build a more valuable skill so each hour pays more","ज़्यादा क़ीमती कौशल बनाएँ"),
         L("Spend less on food","खाने पर कम खर्च"), L("Wait for luck","भाग्य का इंतज़ार")], 1,
        L("Skill raises the value of each hour, lifting the income ceiling.","कौशल हर घंटे का मूल्य बढ़ाकर आय की सीमा ऊपर करता है।"))
    ]
  },
  "2.5": {
    blocks: [
      B.h("Passive income usually needs a 'seed'","निष्क्रिय आय को आम तौर पर 'बीज' चाहिए"),
      B.p("Passive income almost always grows from a seed of either money or effort planted earlier: savings that earn interest, a small room rented out, or a one-time digital product (notes, a design template) sold many times. For most young earners the realistic first seed is simple: money in a savings account or FD earning interest while you sleep.",
          "निष्क्रिय आय लगभग हमेशा पहले बोए 'बीज' से उगती है: ब्याज कमाती बचत, किराए पर कमरा, या एक बार बना डिजिटल उत्पाद कई बार बिकता हुआ। ज़्यादातर युवाओं के लिए पहला बीज सरल है: बचत खाते/FD में पैसा जो सोते समय ब्याज कमाए।")
    ],
    quiz: [
      q(L("For most young earners, the most realistic first source of passive income is:","ज़्यादातर युवाओं के लिए निष्क्रिय आय का सबसे यथार्थ पहला स्रोत:"),
        [L("Owning many flats","कई फ़्लैट"), L("Interest on money kept in a savings account or FD","बचत खाते/FD पर ब्याज"),
         L("A famous YouTube channel","मशहूर यूट्यूब चैनल"), L("Winning a lottery","लॉटरी")], 1,
        L("Interest on savings is the simplest, accessible passive income to start with.","बचत पर ब्याज सबसे सरल, सुलभ निष्क्रिय आय है।"))
    ]
  },
  "2.6": {
    blocks: [
      B.h("Pay follows value and scarcity","वेतन मूल्य और दुर्लभता के अनुसार"),
      B.p("Two honest, hard-working people can earn very differently. Pay tends to track how much value the work creates for others and how rare the skill is. A skill that is both in demand and hard to find (so fewer people can do it) commands more. That's good news: it means you can deliberately raise your income by learning scarce, useful skills.",
          "दो ईमानदार, मेहनती लोग बहुत अलग कमा सकते हैं। वेतन इस पर निर्भर करता है कि काम दूसरों के लिए कितना मूल्य बनाता है और कौशल कितना दुर्लभ है। माँग में और दुर्लभ कौशल ज़्यादा दिलाता है।")
    ],
    quiz: [
      q(L("A skill tends to pay more when it is:","कौशल ज़्यादा दिलाता है जब वह:"),
        [L("Common and easy","आम और आसान"), L("In demand AND hard to find","माँग में और दुर्लभ"),
         L("Disliked by everyone","सबको नापसंद"), L("Very old","बहुत पुराना")], 1,
        L("High demand plus scarcity is what pushes pay up.","ज़्यादा माँग + दुर्लभता वेतन बढ़ाती है।"))
    ]
  },
  "2.7": {
    blocks: [
      B.h("Give every rupee a job before it arrives","हर रुपये को आने से पहले काम दें"),
      B.p("The Spend·Save·Share split works best when decided in advance, the moment income lands — not after spending. A simple starter rule for a first earner: the instant money arrives, immediately move the Save portion out of sight (a separate account), then live on the rest. Deciding first removes the daily willpower battle.",
          "Spend·Save·Share बँटवारा तब सबसे अच्छा चलता है जब आय आते ही पहले से तय हो — खर्च के बाद नहीं। पहला नियम: पैसा आते ही Save हिस्सा अलग खाते में हटाएँ, बाक़ी पर जिएँ।"),
      B.eg("Income ₹10,000. Rule: 70% Spend (₹7,000), 20% Save (₹2,000), 10% Share/buffer (₹1,000). The ₹2,000 leaves first, automatically — what you never see, you won't miss.",
           "आय ₹10,000। नियम: 70% खर्च (₹7,000), 20% बचत (₹2,000), 10% दान/बफ़र (₹1,000)। ₹2,000 पहले अपने-आप हट जाए।")
    ],
    quiz: [
      q(L("The Spend·Save·Share rule works best when the Save portion is:","Spend·Save·Share नियम तब सबसे अच्छा चलता है जब बचत हिस्सा:"),
        [L("Whatever is left at month-end","महीने के अंत में जो बचे"), L("Moved out automatically the moment income arrives","आय आते ही अपने-आप हट जाए"),
         L("Never actually saved","कभी सच में बचे नहीं"), L("Spent first","पहले खर्च हो")], 1,
        L("Saving first ('pay yourself first') beats hoping something is left over.","पहले बचत करना ही 'पहले खुद को देना' है।"))
    ]
  }
});

/* ===================== MODULE 3 — Budgeting & Smart Spending ===================== */
Object.assign(DEEP, {
  "3.1": {
    blocks: [
      B.h("A budget is permission, not punishment","बजट अनुमति है, सज़ा नहीं"),
      B.p("People resist budgets because they imagine 'no fun allowed'. The opposite is true: a budget is the document that gives you permission to spend on what you enjoy — guilt-free — because you've already protected your needs and savings. It moves you from anxious ('can I afford this?') to confident ('yes, that's what the fun category is for').",
          "लोग बजट से कतराते हैं क्योंकि सोचते हैं 'मज़े बंद'। उल्टा सच है: बजट वह दस्तावेज़ है जो आपको पसंदीदा चीज़ों पर बिना अपराधबोध खर्च की अनुमति देता है — क्योंकि ज़रूरतें और बचत पहले सुरक्षित हैं।"),
      B.idea("The goal of budgeting is not to spend as little as possible — it's to spend on purpose, so your money matches your priorities.",
             "बजट का लक्ष्य कम-से-कम खर्च नहीं — सोच-समझकर खर्च है, ताकि पैसा आपकी प्राथमिकताओं से मेल खाए।")
    ],
    quiz: [
      q(L("The real purpose of a budget is to:","बजट का असली उद्देश्य:"),
        [L("Stop you ever enjoying money","पैसे का मज़ा रोकना"), L("Let you spend on purpose, matching your priorities","सोच-समझकर खर्च, प्राथमिकताओं से मेल"),
         L("Make life stressful","ज़िंदगी तनावपूर्ण बनाना"), L("Only help rich people","सिर्फ़ अमीरों की मदद")], 1,
        L("Budgeting directs money to what matters — it's permission, not punishment.","बजट पैसे को ज़रूरी चीज़ों की ओर भेजता है।"))
    ]
  },
  "3.2": {
    blocks: [
      B.h("The two ways to fix negative cash flow","नकारात्मक नकदी-प्रवाह ठीक करने के दो तरीके"),
      B.p("If expenses are bigger than income, there are only ever two levers: raise income or cut expenses (or both). Most people can act on the expense lever faster — it's usually quicker to cut a ₹1,000/month subscription habit than to find ₹1,000 more income this week. But the strongest plans use both over time.",
          "अगर खर्च आय से ज़्यादा है, तो सिर्फ़ दो विकल्प हैं: आय बढ़ाएँ या खर्च घटाएँ। ज़्यादातर लोग खर्च वाला विकल्प तेज़ी से कर सकते हैं। पर मज़बूत योजनाएँ समय के साथ दोनों इस्तेमाल करती हैं।"),
      B.table([L("Lever","विकल्प"),L("Speed","गति"),L("Example","उदाहरण")],[
        [L("Cut expenses","खर्च घटाएँ"),L("Often immediate","अक्सर तुरंत"),L("Drop an unused ₹150 subscription","बेकार ₹150 सब्सक्रिप्शन हटाएँ")],
        [L("Raise income","आय बढ़ाएँ"),L("Slower, bigger","धीमा, बड़ा"),L("Add weekend tutoring/gig work","सप्ताहांत ट्यूशन/गिग")]
      ])
    ],
    quiz: [
      q(L("To fix negative cash flow, your only real levers are:","नकारात्मक नकदी-प्रवाह ठीक करने के असली विकल्प:"),
        [L("Borrow forever","हमेशा उधार"), L("Raise income, cut expenses, or both","आय बढ़ाएँ, खर्च घटाएँ, या दोनों"),
         L("Ignore it","अनदेखा करें"), L("Spend more","ज़्यादा खर्च")], 1,
        L("Every fix is some mix of earning more and spending less.","हर समाधान ज़्यादा कमाने और कम खर्च का मेल है।"))
    ]
  },
  "3.3": {
    blocks: [
      B.h("Why fixed vs variable changes your strategy","फिक्स्ड बनाम वेरिएबल रणनीति क्यों बदलता है"),
      B.p("Variable expenses (snacks, entertainment, transport) are where you have day-to-day control, so that's where quick savings live. Fixed expenses (rent, fees, a plan) are harder to change this week but give the biggest savings when you do renegotiate or downgrade them — e.g. switching to a cheaper mobile plan saves every single month, automatically.",
          "वेरिएबल खर्च (नाश्ता, मनोरंजन) पर रोज़ का नियंत्रण होता है, इसलिए तेज़ बचत यहीं। फिक्स्ड खर्च (किराया, फीस, प्लान) इस हफ़्ते बदलना मुश्किल, पर बदलने पर सबसे बड़ी बचत — जैसे सस्ता मोबाइल प्लान हर महीने अपने-आप बचाता है।")
    ],
    quiz: [
      q(L("Switching to a cheaper monthly mobile plan is powerful because it:","सस्ते मासिक मोबाइल प्लान पर जाना ताक़तवर है क्योंकि:"),
        [L("Saves once","एक बार बचाता है"), L("Saves automatically every month with no effort after","बाद में बिना मेहनत हर महीने बचाता है"),
         L("Raises your bill","बिल बढ़ाता है"), L("Has no effect","कोई असर नहीं")], 1,
        L("Cutting a fixed cost once keeps paying you back every month.","फिक्स्ड खर्च एक बार घटाना हर महीने लाभ देता है।"))
    ]
  },
  "3.4": {
    blocks: [
      B.h("Track for just 7 days — that's enough to see the leaks","सिर्फ़ 7 दिन ट्रैक करें — रिसाव दिखने को काफ़ी"),
      B.p("You don't need to track forever. A single honest week usually reveals 2–3 surprising 'leaks' you didn't know about. Write down EVERY rupee — yes, the ₹10 too. With UPI this is easy: your app history is an automatic tracker; just open it each night and total the small stuff.",
          "हमेशा ट्रैक करने की ज़रूरत नहीं। एक ईमानदार हफ़्ता आम तौर पर 2–3 चौंकाने वाले 'रिसाव' दिखा देता है। हर रुपया लिखें — ₹10 भी। UPI से आसान: ऐप हिस्ट्री अपने-आप ट्रैकर है।"),
      B.warn("The single biggest tracking mistake is ignoring cash and tiny UPI payments — those ₹10–₹30 buys are exactly where the hidden money goes.",
             "सबसे बड़ी ग़लती है नक़दी और छोटे UPI भुगतान को नज़रअंदाज़ करना — वही ₹10–₹30 की खरीद छिपा पैसा ले जाती है।")
    ],
    quiz: [
      q(L("To find your money leaks, you mainly need to track:","रिसाव खोजने के लिए मुख्यतः ट्रैक करें:"),
        [L("Only big bills","सिर्फ़ बड़े बिल"), L("Every rupee — especially the small/cash/UPI buys — for about a week","हर रुपया — खासकर छोटे — लगभग एक हफ़्ता"),
         L("Nothing","कुछ नहीं"), L("Only next year","सिर्फ़ अगले साल")], 1,
        L("The small, forgotten purchases over one honest week reveal the leaks.","एक हफ़्ते के छोटे, भूले खर्च रिसाव दिखाते हैं।"))
    ]
  },
  "3.5": {
    blocks: [
      B.h("The 50-30-20 starting point (adapt it)","50-30-20 शुरुआती बिंदु (अपनाएँ)"),
      B.p("A well-known beginner template splits take-home income into 50% needs, 30% wants, 20% savings. It's only a starting point — if your needs already eat 70%, start by saving even 5% and grow it. The exact numbers matter less than the habit of saving FIRST, every time money arrives.",
          "एक प्रसिद्ध शुरुआती ढाँचा: 50% ज़रूरतें, 30% चाहतें, 20% बचत। यह सिर्फ़ शुरुआत है — अगर ज़रूरतें 70% लें, तो 5% से शुरू करें और बढ़ाएँ। सटीक आँकड़ों से ज़्यादा ज़रूरी है हर बार पहले बचाना।"),
      B.table([L("Bucket","श्रेणी"),L("Share","हिस्सा"),L("On ₹8,000","₹8,000 पर")],[
        [L("Needs","ज़रूरतें"),L("50%","50%"),L("₹4,000","₹4,000")],
        [L("Wants","चाहतें"),L("30%","30%"),L("₹2,400","₹2,400")],
        [L("Savings","बचत"),L("20%","20%"),L("₹1,600","₹1,600")]
      ])
    ],
    quiz: [
      q(L("In the 50-30-20 rule, the 20% is for:","50-30-20 नियम में 20% किसके लिए:"),
        [L("Wants","चाहतें"), L("Savings","बचत"), L("Rent only","सिर्फ़ किराया"), L("Snacks","नाश्ता")], 1,
        L("50% needs, 30% wants, 20% savings — savings come out first.","50% ज़रूरतें, 30% चाहतें, 20% बचत।"))
    ]
  },
  "3.6": {
    blocks: [
      B.h("How shops are designed to make you spend","दुकानें खर्च कराने के लिए कैसे बनी होती हैं"),
      B.p("Spending traps are engineered, not accidental. Checkout counters stack cheap impulse items; 'sales' show a fake high 'original' price; apps save your card so buying takes one tap; and 'free delivery above ₹X' makes you add things you didn't want. Knowing the trick removes most of its power — name it, and you can resist it.",
          "खर्च के जाल इंजीनियर किए जाते हैं, संयोग नहीं। चेकआउट पर सस्ती आवेगी चीज़ें; 'सेल' में नक़ली ऊँची 'असली' कीमत; ऐप कार्ड सेव करके एक-टैप खरीद; '₹X से ऊपर मुफ़्त डिलीवरी' से बेकार चीज़ें जुड़वाना। चाल जानना ही बचाव है।"),
      B.idea("A simple defence: don't save your card details in shopping apps. The extra 30 seconds of typing the number is often enough time for an impulse to pass.",
             "सरल बचाव: शॉपिंग ऐप में कार्ड सेव न करें। नंबर टाइप करने के 30 सेकंड अक्सर आवेग टालने को काफ़ी हैं।")
    ],
    quiz: [
      q(L("'Free delivery above ₹499' often makes shoppers:","'₹499 से ऊपर मुफ़्त डिलीवरी' अक्सर कराती है:"),
        [L("Spend less","कम खर्च"), L("Add extra items they didn't plan to buy","बिना योजना की अतिरिक्त चीज़ें जोड़ना"),
         L("Cancel the order","ऑर्डर रद्द"), L("Save money overall","कुल बचत")], 1,
        L("To 'unlock' free delivery, people add unwanted items — spending more, not less.","मुफ़्त डिलीवरी के लिए लोग बेकार चीज़ें जोड़ते हैं — ज़्यादा खर्च।"))
    ]
  },
  "3.7": {
    blocks: [
      B.h("The 3 questions that stop 90% of regret buys","3 सवाल जो 90% पछतावे की खरीद रोकते हैं"),
      B.ol([L("Would I buy this at full price if there were no 'sale' or deadline?","अगर कोई 'सेल'/समयसीमा न हो तो क्या पूरी कीमत पर लेता?"),
            L("Where will this be in a month — used and loved, or forgotten in a drawer?","एक महीने बाद यह कहाँ होगा — इस्तेमाल में, या भूली हुई?"),
            L("What goal am I delaying to buy this today?","आज यह खरीदकर कौन सा लक्ष्य टाल रहा हूँ?")]),
      B.p("Asking these out loud, before paying, converts an emotional purchase into a rational one. Most impulse buys quietly fail at least one of the three — and that's your signal to walk away.",
          "भुगतान से पहले ये ज़ोर से पूछना भावनात्मक खरीद को तर्कसंगत बनाता है। ज़्यादातर आवेगी खरीद कम-से-कम एक सवाल में फेल होती हैं — यही संकेत है रुकने का।")
    ],
    quiz: [
      q(L("A good first question before an impulse buy is:","आवेगी खरीद से पहले अच्छा पहला सवाल:"),
        [L("\"Is it on sale?\"","\"क्या सेल पर है?\""), L("\"Would I buy this at full price without a deadline?\"","\"बिना समयसीमा पूरी कीमत पर लेता?\""),
         L("\"Do my friends have it?\"","\"दोस्तों के पास है?\""), L("\"Is it new?\"","\"क्या नया है?\"")], 1,
        L("Stripping away the 'deal' pressure reveals whether you truly want it.","'डील' का दबाव हटाने पर असली चाहत दिखती है।"))
    ]
  },
  "3.8": {
    blocks: [
      B.h("The monthly 10-minute money check","मासिक 10-मिनट मनी-चेक"),
      B.p("Once a month, spend ten minutes comparing what you planned with what actually happened. You're not looking to feel guilty — you're looking for ONE thing to adjust next month. Maybe food went over, so you raise that category and trim another. A budget you review and tweak beats a 'perfect' budget you wrote once and ignored.",
          "महीने में एक बार दस मिनट में योजना बनाम असल की तुलना करें। अपराधबोध नहीं, अगले महीने बदलने के लिए एक चीज़ खोजें। समीक्षा-योग्य बजट 'परफेक्ट' पर भूले बजट से बेहतर है।")
    ],
    quiz: [
      q(L("The point of a monthly budget review is to:","मासिक बजट समीक्षा का मक़सद:"),
        [L("Feel guilty about mistakes","ग़लतियों पर अपराधबोध"), L("Find one realistic adjustment for next month","अगले महीने के लिए एक यथार्थ बदलाव खोजना"),
         L("Quit budgeting","बजट छोड़ना"), L("Spend more","ज़्यादा खर्च")], 1,
        L("Review is for steady improvement, not self-blame.","समीक्षा निरंतर सुधार के लिए है, आत्म-दोष नहीं।"))
    ]
  }
});

/* ===================== MODULE 4 — Savings, Interest & Emergency Funds ===================== */
Object.assign(DEEP, {
  "4.1": {
    blocks: [
      B.h("Saving buys you something invisible: choices","बचत कुछ अदृश्य देती है: विकल्प"),
      B.p("The real product of saving isn't the rupees — it's options. Money in the bank lets you say no to a bad job, yes to an opportunity, and stay calm in an emergency. People without savings are forced to take whatever comes (a high-interest loan, exploitative work) because they have no cushion to wait for something better.",
          "बचत का असली उत्पाद रुपये नहीं — विकल्प हैं। बैंक में पैसा बुरी नौकरी को ना, अवसर को हाँ, और आपात में शांति देता है। बचत बिना लोग जो मिले वही लेने को मजबूर होते हैं।"),
      B.idea("This is why even a small emergency fund changes your life before it's ever spent — just knowing it's there removes daily fear and desperate decisions.",
             "इसीलिए छोटा आपात फंड खर्च होने से पहले ही ज़िंदगी बदलता है — बस मौजूद होना रोज़ का डर हटाता है।")
    ],
    quiz: [
      q(L("Beyond the rupees themselves, savings mainly give you:","रुपयों के अलावा, बचत मुख्यतः देती है:"),
        [L("Choices and the power to say no to bad options","विकल्प और बुरे विकल्पों को ना कहने की ताक़त"), L("Guaranteed wealth","गारंटीड दौलत"),
         L("A higher salary","ज़्यादा वेतन"), L("Nothing useful","कुछ उपयोगी नहीं")], 0,
        L("Savings buy options and calm — they let you wait for something better.","बचत विकल्प और शांति देती है।"))
    ]
  },
  "4.2": {
    blocks: [
      B.h("Make saving automatic, not a decision","बचत को निर्णय नहीं, स्वचालित बनाएँ"),
      B.p("Willpower runs out; automation doesn't. The strongest version of 'pay yourself first' is a standing instruction or auto-transfer that moves your savings the day income arrives — before you can spend it. When saving happens by default, you don't have to feel motivated every single month.",
          "इच्छाशक्ति खत्म होती है; स्वचालन नहीं। 'पहले खुद को देना' का सबसे मज़बूत रूप स्टैंडिंग इंस्ट्रक्शन है जो आय आते ही बचत हटा दे। जब बचत डिफ़ॉल्ट हो, हर महीने प्रेरित होने की ज़रूरत नहीं।"),
      B.caseb("Two cousins earn the same ₹12,000. Priya set up an auto-transfer of ₹1,500 on salary day; Sameer planned to 'save whatever's left'. After a year Priya has ₹18,000; Sameer has ₹0 — there was never anything 'left'.",
             "दो चचेरे भाई-बहन ₹12,000 कमाते हैं। प्रिया ने वेतन-दिन ₹1,500 ऑटो-ट्रांसफ़र लगाया; समीर ने 'जो बचे' सोचा। साल बाद प्रिया के पास ₹18,000; समीर के पास ₹0।")
    ],
    quiz: [
      q(L("The most reliable way to 'pay yourself first' is to:","'पहले खुद को देना' का सबसे भरोसेमंद तरीका:"),
        [L("Save only when motivated","सिर्फ़ प्रेरित होने पर"), L("Automate a transfer on income day, before you can spend","आय-दिन ऑटो-ट्रांसफ़र लगाएँ"),
         L("Save whatever is left","जो बचे वह बचाएँ"), L("Never use a bank","बैंक न इस्तेमाल करें")], 1,
        L("Automation removes the need for monthly willpower.","स्वचालन मासिक इच्छाशक्ति की ज़रूरत हटाता है।"))
    ]
  },
  "4.3": {
    blocks: [
      B.h("Why a bank beats a box at home","घर के डिब्बे से बैंक बेहतर क्यों"),
      B.p("Cash at home faces four quiet enemies: theft, loss/damage, the temptation to dip into it, and inflation (it earns nothing while prices rise). A savings account fixes all four — it's safer, it's harder to impulsively spend, and it pays a little interest. In India even a basic 'zero-balance' Jan Dhan account gives most of these benefits.",
          "घर की नक़दी के चार चुपके दुश्मन: चोरी, नुक़सान, खर्च का लालच, और महँगाई (कुछ नहीं कमाती)। बचत खाता चारों ठीक करता है। भारत में बेसिक 'ज़ीरो-बैलेंस' जन धन खाता भी ये लाभ देता है।")
    ],
    quiz: [
      q(L("Compared with cash at home, a savings account protects against all of these EXCEPT:","घर की नक़दी की तुलना में बचत खाता इनमें से किससे नहीं बचाता:"),
        [L("Theft and loss","चोरी और नुक़सान"), L("Temptation to overspend","ज़्यादा खर्च का लालच"),
         L("Earning some interest","कुछ ब्याज कमाना"), L("Making you instantly rich","तुरंत अमीर बनाना")], 3,
        L("It helps with safety, discipline and interest — not instant riches.","यह सुरक्षा, अनुशासन, ब्याज में मदद करता है — तुरंत दौलत नहीं।"))
    ]
  },
  "4.4": {
    blocks: [
      B.h("Interest, in one sentence","ब्याज, एक वाक्य में"),
      B.p("Interest is rent for money. When you save, the bank 'rents' your money and pays you rent (interest). When you borrow, you 'rent' the lender's money and pay them rent. Same idea, two directions — which is why the same concept makes saving good and high-interest borrowing dangerous.",
          "ब्याज पैसे का किराया है। बचत पर बैंक आपका पैसा 'किराए' पर लेता है और किराया (ब्याज) देता है। उधार पर आप पैसा किराए पर लेते हैं। एक ही विचार, दो दिशाएँ।"),
      B.eg("Simple interest worked twice: ₹8,000 at 7% for 2 years = 8000 × 0.07 × 2 = ₹1,120 interest → ₹9,120 total. The principal never changes in simple interest — only the original ₹8,000 earns.",
           "साधारण ब्याज: ₹8,000, 7%, 2 साल = 8000 × 0.07 × 2 = ₹1,120 → ₹9,120। मूलधन नहीं बदलता।")
    ],
    quiz: [
      q(L("₹8,000 at 7% simple interest for 2 years earns:","₹8,000, 7% साधारण ब्याज, 2 साल कमाता है:"),
        ["₹560","₹1,120","₹8,000","₹2,240"], 1,
        L("8000 × 0.07 × 2 = ₹1,120.","8000 × 0.07 × 2 = ₹1,120।")),
      q(L("A useful one-line definition of interest is:","ब्याज की उपयोगी एक-पंक्ति परिभाषा:"),
        [L("A government tax","सरकारी कर"), L("Rent paid for the use of money","पैसे के उपयोग का किराया"),
         L("A type of scam","ठगी"), L("Free money","मुफ़्त पैसा")], 1,
        L("Interest is rent for money — earned when saving, paid when borrowing.","ब्याज पैसे का किराया है।"))
    ]
  },
  "4.5": {
    blocks: [
      B.h("Compounding: interest earning its own interest","चक्रवृद्धि: ब्याज पर ब्याज"),
      B.p("With compound interest your interest also earns interest, so growth speeds up the longer you leave it. Early years look almost identical to simple interest — the magic is back-loaded, which is exactly why STARTING EARLY beats saving more later. Time is the ingredient you can't buy back.",
          "चक्रवृद्धि में ब्याज भी ब्याज कमाता है, इसलिए जितना लंबा छोड़ें उतनी तेज़ वृद्धि। शुरुआती साल साधारण ब्याज जैसे लगते हैं — जादू बाद में आता है, इसीलिए जल्दी शुरू करना ज़्यादा बचाने से बेहतर है।"),
      B.idea("Notice years 1 look identical, but by year 20 compounding is far ahead. The lesson: time matters more than the amount.",
             "साल 1 एक जैसे, पर साल 20 तक चक्रवृद्धि बहुत आगे। सबक: समय राशि से ज़्यादा मायने रखता है।")
    ],
    quiz: [
      q(L("Compound interest pulls far ahead of simple interest:","चक्रवृद्धि ब्याज साधारण से बहुत आगे निकलता है:"),
        [L("In the very first month","पहले ही महीने"), L("Only over long periods of time","सिर्फ़ लंबे समय में"),
         L("Never","कभी नहीं"), L("Only for the rich","सिर्फ़ अमीरों के लिए")], 1,
        L("The gap is small early and large later — time is the key ingredient.","अंतर शुरू में छोटा, बाद में बड़ा — समय कुंजी है।"))
    ]
  },
  "4.6": {
    blocks: [
      B.h("Match the savings home to the goal's timeline","बचत के घर को लक्ष्य की समयसीमा से मिलाएँ"),
      B.p("Where you keep savings should depend on when you'll need them. Money for a goal within a year should stay safe and easy to reach (savings account). Money you won't touch for a few years can earn more in a fixed deposit (FD) or recurring deposit (RD). Don't lock money you'll need next month, and don't leave long-term money idle earning almost nothing.",
          "बचत कहाँ रखें यह इस पर निर्भर करे कि कब चाहिए। एक साल के लक्ष्य का पैसा सुरक्षित और सुलभ (बचत खाता)। कुछ साल न छूने वाला पैसा FD/RD में ज़्यादा कमाए।")
    ],
    quiz: [
      q(L("Money you'll need for a goal in 8 months is best kept in:","8 महीने के लक्ष्य का पैसा सबसे अच्छा कहाँ:"),
        [L("A locked 5-year FD","5-साल लॉक FD"), L("A savings account (safe and easy to reach)","बचत खाता (सुरक्षित, सुलभ)"),
         L("Stocks","शेयर"), L("Cash under the bed","गद्दे के नीचे")], 1,
        L("Short-term money should stay safe and accessible, not locked or risky.","अल्पकालिक पैसा सुरक्षित व सुलभ रहे।"))
    ]
  },
  "4.7": {
    blocks: [
      B.h("Build the fund in stages so it never feels impossible","फंड को चरणों में बनाएँ ताकि असंभव न लगे"),
      B.p("Don't aim for '3 months of expenses' on day one — that number scares people into doing nothing. Climb a ladder instead: first ₹1,000 (covers a phone repair or doctor visit), then ₹5,000 (a small crisis), then one month of expenses, then more. Each rung is a real win, and the habit is built by the time you reach the top.",
          "पहले दिन '3 महीने का खर्च' का लक्ष्य न रखें — वह आँकड़ा डरा देता है। सीढ़ी चढ़ें: पहले ₹1,000, फिर ₹5,000, फिर एक महीने का खर्च, फिर ज़्यादा।"),
      B.warn("Keep the emergency fund in a SEPARATE account from daily spending. If it sits next to your UPI balance, it quietly gets spent on non-emergencies.",
             "आपात फंड को रोज़ के खर्च से अलग खाते में रखें। UPI बैलेंस के पास होगा तो गैर-आपात पर खर्च हो जाएगा।")
    ],
    quiz: [
      q(L("The best way to start an emergency fund is to:","आपात फंड शुरू करने का सबसे अच्छा तरीका:"),
        [L("Aim for 6 months' expenses immediately","तुरंत 6 महीने का लक्ष्य"), L("Climb a ladder of small targets (₹1,000 → ₹5,000 → 1 month)","छोटे लक्ष्यों की सीढ़ी"),
         L("Keep it with spending money","खर्च के पैसे के साथ रखें"), L("Skip it entirely","पूरी तरह छोड़ें")], 1,
        L("Small, winnable rungs build the fund and the habit without overwhelm.","छोटे जीतने योग्य चरण फंड और आदत बनाते हैं।"))
    ]
  },
  "4.8": {
    blocks: [
      B.h("Design a system so you don't rely on memory","ऐसा सिस्टम बनाएँ कि याद पर निर्भर न रहें"),
      B.p("The savers who succeed don't have more willpower — they have a better system. Attach saving to something that already happens (a cue): 'every salary day' or 'every Sunday'. Make the action tiny enough to never skip, and reward yourself by watching the tracker move. Cue → action → reward, repeated, becomes identity: 'I'm a saver.'",
          "सफल बचतकर्ताओं के पास ज़्यादा इच्छाशक्ति नहीं — बेहतर सिस्टम होता है। बचत को पहले से होने वाली चीज़ से जोड़ें (संकेत): 'हर वेतन-दिन'। क्रिया इतनी छोटी कि कभी न छूटे। संकेत → क्रिया → इनाम।")
    ],
    quiz: [
      q(L("Successful long-term savers mostly rely on:","सफल दीर्घकालिक बचतकर्ता मुख्यतः निर्भर करते हैं:"),
        [L("Huge willpower","भारी इच्छाशक्ति"), L("A simple repeated system (cue → action → reward)","सरल दोहराया सिस्टम"),
         L("A big salary","बड़ा वेतन"), L("Luck","भाग्य")], 1,
        L("Systems beat willpower — a cue-triggered habit needs no daily motivation.","सिस्टम इच्छाशक्ति से बेहतर है।"))
    ]
  }
});

/* ===================== MODULE 5 — Banking Basics & Digital Safety ===================== */
Object.assign(DEEP, {
  "5.1": {
    blocks: [
      B.h("What a bank actually does with your money","बैंक आपके पैसे का असल में क्या करता है"),
      B.p("A bank doesn't lock your notes in a drawer. It keeps your money safe on record, lends part of it to others, and pays you a little interest for the use. This is normal and regulated — it's how banks can offer free accounts and still pay interest. In India, deposits up to ₹5 lakh per bank are insured by the DICGC, so your basic savings are protected even if a bank fails.",
          "बैंक आपके नोट दराज़ में बंद नहीं रखता। यह आपका पैसा सुरक्षित रिकॉर्ड में रखता है, हिस्सा दूसरों को उधार देता है, और थोड़ा ब्याज देता है। भारत में हर बैंक में ₹5 लाख तक जमा DICGC द्वारा बीमित है।"),
      B.idea("Knowing deposits are insured up to ₹5 lakh is reassuring — but it's also a tell: any scheme offering far higher 'guaranteed' returns than a bank is taking on risk a bank won't.",
             "₹5 लाख तक बीमा आश्वस्त करता है — पर संकेत भी: बैंक से कहीं ज़्यादा 'गारंटीड' रिटर्न देने वाली योजना जोखिम ले रही है।")
    ],
    quiz: [
      q(L("In India, bank deposits are insured (by DICGC) up to:","भारत में बैंक जमा (DICGC) बीमित है:"),
        ["₹5,000","₹50,000","₹5 lakh per bank","Unlimited / असीमित"], 2,
        L("Up to ₹5 lakh per depositor per bank is insured, protecting basic savings.","प्रति बैंक प्रति जमाकर्ता ₹5 लाख तक बीमित।"))
    ]
  },
  "5.2": {
    blocks: [
      B.h("Which account should a first-timer open?","पहली बार में कौन सा खाता खोलें?"),
      B.p("For almost every student or first-time earner, the answer is a basic savings account — ideally a zero-balance / BSBDA (Basic Savings Bank Deposit Account, the Jan Dhan type) so you're never charged for falling below a minimum balance. Current accounts are built for businesses with many daily transactions and usually pay no interest, so they're the wrong fit for personal saving.",
          "लगभग हर छात्र/पहली बार कमाने वाले के लिए जवाब है बेसिक बचत खाता — आदर्श रूप से ज़ीरो-बैलेंस/BSBDA (जन धन प्रकार) ताकि न्यूनतम बैलेंस पर शुल्क न लगे। चालू खाता व्यवसायों के लिए है।")
    ],
    quiz: [
      q(L("To avoid minimum-balance penalties, a first-time earner should prefer a:","न्यूनतम-बैलेंस जुर्माने से बचने के लिए पहली बार कमाने वाला चुने:"),
        [L("Current account","चालू खाता"), L("Zero-balance basic savings (BSBDA / Jan Dhan) account","ज़ीरो-बैलेंस बेसिक बचत (BSBDA/जन धन)"),
         L("Business loan account","व्यवसाय ऋण खाता"), L("No account at all","कोई खाता नहीं")], 1,
        L("A zero-balance BSBDA avoids minimum-balance charges and suits personal saving.","ज़ीरो-बैलेंस BSBDA शुल्क से बचाता है।"))
    ]
  },
  "5.3": {
    blocks: [
      B.h("The 4 ATM habits that prevent fraud","धोखाधड़ी रोकने वाली 4 ATM आदतें"),
      B.ol([L("Cover the keypad with your other hand while typing the PIN.","PIN टाइप करते समय दूसरे हाथ से कीपैड ढकें।"),
            L("Never let a 'helpful stranger' touch your card or see your PIN.","किसी 'मददगार अजनबी' को कार्ड छूने या PIN देखने न दें।"),
            L("Check the card slot looks normal (no loose/extra attachment).","कार्ड स्लॉट सामान्य दिखे (कोई ढीला/अतिरिक्त उपकरण नहीं)।"),
            L("Take your card AND receipt; if the machine eats your card, call the bank, not a number on a sticker.","कार्ड और रसीद लें; कार्ड फँसे तो बैंक को कॉल करें, स्टिकर के नंबर पर नहीं।")]),
      B.warn("If a machine looks tampered with, or someone is hovering, cancel and use a different ATM — preferably one inside a bank branch.",
             "मशीन से छेड़छाड़ लगे या कोई मँडराए, तो रद्द कर दूसरा ATM इस्तेमाल करें — अधिमानतः बैंक शाखा के अंदर।")
    ],
    quiz: [
      q(L("If your card gets stuck in an ATM, you should call:","ATM में कार्ड फँसे तो कॉल करें:"),
        [L("A number on a sticker near the machine","मशीन के पास स्टिकर का नंबर"), L("Your bank's official helpline (on your card/app)","बैंक की आधिकारिक हेल्पलाइन"),
         L("A stranger nearby","पास खड़ा अजनबी"), L("No one","किसी को नहीं")], 1,
        L("Stickers can be placed by fraudsters; always use the official bank helpline.","स्टिकर ठग लगा सकते हैं; आधिकारिक हेल्पलाइन इस्तेमाल करें।"))
    ]
  },
  "5.4": {
    blocks: [
      B.h("The one UPI rule that prevents most scams","एक UPI नियम जो ज़्यादातर ठगी रोकता है"),
      B.p("Burn this in: you enter your UPI PIN ONLY to SEND money. Receiving money never needs your PIN — ever. Every 'enter PIN to get your refund / claim your prize / receive payment' message is a scam trying to make you pay them while you think you're being paid. When in doubt, you're sending, not receiving.",
          "याद रखें: UPI PIN सिर्फ़ पैसा भेजने के लिए। पैसा पाने के लिए PIN कभी नहीं चाहिए। 'रिफंड/इनाम/पेमेंट पाने के लिए PIN डालें' हर संदेश ठगी है।"),
      B.idea("Also pause on QR codes: scanning a QR is for PAYING someone. A stranger who asks you to scan their QR 'to receive money' has it backwards on purpose.",
             "QR पर भी रुकें: QR स्कैन करना किसी को भुगतान के लिए है। 'पैसा पाने के लिए मेरा QR स्कैन करो' कहने वाला जानबूझकर उल्टा कह रहा है।")
    ],
    quiz: [
      q(L("Someone says 'scan this QR code to RECEIVE your payment.' This is:","कोई कहे 'पेमेंट पाने के लिए यह QR स्कैन करो।' यह है:"),
        [L("Normal and safe","सामान्य और सुरक्षित"), L("A scam — scanning a QR pays money OUT","ठगी — QR स्कैन पैसा भेजता है"),
         L("Required by UPI","UPI में ज़रूरी"), L("A way to earn interest","ब्याज कमाने का तरीका")], 1,
        L("Scanning a QR / entering a PIN sends money out — never to receive.","QR स्कैन/PIN पैसा भेजता है — पाने को नहीं।"))
    ]
  },
  "5.5": {
    blocks: [
      B.h("Three habits that lock down online banking","ऑनलाइन बैंकिंग सुरक्षित करने की तीन आदतें"),
      B.ol([L("Use a long, unique password for banking — never the same one you use elsewhere.","बैंकिंग के लिए लंबा, अनूठा पासवर्ड — कहीं और वाला नहीं।"),
            L("Turn on two-factor authentication / OTP login so a stolen password alone isn't enough.","दो-कारक/OTP लॉगिन चालू करें ताकि अकेला चोरी पासवर्ड काफ़ी न हो।"),
            L("Only use the official app or type the website yourself — never log in via a link someone sent.","सिर्फ़ आधिकारिक ऐप/खुद टाइप की वेबसाइट — किसी के भेजे लिंक से लॉगिन नहीं।")]),
      B.warn("Avoid logging into your bank on public/free Wi-Fi. Use mobile data for anything involving money.",
             "सार्वजनिक/मुफ़्त Wi-Fi पर बैंक लॉगिन न करें। पैसे से जुड़े काम मोबाइल डेटा पर करें।")
    ],
    quiz: [
      q(L("A stolen password is far less dangerous if you have also enabled:","चोरी पासवर्ड कम ख़तरनाक है अगर आपने चालू किया हो:"),
        [L("A longer username","लंबा यूज़रनेम"), L("Two-factor authentication (OTP/second step)","दो-कारक प्रमाणीकरण (OTP)"),
         L("Public Wi-Fi","सार्वजनिक Wi-Fi"), L("Auto-saved cards","ऑटो-सेव कार्ड")], 1,
        L("2FA means a password alone can't get into your account.","2FA से अकेला पासवर्ड खाता नहीं खोल सकता।"))
    ]
  },
  "5.6": {
    blocks: [
      B.h("Every scam follows the same 3-step script","हर ठगी एक ही 3-चरण स्क्रिप्ट पर"),
      B.ol([L("HOOK — fear ('account blocked!') or greed ('you won ₹50,000!').","हुक — डर ('खाता बंद!') या लालच ('₹50,000 जीते!')।"),
            L("PRESSURE — a deadline to stop you thinking ('act in 10 minutes').","दबाव — सोचने से रोकने को समयसीमा ('10 मिनट में करें')।"),
            L("ASK — for an OTP/PIN/password, a fee, or to click a link.","माँग — OTP/PIN/पासवर्ड, फ़ीस, या लिंक क्लिक।")]),
      B.p("Once you can name the script, scams become obvious. If a message has a hook + a deadline + a request for a secret or a payment, it is a scam — stop and verify through official channels.",
          "स्क्रिप्ट पहचानते ही ठगी साफ़ दिखती है। हुक + समयसीमा + राज़/भुगतान की माँग = ठगी। रुकें और आधिकारिक माध्यम से जाँचें।")
    ],
    quiz: [
      q(L("A message has a scary hook, a 10-minute deadline, and asks for your OTP. It is:","संदेश में डरावना हुक, 10-मिनट समयसीमा, और OTP की माँग। यह है:"),
        [L("Probably genuine","शायद असली"), L("A scam following the standard hook–pressure–ask script","मानक हुक–दबाव–माँग ठगी"),
         L("A bank rule","बैंक नियम"), L("Harmless","हानिरहित")], 1,
        L("Hook + deadline + request for a secret is the universal scam pattern.","हुक + समयसीमा + राज़ की माँग सार्वभौमिक ठगी पैटर्न है।"))
    ]
  },
  "5.7": {
    blocks: [
      B.h("If you've been scammed: act in the first hour","अगर ठगे गए: पहले घंटे में कार्रवाई"),
      B.p("Speed limits the damage. Immediately: (1) call your bank to block the card/account and report the transaction, (2) change your passwords and UPI PIN, and (3) report to the national cyber-crime helpline 1930 or cybercrime.gov.in. Many fraudulent transfers can be paused or reversed if reported fast — don't waste time on embarrassment.",
          "गति नुक़सान सीमित करती है। तुरंत: (1) बैंक को कॉल कर कार्ड/खाता ब्लॉक कराएँ, (2) पासवर्ड व UPI PIN बदलें, (3) 1930 या cybercrime.gov.in पर रिपोर्ट करें। जल्दी रिपोर्ट पर कई ट्रांसफ़र रुक/वापस हो सकते हैं।"),
      B.idea("Save 1930 in your phone now, before you ever need it. In a panic, a saved number is one less thing to find.",
             "1930 अभी फ़ोन में सेव करें। घबराहट में सेव नंबर एक कम परेशानी।")
    ],
    quiz: [
      q(L("India's national helpline to report financial cyber-fraud is:","वित्तीय साइबर-धोखाधड़ी की रिपोर्ट के लिए भारत की हेल्पलाइन:"),
        ["100","1930","1800","9999"], 1,
        L("Call 1930 (or use cybercrime.gov.in) as fast as possible after a fraud.","धोखाधड़ी के बाद जल्द से जल्द 1930 पर कॉल करें।"))
    ]
  },
  "5.8": {
    blocks: [
      B.h("Read the message like a detective","संदेश को जासूस की तरह पढ़ें"),
      B.p("Slow down and inspect three things before reacting: WHO really sent it (a real bank uses a registered sender ID, not a personal mobile number), WHAT it wants (a secret, a fee, or a click?), and WHERE the link goes (odd, shortened or misspelt web addresses are red flags). Genuine institutions never mind you verifying independently — scammers hate it.",
          "प्रतिक्रिया से पहले तीन चीज़ें जाँचें: किसने भेजा (असली बैंक पंजीकृत सेंडर ID इस्तेमाल करता है, निजी मोबाइल नहीं), क्या चाहता है (राज़/फ़ीस/क्लिक?), लिंक कहाँ जाता है। असली संस्थान स्वतंत्र जाँच से नहीं डरते।")
    ],
    quiz: [
      q(L("A genuine bank SMS is most likely to come from:","असली बैंक SMS सबसे संभावित आता है:"),
        [L("A personal 10-digit mobile number","निजी 10-अंकीय मोबाइल नंबर"), L("A registered sender ID (e.g. 'VK-HDFCBK')","पंजीकृत सेंडर ID (जैसे 'VK-HDFCBK')"),
         L("WhatsApp from an unknown person","अनजान का WhatsApp"), L("A friend's number","दोस्त का नंबर")], 1,
        L("Banks use registered sender IDs; a personal mobile number is a red flag.","बैंक पंजीकृत सेंडर ID इस्तेमाल करते हैं।"))
    ]
  },
  "5.9": {
    blocks: [
      B.h("Compare on what actually costs you money","जो सच में पैसा लेता है उस पर तुलना करें"),
      B.p("When choosing a bank or account, look past the advertising and compare the things that hit your wallet: minimum-balance penalties, ATM/debit-card annual fees, charges for SMS alerts, and how good (and free) the mobile app + UPI experience is. For a small saver, a zero-fee account with a reliable app beats a fancy-sounding one with hidden charges.",
          "बैंक/खाता चुनते समय विज्ञापन से आगे देखें और जेब पर असर डालने वाली चीज़ें तुलना करें: न्यूनतम-बैलेंस जुर्माना, कार्ड वार्षिक शुल्क, SMS शुल्क, और ऐप+UPI कितना अच्छा (व मुफ़्त) है।")
    ],
    quiz: [
      q(L("For a small saver, the best account is usually the one with:","छोटे बचतकर्ता के लिए सबसे अच्छा खाता आम तौर पर:"),
        [L("The flashiest advertisement","सबसे चमकीला विज्ञापन"), L("Low/zero fees and a reliable free app","कम/शून्य शुल्क और भरोसेमंद मुफ़्त ऐप"),
         L("The most hidden charges","सबसे ज़्यादा छिपे शुल्क"), L("The biggest building","सबसे बड़ी इमारत")], 1,
        L("Low fees + a good free app matter far more than marketing.","कम शुल्क + अच्छा मुफ़्त ऐप विज्ञापन से ज़्यादा मायने रखते हैं।"))
    ]
  }
});

/* ===================== MODULE 6 — Debt, Borrowing & Credit ===================== */
Object.assign(DEEP, {
  "6.1": {
    blocks: [
      B.h("Borrowing spends your FUTURE income today","उधार आज आपकी भविष्य की आय खर्च करता है"),
      B.p("Every loan is a deal with your future self: you get money now, and your future income is committed to paying it back — plus interest. That can be worth it if the borrowing creates more value than it costs (a skill course that raises your earnings). It's dangerous when it funds something that's gone before the debt is repaid.",
          "हर ऋण आपके भविष्य से सौदा है: अभी पैसा, और भविष्य की आय चुकाने को बँधी — साथ ब्याज। यह तब सही है जब उधार लागत से ज़्यादा मूल्य बनाए। ख़तरनाक तब जब चीज़ ऋण चुकने से पहले ख़त्म हो जाए।")
    ],
    quiz: [
      q(L("Taking a loan most accurately means you are:","ऋण लेने का सबसे सटीक अर्थ:"),
        [L("Getting free money","मुफ़्त पैसा"), L("Committing part of your future income to repayment plus interest","भविष्य की आय का हिस्सा चुकौती + ब्याज को देना"),
         L("Earning interest","ब्याज कमाना"), L("Avoiding all risk","सारा जोखिम टालना")], 1,
        L("A loan trades future income (plus interest) for money today.","ऋण भविष्य की आय (+ब्याज) को आज के पैसे से बदलता है।"))
    ]
  },
  "6.2": {
    blocks: [
      B.h("The honest test for 'good' vs 'bad' debt","'अच्छा' बनाम 'बुरा' कर्ज़ की ईमानदार जाँच"),
      B.p("Ask one question: will the thing I'm borrowing for still have value AFTER I've finished repaying it? An education or a tool that earns money usually will — that's productive (good) debt. A party, a gadget you'll replace, or a holiday usually won't — that's consumption (bad) debt. Same loan amount, completely different wisdom.",
          "एक सवाल पूछें: जिसके लिए उधार ले रहा हूँ, क्या चुकाने के बाद भी उसका मूल्य रहेगा? शिक्षा/कमाऊ औज़ार — हाँ (अच्छा कर्ज़)। पार्टी/गैजेट/छुट्टी — नहीं (बुरा कर्ज़)।"),
      B.warn("Beware the trap of 'low EMI'. A small monthly payment can hide a huge total cost if the loan runs for years — always ask the TOTAL you'll repay, not just the monthly figure.",
             "'कम EMI' के जाल से बचें। छोटी मासिक किश्त वर्षों चलने पर भारी कुल लागत छिपा सकती है — हमेशा कुल चुकौती पूछें।")
    ],
    quiz: [
      q(L("The clearest test of 'good' debt is whether the thing bought:","'अच्छे' कर्ज़ की सबसे साफ़ जाँच:"),
        [L("Looks impressive","प्रभावशाली दिखे"), L("Still has value after the loan is fully repaid","ऋण चुकने के बाद भी मूल्य रखे"),
         L("Was on sale","सेल पर था"), L("Has a low EMI","कम EMI"), ], 1,
        L("Productive debt buys lasting value; consumption debt outlives the thing it bought.","उत्पादक कर्ज़ टिकाऊ मूल्य खरीदता है।"))
    ]
  },
  "6.3": {
    blocks: [
      B.h("Focus on the total, not the monthly","कुल पर ध्यान दें, मासिक पर नहीं"),
      B.p("Lenders advertise the monthly payment because it sounds small. The number that tells the truth is the TOTAL repayment = principal + all interest. A ₹50,000 loan repaid over 4 years at a high rate can cost ₹70,000+ total — that extra ₹20,000 is the real price of borrowing. Always compute total repayment before agreeing.",
          "ऋणदाता मासिक किश्त दिखाते हैं क्योंकि छोटी लगती है। सच बताने वाला आँकड़ा है कुल चुकौती = मूलधन + सारा ब्याज। ₹50,000 का ऋण 4 साल ऊँची दर पर ₹70,000+ पड़ सकता है।"),
      B.eg("₹50,000 at 24%/year for 3 years ≈ EMI ₹1,962 → total repaid ≈ ₹70,600. You pay about ₹20,600 just in interest — that's the true cost of the loan.",
           "₹50,000, 24%/साल, 3 साल ≈ EMI ₹1,962 → कुल ≈ ₹70,600। लगभग ₹20,600 सिर्फ़ ब्याज।")
    ],
    quiz: [
      q(L("Which number best reveals the true cost of a loan?","ऋण की असली लागत कौन सा आँकड़ा बताता है?"),
        [L("The monthly EMI","मासिक EMI"), L("The total repayment (principal + all interest)","कुल चुकौती (मूलधन + सारा ब्याज)"),
         L("The bank's logo","बैंक का लोगो"), L("The loan's name","ऋण का नाम")], 1,
        L("Total repayment exposes how much the borrowing actually costs.","कुल चुकौती असली लागत दिखाती है।"))
    ]
  },
  "6.4": {
    blocks: [
      B.h("The EMI trade-off: time vs total cost","EMI का सौदा: समय बनाम कुल लागत"),
      B.p("Stretching a loan over more years lowers each EMI but raises the total interest, because you're 'renting' the money for longer. Shorter loans pinch monthly but cost far less overall. The skill is choosing the shortest term whose EMI you can comfortably afford — even when income dips.",
          "ऋण को ज़्यादा वर्षों में खींचने से हर EMI घटती है पर कुल ब्याज बढ़ता है, क्योंकि पैसा ज़्यादा समय 'किराए' पर। छोटे ऋण मासिक चुभते हैं पर कुल कम पड़ते हैं। कौशल: सबसे छोटी अवधि जिसकी EMI आराम से वहन हो।"),
      B.table([L("Term","अवधि"),L("Monthly EMI","मासिक EMI"),L("Total interest","कुल ब्याज")],[
        [L("Shorter","छोटी"),L("Higher","ज़्यादा"),L("Lower","कम")],
        [L("Longer","लंबी"),L("Lower","कम"),L("Higher","ज़्यादा")]
      ])
    ],
    quiz: [
      q(L("Choosing a longer loan term usually means:","लंबी ऋण अवधि चुनने का आम तौर पर अर्थ:"),
        [L("Lower EMI but more total interest","कम EMI पर ज़्यादा कुल ब्याज"), L("Lower EMI and less total interest","कम EMI और कम कुल ब्याज"),
         L("No interest","कोई ब्याज नहीं"), L("Instant payoff","तुरंत चुकता")], 0,
        L("Longer = smaller monthly payments but a bigger total interest bill.","लंबी = छोटी किश्त पर बड़ा कुल ब्याज।"))
    ]
  },
  "6.5": {
    blocks: [
      B.h("Your credit score is a trust number","आपका क्रेडिट स्कोर एक भरोसा-संख्या है"),
      B.p("In India, credit bureaus like CIBIL keep a score (commonly 300–900) that summarises how reliably you repay. Lenders check it before approving loans and to set your interest rate — a higher score can mean cheaper loans, a lower one can mean rejection or costly rates. The single biggest factor is simple: pay every bill and EMI ON TIME.",
          "भारत में CIBIL जैसे ब्यूरो स्कोर (आम तौर पर 300–900) रखते हैं जो दिखाता है कि आप कितने भरोसेमंद हैं। ऊँचा स्कोर सस्ता ऋण, नीचा अस्वीकृति/महँगी दर। सबसे बड़ा कारक सरल: हर बिल व EMI समय पर चुकाएँ।"),
      B.idea("You don't need to be rich to have a great score — you need to be reliable. On-time payments matter more than income.",
             "बढ़िया स्कोर के लिए अमीर नहीं, भरोसेमंद होना ज़रूरी है। समय पर भुगतान आय से ज़्यादा मायने रखता है।")
    ],
    quiz: [
      q(L("In India, a credit score (e.g. CIBIL) usually ranges:","भारत में क्रेडिट स्कोर (जैसे CIBIL) आम तौर पर:"),
        ["0–100","300–900","1–10","Unlimited / असीमित"], 1,
        L("CIBIL scores commonly run 300–900; on-time payments raise them.","CIBIL स्कोर आम तौर पर 300–900; समय पर भुगतान बढ़ाता है।"))
    ]
  },
  "6.6": {
    blocks: [
      B.h("The minimum-payment trap, with numbers","न्यूनतम-भुगतान जाल, आँकड़ों के साथ"),
      B.p("A credit card's 'minimum due' (often ~5%) is designed to keep you in debt. Pay only that, and the rest rolls over at very high interest (commonly 30–42% per year in India). A ₹20,000 balance paid at the minimum can take years and cost more in interest than the original purchase. The rule: clear the FULL statement balance every month, or don't put it on the card.",
          "क्रेडिट कार्ड का 'न्यूनतम देय' (अक्सर ~5%) आपको कर्ज़ में रखने के लिए बना है। सिर्फ़ वह चुकाएँ तो बाक़ी बहुत ऊँचे ब्याज (भारत में आम तौर पर 30–42%/साल) पर आगे बढ़ता है। नियम: हर महीने पूरा बिल चुकाएँ।"),
      B.warn("Treat a credit card like a debit card: only buy what you could pay for in cash today, and pay the full balance before the due date.",
             "क्रेडिट कार्ड को डेबिट कार्ड की तरह मानें: सिर्फ़ वह खरीदें जो आज नक़द दे सकें, और पूरा बिल समय पर चुकाएँ।")
    ],
    quiz: [
      q(L("Paying only a credit card's 'minimum due' each month:","हर महीने सिर्फ़ कार्ड का 'न्यूनतम देय' चुकाना:"),
        [L("Clears the debt quickly","कर्ज़ जल्दी ख़त्म"), L("Keeps you in debt at very high interest","ऊँचे ब्याज पर कर्ज़ में रखता है"),
         L("Earns you rewards only","सिर्फ़ इनाम देता है"), L("Is required by law","कानूनन ज़रूरी")], 1,
        L("The minimum is designed to roll the balance over at 30–42% interest.","न्यूनतम बैलेंस को ऊँचे ब्याज पर आगे बढ़ाने के लिए है।"))
    ]
  },
  "6.7": {
    blocks: [
      B.h("BNPL is a loan wearing a friendly mask","BNPL दोस्ताना मुखौटे में ऋण है"),
      B.p("'Buy Now, Pay Later' feels free because nothing leaves your account today — but it is borrowing, with late fees and sometimes interest, and it reports to credit bureaus. Splitting a ₹6,000 phone into '₹1,500 × 4' makes it feel cheaper, so people buy more than they would with cash. Track every BNPL commitment as debt, because that's what it is.",
          "'अभी खरीदें, बाद में चुकाएँ' मुफ़्त लगता है क्योंकि आज कुछ नहीं कटता — पर यह उधार है, लेट फीस व कभी ब्याज के साथ, और क्रेडिट ब्यूरो को रिपोर्ट होता है। हर BNPL को कर्ज़ की तरह ट्रैक करें।")
    ],
    quiz: [
      q(L("Compared with paying cash, BNPL tends to make people:","नक़द की तुलना में BNPL लोगों को कराता है:"),
        [L("Spend less","कम खर्च"), L("Spend more, because the cost feels smaller and delayed","ज़्यादा खर्च, क्योंकि लागत छोटी व बाद की लगती है"),
         L("Earn interest","ब्याज कमाना"), L("Avoid all debt","सारा कर्ज़ टालना")], 1,
        L("Delayed, split payments reduce the 'pain' and encourage overspending.","विलंबित, बँटा भुगतान ज़्यादा खर्च को बढ़ावा देता है।"))
    ]
  },
  "6.8": {
    blocks: [
      B.h("The debt spiral, and how to break it","कर्ज़ का भँवर, और इसे तोड़ना"),
      B.p("A debt trap forms when you borrow to repay earlier debt — each new loan adds interest, so the total grows faster than you can pay. Warning signs: missing payments, using one card/app to pay another, and balances that climb every month. The way out is to stop adding new debt, list every loan, and attack the highest-interest one first while paying minimums on the rest.",
          "कर्ज़ का जाल तब बनता है जब आप पुराना कर्ज़ चुकाने को उधार लेते हैं — हर नया ऋण ब्याज जोड़ता है। चेतावनी: किश्तें छूटना, एक से दूसरा चुकाना, बढ़ता बैलेंस। रास्ता: नया कर्ज़ रोकें, सब सूचीबद्ध करें, सबसे ऊँचे ब्याज पर पहले हमला।"),
      B.idea("If debt already feels out of control, that's not a moral failure — it's a maths problem with a method. List, prioritise the costliest interest, and get free help if needed (banks have grievance cells; 1930 for fraud-related debt).",
             "अगर कर्ज़ बेक़ाबू लगे, यह नैतिक असफलता नहीं — एक विधि वाली गणित समस्या है। सूची बनाएँ, सबसे महँगे ब्याज को प्राथमिकता दें, ज़रूरत हो तो मदद लें।")
    ],
    quiz: [
      q(L("When paying off multiple debts, a sensible strategy is to:","कई कर्ज़ चुकाते समय समझदार रणनीति:"),
        [L("Ignore the interest rates","ब्याज दरें अनदेखी करें"), L("Attack the highest-interest debt first, paying minimums on the rest","सबसे ऊँचे ब्याज पर पहले हमला, बाक़ी पर न्यूनतम"),
         L("Borrow more to feel better","और उधार लें"), L("Pay them in random order","किसी भी क्रम में")], 1,
        L("Killing the costliest interest first shrinks the total fastest.","सबसे महँगा ब्याज पहले ख़त्म करना कुल को तेज़ी से घटाता है।"))
    ]
  },
  "6.9": {
    blocks: [
      B.h("The 5-question check before you sign anything","कुछ भी साइन करने से पहले 5-सवाल जाँच"),
      B.ol([L("Do I truly need this now, or can it wait while I save?","क्या यह अभी सच में चाहिए, या बचत तक रुक सकता है?"),
            L("What is the TOTAL I'll repay (not just the EMI)?","कुल कितना चुकाऊँगा (सिर्फ़ EMI नहीं)?"),
            L("Can I afford the EMI even if my income drops next month?","अगले महीने आय गिरे तब भी EMI वहन कर सकता हूँ?"),
            L("Is the lender legitimate and the rate reasonable (not a 10%/month 'instant loan' app)?","ऋणदाता वैध और दर उचित है (10%/माह 'इंस्टैंट लोन' ऐप नहीं)?"),
            L("Have I read the fees, penalties and the full terms?","क्या मैंने शुल्क, जुर्माने और पूरी शर्तें पढ़ीं?")]),
      B.warn("Be very wary of instant-loan apps that approve in minutes, demand access to your contacts/photos, and charge huge rates. Prefer banks, NBFCs you can verify, or formal schemes.",
             "मिनटों में मंज़ूर करने, संपर्क/फ़ोटो की पहुँच माँगने और भारी दर लेने वाले इंस्टैंट-लोन ऐप से बहुत सावधान। बैंक, सत्यापित NBFC या औपचारिक योजनाएँ चुनें।")
    ],
    quiz: [
      q(L("A loan app that approves in 2 minutes, wants access to your contacts, and charges very high rates is:","2 मिनट में मंज़ूरी, संपर्क की पहुँच, बहुत ऊँची दर वाला लोन ऐप:"),
        [L("A great deal","बढ़िया सौदा"), L("A major red flag — prefer banks/verified lenders","बड़ा ख़तरा — बैंक/सत्यापित ऋणदाता चुनें"),
         L("Required for a good score","अच्छे स्कोर के लिए ज़रूरी"), L("Always safe","हमेशा सुरक्षित")], 1,
        L("Predatory instant-loan apps are a classic debt trap — avoid them.","शोषक इंस्टैंट-लोन ऐप कर्ज़-जाल हैं — बचें।"))
    ]
  }
});

/* ===================== MODULE 7 — Risk, Insurance & Scams ===================== */
Object.assign(DEEP, {
  "7.1": {
    blocks: [
      B.h("You manage risk every day without noticing","आप रोज़ अनजाने में जोखिम संभालते हैं"),
      B.p("Locking your phone, saving a backup, wearing a helmet, keeping some cash spare — these are all risk management. The four tools are: avoid (don't take the risk), reduce (lower the chance), transfer (insurance), and accept (keep a buffer for small ones). Good financial life isn't risk-free; it's risk-managed.",
          "फ़ोन लॉक, बैकअप, हेलमेट, थोड़ी अतिरिक्त नक़दी — ये सब जोखिम प्रबंधन हैं। चार उपकरण: टालें, घटाएँ, स्थानांतरित करें (बीमा), स्वीकारें (छोटे के लिए बफ़र)।")
    ],
    quiz: [
      q(L("Keeping a small emergency buffer for minor surprises is which risk strategy?","छोटी आकस्मिकताओं के लिए बफ़र रखना कौन सी रणनीति?"),
        [L("Avoid","टालें"), L("Accept (and prepare for) the risk","स्वीकारें (और तैयारी)"),
         L("Transfer","स्थानांतरित"), L("Ignore","अनदेखा")], 1,
        L("Small, affordable risks are best 'accepted' with a buffer rather than insured.","छोटे जोखिम बफ़र से 'स्वीकारे' जाते हैं।"))
    ]
  },
  "7.2": {
    blocks: [
      B.h("Insure the catastrophes, budget for the rest","आपदाओं का बीमा, बाक़ी के लिए बजट"),
      B.p("Use the likelihood × impact idea to decide. High-impact, low-likelihood events (a hospital stay, a house fire) can wipe out years of savings, so they're worth transferring to insurance. Low-impact events (a cracked screen) are cheaper to just pay from your emergency fund than to insure. Spend insurance money on what you can't afford to lose.",
          "संभावना × प्रभाव से तय करें। ऊँचे-प्रभाव, कम-संभावना घटनाएँ (अस्पताल, आग) वर्षों की बचत मिटा सकती हैं — बीमा करें। कम-प्रभाव (टूटी स्क्रीन) आपात फंड से चुकाना सस्ता।")
    ],
    quiz: [
      q(L("Insurance makes the most sense for events that are:","बीमा सबसे ज़्यादा उन घटनाओं के लिए जो:"),
        [L("Cheap and frequent","सस्ती और बार-बार"), L("Rare but financially devastating","दुर्लभ पर वित्तीय रूप से विनाशकारी"),
         L("Impossible","असंभव"), L("Always happening","हमेशा होने वाली")], 1,
        L("Transfer the big, rare, unaffordable losses; self-fund the small ones.","बड़े, दुर्लभ नुक़सान बीमा करें; छोटे खुद चुकाएँ।"))
    ]
  },
  "7.3": {
    blocks: [
      B.h("How insurance actually works: shared risk","बीमा असल में कैसे: साझा जोखिम"),
      B.p("Thousands of people each pay a small premium into a common pool. Most won't face the big event this year, so their premiums help pay the few who do. You're not 'wasting' money if you don't claim — you bought protection and peace of mind, the same way a helmet you never crash in wasn't wasted. The key terms: premium (what you pay), cover (what's protected), claim (the request when something happens), exclusion (what's NOT covered — always read these).",
          "हज़ारों लोग छोटा प्रीमियम साझा पूल में डालते हैं। ज़्यादातर को बड़ी घटना नहीं होती, इसलिए उनका प्रीमियम कुछ प्रभावितों को मदद करता है। दावा न करना 'बर्बादी' नहीं — आपने सुरक्षा खरीदी। मुख्य शब्द: प्रीमियम, कवर, दावा, अपवाद (हमेशा पढ़ें)।")
    ],
    quiz: [
      q(L("The part of a policy that lists what is NOT covered is the:","पॉलिसी का वह हिस्सा जो बताता है क्या कवर नहीं:"),
        [L("Premium","प्रीमियम"), L("Exclusions","अपवाद"), L("Claim","दावा"), L("Bonus","बोनस")], 1,
        L("Always read the exclusions — they decide when a claim can be refused.","अपवाद हमेशा पढ़ें — ये तय करते हैं कब दावा अस्वीकृत हो।"))
    ]
  },
  "7.4": {
    blocks: [
      B.h("Why health cover matters most for low-income families","कम-आय परिवारों के लिए स्वास्थ्य बीमा सबसे ज़रूरी क्यों"),
      B.p("A single hospital admission is one of the biggest causes of families falling into debt in India. Health insurance turns an unpredictable, possibly ruinous bill into a small, predictable premium. India's government scheme Ayushman Bharat (PM-JAY) offers eligible families health cover of up to ₹5 lakh/year — worth checking if you or your family qualify.",
          "भारत में परिवारों के कर्ज़ में गिरने का एक बड़ा कारण अस्पताल का एक खर्च है। स्वास्थ्य बीमा अप्रत्याशित, संभवतः बर्बाद करने वाले बिल को छोटे, निश्चित प्रीमियम में बदलता है। आयुष्मान भारत (PM-JAY) पात्र परिवारों को ₹5 लाख/साल तक कवर देता है।")
    ],
    quiz: [
      q(L("India's government health scheme PM-JAY (Ayushman Bharat) offers eligible families cover up to:","भारत की PM-JAY (आयुष्मान भारत) पात्र परिवारों को कवर देती है:"),
        ["₹5,000/year","₹50,000/year","₹5 lakh/year","No cover"], 2,
        L("PM-JAY provides up to ₹5 lakh per family per year for eligible households.","PM-JAY पात्र परिवारों को ₹5 लाख/साल तक देती है।"))
    ]
  },
  "7.5": {
    blocks: [
      B.h("Life insurance is income protection for the people you support","जीवन बीमा आप पर निर्भर लोगों की आय सुरक्षा है"),
      B.p("Life insurance isn't for you — it's for whoever depends on your income. If no one relies on your earnings yet, you may not need much. If you support parents, a spouse or children, term insurance (pure, low-cost cover) replaces your income if you're gone. Avoid expensive 'investment+insurance' combos as a beginner; simple term cover gives the most protection per rupee.",
          "जीवन बीमा आपके लिए नहीं — उनके लिए जो आपकी आय पर निर्भर हैं। अगर कोई निर्भर नहीं, तो शायद ज़्यादा ज़रूरत नहीं। टर्म बीमा (शुद्ध, कम-लागत) आपकी आय की जगह लेता है। महँगे 'निवेश+बीमा' कॉम्बो से बचें।")
    ],
    quiz: [
      q(L("For most beginners who need life cover, the most protection per rupee comes from:","जीवन बीमा चाहने वाले शुरुआती के लिए प्रति-रुपया सबसे ज़्यादा सुरक्षा:"),
        [L("Expensive investment+insurance plans","महँगे निवेश+बीमा प्लान"), L("Simple, low-cost term insurance","सरल, कम-लागत टर्म बीमा"),
         L("No insurance","कोई बीमा नहीं"), L("Lottery tickets","लॉटरी")], 1,
        L("Pure term cover maximises protection per rupee for beginners.","शुद्ध टर्म कवर प्रति-रुपया सुरक्षा अधिकतम करता है।"))
    ]
  },
  "7.6": {
    blocks: [
      B.h("Protect the assets you couldn't easily replace","ऐसी संपत्ति बचाएँ जिसे आसानी से न बदल सकें"),
      B.p("Property insurance matters most for things whose loss you couldn't absorb: a home, a vehicle you earn with, business stock. For a delivery rider, the two-wheeler is income itself — insuring it (beyond the legally required third-party cover) protects the very thing that pays the bills. Match the cover to what you genuinely couldn't afford to lose.",
          "संपत्ति बीमा उन चीज़ों के लिए सबसे ज़रूरी जिनका नुक़सान आप झेल न सकें: घर, कमाऊ वाहन, व्यापार का माल। डिलीवरी राइडर के लिए दोपहिया आय ही है — उसका बीमा वही चीज़ बचाता है जो बिल चुकाती है।")
    ],
    quiz: [
      q(L("For a delivery rider, insuring the two-wheeler matters because it:","राइडर के लिए दोपहिया का बीमा ज़रूरी क्योंकि वह:"),
        [L("Looks good","अच्छा दिखता है"), L("Is the very asset that earns their income","वही संपत्ति है जो आय कमाती है"),
         L("Is cheap to replace","बदलना सस्ता है"), L("Is never at risk","कभी जोखिम में नहीं")], 1,
        L("Insure income-producing assets you couldn't easily afford to replace.","कमाऊ संपत्ति का बीमा करें जिसे बदलना मुश्किल हो।"))
    ]
  },
  "7.7": {
    blocks: [
      B.h("Scams hijack emotion to bypass thinking","ठगी सोच को छोड़कर भावना पर हमला"),
      B.p("Every scam tries to flood you with one strong feeling — fear, greed, urgency or sympathy — because emotion switches off careful thinking. The defence is simple and mechanical: when a message makes you feel a rush, that's the cue to SLOW DOWN, not speed up. Real opportunities and real institutions can wait an hour while you verify.",
          "हर ठगी एक तीव्र भावना भरने की कोशिश करती है — डर, लालच, जल्दबाज़ी या सहानुभूति — क्योंकि भावना सावधान सोच बंद कर देती है। बचाव सरल: जब संदेश हड़बड़ी कराए, वही संकेत है धीमे होने का।")
    ],
    quiz: [
      q(L("When a money message makes you feel a sudden rush of fear or excitement, the right move is to:","जब कोई पैसा-संदेश अचानक डर/उत्साह भरे, सही कदम:"),
        [L("Act immediately","तुरंत कार्रवाई"), L("Slow down and verify before doing anything","धीमे होकर पहले जाँचें"),
         L("Share your OTP","OTP साझा करें"), L("Pay the fee","फ़ीस चुकाएँ")], 1,
        L("The emotional rush is the scam's tool — slowing down defeats it.","भावनात्मक हड़बड़ी ठगी का औज़ार है — धीमे होना हराता है।"))
    ]
  },
  "7.8": {
    blocks: [
      B.h("If returns sound impossible, they are","अगर रिटर्न असंभव लगे, तो है"),
      B.p("Real investments carry risk and grow gradually. Any scheme promising high, 'guaranteed', risk-free returns — 'double your money in 3 months', fixed 10%/month — is almost always a Ponzi: early investors are paid with later investors' money until it collapses and most people lose everything. The test: ask exactly HOW the returns are generated and WHO regulates it. No clear answer = walk away.",
          "असली निवेश में जोखिम होता है और धीरे बढ़ता है। ऊँचा, 'गारंटीड', बिना-जोखिम रिटर्न का वादा — '3 महीने में पैसा दोगुना', तय 10%/माह — लगभग हमेशा पोंज़ी है। जाँच: पूछें रिटर्न कैसे बनता है और कौन नियंत्रित करता है।"),
      B.warn("In India, check whether an investment entity is registered with the regulator (SEBI for markets, RBI for deposits, IRDAI for insurance). Unregistered 'schemes' offering fixed high returns are a major scam category.",
             "भारत में जाँचें कि निवेश इकाई नियामक (बाज़ार SEBI, जमा RBI, बीमा IRDAI) से पंजीकृत है या नहीं। तय ऊँचा रिटर्न देती अपंजीकृत 'योजनाएँ' बड़ी ठगी हैं।")
    ],
    quiz: [
      q(L("A scheme promising a fixed '10% per month, guaranteed, no risk' is most likely:","'10% प्रति माह, गारंटीड, बिना जोखिम' देने वाली योजना संभवतः:"),
        [L("A great safe investment","बढ़िया सुरक्षित निवेश"), L("A Ponzi/scam — impossible returns","पोंज़ी/ठगी — असंभव रिटर्न"),
         L("A normal bank FD","सामान्य FD"), L("Government-backed","सरकार समर्थित")], 1,
        L("Guaranteed high, risk-free returns don't exist — that's the Ponzi signature.","गारंटीड ऊँचा बिना-जोखिम रिटर्न मौजूद नहीं — पोंज़ी पहचान।"))
    ]
  },
  "7.9": {
    blocks: [
      B.h("Build all four layers, in order","चारों परतें क्रम से बनाएँ"),
      B.p("Strong protection is layered, and the order matters because each layer is cheaper than the next. Start with free habits (locks, passwords, careful spending), then a small emergency fund (handles most surprises), then insurance for the big rare disasters, and scam awareness running through all of it. Most people are far safer after just layers 1 and 2 — and those cost almost nothing.",
          "मज़बूत सुरक्षा परतों में होती है, और क्रम मायने रखता है क्योंकि हर परत अगली से सस्ती है। मुफ़्त आदतें → छोटा आपात फंड → बड़े दुर्लभ के लिए बीमा → हर जगह ठगी-जागरूकता। परत 1 और 2 के बाद ही ज़्यादातर लोग कहीं सुरक्षित।")
    ],
    quiz: [
      q(L("In the four layers of protection, the cheapest first layer is:","सुरक्षा की चार परतों में सबसे सस्ती पहली परत:"),
        [L("Insurance","बीमा"), L("Free good habits (locks, passwords, careful spending)","मुफ़्त अच्छी आदतें"),
         L("Buying stocks","शेयर खरीदना"), L("A bigger loan","बड़ा ऋण")], 1,
        L("Habits cost nothing yet prevent a huge share of losses — start there.","आदतें मुफ़्त हैं पर बड़ा हिस्सा बचाती हैं।"))
    ]
  }
});

/* ===================== MODULE 8 — Investing & Building Wealth ===================== */
Object.assign(DEEP, {
  "8.1": {
    blocks: [
      B.h("Saving protects; investing grows — you need both","बचत बचाती है; निवेश बढ़ाता है — दोनों चाहिए"),
      B.p("Saving keeps money safe and available for the short term; investing accepts some ups and downs in exchange for higher growth over the long term. The reason you can't only save is inflation: at ~6% inflation, money left idle loses about half its buying power in roughly 12 years. For goals 5+ years away, careful investing helps your money at least keep pace with rising prices.",
          "बचत अल्पकाल के लिए पैसा सुरक्षित रखती है; निवेश दीर्घकाल में ज़्यादा वृद्धि के बदले उतार-चढ़ाव स्वीकारता है। सिर्फ़ बचत काफ़ी नहीं क्योंकि महँगाई: ~6% पर बेकार पैसा ~12 साल में लगभग आधी ताक़त खो देता है।")
    ],
    quiz: [
      q(L("The main reason long-term goals usually need investing (not just saving) is:","दीर्घकालिक लक्ष्यों को निवेश की ज़रूरत का मुख्य कारण:"),
        [L("Banks are unsafe","बैंक असुरक्षित"), L("Inflation erodes idle cash, so money must grow to keep its value","महँगाई बेकार नक़दी घटाती है"),
         L("Investing has no risk","निवेश में जोखिम नहीं"), L("Saving is illegal","बचत अवैध")], 1,
        L("To beat inflation over years, money needs to grow — that's investing's job.","महँगाई हराने को पैसे को बढ़ना होता है — यही निवेश है।"))
    ]
  },
  "8.2": {
    blocks: [
      B.h("Risk and return are two ends of one stick","जोखिम और रिटर्न एक ही छड़ी के दो सिरे"),
      B.p("You cannot get high expected returns without accepting higher ups and downs (volatility) — anyone promising both is lying. The skill isn't avoiding risk; it's taking the RIGHT amount for your goal and timeline. Money you need next year belongs somewhere safe; money for 20 years away can ride out the bumps in higher-growth assets.",
          "ऊँचे अपेक्षित रिटर्न बिना ज़्यादा उतार-चढ़ाव (अस्थिरता) के नहीं मिलते — दोनों का वादा करने वाला झूठ बोल रहा है। कौशल जोखिम टालना नहीं, अपने लक्ष्य के लिए सही मात्रा लेना है।")
    ],
    quiz: [
      q(L("Anyone promising HIGH returns with NO risk is:","ऊँचा रिटर्न बिना किसी जोखिम का वादा करने वाला:"),
        [L("A smart advisor","समझदार सलाहकार"), L("Misleading you — high return always carries higher risk","गुमराह कर रहा — ऊँचा रिटर्न ज़्यादा जोखिम के साथ"),
         L("A government bank","सरकारी बैंक"), L("Always right","हमेशा सही")], 1,
        L("Risk and return move together; 'high return, no risk' is a red flag.","जोखिम-रिटर्न साथ चलते हैं; 'ऊँचा रिटर्न बिना जोखिम' ख़तरा है।"))
    ]
  },
  "8.3": {
    blocks: [
      B.h("Inflation is the silent return you must beat","महँगाई वह मौन रिटर्न जिसे हराना है"),
      B.p("What matters isn't the headline (nominal) return but the REAL return — what's left after inflation. An 8% return with 6% inflation is only ~2% real growth. A savings account paying 3% during 6% inflation is actually LOSING about 3% of buying power each year. Always ask: is this beating inflation?",
          "मायने रखता है असली (वास्तविक) रिटर्न — महँगाई के बाद बचा। 8% रिटर्न, 6% महँगाई = ~2% असली वृद्धि। 6% महँगाई में 3% देता बचत खाता असल में हर साल ~3% ताक़त खो रहा है।")
    ],
    quiz: [
      q(L("A savings account paying 3% when inflation is 6% means your money is:","6% महँगाई में 3% देता बचत खाता मतलब पैसा:"),
        [L("Growing in real value","असली मूल्य में बढ़ रहा"), L("Losing about 3% of buying power per year","हर साल ~3% ताक़त खो रहा"),
         L("Doubling","दोगुना हो रहा"), L("Unaffected","अप्रभावित")], 1,
        L("Real return = nominal − inflation = 3% − 6% = −3%.","असली रिटर्न = 3% − 6% = −3%।"))
    ]
  },
  "8.4": {
    blocks: [
      B.h("FDs and RDs: safe, predictable, but inflation-limited","FD और RD: सुरक्षित, अनुमेय, पर महँगाई-सीमित"),
      B.p("A Fixed Deposit (FD) locks a lump sum for a set time at a known rate; a Recurring Deposit (RD) lets you deposit a fixed amount monthly — great for disciplined small savers. Both are low-risk and predictable, ideal for short-to-medium goals and emergency funds. Their limit: returns are modest and may barely beat inflation, so they're for safety, not long-term wealth growth.",
          "FD एकमुश्त रक़म तय समय/दर पर लॉक करती है; RD हर महीने तय राशि जमा कराती है — अनुशासित छोटे बचतकर्ताओं के लिए बढ़िया। दोनों कम-जोखिम, अल्प-मध्यम लक्ष्यों के लिए आदर्श। सीमा: रिटर्न मामूली।")
    ],
    quiz: [
      q(L("A Recurring Deposit (RD) is especially good for someone who wants to:","RD खासकर उसके लिए अच्छा जो चाहता है:"),
        [L("Gamble for high returns","ऊँचे रिटर्न का जुआ"), L("Save a fixed amount every month with low risk","हर महीने तय राशि कम-जोखिम पर बचाना"),
         L("Avoid all saving","सारी बचत टालना"), L("Borrow money","पैसा उधार")], 1,
        L("RDs build a disciplined monthly savings habit at low risk.","RD कम-जोखिम पर मासिक बचत आदत बनाता है।"))
    ]
  },
  "8.5": {
    blocks: [
      B.h("Mutual funds & SIPs: the beginner's on-ramp","म्यूचुअल फंड व SIP: शुरुआती का रास्ता"),
      B.p("A mutual fund pools many people's money and a professional spreads it across many companies/bonds — instant diversification you couldn't get alone. The beginner-friendly way to invest is an SIP (Systematic Investment Plan): a fixed amount (even ₹500) auto-invested every month. SIPs turn investing into a habit and smooth out market ups and downs by buying a little at many different prices.",
          "म्यूचुअल फंड कई लोगों का पैसा जोड़कर पेशेवर उसे कई कंपनियों/बॉन्ड में फैलाता है — तुरंत विविधीकरण। शुरुआती-अनुकूल तरीका SIP: तय राशि (₹500 भी) हर महीने अपने-आप निवेश। SIP निवेश को आदत बनाता है।"),
      B.idea("An SIP of even ₹500/month, started young and kept up for years, can grow far more than a larger amount started late — because of compounding and time.",
             "₹500/माह की SIP भी, जवानी में शुरू कर सालों चलाई जाए, देर से शुरू बड़ी राशि से ज़्यादा बढ़ सकती है — चक्रवृद्धि व समय के कारण।")
    ],
    quiz: [
      q(L("An SIP (Systematic Investment Plan) means:","SIP का अर्थ:"),
        [L("Investing a lump sum once","एक बार एकमुश्त निवेश"), L("Auto-investing a fixed amount every month","हर महीने तय राशि अपने-आप निवेश"),
         L("A type of loan","ऋण का प्रकार"), L("A savings account","बचत खाता")], 1,
        L("SIPs invest a fixed sum monthly, building a habit and averaging prices.","SIP हर महीने तय राशि निवेश करता है।"))
    ]
  },
  "8.6": {
    blocks: [
      B.h("Know what you actually own","जानें आप असल में क्या रखते हैं"),
      B.p("Stocks are part-ownership of a company — you share in its growth but also its losses (higher risk, higher potential reward). Bonds are loans to a company or government that pay interest — steadier, lower reward. Cash is safe but barely grows; real estate can grow and earn rent but is costly and hard to sell quickly. There's no 'best' asset — only the right mix for your goal and timeline.",
          "शेयर कंपनी का आंशिक स्वामित्व — वृद्धि व नुक़सान दोनों में हिस्सा (ज़्यादा जोखिम/इनाम)। बॉन्ड कंपनी/सरकार को ऋण जो ब्याज दे — स्थिर, कम इनाम। नक़दी सुरक्षित पर बमुश्किल बढ़े; रियल एस्टेट बढ़े व किराया दे पर महँगा।")
    ],
    quiz: [
      q(L("Owning a share of stock means you own:","शेयर रखने का मतलब आप रखते हैं:"),
        [L("A loan to the company","कंपनी को ऋण"), L("A small piece of the company itself","कंपनी का छोटा हिस्सा"),
         L("A government bond","सरकारी बॉन्ड"), L("A savings account","बचत खाता")], 1,
        L("A stock is part-ownership; a bond is a loan. Know the difference.","शेयर स्वामित्व; बॉन्ड ऋण।"))
    ]
  },
  "8.7": {
    blocks: [
      B.h("Diversify so one bad bet can't sink you","विविधीकरण ताकि एक बुरा दाँव न डुबोए"),
      B.p("Diversification means spreading money across different investments so that one failure doesn't wipe you out. Putting all your savings into a single 'hot tip' stock — or a friend's business, or one crypto coin — is the opposite, and it's how people lose everything. A simple mutual fund already diversifies for you across dozens of companies.",
          "विविधीकरण यानी पैसा अलग-अलग निवेशों में फैलाना ताकि एक की असफलता सब न मिटाए। सारी बचत एक 'हॉट टिप' शेयर — या दोस्त के व्यापार, या एक क्रिप्टो — में डालना उल्टा है। सरल म्यूचुअल फंड पहले से विविधता देता है।"),
      B.warn("Diversification reduces risk but never removes it — and it doesn't make a bad, high-fee or fraudulent product good. Diversify among sensible investments, not scams.",
             "विविधीकरण जोखिम घटाता है पर हटाता नहीं — और बुरे/ठगी उत्पाद को अच्छा नहीं बनाता।")
    ],
    quiz: [
      q(L("Putting your entire savings into one 'hot tip' stock is:","सारी बचत एक 'हॉट टिप' शेयर में डालना:"),
        [L("Smart diversification","समझदार विविधीकरण"), L("The opposite of diversification — very risky","विविधीकरण के उल्टा — बहुत जोखिम"),
         L("Guaranteed profit","गारंटीड लाभ"), L("Risk-free","बिना जोखिम")], 1,
        L("Concentrating everything in one bet is exactly what diversification avoids.","एक दाँव में सब लगाना वही है जो विविधीकरण टालता है।"))
    ]
  },
  "8.8": {
    blocks: [
      B.h("Time in the market beats timing the market","बाज़ार में समय, बाज़ार का समय भाँपने से बेहतर"),
      B.p("Trying to guess the perfect moment to buy and sell almost always loses to simply investing steadily and staying invested for years. The biggest gains come from consistency and patience while compounding works — not from clever moves. The common mistakes are emotional: panic-selling when prices fall, and chasing whatever's trending.",
          "खरीदने-बेचने का सही पल भाँपना लगभग हमेशा नियमित निवेश और वर्षों टिके रहने से हार जाता है। सबसे बड़ा लाभ निरंतरता व धैर्य से आता है — चतुर चालों से नहीं। आम ग़लतियाँ भावनात्मक: गिरने पर घबराकर बेचना, ट्रेंड के पीछे भागना।")
    ],
    quiz: [
      q(L("For long-term wealth, the most reliable approach is:","दीर्घकालिक संपत्ति के लिए सबसे भरोसेमंद तरीका:"),
        [L("Guessing the perfect buy/sell moment","सही खरीद/बेच पल भाँपना"), L("Investing steadily and staying invested for years","नियमित निवेश और वर्षों टिके रहना"),
         L("Panic-selling when prices drop","गिरने पर घबराकर बेचना"), L("Chasing trends","ट्रेंड के पीछे भागना")], 1,
        L("Consistency + time lets compounding work; market-timing usually loses.","निरंतरता + समय चक्रवृद्धि चलाते हैं।"))
    ]
  },
  "8.9": {
    blocks: [
      B.h("The order of operations for a first-time investor","पहली बार निवेशक के लिए कदमों का क्रम"),
      B.ol([L("First, build a small emergency fund (you should never be forced to sell investments in a crisis).","पहले छोटा आपात फंड (संकट में निवेश बेचने को मजबूर न हों)।"),
            L("Clear any high-interest debt — paying off 30% credit-card debt is a guaranteed 30% 'return'.","ऊँचे ब्याज का कर्ज़ चुकाएँ — 30% कार्ड कर्ज़ चुकाना गारंटीड 30% 'रिटर्न' है।"),
            L("Then start a small monthly SIP into a diversified fund matched to your goal's timeline.","फिर लक्ष्य की समयसीमा से मेल खाती विविध फंड में छोटी मासिक SIP शुरू करें।"),
            L("Increase the amount as your income grows; review once a year, not every day.","आय बढ़ने पर राशि बढ़ाएँ; साल में एक बार समीक्षा करें, रोज़ नहीं।")]),
      B.idea("Paying off a 30%-interest debt is mathematically a better, safer 'investment' than chasing a risky 15% return. Clear the costly debt first.",
             "30% ब्याज कर्ज़ चुकाना जोखिमी 15% रिटर्न से गणितीय रूप से बेहतर, सुरक्षित 'निवेश' है।")
    ],
    quiz: [
      q(L("Before investing in markets, a beginner should first:","बाज़ार में निवेश से पहले शुरुआती को पहले:"),
        [L("Spend their savings","बचत खर्च करनी"), L("Build a small emergency fund and clear high-interest debt","छोटा आपात फंड बनाना व ऊँचे ब्याज का कर्ज़ चुकाना"),
         L("Borrow to invest","निवेश को उधार"), L("Put everything in one stock","सब एक शेयर में")], 1,
        L("Safety foundation first: emergency fund, then kill costly debt, then invest.","पहले सुरक्षा नींव: आपात फंड, फिर कर्ज़, फिर निवेश।"))
    ]
  }
});

/* ===================== APPLY THE DEPTH LAYER ===================== */
(function applyDeep(){
  function findLesson(id){
    for(const m of Curriculum.modules){
      const l = m.lessons.find(x=>x.id===id);
      if(l) return l;
    }
    return null;
  }
  Object.entries(DEEP).forEach(([id, add])=>{
    const l = findLesson(id);
    if(!l) return;
    if(add.blocks) l.blocks = l.blocks.concat(add.blocks);
    if(add.quiz)   l.quiz   = l.quiz.concat(add.quiz);
    if(add.key)    l.key    = l.key.concat(add.key);
  });
})();

