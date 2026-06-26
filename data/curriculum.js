/* =========================================================================
   curriculum.js — ALL 8 modules and their lessons (content from the CAS doc)
   --------------------------------------------------------------------------
   Each lesson is data, not hand-written HTML, so:
     • one renderer styles every lesson identically (SaveMyExams-style),
     • bilingual text lives beside English via L("EN","HI") (EN fallback),
     • quizzes/mastery hook in automatically by lesson id.

   BLOCK BUILDERS (B.*) return small objects the renderer understands.
   Module-overview questions carry  lessons:[...]  to map a mastery question
   back to the lesson(s) it proves — that mapping powers the "Mastered" status.
   ========================================================================= */

const B = {
  p:    (en,hi)=>({ t:"p",    x:L(en,hi) }),
  h:    (en,hi)=>({ t:"h",    x:L(en,hi) }),
  def:  (en,hi)=>({ t:"def",  x:L(en,hi) }),
  idea: (en,hi)=>({ t:"idea", x:L(en,hi) }),
  eg:   (en,hi)=>({ t:"eg",   x:L(en,hi) }),
  warn: (en,hi)=>({ t:"warn", x:L(en,hi) }),
  caseb:(en,hi)=>({ t:"case", x:L(en,hi) }),
  ul:   (items)=>({ t:"ul", items: items.map(norm) }),
  ol:   (items)=>({ t:"ol", items: items.map(norm) }),
  table:(headers, rows)=>({ t:"table", headers: headers.map(norm), rows: rows.map(r=>r.map(norm)) }),
  tool: (name)=>({ t:"tool", name }),
  steps:(items)=>({ t:"steps", items })  // items: [{icon, text:L(...)}]
};
// allow plain strings as shorthand for L(string)
function norm(v){ return (typeof v === "string") ? L(v) : v; }
// quiz question: q(question, options, answerIndex, explanation [, lessonsForOverview])
function q(question, opts, answer, explain, lessons){
  return { q:norm(question), opts:opts.map(norm), answer, explain:norm(explain), lessons };
}

const Curriculum = { modules: [] };

/* =======================================================================
   MODULE 1 — Financial Mindset & Goal Setting   (fully bilingual example)
   ======================================================================= */
Curriculum.modules.push({
  id:"1",
  icon:"🧭",
  level:"Beginner",
  title: L("Financial Mindset & Goal Setting","वित्तीय सोच और लक्ष्य निर्धारण"),
  tagline: L("Every money choice has a consequence. Learn to choose on purpose.",
             "हर पैसे का फैसला असर डालता है। सोच-समझकर चुनना सीखें।"),
  bigIdea: L("Every financial decision has consequences. Learning to make intentional choices with money can improve opportunities, reduce stress, and help achieve personal goals.",
             "हर वित्तीय निर्णय का परिणाम होता है। पैसे के बारे में सोच-समझकर चुनाव करना अवसर बढ़ाता है, तनाव घटाता है और लक्ष्य पाने में मदद करता है।"),
  essentials: [
    L("Why do money decisions matter?","पैसे के फैसले क्यों मायने रखते हैं?"),
    L("How do small choices affect long-term outcomes?","छोटे चुनाव दीर्घकालिक परिणामों को कैसे बदलते हैं?"),
    L("How can we make better financial decisions?","हम बेहतर वित्तीय निर्णय कैसे लें?"),
    L("What habits help people achieve financial goals?","कौन सी आदतें लक्ष्य पाने में मदद करती हैं?")
  ],
  outcomes: [
    L("Explain why financial decisions matter","समझाएँ कि वित्तीय निर्णय क्यों मायने रखते हैं"),
    L("Distinguish between needs and wants","ज़रूरत और चाहत में अंतर करें"),
    L("Apply the concept of opportunity cost","अवसर लागत की अवधारणा लागू करें"),
    L("Explain delayed gratification and self-control","विलंबित संतुष्टि और आत्म-नियंत्रण समझाएँ"),
    L("Create SMART financial goals","SMART वित्तीय लक्ष्य बनाएँ"),
    L("Break large goals into manageable plans","बड़े लक्ष्यों को छोटे चरणों में बाँटें"),
    L("Demonstrate a financial growth mindset","वित्तीय विकास मानसिकता दिखाएँ")
  ],
  learn: [
    L("What financial literacy is and why daily habits add up","वित्तीय साक्षरता क्या है और रोज़ की आदतें कैसे जुड़ती हैं"),
    L("Telling needs from wants — and why it depends on context","ज़रूरत बनाम चाहत — और यह संदर्भ पर क्यों निर्भर करता है"),
    L("Opportunity cost, self-control and SMART goals","अवसर लागत, आत्म-नियंत्रण और SMART लक्ष्य"),
    L("Turning a big goal into a weekly plan you can keep","बड़े लक्ष्य को साप्ताहिक योजना में बदलना")
  ],

  lessons: [
    /* ---- Lesson 1.1 (FULLY BILINGUAL — the required worked example) ---- */
    {
      id:"1.1",
      title: L("Why Money Decisions Matter","पैसे के फैसले क्यों मायने रखते हैं"),
      objectives: [
        L("Define financial literacy","वित्तीय साक्षरता को परिभाषित करें"),
        L("Define a financial decision","वित्तीय निर्णय को परिभाषित करें"),
        L("Explain how money affects different areas of life","समझाएँ कि पैसा जीवन के विभिन्न क्षेत्रों को कैसे प्रभावित करता है"),
        L("Recognise how daily habits accumulate over time","पहचानें कि रोज़ की आदतें समय के साथ कैसे जुड़ती हैं"),
        L("Identify consequences of poor financial decisions","ख़राब वित्तीय निर्णयों के परिणाम पहचानें")
      ],
      blocks: [
        B.p("Money is something almost everyone uses every single day, yet very few people are ever taught how to handle it well. This first lesson explains what financial literacy actually means, why the small choices you make with money matter far more than they appear to, and how learning a few simple habits now can change the shape of your whole life.",
            "पैसा लगभग हर कोई रोज़ इस्तेमाल करता है, फिर भी बहुत कम लोगों को इसे सही ढंग से संभालना सिखाया जाता है। यह पहला पाठ बताता है कि वित्तीय साक्षरता का असल मतलब क्या है, पैसे से जुड़े छोटे फैसले इतने ज़रूरी क्यों हैं, और अभी कुछ सरल आदतें सीखना आपकी पूरी ज़िंदगी कैसे बदल सकता है।"),

        B.h("1.1 What is financial literacy?","1.1 वित्तीय साक्षरता क्या है?"),
        B.def("Financial literacy is the ability to understand money and use it effectively to reach your goals. Just as reading literacy means you can read and write, financial literacy means you can read your money situation and act on it wisely.",
              "वित्तीय साक्षरता यानी पैसे को समझना और अपने लक्ष्यों तक पहुँचने के लिए उसका सही उपयोग करना। जैसे पढ़ना-लिखना आना एक साक्षरता है, वैसे ही वित्तीय साक्षरता यानी अपनी पैसे की स्थिति को समझकर समझदारी से कदम उठाना।"),
        B.p("Importantly, being financially literate is not the same as being rich. It is a practical skill — like cooking or riding a bicycle — that anyone can learn, at any income level. A person who earns very little but understands money can build a stable, secure life, while someone who earns a lot but never learned these skills can still end up in debt and stress. Financial literacy is built from a handful of everyday skills that work together:",
            "ध्यान दें: वित्तीय रूप से साक्षर होना अमीर होने जैसा नहीं है। यह एक व्यावहारिक कौशल है — खाना बनाने या साइकिल चलाने जैसा — जिसे कोई भी, किसी भी आय पर, सीख सकता है। कम कमाने वाला व्यक्ति भी, अगर पैसे को समझता है, एक स्थिर और सुरक्षित जीवन बना सकता है; जबकि बहुत कमाने वाला, जिसने ये कौशल नहीं सीखे, फिर भी कर्ज़ और तनाव में फँस सकता है। वित्तीय साक्षरता कुछ रोज़मर्रा के कौशलों से मिलकर बनती है जो साथ काम करते हैं:"),
        B.ul([
          L("Earning — knowing how money comes in, and how to grow what you earn","कमाना — समझना कि पैसा कैसे आता है और कमाई कैसे बढ़े"),
          L("Spending — choosing where your money goes, on purpose","खर्च करना — सोच-समझकर तय करना कि पैसा कहाँ जाए"),
          L("Saving — keeping some money aside for goals and emergencies","बचाना — लक्ष्यों और आपात के लिए कुछ पैसा अलग रखना"),
          L("Planning — looking ahead so money is ready when you need it","योजना बनाना — आगे की सोचना ताकि ज़रूरत पर पैसा तैयार हो"),
          L("Deciding — weighing choices and avoiding traps and scams","निर्णय लेना — विकल्प तौलना और जाल व ठगी से बचना")
        ]),
        B.p("You already use some of these skills without realising it. The goal of this course is simply to make them conscious and deliberate, so you control your money instead of your money controlling you.",
            "इनमें से कुछ कौशल आप अनजाने में पहले से इस्तेमाल करते हैं। इस कोर्स का लक्ष्य बस इन्हें सोच-समझकर और जानबूझकर करना है, ताकि आप पैसे को नियंत्रित करें, न कि पैसा आपको।"),

        B.h("1.2 What is a financial decision?","1.2 वित्तीय निर्णय क्या है?"),
        B.def("A financial decision is any choice that involves money — how you get it, spend it, save it, or give it away. You make dozens of them every day, often without thinking.",
              "वित्तीय निर्णय कोई भी ऐसा चुनाव है जिसमें पैसा शामिल हो — आप उसे कैसे पाते, खर्च करते, बचाते या देते हैं। आप रोज़ दर्जनों ऐसे निर्णय लेते हैं, अक्सर बिना सोचे।"),
        B.p("Buying a snack, topping up your phone, taking a bus instead of walking, lending ₹50 to a friend — each is a small financial decision. Because they feel tiny and routine, we rarely notice them, and that is exactly why they are powerful: a choice you repeat without thinking shapes your finances far more than the occasional big purchase.",
            "नाश्ता खरीदना, फ़ोन रिचार्ज करना, पैदल चलने के बजाय बस लेना, दोस्त को ₹50 उधार देना — हर एक छोटा वित्तीय निर्णय है। ये छोटे और रोज़मर्रा के लगते हैं, इसलिए हम इन्हें मुश्किल से देखते हैं — और यही इनकी ताक़त है: बिना सोचे दोहराया गया चुनाव कभी-कभार की बड़ी खरीद से कहीं ज़्यादा आपकी वित्तीय स्थिति बनाता है।"),
        B.table(
          [L("Choice","चुनाव"), L("A financial decision?","वित्तीय निर्णय?")],
          [
            [L("Buying a snack","नाश्ता खरीदना"), L("Yes","हाँ")],
            [L("Saving ₹50","₹50 बचाना"), L("Yes","हाँ")],
            [L("Borrowing money","पैसा उधार लेना"), L("Yes","हाँ")],
            [L("Choosing a free activity over a paid one","मुफ़्त गतिविधि को चुनना"), L("Yes","हाँ")]
          ]
        ),
        B.idea("Choosing NOT to spend is also a financial decision — and often a very good one. Every time you decide to keep money in your pocket, you have actively chosen to put it toward something more important later.",
               "खर्च न करने का चुनाव भी एक वित्तीय निर्णय है — और अक्सर बहुत अच्छा। हर बार जब आप पैसा जेब में रखने का फैसला करते हैं, तो आप उसे बाद में किसी ज़्यादा ज़रूरी चीज़ के लिए सक्रिय रूप से चुन रहे होते हैं।"),

        B.h("1.3 Why money decisions matter","1.3 पैसे के फैसले क्यों मायने रखते हैं"),
        B.p("Money is not important for its own sake — it matters because of what it lets you do, and protect, in real life. Your money choices quietly shape three big areas:",
            "पैसा अपने आप में ज़रूरी नहीं — यह इसलिए मायने रखता है कि यह आपको असल ज़िंदगी में क्या करने और बचाने देता है। आपके पैसे के चुनाव चुपचाप तीन बड़े क्षेत्र बनाते हैं:"),
        B.ul([
          L("Education — books, fees, courses and skills that open future doors","शिक्षा — किताबें, फीस, कोर्स और कौशल जो भविष्य के दरवाज़े खोलते हैं"),
          L("Health — doctor visits, medicines and handling a sudden medical emergency","स्वास्थ्य — डॉक्टर, दवाइयाँ और अचानक आई मेडिकल आपात स्थिति संभालना"),
          L("Opportunities — starting a small business, buying a tool, or moving for better work","अवसर — छोटा व्यवसाय शुरू करना, औज़ार खरीदना, या बेहतर काम के लिए जाना")
        ]),
        B.eg("Think of two students. One saves a little through the year, so when an exam-prep course appears, she can simply pay for it. The other has nothing set aside and must skip the course or borrow at high interest. Same income, very different futures — decided entirely by earlier money choices.",
             "दो छात्रों की सोचें। एक साल भर थोड़ा बचाती है, इसलिए जब परीक्षा-तैयारी कोर्स आता है, वह आसानी से उसकी फीस दे देती है। दूसरे के पास कुछ नहीं बचा, इसलिए या तो कोर्स छोड़ना पड़ता है या ऊँचे ब्याज पर उधार लेना। आय एक जैसी, पर भविष्य बहुत अलग — पूरी तरह पहले के पैसे के चुनावों से तय।"),
        B.idea("Today's financial decisions quietly expand or shrink the choices you'll have tomorrow.",
               "आज के वित्तीय निर्णय चुपचाप कल के आपके विकल्पों को बढ़ाते या घटाते हैं।"),

        B.h("1.4 Small decisions add up","1.4 छोटे फैसले जुड़ते जाते हैं"),
        B.p("The single most surprising idea in personal finance is how much small, repeated amounts grow over time. One ₹100 choice is nothing. But you don't make it once — you make it hundreds of times a year. Like single drops of water slowly filling a bucket, tiny daily decisions quietly add up to large totals. Compare a student who spends ₹100 a day on snacks with one who saves the same ₹100:",
            "व्यक्तिगत वित्त का सबसे चौंकाने वाला विचार यह है कि छोटी, बार-बार की रकमें समय के साथ कितनी बढ़ जाती हैं। एक ₹100 का चुनाव कुछ नहीं है। पर आप इसे एक बार नहीं — साल में सैकड़ों बार करते हैं। जैसे पानी की बूँदें धीरे-धीरे बाल्टी भर देती हैं, वैसे ही छोटे दैनिक फैसले चुपचाप बड़ी रकम बन जाते हैं। उस छात्र की तुलना करें जो रोज़ ₹100 नाश्ते पर खर्च करता है, उससे जो वही ₹100 बचाता है:"),
        B.table(
          [L("Time","समय"), L("Spend ₹100/day","रोज़ ₹100 खर्च"), L("Save ₹100/day","रोज़ ₹100 बचत")],
          [
            [L("1 day","1 दिन"), L("₹100 gone","₹100 गए"), L("₹100 saved","₹100 बचे")],
            [L("1 month","1 महीना"), L("₹3,000","₹3,000"), L("₹3,000","₹3,000")],
            [L("1 year","1 वर्ष"), L("₹36,500","₹36,500"), L("₹36,500","₹36,500")],
            [L("5 years","5 वर्ष"), L("₹1,82,500","₹1,82,500"), L("₹1,82,500","₹1,82,500")]
          ]
        ),
        B.p("After five years, the gap between these two students is over ₹3.6 lakh — created not by a difference in income, but by the same ₹100 simply being pointed in opposite directions, day after day. This is the engine behind almost everything in this course.",
            "पाँच साल बाद इन दो छात्रों के बीच ₹3.6 लाख से ज़्यादा का अंतर है — यह आय के फ़र्क़ से नहीं, बल्कि वही ₹100 रोज़ उल्टी दिशा में मोड़ने से बना। यही इस पूरे कोर्स का इंजन है।"),
        B.warn('Beware the thought "I only spent a small amount." Small amounts are exactly the ones we repeat the most — and repetition is what turns ₹100 into lakhs.',
               'इस सोच से बचें कि "मैंने तो थोड़ा ही खर्च किया।" छोटी रकमें ही हम सबसे ज़्यादा दोहराते हैं — और यही दोहराव ₹100 को लाखों में बदलता है।'),

        B.h("1.5 The cost of ignoring finances","1.5 वित्त को नज़रअंदाज़ करने की कीमत"),
        B.p("When money decisions are left on 'autopilot' — made automatically, without attention — the costs build up quietly: you run short before the month ends, an unexpected expense becomes a crisis, you borrow again and again to fill the gap, and useful opportunities slip past because there's never anything spare. None of this is about earning more; it's about paying attention.",
            "जब पैसे के फैसले 'ऑटोपायलट' पर छोड़ दिए जाते हैं — बिना ध्यान दिए, अपने-आप — तो कीमतें चुपचाप जुड़ती हैं: महीना खत्म होने से पहले पैसा कम पड़ जाता है, अचानक का खर्च संकट बन जाता है, बार-बार उधार लेना पड़ता है, और अच्छे अवसर हाथ से निकल जाते हैं क्योंकि कभी कुछ बचता ही नहीं। यह सब ज़्यादा कमाने की बात नहीं — ध्यान देने की बात है।"),
        B.p("The cure is to shift from autopilot to intentional decisions. You don't need to track every rupee forever or never enjoy anything — you simply need to make your most repeated choices on purpose. The table below shows the difference in mindset:",
            "इलाज है — ऑटोपायलट से सोच-समझकर लिए निर्णयों की ओर बढ़ना। आपको हमेशा हर रुपये का हिसाब रखने या कभी कुछ न खरीदने की ज़रूरत नहीं — बस अपने सबसे ज़्यादा दोहराए जाने वाले चुनाव सोच-समझकर करने हैं। नीचे की तालिका सोच का फ़र्क़ दिखाती है:"),
        B.table(
          [L("Autopilot (drifting)","ऑटोपायलट (बहाव)"), L("Intentional (in control)","सोच-समझकर (नियंत्रण में)")],
          [
            [L("Spending without thinking","बिना सोचे खर्च"), L("Planning ahead","पहले से योजना")],
            [L("Not knowing where money went","पता नहीं पैसा कहाँ गया"), L("Tracking where money goes","पैसा कहाँ जाता है, हिसाब")],
            [L("Impulse purchases","आवेगी खरीद"), L("Pausing and comparing options","रुककर विकल्पों की तुलना")],
            [L("Reacting to emergencies","आपात पर प्रतिक्रिया"), L("Preparing for them in advance","पहले से तैयारी")]
          ]
        )
      ],
      key: [
        L("Financial literacy means understanding and using money well.","वित्तीय साक्षरता यानी पैसे को समझना और सही उपयोग।"),
        L("Financial decisions happen every day — including not spending.","वित्तीय निर्णय रोज़ होते हैं — न खर्च करना भी।"),
        L("Small choices accumulate into large amounts over time.","छोटे चुनाव समय के साथ बड़ी रकम बन जाते हैं।"),
        L("Good decisions create opportunities; poor ones create stress and debt.","अच्छे फैसले अवसर बनाते हैं; बुरे तनाव और कर्ज़।")
      ],
      quiz: [
        q(L("Which best describes financial literacy?","वित्तीय साक्षरता को सबसे अच्छा क्या बताता है?"),
          [L("Being wealthy","अमीर होना"), L("Understanding how to manage money","पैसे का प्रबंधन समझना"),
           L("Avoiding all spending","सारा खर्च टालना"), L("Borrowing money","पैसा उधार लेना")],
          1, L("Financial literacy is about managing money well — not simply being rich.","वित्तीय साक्षरता पैसे का अच्छा प्रबंधन है — सिर्फ़ अमीर होना नहीं।")),
        q(L("Which of these is a financial decision?","इनमें से कौन वित्तीय निर्णय है?"),
          [L("Saving money","पैसा बचाना"), L("Borrowing money","पैसा उधार लेना"), L("Buying food","खाना खरीदना"), L("All of the above","उपरोक्त सभी")],
          3, L("Anything involving money is a financial decision — even choosing not to spend.","पैसे से जुड़ी हर बात वित्तीय निर्णय है — खर्च न करना भी।")),
        q(L("Saving ₹100 per day for 30 days gives:","रोज़ ₹100, 30 दिन बचाने पर मिलता है:"),
          ["₹300","₹3,000","₹30,000","₹300,000"], 1,
          L("₹100 × 30 = ₹3,000. Small daily amounts add up quickly.","₹100 × 30 = ₹3,000। छोटी दैनिक रकमें तेज़ी से जुड़ती हैं।")),
        q(L("A possible consequence of poor financial decisions is:","ख़राब वित्तीय निर्णयों का एक संभावित परिणाम:"),
          [L("Better emergency preparation","बेहतर आपात तैयारी"), L("More savings","अधिक बचत"), L("Debt","कर्ज़"), L("More opportunities","अधिक अवसर")],
          2, L("Poor decisions often lead to debt and stress, not security.","ख़राब निर्णय अक्सर कर्ज़ और तनाव देते हैं, सुरक्षा नहीं।"))
      ],
      mini: { prompt: L("Track every rupee you spend today. List each item and amount, then note: which spending decision surprised you most?",
                        "आज खर्च किया हर रुपया लिखें। हर चीज़ और राशि लिखें, फिर लिखें: कौन सा खर्च सबसे ज़्यादा चौंकाने वाला था?"),
              fields:["Item","Amount"] }
    },

    /* ---- Lesson 1.2 ---- */
    {
      id:"1.2",
      title: L("Needs, Wants & Priorities","ज़रूरतें, चाहतें और प्राथमिकताएँ"),
      objectives:[
        L("Distinguish between needs and wants"), L("Understand that context affects classification"),
        L("Prioritise spending decisions"), L("Explain how priorities shape budgets")
      ],
      blocks:[
        B.p("Almost every money problem begins with one quiet mistake: treating things we WANT as things we NEED. Learning to tell the two apart — honestly — is the foundation of every budget, every savings plan and every smart purchase. This lesson sharpens that skill.",
            "लगभग हर पैसे की समस्या एक चुपके ग़लती से शुरू होती है: जो हम चाहते हैं उसे ज़रूरत समझ लेना। इन दोनों को ईमानदारी से अलग करना सीखना हर बजट, बचत योजना और समझदार खरीद की नींव है।"),

        B.h("2.1 Understanding needs","2.1 ज़रूरतें समझना"),
        B.def("A need is something genuinely essential for your health, safety, education or basic daily living — something whose absence would cause real harm or stop you from functioning.",
              "ज़रूरत वह है जो आपके स्वास्थ्य, सुरक्षा, शिक्षा या बुनियादी जीवन के लिए सचमुच ज़रूरी है — जिसके बिना असल नुक़सान हो या आप काम न कर सकें।"),
        B.p("Needs are the non-negotiables. If you skip them, something important breaks: you go hungry, you can't get to work, you fall ill, or you can't study. Typical needs include:",
            "ज़रूरतें वे हैं जिन पर समझौता नहीं। इन्हें छोड़ें तो कुछ ज़रूरी टूटता है: भूखा रहना, काम पर न पहुँच पाना, बीमार पड़ना, या पढ़ न पाना। आम ज़रूरतें:"),
        B.ul(["Food and clean water","Basic housing and electricity","Basic clothing","Essential medicines and healthcare","School supplies and fees"]),

        B.h("2.2 Understanding wants","2.2 चाहतें समझना"),
        B.def("A want is something you would enjoy or prefer, but could live without. Wants make life more comfortable or fun — they are not wrong to have, but they must come after needs and savings.",
              "चाहत वह है जो आपको पसंद हो, पर जिसके बिना भी रहा जा सके। चाहतें जीवन को आरामदायक या मज़ेदार बनाती हैं — इन्हें रखना ग़लत नहीं, पर ये ज़रूरतों और बचत के बाद आएँ।"),
        B.p("Wants often disguise themselves as needs, especially the more expensive version of something you genuinely need. Eating is a need; a daily ₹250 food delivery is a want. Clothing is a need; branded designer clothing is a want.",
            "चाहतें अक्सर ज़रूरत का भेस बना लेती हैं — खासकर किसी असली ज़रूरत का महँगा रूप। खाना ज़रूरत है; रोज़ ₹250 की डिलीवरी चाहत है। कपड़े ज़रूरत हैं; ब्रांडेड डिज़ाइनर कपड़े चाहत हैं।"),
        B.ul(["Designer or branded clothing","Premium gaming or in-app purchases","Multiple streaming subscriptions","Eating out and food delivery","The newest phone when your current one works"]),

        B.h("2.3 Why this distinction matters","2.3 यह अंतर क्यों ज़रूरी है"),
        B.p("Your money is limited, so every rupee spent on a want is a rupee that can't go to a need or a savings goal. When wants quietly crowd out needs, the result is predictable and stressful: money runs short before the month ends, important payments get missed, and people borrow to cover basics — sometimes at painful interest rates.",
            "आपका पैसा सीमित है, इसलिए चाहत पर खर्च हर रुपया वह है जो किसी ज़रूरत या बचत लक्ष्य पर नहीं जा सकता। जब चाहतें चुपचाप ज़रूरतों की जगह ले लेती हैं, तो परिणाम तय और तनावपूर्ण होता है: महीना खत्म होने से पहले पैसा कम पड़ता है, ज़रूरी भुगतान छूटते हैं, और लोग बुनियादी चीज़ों के लिए — कभी ऊँचे ब्याज पर — उधार लेते हैं।"),
        B.idea("You don't have to eliminate wants — that would make life joyless. The skill is to fund your needs and savings FIRST, then enjoy your wants with what's genuinely left over.",
               "चाहतों को मिटाना ज़रूरी नहीं — इससे जीवन नीरस हो जाएगा। कौशल है — पहले ज़रूरतें और बचत पूरी करें, फिर जो सच में बचे उससे चाहतों का आनंद लें।"),

        B.h("2.4 The third category: 'it depends'","2.4 तीसरी श्रेणी: 'निर्भर करता है'"),
        B.p("Real life is rarely black and white. Many things are a need for one person and a want for another, depending on their situation. That's why a third honest category — 'Depends' — is so useful. The test is simple: does THIS item, for YOUR life right now, prevent real harm or enable essential work/study?",
            "असल ज़िंदगी शायद ही काली-सफ़ेद हो। कई चीज़ें किसी के लिए ज़रूरत और किसी के लिए चाहत होती हैं, उनकी स्थिति के अनुसार। इसीलिए एक ईमानदार तीसरी श्रेणी — 'निर्भर करता है' — बहुत उपयोगी है। जाँच सरल है: क्या यह चीज़, आपकी अभी की ज़िंदगी के लिए, असल नुक़सान रोकती है या ज़रूरी काम/पढ़ाई संभव बनाती है?"),
        B.table([L("Item","चीज़"),L("Why it depends","क्यों निर्भर करता है")],[
          [L("Mobile phone","मोबाइल फ़ोन"),L("Essential if your work or studies need it; a want if it's for entertainment","ज़रूरी अगर काम/पढ़ाई के लिए; चाहत अगर सिर्फ़ मनोरंजन के लिए")],
          [L("Internet / data","इंटरनेट/डेटा"),L("A need for online learning or earning; a want for endless scrolling","ऑनलाइन पढ़ाई/कमाई के लिए ज़रूरत; अंतहीन स्क्रॉल के लिए चाहत")],
          [L("Transport","आना-जाना"),L("A need if work is far; a want if you could walk or cycle","काम दूर हो तो ज़रूरत; पैदल/साइकिल संभव हो तो चाहत")]
        ]),

        B.h("2.5 Priorities: ordering what matters most","2.5 प्राथमिकताएँ: सबसे ज़रूरी को क्रम देना"),
        B.def("A priority is something you decide is more important than other options, so it gets your limited money first.",
              "प्राथमिकता वह है जिसे आप बाक़ी विकल्पों से ज़्यादा ज़रूरी मानते हैं, इसलिए आपका सीमित पैसा पहले उसे मिलता है।"),
        B.p("Because you can't fund everything at once, deciding the ORDER in advance is what keeps you in control. In an exam year, for example, a sensible priority order might be: tuition → books → transport → entertainment. When money is tight, you fund the list from the top down and stop where the money runs out — so the things that matter most are always covered first.",
            "क्योंकि आप सब कुछ एक साथ पूरा नहीं कर सकते, पहले से क्रम तय करना ही आपको नियंत्रण में रखता है। जैसे परीक्षा वाले साल में समझदार क्रम हो सकता है: ट्यूशन → किताबें → आना-जाना → मनोरंजन। पैसा तंग हो तो ऊपर से नीचे सूची पूरी करें और जहाँ पैसा खत्म हो वहीं रुकें — ताकि सबसे ज़रूरी चीज़ें हमेशा पहले पूरी हों।")
      ],
      key:[
        L("Needs are essential; wants add comfort or enjoyment."),
        L("Context matters — the same item can be a need or a want."),
        L("Priorities help you allocate limited money first to what matters most.")
      ],
      quiz:[
        q(L("Which is usually a NEED?"),["A streaming subscription","Basic food","A new video game","Designer shoes"],1,
          L("Food is essential for basic living — a need.")),
        q(L("A mobile phone is best classified as:"),["Always a need","Always a want","Depends on the situation","Never useful"],2,
          L("For some it's essential for work/school; for others it's a want. It depends.")),
        q(L("Why do priorities matter when money is limited?"),
          ["They make spending random","They help fund the most important things first","They remove all wants","They increase income"],1,
          L("Priorities decide what gets funded first when money can't cover everything.")),
        q(L("Choosing too many wants can lead to:"),["More savings","Money for needs running short","Lower stress","Higher income"],1,
          L("Spending on wants leaves less for needs, causing shortfalls."))
      ],
      mini:{ prompt:L("List 5 purchases from this week. Mark each Need / Want / Depends. For each, would you make the same decision again?"), fields:["Purchase","Need/Want/Depends"] }
    },

    /* ---- Lesson 1.3 ---- */
    {
      id:"1.3",
      title: L("Understanding Opportunity Cost","अवसर लागत को समझना"),
      objectives:[ L("Define opportunity cost"), L("Identify trade-offs"), L("Evaluate alternatives before spending") ],
      blocks:[
        B.p("Every time you say 'yes' to one thing, you are quietly saying 'no' to everything else that money or time could have done. Understanding this hidden trade-off — called opportunity cost — is one of the most powerful thinking tools in all of finance, because it turns vague choices into clear comparisons.",
            "हर बार जब आप किसी एक चीज़ को 'हाँ' कहते हैं, तो उस पैसे या समय से जो और हो सकता था, उसे चुपचाप 'ना' कहते हैं। इस छिपे हुए सौदे को समझना — जिसे अवसर लागत कहते हैं — वित्त के सबसे ताक़तवर सोच-उपकरणों में से एक है।"),

        B.h("3.1 What is opportunity cost?","3.1 अवसर लागत क्या है?"),
        B.def("Opportunity cost is the value of the next best thing you give up when you choose one option over another.",
              "अवसर लागत वह मूल्य है जो आप किसी एक विकल्प को चुनते समय अगली सबसे अच्छी चीज़ छोड़कर खो देते हैं।"),
        B.p("It exists because your resources — money, time and energy — are all limited. You cannot spend the same ₹500 on a game AND on exam fees; you cannot spend the same hour studying AND working. So the true cost of any choice is never just its price tag — it's the price tag PLUS the best thing you gave up. A ₹500 game doesn't really cost ₹500; it costs ₹500 and the exam course that same money could have started.",
            "यह इसलिए है क्योंकि आपके संसाधन — पैसा, समय और ऊर्जा — सभी सीमित हैं। आप वही ₹500 गेम पर और परीक्षा फीस पर एक साथ खर्च नहीं कर सकते; वही घंटा पढ़ने और काम करने में एक साथ नहीं लगा सकते। इसलिए किसी भी चुनाव की असली लागत कभी सिर्फ़ उसकी कीमत नहीं — कीमत के साथ वह सबसे अच्छी चीज़ जो आपने छोड़ी। ₹500 के गेम की असली कीमत ₹500 नहीं; ₹500 और वह परीक्षा कोर्स जो वही पैसा शुरू कर सकता था।"),

        B.h("3.2 A simple framework for any decision","3.2 किसी भी निर्णय के लिए सरल ढाँचा"),
        B.p("Before a spend, run four quick questions in your head. In a few seconds they convert an impulse into a clear-eyed choice:",
            "खर्च से पहले मन में चार त्वरित सवाल चलाएँ। कुछ ही सेकंड में ये आवेग को साफ़ सोचे चुनाव में बदल देते हैं:"),
        B.ol([L("What are my options here?","मेरे विकल्प क्या हैं?"),
              L("Which one am I about to choose?","मैं कौन सा चुनने वाला हूँ?"),
              L("What am I giving up to get it?","इसे पाने के लिए क्या छोड़ रहा हूँ?"),
              L("Is what I'm getting worth more to me than what I'm giving up?","जो पा रहा हूँ क्या वह छोड़ी चीज़ से ज़्यादा क़ीमती है?")]),

        B.h("3.3 Seeing the trade-off clearly","3.3 सौदे को साफ़ देखना"),
        B.p("Most regretted purchases happen because we only see the benefit TODAY and ignore the cost LATER. Laying both side by side makes the real trade-off obvious:",
            "ज़्यादातर पछतावे वाली खरीद इसलिए होती है कि हम सिर्फ़ आज का फ़ायदा देखते हैं और बाद की लागत अनदेखी करते हैं। दोनों को साथ रखने पर असली सौदा साफ़ हो जाता है:"),
        B.table([L("Choice","चुनाव"),L("Benefit today","आज का फ़ायदा"),L("What it really costs later","असल में बाद की कीमत")],[
          [L("Buy snacks every day","रोज़ नाश्ता खरीदना"),L("A tasty treat now","अभी स्वादिष्ट"),L("Slower progress toward a savings goal","बचत लक्ष्य की ओर धीमी प्रगति")],
          [L("Buy a game this week","इस हफ़्ते गेम खरीदना"),L("Fun for a few days","कुछ दिन की मस्ती"),L("Less money for exam fees later","बाद में परीक्षा फीस के लिए कम पैसा")],
          [L("Dip into emergency money","आपात पैसे को छूना"),L("Something you want now","अभी की कोई चाहत"),L("No cushion when a real emergency hits","असली आपात पर कोई कवच नहीं")]
        ]),
        B.warn("Opportunity cost is not only about money. Choosing to scroll for three hours has an opportunity cost too — the studying, rest or earning those same hours could have given you.",
               "अवसर लागत सिर्फ़ पैसे की बात नहीं। तीन घंटे स्क्रॉल करने की भी अवसर लागत है — वही घंटे पढ़ाई, आराम या कमाई दे सकते थे।")
      ],
      key:[
        L("Every choice gives up the next best alternative."),
        L("Ask: what am I giving up, and is it worth it?"),
        L("Opportunity cost includes time and lost opportunities, not just money.")
      ],
      quiz:[
        q(L("Opportunity cost is best defined as:"),
          ["The price on the tag","The value of the next best alternative given up","Money you saved","A type of tax"],1,
          L("It's what you give up — the next best option you didn't choose.")),
        q(L("You spend your bus fare on snacks and have to walk. The opportunity cost is:"),
          ["The snacks","The walk / time and comfort given up","Nothing","The money you found"],1,
          L("By choosing snacks you gave up an easy bus ride — that's the cost.")),
        q(L("Opportunity cost can involve:"),["Only money","Only time","Money, time and opportunities","Nothing real"],2,
          L("It covers money, time, experiences and future opportunities."))
      ],
      mini:{ prompt:L("Think of one purchase you're considering. Write the option you'd choose, the next best alternative, and the opportunity cost. Is it worth it?") }
    },

    /* ---- Lesson 1.4 ---- */
    {
      id:"1.4",
      title: L("Delayed Gratification & Self-Control","विलंबित संतुष्टि और आत्म-नियंत्रण"),
      objectives:[
        L("Define delayed gratification"), L("Explain why self-control is hard"),
        L("Describe how patience improves outcomes"), L("Apply practical self-control strategies")
      ],
      blocks:[
        B.p("Almost every worthwhile financial goal — a phone, a bicycle, exam fees, a safety cushion — requires the same quiet ability: choosing to wait. The good news is that this ability, called delayed gratification, is not a personality you're born with. It's a skill, and this lesson shows you both why it's hard and the simple tricks that make it much easier.",
            "लगभग हर सार्थक वित्तीय लक्ष्य — फ़ोन, साइकिल, परीक्षा फीस, सुरक्षा कवच — के लिए एक ही चुपकी क्षमता चाहिए: इंतज़ार करने का चुनाव। अच्छी बात यह है कि यह क्षमता, जिसे विलंबित संतुष्टि कहते हैं, जन्मजात स्वभाव नहीं — यह एक कौशल है।"),

        B.h("4.1 What is delayed gratification?","4.1 विलंबित संतुष्टि क्या है?"),
        B.def("Delayed gratification is choosing to give up a smaller reward now in order to receive a larger or more important reward later.",
              "विलंबित संतुष्टि यानी अभी का छोटा इनाम छोड़कर बाद में बड़ा या ज़्यादा ज़रूरी इनाम पाने का चुनाव।"),
        B.p("Imagine you're handed ₹200. You could buy snacks and enjoy them in ten minutes — a small, instant reward. Or you could set it aside, moving one step closer to a bicycle that will serve you for years — a bigger, later reward. Almost nothing valuable can be bought instantly: a laptop, a course, an emergency fund and a small business all exist on the far side of patience. Learning to wait is therefore not about denying yourself — it's about trading many small pleasures for a few big wins.",
            "मान लें आपको ₹200 मिलते हैं। आप नाश्ता खरीदकर दस मिनट में आनंद ले सकते हैं — छोटा, तुरंत इनाम। या इसे अलग रखकर एक साइकिल की ओर एक कदम बढ़ सकते हैं जो सालों काम आएगी — बड़ा, बाद का इनाम। कोई भी क़ीमती चीज़ तुरंत नहीं खरीदी जा सकती: लैपटॉप, कोर्स, आपात फंड और छोटा व्यवसाय सब धैर्य के दूसरी ओर हैं। इसलिए इंतज़ार सीखना ख़ुद को रोकना नहीं — कई छोटे सुखों को कुछ बड़ी जीतों से बदलना है।"),

        B.h("4.2 Why waiting is so hard","4.2 इंतज़ार इतना मुश्किल क्यों"),
        B.p("If patience pays off, why do we struggle with it? Because the human brain is wired to value rewards we can have NOW far more than rewards in the future — a survival instinct from a time when the future was uncertain. Sellers and apps know this and push against your self-control on purpose. Watch for these common triggers:",
            "अगर धैर्य फ़ायदेमंद है, तो हम इससे क्यों जूझते हैं? क्योंकि मानव मस्तिष्क अभी मिलने वाले इनाम को भविष्य के इनाम से कहीं ज़्यादा महत्व देने के लिए बना है — एक उत्तरजीविता प्रवृत्ति। विक्रेता और ऐप यह जानते हैं और जानबूझकर आपके आत्म-नियंत्रण के ख़िलाफ़ दबाव डालते हैं। इन आम ट्रिगर पर ध्यान दें:"),
        B.ul([L("Social pressure — \"all my friends already have it\"","सामाजिक दबाव — \"मेरे सब दोस्तों के पास है\""),
              L("Advertising and false urgency — \"sale ends tonight!\"","विज्ञापन और झूठी जल्दबाज़ी — \"सेल आज रात खत्म!\""),
              L("Boredom — buying something just for a moment's excitement","ऊब — सिर्फ़ पल भर के उत्साह के लिए खरीदना"),
              L("Emotions — spending when stressed, sad, or celebrating","भावनाएँ — तनाव, उदासी या जश्न में खर्च")]),

        B.h("4.3 Impulse buying","4.3 आवेगी खरीद"),
        B.def("An impulse purchase is an unplanned buy made quickly, on emotion, without careful thought.",
              "आवेगी खरीद एक बिना योजना की खरीद है जो जल्दी, भावना में, बिना सोचे की जाती है।"),
        B.p("You can usually catch an impulse buy by its tell-tale signs: you decided within seconds, you hadn't planned it even an hour earlier, you can't clearly explain why you needed it, and you feel a flicker of regret soon after. Naming the behaviour as it happens is half the battle — the moment you notice 'this is an impulse,' you can choose to pause.",
            "आवेगी खरीद को उसके पहचान-चिह्नों से पकड़ा जा सकता है: आपने सेकंडों में तय किया, एक घंटा पहले भी योजना नहीं थी, आप साफ़ नहीं बता सकते क्यों ज़रूरी थी, और जल्द ही हल्का पछतावा महसूस होता है। आदत को होते ही नाम देना आधी लड़ाई है — जिस पल आप पहचानते हैं 'यह आवेग है,' आप रुकने का चुनाव कर सकते हैं।"),

        B.h("4.4 Case study: two students and a bicycle","4.4 केस स्टडी: दो छात्र और एक साइकिल"),
        B.p("Both students below get the same ₹500 a week — neither earns more than the other. The only difference is how much they spend on treats versus save. Watch what that single habit does over just six months:",
            "नीचे दोनों छात्रों को हर हफ़्ते वही ₹500 मिलते हैं — कोई दूसरे से ज़्यादा नहीं कमाता। फ़र्क़ सिर्फ़ इतना है कि कितना ट्रीट पर खर्च और कितना बचत। देखें यह एक आदत सिर्फ़ छह महीनों में क्या करती है:"),
        B.table([L("Student","छात्र"),L("Weekly treats","साप्ताहिक ट्रीट"),L("Weekly saving","साप्ताहिक बचत"),L("After 6 months","6 महीने बाद")],[
          [L("Aman","अमन"),L("₹200","₹200"),L("₹300","₹300"),L("₹7,200","₹7,200")],
          [L("Bilal","बिलाल"),L("₹50","₹50"),L("₹450","₹450"),L("₹10,800","₹10,800")]
        ]),
        B.idea("Bilal ends up with ₹3,600 more — not from a better job, a windfall or luck, but purely from the small, repeated choice to wait. Self-control, not income, created the gap.",
               "बिलाल के पास ₹3,600 ज़्यादा होते हैं — बेहतर नौकरी, अचानक धन या भाग्य से नहीं, बल्कि सिर्फ़ इंतज़ार के छोटे, बार-बार के चुनाव से। आत्म-नियंत्रण ने, न कि आय ने, यह अंतर बनाया।"),

        B.h("4.5 Building self-control (it's a skill, not luck)","4.5 आत्म-नियंत्रण बनाना (यह कौशल है, भाग्य नहीं)"),
        B.p("Because patience is a skill, you can strengthen it with simple rules that don't rely on willpower in the moment. Try these:",
            "क्योंकि धैर्य एक कौशल है, आप इसे सरल नियमों से मज़बूत कर सकते हैं जो उस पल की इच्छाशक्ति पर निर्भर नहीं करते। ये आज़माएँ:"),
        B.ul([L("The 24-hour rule — wait a full day before any non-essential buy; most urges fade","24-घंटे का नियम — किसी भी गैर-ज़रूरी खरीद से पहले पूरा दिन रुकें; ज़्यादातर इच्छाएँ खत्म हो जाती हैं"),
              L("Keep your goal visible — a photo of the bicycle or laptop near your wallet or phone","लक्ष्य दिखता रहे — साइकिल/लैपटॉप की फ़ोटो वॉलेट/फ़ोन के पास"),
              L("Set a weekly spending cap and stop when you reach it","साप्ताहिक खर्च सीमा तय करें और पहुँचने पर रुकें"),
              L("Remove temptation — delete shopping apps, unsubscribe from sale alerts","प्रलोभन हटाएँ — शॉपिंग ऐप हटाएँ, सेल अलर्ट से हटें"),
              L("Ask one question: \"Will I still want this in a week?\"","एक सवाल पूछें: \"क्या हफ़्ते बाद भी यह चाहूँगा?\"")])
      ],
      key:[
        L("Delayed gratification trades a small reward now for a bigger one later."),
        L("Impulse buys are quick, unplanned and often regretted."),
        L("Self-control is a skill you can strengthen with simple rules.")
      ],
      quiz:[
        q(L("Delayed gratification means:"),
          ["Spending immediately","Giving up a smaller reward now for a bigger one later","Never enjoying anything","Borrowing to buy now"],1,
          L("It's choosing a larger later reward over a smaller immediate one.")),
        q(L("Which is a sign of an impulse purchase?"),
          ["You planned it for weeks","You compared prices carefully","You decided in seconds and can't explain why","You saved for it"],2,
          L("Impulse buys are fast, unplanned and hard to justify afterwards.")),
        q(L("The \"24-hour rule\" helps you:"),
          ["Buy faster","Pause before non-essential purchases","Avoid all spending","Earn interest"],1,
          L("Waiting a day reduces impulse spending and gives time to compare.")),
        q(L("In the bicycle case study, the difference in savings came from:"),
          ["Higher income","Luck","Different spending choices","A loan"],2,
          L("Same income — the gap was created entirely by their choices."))
      ],
      mini:{ prompt:L("Choose one temptation (a daily snack, an online buy, a game purchase). Skip it once and save the money. Record: amount saved, how difficult it was, and whether it felt worthwhile.") }
    },

    /* ---- Lesson 1.5 ---- */
    {
      id:"1.5",
      title: L("Setting SMART Financial Goals","SMART वित्तीय लक्ष्य बनाना"),
      objectives:[ L("Explain why goals matter"), L("Define SMART goals"), L("Convert vague goals into SMART goals"), L("Judge whether a goal is realistic") ],
      blocks:[
        B.p("Saving and self-control are powerful, but they need a destination. Without a clear goal, even a disciplined saver tends to drift. This lesson gives you a simple, proven method — SMART goals — for turning a vague wish like 'I want to save more' into a concrete plan you can actually follow and finish.",
            "बचत और आत्म-नियंत्रण ताक़तवर हैं, पर इन्हें एक मंज़िल चाहिए। साफ़ लक्ष्य के बिना अनुशासित बचतकर्ता भी भटक जाता है। यह पाठ एक सरल, आज़माया तरीका देता है — SMART लक्ष्य — जो 'मैं ज़्यादा बचाना चाहता हूँ' जैसी अस्पष्ट इच्छा को ठोस योजना में बदलता है।"),

        B.h("5.1 Why goals matter","5.1 लक्ष्य क्यों ज़रूरी हैं"),
        B.p("A goal works like a destination on a map. Once you know exactly where you're going, every choice can be measured against it — 'does this bring me closer or push me further?' Without a destination, every road looks equally fine, spending becomes random, motivation fades because there's nothing to aim at, and you can't tell whether you're making progress. A clear goal turns saving from a chore into a mission.",
            "लक्ष्य नक़्शे की मंज़िल की तरह काम करता है। जब आप ठीक से जानते हैं कहाँ जाना है, तो हर चुनाव को उससे माप सकते हैं — 'क्या यह मुझे क़रीब लाता है या दूर?' मंज़िल के बिना हर रास्ता एक जैसा लगता है, खर्च बेतरतीब हो जाता है, उत्साह घटता है क्योंकि निशाना ही नहीं, और पता नहीं चलता प्रगति हो रही या नहीं। साफ़ लक्ष्य बचत को बोझ से मिशन बना देता है।"),

        B.h("5.2 What 'SMART' means","5.2 'SMART' का मतलब"),
        B.p("SMART is a five-part checklist that turns any wish into a usable goal. A goal that passes all five is one you can actually act on:",
            "SMART एक पाँच-हिस्से की चेकलिस्ट है जो किसी भी इच्छा को उपयोगी लक्ष्य बनाती है। पाँचों पर खरा लक्ष्य वह है जिस पर आप सच में अमल कर सकें:"),
        B.table([L("Letter","अक्षर"),L("Meaning","मतलब")],[
          [L("S — Specific","S — विशिष्ट"),L("States exactly what you want — \"₹5,000\", not \"more money\"","ठीक बताए क्या चाहिए — \"₹5,000\", न कि \"ज़्यादा पैसा\"")],
          [L("M — Measurable","M — मापने योग्य"),L("You can track progress and know when it's done","प्रगति ट्रैक हो और पता चले कब पूरा")],
          [L("A — Achievable","A — हासिल करने योग्य"),L("Realistic for your real income and situation","आपकी असल आय व स्थिति के लिए यथार्थ")],
          [L("R — Relevant","R — प्रासंगिक"),L("Connected to something that genuinely matters to you","आपके लिए सचमुच मायने रखने वाली चीज़ से जुड़ा")],
          [L("T — Time-bound","T — समयबद्ध"),L("Has a clear deadline that creates urgency","साफ़ समयसीमा जो गति देती है")]
        ]),

        B.h("5.3 Turning a vague wish into a SMART goal","5.3 अस्पष्ट इच्छा को SMART लक्ष्य बनाना"),
        B.p("The magic of SMART is that it forces you to fill in the missing numbers — the amount, the deadline, and the monthly plan. Watch a weak wish become a real plan:",
            "SMART का जादू यह है कि यह आपको छूटे आँकड़े भरने पर मजबूर करता है — राशि, समयसीमा और मासिक योजना। देखें कमज़ोर इच्छा कैसे असली योजना बनती है:"),
        B.eg("Vague: \"I want a laptop.\"  →  SMART: \"I will save ₹20,000 for a laptop within 12 months by setting aside about ₹1,700 each month.\" Now you know the target, the deadline, and exactly what to do this month.",
             "अस्पष्ट: \"मुझे लैपटॉप चाहिए।\"  →  SMART: \"मैं 12 महीनों में लैपटॉप के लिए ₹20,000 बचाऊँगा, हर महीने लगभग ₹1,700 अलग रखकर।\" अब आपको लक्ष्य, समयसीमा और इस महीने ठीक क्या करना है — सब पता है।"),
        B.idea("Always reduce a goal to a monthly (and even weekly) number. ₹20,000 feels heavy; ₹1,700 a month — about ₹57 a day — feels doable. The small number is the one you actually live by.",
               "लक्ष्य को हमेशा मासिक (और साप्ताहिक) राशि में बदलें। ₹20,000 भारी लगता है; ₹1,700 महीना — लगभग ₹57 दिन — करने योग्य लगता है। छोटी राशि ही वह है जिस पर आप सच में चलते हैं।"),

        B.h("5.4 Common goal-setting mistakes","5.4 लक्ष्य-निर्धारण की आम ग़लतियाँ"),
        B.p("Goals fail in a few predictable ways. Knowing them in advance lets you design a goal that survives contact with real life:",
            "लक्ष्य कुछ तय तरीक़ों से विफल होते हैं। इन्हें पहले से जानना ऐसा लक्ष्य बनाने देता है जो असल ज़िंदगी में टिके:"),
        B.ul([L("Unrealistic targets — planning to save ₹10,000/month on a ₹2,000 income; set a target your income can actually meet","अयथार्थ लक्ष्य — ₹2,000 आय पर ₹10,000/माह बचाना; ऐसा लक्ष्य रखें जो आय पूरा कर सके"),
              L("No deadline — \"someday\" becomes never; a date creates gentle pressure","कोई समयसीमा नहीं — \"कभी\" का मतलब कभी नहीं; तारीख़ हल्का दबाव बनाती है"),
              L("No action plan — a target with no monthly amount is just a wish","कोई कार्य-योजना नहीं — बिना मासिक राशि का लक्ष्य सिर्फ़ इच्छा है"),
              L("Too many goals at once — focus is divided and nothing gets finished","एक साथ बहुत लक्ष्य — ध्यान बँट जाता है और कुछ पूरा नहीं होता")])
      ],
      key:[
        L("Goals give spending direction and make progress measurable."),
        L("SMART = Specific, Measurable, Achievable, Relevant, Time-bound."),
        L("A good goal states the amount, the deadline and the monthly plan.")
      ],
      quiz:[
        q(L("Which is a SMART goal?"),
          ["I want to save money","I will save ₹3,000 in 6 months by saving ₹500/month","I want a phone someday","I should spend less"],1,
          L("It is specific, measurable, time-bound and has a plan.")),
        q(L("The \"T\" in SMART stands for:"),["Total","Time-bound","Tax","Target"],1,
          L("Time-bound — a goal needs a deadline.")),
        q(L("Why can \"too many goals\" be a problem?"),
          ["It guarantees success","It dilutes focus and effort","It removes deadlines","It increases income"],1,
          L("Spreading effort across many goals slows progress on each.")),
        q(L("A realistic monthly target to save ₹6,000 in 12 months is about:"),["₹100","₹500","₹2,000","₹6,000"],1,
          L("₹6,000 ÷ 12 = ₹500 per month."))
      ],
      mini:{ prompt:L("Write one SMART goal using this frame: \"I will ____ by ____ through ____ so that I can ____.\"") }
    },

    /* ---- Lesson 1.6 ---- */
    {
      id:"1.6",
      title: L("Breaking Big Goals into Small Steps","बड़े लक्ष्यों को छोटे चरणों में बाँटना"),
      objectives:[ L("Break goals into manageable pieces"), L("Create monthly and weekly plans"), L("Track progress"), L("Adjust goals when life changes") ],
      blocks:[
        B.p("You now know how to set a SMART goal. But a goal like '₹20,000 in a year' can still feel so large that you never start. This lesson teaches the single most important goal-keeping skill: shrinking a big, scary number into a tiny daily one — and adjusting the plan, without guilt, whenever life gets in the way.",
            "अब आप SMART लक्ष्य बनाना जानते हैं। पर '₹20,000 साल में' जैसा लक्ष्य इतना बड़ा लग सकता है कि आप शुरू ही न करें। यह पाठ सबसे ज़रूरी लक्ष्य-निभाने का कौशल सिखाता है: बड़े, डरावने आँकड़े को छोटे दैनिक आँकड़े में बदलना — और जब भी ज़िंदगी आड़े आए, बिना अपराधबोध योजना बदलना।"),

        B.h("6.1 Why big goals feel impossible","6.1 बड़े लक्ष्य असंभव क्यों लगते हैं"),
        B.p("Large round numbers — ₹50,000, ₹20,000, even ₹10,000 — trigger a feeling of 'I could never do that,' and so many people quit before they take the first step. The problem isn't the goal; it's that the brain is staring at the whole mountain instead of the next step. The fix is to stop looking at the total and start looking at the small, repeatable action that gets you there.",
            "बड़े गोल नंबर — ₹50,000, ₹20,000, ₹10,000 भी — 'मैं यह कभी नहीं कर सकता' की भावना जगाते हैं, इसलिए कई लोग पहला कदम उठाने से पहले ही छोड़ देते हैं। समस्या लक्ष्य नहीं; समस्या यह है कि मस्तिष्क अगले कदम के बजाय पूरे पहाड़ को घूर रहा है। हल है — कुल को देखना बंद करें और उस छोटी, दोहराने योग्य क्रिया को देखें जो वहाँ पहुँचाती है।"),

        B.h("6.2 Reverse planning: work backfrom the finish line","6.2 उल्टी योजना: अंतिम रेखा से पीछे चलें"),
        B.p("The trick is to start at your destination and divide your way back down to a daily amount. Each division makes the goal feel smaller and more real, until you reach a number so small it's almost impossible to fail at:",
            "तरीक़ा है — अपनी मंज़िल से शुरू करें और भाग देते हुए दैनिक राशि तक नीचे आएँ। हर भाग लक्ष्य को छोटा और असली बनाता है, जब तक आप ऐसे छोटे आँकड़े पर न पहुँचें कि उसमें असफल होना लगभग असंभव हो:"),
        B.eg("Goal: ₹5,000 in 10 months. → ₹500 per month → about ₹125 per week → roughly ₹18 per day. '₹5,000' feels hard; 'skip one ₹18 snack a day' feels easy. Same goal, completely different feeling.",
             "लक्ष्य: ₹5,000, 10 महीने में। → ₹500 प्रति माह → लगभग ₹125 प्रति सप्ताह → क़रीब ₹18 प्रतिदिन। '₹5,000' मुश्किल लगता है; 'रोज़ ₹18 का एक नाश्ता छोड़ें' आसान लगता है। वही लक्ष्य, बिल्कुल अलग एहसास।"),

        B.h("6.3 Milestones: turn the journey into checkpoints","6.3 पड़ाव: सफ़र को चेकपॉइंट में बदलें"),
        B.p("Big goals also feel better when broken into milestones — small checkpoints that prove you're on track and give you a hit of motivation each time you pass one. For the ₹5,000 goal, your map might look like this:",
            "बड़े लक्ष्य पड़ावों में बँटकर भी बेहतर लगते हैं — छोटे चेकपॉइंट जो साबित करते हैं कि आप सही राह पर हैं और हर बार पार करने पर उत्साह देते हैं। ₹5,000 के लक्ष्य के लिए आपका नक़्शा ऐसा हो सकता है:"),
        B.table([L("Month","महीना"),L("You should have saved","आपके पास होना चाहिए")],[[L("1","1"),L("₹500","₹500")],[L("2","2"),L("₹1,000","₹1,000")],[L("3","3"),L("₹1,500","₹1,500")],[L("10","10"),L("₹5,000 — goal reached!","₹5,000 — लक्ष्य पूरा!")]]),

        B.h("6.4 Tracking progress and adjusting the plan","6.4 प्रगति ट्रैक करना और योजना बदलना"),
        B.p("Seeing your progress is what keeps you going on low-motivation days, so pick one simple way to make it visible — a 'savings thermometer' you colour in, a calendar where you tick each saving day, or a note on your phone. And when life interrupts (it will), adjust calmly rather than quitting:",
            "अपनी प्रगति देखना ही कम-उत्साह वाले दिनों में आपको चलाता है, इसलिए इसे दिखाने का एक सरल तरीक़ा चुनें — रंग भरने वाला 'बचत थर्मामीटर', कैलेंडर जहाँ हर बचत दिन टिक करें, या फ़ोन नोट। और जब ज़िंदगी रुकावट डाले (डालेगी), छोड़ने के बजाय शांति से बदलें:"),
        B.ul([L("If an emergency hits — extend the deadline by a month and keep going","आपात आए — समयसीमा एक महीना बढ़ाएँ और चलते रहें"),
              L("If your income drops — lower the monthly target temporarily, don't stop","आय गिरे — मासिक लक्ष्य अस्थायी रूप से घटाएँ, रुकें नहीं"),
              L("If you fall behind — restart this week, not 'next month'","पीछे रह जाएँ — इसी हफ़्ते फिर शुरू करें, 'अगले महीने' नहीं")]),
        B.idea("Changing a plan is not failure — it's exactly how good plans survive real life. The only real failure is abandoning the goal entirely after one bad week.",
               "योजना बदलना असफलता नहीं — यही तरीक़ा है जिससे अच्छी योजनाएँ असल ज़िंदगी में टिकती हैं। असली असफलता बस यही है — एक बुरे हफ़्ते के बाद लक्ष्य पूरी तरह छोड़ देना।")
      ],
      key:[
        L("Reverse-plan: turn a big total into a daily/weekly amount."),
        L("Milestones make progress visible and motivating."),
        L("Adjusting the plan when life changes is normal, not failure.")
      ],
      quiz:[
        q(L("Reverse planning means you:"),
          ["Start saving randomly","Start at the goal and work backwards to a weekly amount","Spend first","Wait until you're rich"],1,
          L("You break the destination into monthly, weekly and daily targets.")),
        q(L("₹5,000 in 10 months is about how much per month?"),["₹50","₹500","₹1,000","₹5,000"],1,
          L("₹5,000 ÷ 10 = ₹500 per month.")),
        q(L("If an emergency disrupts your plan, a good response is to:"),
          ["Quit the goal","Extend the deadline and continue","Borrow at high interest","Ignore it"],1,
          L("Adjusting the timeline keeps you moving instead of quitting."))
      ],
      mini:{ prompt:L("Pick a goal. Fill in: Total needed, Deadline, Monthly target, Weekly target, one possible obstacle and one solution.") }
    },

    /* ---- Lesson 1.7 ---- */
    {
      id:"1.7",
      title: L("Building a Financial Growth Mindset","वित्तीय विकास मानसिकता बनाना"),
      objectives:[ L("Distinguish fixed vs growth mindset"), L("Recognise limiting beliefs"), L("Build productive habits"), L("Reflect on mistakes constructively") ],
      blocks:[
        B.p("This final lesson of the module is about the engine behind everything else: how you THINK about money. Two people with identical incomes can end up in completely different places, largely because of the beliefs they carry about money and their own ability to manage it. The good news is that this inner story can be changed — and changing it is the most important upgrade of all.",
            "मॉड्यूल का यह आख़िरी पाठ हर चीज़ के पीछे के इंजन के बारे में है: आप पैसे के बारे में कैसे सोचते हैं। एक जैसी आय वाले दो लोग बिल्कुल अलग जगह पहुँच सकते हैं, काफ़ी हद तक उन मान्यताओं के कारण जो वे पैसे और अपनी प्रबंधन-क्षमता के बारे में रखते हैं। अच्छी बात — यह भीतरी कहानी बदली जा सकती है।"),

        B.h("7.1 Fixed vs growth mindset","7.1 स्थिर बनाम विकास मानसिकता"),
        B.p("Your mindset is your belief about whether something can improve through effort and learning. With a FIXED mindset, you treat your money skills as a fixed trait — 'I'm just bad with money' — so you avoid trying, and the belief becomes self-fulfilling. With a GROWTH mindset, you treat those skills as learnable — 'I can get better at this' — so you experiment, learn from mistakes, and steadily improve. The very fact that you're taking this course is a growth-mindset act.",
            "मानसिकता यानी यह विश्वास कि कोई चीज़ मेहनत और सीखने से सुधर सकती है या नहीं। स्थिर मानसिकता में आप अपने पैसे-कौशल को जन्मजात मानते हैं — 'मैं पैसे में कमज़ोर हूँ' — इसलिए कोशिश नहीं करते, और यह विश्वास सच बन जाता है। विकास मानसिकता में आप इन कौशलों को सीखने योग्य मानते हैं — 'मैं इसमें बेहतर हो सकता हूँ' — इसलिए प्रयोग करते, ग़लतियों से सीखते और लगातार सुधरते हैं।"),
        B.table([L("Fixed mindset (keeps you stuck)","स्थिर मानसिकता (अटकाए रखती है)"),L("Growth mindset (moves you forward)","विकास मानसिकता (आगे बढ़ाती है)")],[
          [L("\"I'm just bad with money.\"","\"मैं पैसे में कमज़ोर हूँ।\""),L("\"I can improve my money skills with practice.\"","\"मैं अभ्यास से अपने पैसे-कौशल सुधार सकता हूँ।\"")],
          [L("\"I'll never be able to save.\"","\"मैं कभी बचा नहीं पाऊँगा।\""),L("\"I made a mistake — what can I learn from it?\"","\"मुझसे ग़लती हुई — इससे क्या सीखूँ?\"")],
          [L("Avoids planning and gives up","योजना से बचती, हार मानती"),L("Tracks progress and keeps taking action","प्रगति ट्रैक करती, कदम उठाती रहती")]
        ]),

        B.h("7.2 Where your money beliefs come from","7.2 आपकी पैसे-मान्यताएँ कहाँ से आती हैं"),
        B.p("Most people carry a hidden 'money story' absorbed long ago, often without ever questioning it. Recognising its sources helps you decide which beliefs to keep and which to rewrite:",
            "ज़्यादातर लोग एक छिपी 'पैसा कहानी' ढोते हैं जो बहुत पहले, अक्सर बिना सवाल किए, मन में बैठ गई। इसके स्रोत पहचानना तय करने में मदद करता है कि कौन सी मान्यता रखें और कौन सी फिर से लिखें:"),
        B.ul([L("Family — what you saw your parents do and say about money","परिवार — आपने माता-पिता को पैसे के बारे में क्या करते-कहते देखा"),
              L("Friends — the spending and saving habits around you","दोस्त — आपके आसपास की खर्च-बचत आदतें"),
              L("Social media — a constant stream of things to want and compare against","सोशल मीडिया — चाहने और तुलना करने की लगातार धारा"),
              L("Your own past — earlier successes that built confidence, and mistakes that may have left doubt","आपका अपना अतीत — पहले की सफलताएँ जो आत्मविश्वास दें, और ग़लतियाँ जो शक छोड़ें")]),

        B.h("7.3 Taking ownership: control the controllables","7.3 ज़िम्मेदारी लें: नियंत्रण-योग्य पर ध्यान"),
        B.p("A growth mindset focuses its energy where it actually makes a difference. Some things — inflation, the economy, sudden emergencies — are outside your control, and worrying about them changes nothing. But the things that most shape your finances ARE in your hands: your spending choices, your saving habits, and your willingness to keep learning. Pour your effort there.",
            "विकास मानसिकता अपनी ऊर्जा वहाँ लगाती है जहाँ सचमुच फ़र्क़ पड़ता है। कुछ चीज़ें — महँगाई, अर्थव्यवस्था, अचानक आपात — आपके नियंत्रण से बाहर हैं, और इनकी चिंता कुछ नहीं बदलती। पर जो चीज़ें आपकी वित्तीय स्थिति सबसे ज़्यादा बनाती हैं वे आपके हाथ में हैं: आपके खर्च के चुनाव, बचत की आदतें, और सीखते रहने की इच्छा। अपनी मेहनत वहाँ लगाएँ।"),

        B.h("7.4 Small habits that compound into big results","7.4 छोटी आदतें जो बड़े परिणामों में बदलती हैं"),
        B.p("Just as small amounts of money compound, small habits compound too. None of these takes more than a few minutes, but repeated over months they quietly turn money chaos into money control:",
            "जैसे छोटी रकमें जुड़ती हैं, वैसे ही छोटी आदतें भी। इनमें से कोई कुछ मिनटों से ज़्यादा नहीं लेती, पर महीनों दोहराने पर ये चुपचाप पैसे की अव्यवस्था को नियंत्रण में बदल देती हैं:"),
        B.table([L("How often","कितनी बार"),L("The habit","आदत")],[[L("Daily","रोज़"),L("Glance at what you spent","जो खर्च किया उस पर नज़र")],[L("Weekly","साप्ताहिक"),L("Review your goals and saving","लक्ष्य और बचत की समीक्षा")],[L("Monthly","मासिक"),L("Check overall progress and adjust","कुल प्रगति जाँचें और बदलें")]]),
        B.idea("You are not 'a person who is bad with money'. You are a person who is learning to be good with money — and every lesson, quiz and small habit is proof of that change in motion.",
               "आप 'पैसे में कमज़ोर व्यक्ति' नहीं हैं। आप वह व्यक्ति हैं जो पैसे में अच्छा बनना सीख रहा है — और हर पाठ, क्विज़ और छोटी आदत उस बदलाव का सबूत है।")
      ],
      key:[
        L("A growth mindset treats money skills as learnable."),
        L("Own what you can control; don't blame what you can't."),
        L("Small habits repeated consistently create big results.")
      ],
      quiz:[
        q(L("Which statement reflects a growth mindset?"),
          ["\"I'm just bad with money.\"","\"Rich people are only lucky.\"","\"I can learn to manage money better.\"","\"There's no point trying.\""],2,
          L("A growth mindset believes skills improve with effort.")),
        q(L("Which is something you CAN control?"),["Inflation","The economy","Your saving habits","Emergencies"],2,
          L("You control your own habits, tracking and learning.")),
        q(L("A growth-mindset response to a money mistake is:"),
          ["\"I always fail.\"","\"What caused this and how do I prevent it next time?\"","\"I'll never try again.\"","\"It's someone else's fault.\""],1,
          L("It treats the mistake as information to learn from."))
      ],
      mini:{ prompt:L("Choose one habit, one trigger and one reward. Example — Habit: save ₹20 daily; Trigger: after school; Reward: mark your tracker. Write yours.") }
    }
  ],

  /* ---- Module 1 Overview / Mastery Check (maps questions → lessons) ---- */
  overview: [
    q(L("Choosing NOT to spend ₹100 is:","₹100 खर्च न करने का चुनाव है:"),
      [L("Not a decision","निर्णय नहीं"), L("A financial decision","वित्तीय निर्णय"), L("Always wrong","हमेशा ग़लत"), L("Only for adults","सिर्फ़ बड़ों के लिए")],
      1, L("Choosing not to spend is itself a financial decision.","खर्च न करना भी एक वित्तीय निर्णय है।"), ["1.1"]),
    q(L("A bus pass for a student who commutes daily is best seen as a:"),
      ["Pure want","Need (or 'depends' on the situation)","Luxury","Scam"],1,
      L("For a daily commuter it is essential — a need (context matters).") ,["1.2"]),
    q(L("You buy a game instead of saving for exam fees. The exam fees you delayed are the:"),
      ["Profit","Opportunity cost","Interest","Discount"],1,
      L("The next best use you gave up — exam fees — is the opportunity cost."),["1.3"]),
    q(L("Saving ₹450/week instead of ₹300/week over 6 months mainly shows the power of:"),
      ["Luck","Higher income","Delayed gratification / choices","Borrowing"],2,
      L("Same income — the difference came from self-control and choices."),["1.4"]),
    q(L("\"I will save ₹20,000 in 12 months by saving ₹1,700/month\" is SMART because it is:"),
      ["Vague","Specific, measurable and time-bound","Impossible","Unmeasurable"],1,
      L("It names the amount, the method and the deadline."),["1.5"]),
    q(L("Turning ₹5,000-in-10-months into \"about ₹18 a day\" is an example of:"),
      ["Inflation","Reverse planning into small steps","Borrowing","A scam"],1,
      L("Breaking a big total into a daily amount is reverse planning."),["1.6"]),
    q(L("\"I can improve my money skills with practice\" reflects a:"),
      ["Fixed mindset","Growth mindset","Scam","Budget"],1,
      L("Believing skills grow with effort is a growth mindset."),["1.7"])
  ],

  project: L("Module project — Financial Action Plan: 1) one SMART goal, 2) a needs-vs-wants analysis, 3) opportunity costs identified, 4) a monthly + weekly savings plan, 5) obstacles & solutions, 6) a personal reflection, 7) one habit commitment for next month.",
             "मॉड्यूल प्रोजेक्ट — वित्तीय कार्य योजना: 1) एक SMART लक्ष्य, 2) ज़रूरत बनाम चाहत विश्लेषण, 3) अवसर लागत, 4) मासिक + साप्ताहिक बचत योजना, 5) बाधाएँ और समाधान, 6) व्यक्तिगत मनन, 7) अगले महीने के लिए एक आदत।")
});

/* =======================================================================
   MODULE 2 — Foundations of Money, Income & Goals
   ======================================================================= */
Curriculum.modules.push({
  id:"2",
  icon:"💰",
  level:"Beginner",
  title: L("Foundations of Money, Income & Goals","पैसा, आय और लक्ष्य की नींव"),
  tagline: L("Where money comes from, and how income powers your goals.","पैसा कहाँ से आता है, और आय आपके लक्ष्यों को कैसे चलाती है।"),
  bigIdea: L("Money is a tool to exchange value, meet needs and reach goals. Understanding where money comes from and how income is generated is the first step toward informed decisions.",
             "पैसा मूल्य का आदान-प्रदान करने, ज़रूरतें पूरी करने और लक्ष्य पाने का साधन है। पैसा कहाँ से आता है यह समझना सही निर्णयों की पहली सीढ़ी है।"),
  essentials:[
    L("What is money and why does it have value?","पैसा क्या है और इसका मूल्य क्यों है?"),
    L("Where does income come from?","आय कहाँ से आती है?"),
    L("Active vs passive income — what's the difference?","सक्रिय बनाम निष्क्रिय आय में अंतर?"),
    L("How does income help achieve goals?","आय लक्ष्य पाने में कैसे मदद करती है?")
  ],
  outcomes:[
    L("Explain what money is and its functions"), L("Describe how money evolved from barter"),
    L("Identify different types of income"), L("Distinguish active and passive income"),
    L("Explain what influences earning potential"), L("Connect income to financial goals")
  ],
  learn:[
    L("What money is and the four jobs it does"),
    L("How money evolved from barter to UPI"),
    L("Active vs passive income, and why people earn differently"),
    L("Building a simple income-and-goal plan")
  ],
  lessons:[
    {
      id:"2.1", title:L("Understanding Money","पैसे को समझना"),
      objectives:[L("Define money"),L("Explain why money exists"),L("Identify the functions of money"),L("Describe what makes money effective")],
      blocks:[
        B.p("We handle money constantly, but rarely stop to ask what it actually is or why a small paper note can be swapped for food, clothes or a day's work. Understanding what money really is — and the clever job it does — is the foundation for every other money skill, and it also quietly explains why scams work the way they do.",
            "हम लगातार पैसा संभालते हैं, पर शायद ही रुककर पूछते हैं कि यह असल में क्या है या एक छोटा काग़ज़ी नोट खाने, कपड़ों या दिन भर के काम से क्यों बदला जा सकता है। पैसा सचमुच क्या है यह समझना हर दूसरे पैसे-कौशल की नींव है।"),

        B.h("1.1 What is money?","1.1 पैसा क्या है?"),
        B.def("Money is anything that is widely accepted as payment for goods and services. Its value comes not from the material it's made of, but from everyone's shared trust that others will accept it too.",
              "पैसा वह है जो वस्तुओं और सेवाओं के भुगतान के रूप में व्यापक रूप से स्वीकार किया जाता है। इसका मूल्य उस सामग्री से नहीं आता जिससे यह बना है, बल्कि इस साझा भरोसे से कि बाक़ी लोग भी इसे स्वीकारेंगे।"),
        B.p("A ₹100 note is just printed paper; what makes it powerful is that a shopkeeper, a bus conductor and a landlord all trust that they, in turn, can spend it. That shared trust lets complete strangers trade smoothly without bartering. Money today takes many forms — coins, banknotes, the balance in your bank account, and the number in a UPI or mobile-wallet app — but in every form it is doing the same job: standing in for value so it can move easily between people.",
            "₹100 का नोट बस छपा हुआ काग़ज़ है; इसे ताक़तवर यह बनाता है कि दुकानदार, बस कंडक्टर और मकान-मालिक सब भरोसा करते हैं कि वे भी इसे खर्च कर सकेंगे। यही साझा भरोसा अजनबियों को बिना अदला-बदली के सहजता से व्यापार करने देता है। आज पैसा कई रूपों में है — सिक्के, नोट, बैंक खाते का बैलेंस, और UPI/वॉलेट का नंबर — पर हर रूप में वह एक ही काम करता है: मूल्य का प्रतिनिधित्व ताकि वह लोगों के बीच आसानी से चले।"),

        B.h("1.2 Why we need money: the problem with barter","1.2 पैसा क्यों चाहिए: अदला-बदली की समस्या"),
        B.def("Barter is the direct exchange of one good or service for another, with no money in between.",
              "अदला-बदली (बार्टर) एक वस्तु या सेवा का सीधे दूसरी से आदान-प्रदान है, बीच में बिना पैसे के।"),
        B.p("Imagine a world with no money. A farmer with extra grain who wants shoes must find a shoemaker who happens to want grain — at that exact moment. That lucky double-match is rare, which is the first problem. Barter has several others too:",
            "ऐसी दुनिया की कल्पना करें जहाँ पैसा न हो। अतिरिक्त अनाज वाला किसान जिसे जूते चाहिए, उसे ऐसा मोची ढूँढना होगा जो ठीक उसी समय अनाज चाहता हो। यह सौभाग्यशाली दोहरा-मेल दुर्लभ है — यही पहली समस्या है। अदला-बदली में और भी हैं:"),
        B.ul([L("Matching needs — both people must want exactly what the other offers","ज़रूरतों का मेल — दोनों को ठीक वही चाहिए जो दूसरा देता है"),
              L("Comparing value — how many eggs equal one pair of shoes?","मूल्य तुलना — कितने अंडे एक जोड़ी जूते के बराबर?"),
              L("Splitting — you can't pay for a small item with a whole goat","बँटवारा — छोटी चीज़ का भुगतान पूरी बकरी से नहीं हो सकता"),
              L("Storing — grain rots and animals die, so wealth can't be saved easily","भंडारण — अनाज सड़ता और जानवर मरते हैं, इसलिए धन आसानी से बचाया नहीं जा सकता")]),
        B.p("Money solves all four at once: everyone accepts it, it gives a common price scale, it comes in small and large units, and it doesn't spoil. That's why money was one of humanity's most useful inventions.",
            "पैसा चारों को एक साथ हल करता है: सब इसे स्वीकारते हैं, यह एक साझा मूल्य-पैमाना देता है, छोटी-बड़ी इकाइयों में आता है, और सड़ता नहीं। इसीलिए पैसा मानवता के सबसे उपयोगी आविष्कारों में से एक था।"),

        B.h("1.3 The four jobs money does","1.3 पैसे के चार काम"),
        B.p("Economists say money performs four functions. They aren't just textbook terms — each one maps to something you do with your own money every week:",
            "अर्थशास्त्री कहते हैं कि पैसा चार काम करता है। ये सिर्फ़ किताबी शब्द नहीं — हर एक उस चीज़ से जुड़ा है जो आप हर हफ़्ते अपने पैसे से करते हैं:"),
        B.table([L("Function","कार्य"),L("What it means in your life","आपकी ज़िंदगी में मतलब")],[
          [L("Medium of exchange","विनिमय का माध्यम"),L("You can buy and sell almost anything with it","आप इससे लगभग कुछ भी खरीद-बेच सकते हैं")],
          [L("Store of value","मूल्य का भंडार"),L("You can keep it and spend it later","आप इसे रखकर बाद में खर्च कर सकते हैं")],
          [L("Unit of account","लेखांकन इकाई"),L("It gives a common way to compare prices (all in ₹)","कीमतों की तुलना का साझा तरीक़ा (सब ₹ में)")],
          [L("Deferred payment","आस्थगित भुगतान"),L("It lets you borrow now and repay later","अभी उधार लेकर बाद में चुकाना संभव")]
        ]),

        B.h("1.4 What makes 'good' money?","1.4 'अच्छा' पैसा किससे बनता है?"),
        B.p("Not everything works well as money. Over thousands of years, the forms that survived all shared a few practical qualities — the same reasons a ₹100 note works better than, say, a sack of rice:",
            "हर चीज़ पैसे के रूप में अच्छी नहीं चलती। हज़ारों सालों में जो रूप टिके उनमें कुछ व्यावहारिक गुण समान थे — वही कारण जिनसे ₹100 का नोट चावल की बोरी से बेहतर काम करता है:"),
        B.ul([L("Durable — lasts without rotting or wearing out","टिकाऊ — सड़े या घिसे बिना चलता है"),
              L("Portable — easy to carry in a pocket or phone","ले जाने योग्य — जेब या फ़ोन में आसान"),
              L("Divisible — comes in small and large amounts","विभाज्य — छोटी और बड़ी रकम में"),
              L("Widely accepted — everyone trusts and takes it","व्यापक स्वीकार्य — सब भरोसा कर लेते हैं"),
              L("Hard to counterfeit — difficult to fake","नक़ली बनाना कठिन")]),
        B.warn("Remember: money only REPRESENTS value — it isn't value itself. That's why having a lot of money doesn't automatically mean financial success; what matters far more is how wisely you manage whatever amount you have.",
               "याद रखें: पैसा सिर्फ़ मूल्य का प्रतिनिधित्व करता है — वह स्वयं मूल्य नहीं। इसीलिए बहुत पैसा होना अपने-आप वित्तीय सफलता नहीं; कहीं ज़्यादा ज़रूरी है कि जो भी राशि हो उसे आप कितनी समझदारी से संभालते हैं।")
      ],
      key:[L("Money is anything widely accepted as payment."),L("It solves barter's problems."),L("Its four functions: exchange, store of value, unit of account, deferred payment.")],
      quiz:[
        q(L("Money is best defined as:"),["Only coins and notes","Anything widely accepted as payment","Gold only","A bank"],1,L("Anything widely accepted for goods/services can act as money.")),
        q(L("A problem with barter is:"),["It is too fast","Both people must want what the other offers","It uses banks","It earns interest"],1,L("Barter needs a 'double coincidence of wants'.")),
        q(L("'Money can be saved and used later' describes which function?"),["Medium of exchange","Store of value","Unit of account","Counterfeit"],1,L("Storing value for later use is the store-of-value function.")),
        q(L("Which is a feature of good money?"),["Spoils quickly","Hard to carry","Easy to divide and widely accepted","Easy to fake"],2,L("Good money is durable, portable, divisible, accepted and hard to fake."))
      ],
      mini:{ prompt:L("List five situations today where money was used as a medium of exchange.") }
    },
    {
      id:"2.2", title:L("The Evolution of Money","पैसे का विकास"),
      objectives:[L("Understand how money evolved"),L("Compare forms of money"),L("Explain advantages of modern money")],
      blocks:[
        B.p("Money didn't appear in its modern form overnight. It evolved over thousands of years, and each step solved a problem the previous form had. Seeing that journey makes today's digital money feel less mysterious — and helps you understand why UPI spread across India so quickly.",
            "पैसा अपने आधुनिक रूप में रातोंरात नहीं आया। यह हज़ारों सालों में विकसित हुआ, और हर कदम ने पिछले रूप की किसी समस्या को हल किया। यह सफ़र देखना आज के डिजिटल पैसे को कम रहस्यमय बनाता है — और समझाता है कि UPI भारत में इतनी तेज़ी से क्यों फैला।"),

        B.h("2.1 From barter to commodity money","2.1 अदला-बदली से वस्तु-मुद्रा तक"),
        B.p("The first step away from pure barter was to agree on one or two things that almost everyone valued, and use those as a go-between. Salt, grain, cattle and cowrie shells all served as early 'commodity money' in different places. They were accepted more widely than a random swap, but they were still clumsy — grain attracts pests, cattle can't make small change, and shells could be found for free on a beach.",
            "शुद्ध अदला-बदली से पहला कदम था एक-दो ऐसी चीज़ों पर सहमति जिन्हें लगभग सब महत्व देते थे, और उन्हें बीच का माध्यम बनाना। नमक, अनाज, मवेशी और कौड़ियाँ अलग-अलग जगहों पर शुरुआती 'वस्तु-मुद्रा' थीं। ये किसी भी अदला-बदली से ज़्यादा स्वीकार्य थीं, पर फिर भी बेढब — अनाज में कीड़े लगते, मवेशी का खुल्ला नहीं बनता, और कौड़ियाँ समुद्र-तट पर मुफ़्त मिल जातीं।"),

        B.h("2.2 Coins and paper money","2.2 सिक्के और काग़ज़ी मुद्रा"),
        B.p("Metal coins were a huge leap: they were durable, easy to carry, came in standard sizes, and were hard to fake — ticking almost every box of 'good money'. But carrying large amounts of metal was heavy and risky. Paper money solved that: a light note could represent a large value, making big trades and long journeys far safer and easier.",
            "धातु के सिक्के बड़ी छलाँग थे: टिकाऊ, ले जाने में आसान, मानक आकार में, और नक़ली बनाना कठिन — 'अच्छे पैसे' के लगभग हर गुण पर खरे। पर बड़ी मात्रा में धातु ढोना भारी और जोखिम भरा था। काग़ज़ी मुद्रा ने इसे हल किया: एक हल्का नोट बड़े मूल्य का प्रतिनिधित्व कर सकता था, जिससे बड़े सौदे और लंबी यात्राएँ कहीं सुरक्षित और आसान हो गईं।"),

        B.h("2.3 Digital money and UPI","2.3 डिजिटल पैसा और UPI"),
        B.p("The newest stage removes physical cash altogether. Your money becomes a number in a bank's computer, and you move it with a phone. Common forms include:",
            "नवीनतम चरण भौतिक नक़दी को पूरी तरह हटा देता है। आपका पैसा बैंक के कंप्यूटर में एक नंबर बन जाता है, और आप उसे फ़ोन से चलाते हैं। आम रूप:"),
        B.ul([L("Bank transfers (NEFT/IMPS)","बैंक ट्रांसफ़र (NEFT/IMPS)"),L("UPI","UPI"),L("Mobile wallets","मोबाइल वॉलेट"),L("Online and mobile banking","ऑनलाइन व मोबाइल बैंकिंग")]),
        B.p("Digital money is instant, costs almost nothing to send, and creates an automatic record of every payment. This is exactly why UPI spread so fast in India — even a tea stall or a vegetable cart can now accept ₹10 in seconds, with no change required and no risk of carrying cash.",
            "डिजिटल पैसा तुरंत है, भेजने में लगभग कुछ ख़र्च नहीं, और हर भुगतान का अपने-आप रिकॉर्ड बनाता है। यही कारण है कि UPI भारत में इतनी तेज़ी से फैला — अब चाय की दुकान या सब्ज़ी की रेहड़ी भी सेकंडों में ₹10 ले सकती है, बिना खुल्ले और बिना नक़दी के जोखिम के।"),
        B.steps([
          {icon:"🐚", text:L("Barter & commodities (salt, grain, shells)","अदला-बदली व वस्तुएँ (नमक, अनाज, कौड़ियाँ)")},
          {icon:"🪙", text:L("Metal coins","धातु के सिक्के")},
          {icon:"💵", text:L("Paper money","काग़ज़ी मुद्रा")},
          {icon:"📱", text:L("Digital money & UPI","डिजिटल पैसा व UPI")}
        ]),
        B.idea("Notice the pattern: each stage made money easier to carry, divide and trust. Digital money is simply the latest, most convenient point on that long line — not something to fear.",
               "पैटर्न देखें: हर चरण ने पैसे को ले जाने, बाँटने और भरोसा करने में आसान बनाया। डिजिटल पैसा बस उसी लंबी रेखा का नवीनतम, सबसे सुविधाजनक बिंदु है — डरने की चीज़ नहीं।")
      ],
      key:[L("Money evolved from barter → commodities → coins → paper → digital."),L("Each step made money easier to carry, divide and trust."),L("UPI and wallets are today's everyday money for many Indians.")],
      quiz:[
        q(L("Which came earliest?"),["UPI","Paper money","Barter and commodity money","Mobile wallets"],2,L("Barter and commodities came first, long before coins.")),
        q(L("An advantage of metal coins over commodities like grain is:"),["They spoil faster","They are durable and hard to fake","They can't be carried","They are heavier than livestock"],1,L("Coins last long and resist counterfeiting.")),
        q(L("UPI is an example of:"),["Barter","Commodity money","Digital money","Counterfeit money"],2,L("UPI moves money digitally between bank accounts."))
      ],
      mini:{ prompt:L("Draw or list a timeline of money from barter to UPI, with one example for each stage.") }
    },
    {
      id:"2.3", title:L("What is Income?","आय क्या है?"),
      objectives:[L("Define income"),L("Identify common income sources"),L("Explain how income supports needs and goals")],
      blocks:[
        B.p("If money is the tool, income is how that tool comes into your hands. Before you can budget, save or invest, you need a clear picture of what income is and where yours actually comes from. This lesson builds that picture — and reveals a surprising truth: how much you earn matters less than what you do with it.",
            "अगर पैसा औज़ार है, तो आय वह है जिससे यह औज़ार आपके हाथ आता है। बजट, बचत या निवेश से पहले आपको साफ़ समझ चाहिए कि आय क्या है और आपकी कहाँ से आती है। यह पाठ वही समझ बनाता है — और एक चौंकाने वाला सच बताता है: आप कितना कमाते हैं उससे कम मायने रखता है कि उसका क्या करते हैं।"),

        B.h("3.1 What is income?","3.1 आय क्या है?"),
        B.def("Income is the money you receive — from work, a business, investments, government support, or gifts. It is the flow of money INTO your life, before any of it is spent.",
              "आय वह पैसा है जो आपको मिलता है — काम, व्यवसाय, निवेश, सरकारी सहायता या उपहार से। यह आपकी ज़िंदगी में आने वाले पैसे का प्रवाह है, कुछ भी खर्च होने से पहले।"),
        B.p("It helps to picture your money like water flowing through a tank: income is the water coming in through the top pipe, and expenses are the water leaving through the bottom. Everything in personal finance is about managing that flow — making sure enough comes in, and that not too much (and the right things) flow out.",
            "अपने पैसे को टंकी में बहते पानी की तरह सोचें: आय ऊपर के पाइप से आने वाला पानी है, और खर्च नीचे से निकलने वाला। व्यक्तिगत वित्त का सब कुछ इसी प्रवाह को संभालने के बारे में है — पर्याप्त आए, और बहुत ज़्यादा (और सही चीज़ें ही) बाहर न जाए।"),

        B.h("3.2 Why income matters","3.2 आय क्यों मायने रखती है"),
        B.p("Income is what gives your goals fuel. Every plan in this course — meeting your needs, enjoying some wants, building savings, and one day investing — is powered by income. Without a flow of money coming in, even the best budget has nothing to organise. That's why understanding and, over time, growing your income is just as important as controlling your spending.",
            "आय ही आपके लक्ष्यों को ईंधन देती है। इस कोर्स की हर योजना — ज़रूरतें पूरी करना, कुछ चाहतों का आनंद, बचत बनाना, और एक दिन निवेश — आय से चलती है। आने वाले पैसे के प्रवाह के बिना सबसे अच्छे बजट के पास भी संभालने को कुछ नहीं। इसीलिए आय को समझना और समय के साथ बढ़ाना, खर्च नियंत्रित करने जितना ही ज़रूरी है।"),

        B.h("3.3 Common sources of income","3.3 आय के आम स्रोत"),
        B.p("Income is not only a monthly salary. It can arrive from several different sources, and many people combine more than one. Recognising all of yours helps you see your true total:",
            "आय सिर्फ़ मासिक वेतन नहीं। यह कई अलग स्रोतों से आ सकती है, और कई लोग एक से ज़्यादा मिलाते हैं। अपने सभी स्रोत पहचानना आपका असली कुल देखने में मदद करता है:"),
        B.table([L("Source","स्रोत"),L("Example","उदाहरण")],[
          [L("Employment","नौकरी"),L("A salary or daily/hourly wages","वेतन या दैनिक/घंटे की मज़दूरी")],
          [L("Business / self-employment","व्यवसाय / स्वरोज़गार"),L("Profit from selling products or services","उत्पाद/सेवा बेचने का मुनाफ़ा")],
          [L("Investments","निवेश"),L("Interest, dividends or rent from assets","ब्याज, लाभांश या किराया")],
          [L("Government benefits","सरकारी लाभ"),L("Pensions, scholarships and support schemes","पेंशन, छात्रवृत्ति व सहायता योजनाएँ")],
          [L("Gifts / allowances","उपहार/भत्ता"),L("Pocket money or family support","जेब-खर्च या पारिवारिक सहायता")]
        ]),
        B.warn("A higher income does NOT automatically make someone wealthy. Two people can earn the same amount, yet one builds savings and the other is always broke — because what you keep depends on your spending habits, not just your pay. Earning more helps, but managing well is what actually builds security.",
               "ज़्यादा आय अपने-आप किसी को अमीर नहीं बनाती। दो लोग एक जैसा कमा सकते हैं, फिर भी एक बचत बनाता है और दूसरा हमेशा ख़ाली — क्योंकि आप कितना बचाते हैं यह सिर्फ़ वेतन नहीं, खर्च की आदतों पर निर्भर है। ज़्यादा कमाना मदद करता है, पर अच्छा प्रबंधन ही सुरक्षा बनाता है।")
      ],
      key:[L("Income is money received from work, business, investments or other sources."),L("It funds needs, wants, saving and investing."),L("How you manage income matters as much as how much you earn.")],
      quiz:[
        q(L("Income is:"),["Only a salary","Money received from work, business, investments or other sources","Only government benefits","Money you spend"],1,L("Income can come from many sources, not just a salary.")),
        q(L("Profit from a small shop is income from:"),["Employment","Business","A gift","A loan"],1,L("Business profit is a source of income.")),
        q(L("True or false: a high income always means a person is wealthy."),["True","False"],1,L("Spending habits, not just income, decide wealth."))
      ],
      mini:{ prompt:L("List every source of income in your household (you can keep it general). Which is the most regular?") }
    },
    {
      id:"2.4", title:L("Active Income","सक्रिय आय"),
      objectives:[L("Define active income"),L("Identify examples"),L("Understand its advantages and limits")],
      blocks:[
        B.p("Income comes in two broad types, and knowing the difference shapes your whole financial strategy. This lesson covers the first and most familiar type — active income — which is what almost everyone starts with.",
            "आय दो बड़े प्रकारों में आती है, और अंतर जानना आपकी पूरी वित्तीय रणनीति बनाता है। यह पाठ पहले और सबसे परिचित प्रकार — सक्रिय आय — को समझाता है, जिससे लगभग सब शुरू करते हैं।"),
        B.h("4.1 What is active income?","4.1 सक्रिय आय क्या है?"),
        B.def("Active income is money you earn by directly trading your time and effort for pay. If you stop doing the work, the income stops.",
              "सक्रिय आय वह पैसा है जो आप सीधे अपना समय और मेहनत देकर कमाते हैं। अगर आप काम करना बंद कर दें, तो आय रुक जाती है।"),
        B.p("This is the kind of income most people know best. A salary, daily wages, freelancing, tutoring, a delivery shift — in every case, you show up, you do the work, and you get paid for it. A simple way to remember it:",
            "यह वह आय है जिसे ज़्यादातर लोग सबसे अच्छे से जानते हैं। वेतन, दैनिक मज़दूरी, फ़्रीलांसिंग, ट्यूशन, डिलीवरी शिफ्ट — हर मामले में आप आते हैं, काम करते हैं, और उसके बदले पैसा पाते हैं। याद रखने का सरल तरीक़ा:"),
        B.ul([L("A monthly salary","मासिक वेतन"),L("Daily or hourly wages","दैनिक या घंटे की मज़दूरी"),L("Freelancing or gig work","फ़्रीलांसिंग या गिग काम"),L("Tutoring or teaching","ट्यूशन या पढ़ाना"),L("Delivery or driving work","डिलीवरी या ड्राइविंग")]),
        B.idea("The active-income formula: Time + Effort = Income. You are, in effect, renting out your hours.",
               "सक्रिय आय का सूत्र: समय + मेहनत = आय। असल में आप अपने घंटे किराए पर दे रहे हैं।"),
        B.h("4.2 Its strengths and its ceiling","4.2 इसकी ताक़त और इसकी सीमा"),
        B.p("Active income is the right place for almost everyone to begin, because it's reliable and starts paying immediately. But it has one hard limit you must understand: there are only 24 hours in a day, and you can't work all of them. Your income is therefore capped by your time — which is exactly why, later in life, people also try to build skills (to earn more per hour) and some passive income (which isn't tied to hours).",
            "सक्रिय आय लगभग हर किसी के शुरू करने की सही जगह है, क्योंकि यह भरोसेमंद है और तुरंत पैसा देने लगती है। पर इसकी एक कठोर सीमा है जिसे समझना ज़रूरी है: दिन में सिर्फ़ 24 घंटे हैं, और आप सब काम नहीं कर सकते। इसलिए आपकी आय आपके समय से बँधी है — यही कारण है कि आगे चलकर लोग कौशल भी बनाते हैं (हर घंटे ज़्यादा कमाने को) और कुछ निष्क्रिय आय भी (जो घंटों से बँधी नहीं)।"),
        B.table([L("Strengths","ताक़त"),L("Limits","सीमाएँ")],[
          [L("Predictable and regular","अनुमेय और नियमित"),L("Capped by your available hours","आपके उपलब्ध घंटों से सीमित")],
          [L("Accessible — most people start here","सुलभ — ज़्यादातर यहीं शुरू करते हैं"),L("Stops the moment you stop working","काम रुकते ही रुक जाती है")],
          [L("Pays as soon as you start","शुरू करते ही भुगतान"),L("Hard to grow beyond your own time","अपने समय से आगे बढ़ाना मुश्किल")]
        ])
      ],
      key:[L("Active income = pay for your time and effort."),L("It's reliable but capped by your hours."),L("If you stop working, it usually stops.")],
      quiz:[
        q(L("Active income is earned by:"),["Owning property","Working directly","Interest only","Doing nothing"],1,L("Active income comes from your own work and time.")),
        q(L("A limitation of active income is:"),["It never stops","It is limited by your time","It needs no effort","It always grows automatically"],1,L("There are only so many hours to sell.")),
        q(L("Which is active income?"),["Rent from a flat","Interest from savings","Wages from a delivery job","Dividends"],2,L("Wages require you to work — active income."))
      ],
      mini:{ prompt:L("List five jobs that mainly generate active income.") }
    },
    {
      id:"2.5", title:L("Passive Income","निष्क्रिय आय"),
      objectives:[L("Define passive income"),L("Distinguish it from active income"),L("Identify common sources")],
      blocks:[
        B.p("If active income means trading your time for money, passive income flips the idea: it keeps paying you even when you're not actively working. It's the second type of income, and understanding it early shapes the long-term goals you set for yourself.",
            "अगर सक्रिय आय यानी समय के बदले पैसा, तो निष्क्रिय आय विचार को पलट देती है: यह तब भी पैसा देती रहती है जब आप सक्रिय रूप से काम नहीं कर रहे। यह आय का दूसरा प्रकार है, और इसे जल्दी समझना आपके दीर्घकालिक लक्ष्य बनाता है।"),
        B.h("5.1 What is passive income?","5.1 निष्क्रिय आय क्या है?"),
        B.def("Passive income is money that keeps coming in with little ongoing effort, AFTER you've put in work or money up front. The effort or investment is mostly at the start; the income continues afterward.",
              "निष्क्रिय आय वह पैसा है जो थोड़ी निरंतर मेहनत के साथ आता रहता है, जब आप पहले मेहनत या पैसा लगा चुके होते हैं। मेहनत या निवेश ज़्यादातर शुरुआत में होता है; आय बाद में जारी रहती है।"),
        B.warn("Don't believe anyone who sells passive income as 'free money for doing nothing'. It is rarely effortless — almost every form needs real time, money, skills or effort planted first. The 'passive' part comes later, only after that seed is in the ground.",
               "किसी पर भरोसा न करें जो निष्क्रिय आय को 'कुछ न करके मुफ़्त पैसा' बताए। यह शायद ही बिना मेहनत हो — लगभग हर रूप को पहले असली समय, पैसा, कौशल या मेहनत चाहिए। 'निष्क्रिय' हिस्सा बाद में आता है, बीज बोने के बाद ही।"),
        B.h("5.2 Common examples","5.2 आम उदाहरण"),
        B.p("Passive income can grow from either a seed of MONEY or a seed of EFFORT planted earlier:",
            "निष्क्रिय आय या तो पहले बोए पैसे के बीज से या मेहनत के बीज से उगती है:"),
        B.ul([L("Interest from savings or deposits (a seed of money)","बचत/जमा पर ब्याज (पैसे का बीज)"),L("Dividends from investments (a seed of money)","निवेश से लाभांश (पैसे का बीज)"),L("Rent from a room or property (a seed of money)","कमरे/संपत्ति से किराया (पैसे का बीज)"),L("A digital product made once and sold many times — notes, a design, a course (a seed of effort)","एक बार बनाकर कई बार बिकने वाला डिजिटल उत्पाद — नोट्स, डिज़ाइन, कोर्स (मेहनत का बीज)"),L("Royalties from creative work (a seed of effort)","रचनात्मक काम से रॉयल्टी (मेहनत का बीज)")]),
        B.idea("For most young earners the realistic first passive income is the simplest one: money in a savings account or deposit, quietly earning interest while you sleep. Start there, then add others as you grow.",
               "ज़्यादातर युवाओं के लिए यथार्थ पहली निष्क्रिय आय सबसे सरल है: बचत खाते/जमा में पैसा, जो सोते समय चुपचाप ब्याज कमाए। वहीं से शुरू करें, फिर बढ़ने पर और जोड़ें।"),
        B.h("5.3 Active vs passive: side by side","5.3 सक्रिय बनाम निष्क्रिय: आमने-सामने"),
        B.table([L("Active income","सक्रिय आय"),L("Passive income","निष्क्रिय आय")],[
          [L("Needs ongoing work to keep coming","आते रहने को निरंतर काम चाहिए"),L("Needs little ongoing work once set up","सेटअप के बाद कम काम")],
          [L("Capped by your hours","आपके घंटों से सीमित"),L("Can grow beyond your time","आपके समय से आगे बढ़ सकती")],
          [L("Usually steady and predictable","आम तौर पर स्थिर व अनुमेय"),L("Can vary month to month","महीने-दर-महीने बदल सकती")]
        ])
      ],
      key:[L("Passive income needs less ongoing work after a big start."),L("It can scale beyond your hours."),L("It almost always needs effort or money first.")],
      quiz:[
        q(L("Passive income is best described as:"),["Free money with zero effort","Income needing little ongoing effort after an initial investment","A salary","A loan"],1,L("It needs upfront effort/capital, then less ongoing work.")),
        q(L("Which is passive income?"),["Hourly wages","Tutoring fees","Rent from a property","A delivery shift"],2,L("Rent keeps coming with limited ongoing effort.")),
        q(L("A key difference from active income is that passive income:"),["Always pays more","Can scale beyond your time","Needs no setup","Is guaranteed"],1,L("It isn't strictly capped by your hours."))
      ],
      mini:{ prompt:L("Classify these as active or passive: tuition fees you earn, savings interest, a delivery shift, rent, royalties.") }
    },
    {
      id:"2.6", title:L("Why People Earn Different Amounts","लोग अलग-अलग क्यों कमाते हैं"),
      objectives:[L("Understand factors affecting earnings"),L("Recognise the role of skills and demand"),L("Avoid common assumptions about income")],
      blocks:[
        B.p("Why does one person earn ₹15,000 a month and another ₹50,000 — sometimes for work that looks equally hard? It can feel unfair or random, but it usually isn't. Pay follows a small set of understandable forces, and once you see them, you can deliberately move yourself toward higher earnings instead of just hoping.",
            "एक व्यक्ति महीने में ₹15,000 और दूसरा ₹50,000 क्यों कमाता है — कभी ऐसे काम के लिए जो बराबर मेहनत वाला दिखता है? यह अन्यायपूर्ण या यादृच्छिक लग सकता है, पर आम तौर पर ऐसा नहीं। वेतन कुछ समझ में आने वाली शक्तियों पर चलता है, और इन्हें देखते ही आप सिर्फ़ उम्मीद के बजाय जानबूझकर ज़्यादा कमाई की ओर बढ़ सकते हैं।"),
        B.h("6.1 What actually shapes how much you earn","6.1 आपकी कमाई असल में किससे बनती है"),
        B.p("Several factors push pay up or down. They often work together, and most of them are things you can influence over time:",
            "कई कारक वेतन ऊपर या नीचे करते हैं। ये अक्सर साथ काम करते हैं, और इनमें से ज़्यादातर ऐसे हैं जिन्हें आप समय के साथ प्रभावित कर सकते हैं:"),
        B.ul([L("Skills and education — specialised, hard-to-learn skills are worth more","कौशल और शिक्षा — विशिष्ट, कठिन-सीखे कौशल ज़्यादा क़ीमती"),
              L("Experience — proven ability makes you more valuable and trusted","अनुभव — सिद्ध क्षमता आपको ज़्यादा क़ीमती और भरोसेमंद बनाती है"),
              L("Demand — how badly the market needs what you can do right now","माँग — बाज़ार को अभी आपके काम की कितनी सख़्त ज़रूरत"),
              L("Responsibility and risk — jobs with bigger stakes often pay more","ज़िम्मेदारी और जोखिम — बड़े दाँव वाले काम अक्सर ज़्यादा देते हैं"),
              L("Entrepreneurship — running your own venture can pay much more, or much less","उद्यमिता — अपना काम चलाना बहुत ज़्यादा या बहुत कम दे सकता है")]),
        B.h("6.2 The key insight: pay follows value and scarcity","6.2 मुख्य बात: वेतन मूल्य और दुर्लभता पर चलता है"),
        B.p("Here is the idea that ties it all together. Pay is not a reward for effort alone — it tracks two things: how much VALUE your work creates for others, and how SCARCE that ability is (how few people can do it). A skill that is both in high demand and hard to find commands the highest pay, because employers compete for the few people who have it.",
            "यह विचार सब कुछ जोड़ता है। वेतन सिर्फ़ मेहनत का इनाम नहीं — यह दो चीज़ों पर चलता है: आपका काम दूसरों के लिए कितना मूल्य बनाता है, और वह क्षमता कितनी दुर्लभ है (कितने कम लोग कर सकते हैं)। जो कौशल ज़्यादा माँग में और दुर्लभ दोनों हो, सबसे ज़्यादा दिलाता है, क्योंकि नियोक्ता उन कुछ लोगों के लिए मुक़ाबला करते हैं।"),
        B.warn("This is why 'just work harder' isn't the whole answer. Very hard physical work can still pay little if many people can do it. The reliable path to higher income is to build skills that are valuable AND scarce — that's good news, because it means your earning power is something you can grow on purpose.",
               "इसीलिए 'बस ज़्यादा मेहनत करो' पूरा जवाब नहीं। बहुत कठिन शारीरिक काम भी कम दे सकता है अगर उसे कई लोग कर सकें। ज़्यादा आय का भरोसेमंद रास्ता है — ऐसे कौशल बनाना जो क़ीमती और दुर्लभ दोनों हों। यह अच्छी ख़बर है, क्योंकि इसका मतलब आपकी कमाई-क्षमता आप जानबूझकर बढ़ा सकते हैं।")
      ],
      key:[L("Skills, experience, demand and responsibility shape pay."),L("Scarce, in-demand skills tend to earn more."),L("Effort alone doesn't set income — value does.")],
      quiz:[
        q(L("Which most directly tends to raise earning potential?"),["Working longer hours at any job","Building scarce, in-demand skills","Spending more","Avoiding learning"],1,L("Value and scarcity of skills strongly affect pay.")),
        q(L("True or false: the hardest physical work always pays the most."),["True","False"],1,L("Pay depends on value and demand, not effort alone.")),
        q(L("A reason two people earn differently could be:"),["Their experience and skills","The colour of their phone","Their favourite food","The day of the week"],0,L("Experience, skills, demand and responsibility all matter."))
      ],
      mini:{ prompt:L("Pick two jobs you know. List three factors that might explain why their pay differs.") }
    },
    {
      id:"2.7", title:L("Connecting Income to Goals","आय को लक्ष्यों से जोड़ना"),
      objectives:[L("Understand how income supports goals"),L("Create a basic income plan"),L("Connect earning to priorities")],
      blocks:[
        B.p("This final lesson ties the whole module together. You've learned what money is, where income comes from, and why people earn differently. Now comes the most important shift: moving from simply receiving income to giving it a purpose — directing every rupee toward the goals you set back in Module 1.",
            "यह आख़िरी पाठ पूरे मॉड्यूल को जोड़ता है। आपने सीखा पैसा क्या है, आय कहाँ से आती है, और लोग अलग-अलग क्यों कमाते हैं। अब सबसे ज़रूरी बदलाव: आय सिर्फ़ पाने से उसे मक़सद देने की ओर — हर रुपये को उन लक्ष्यों की ओर भेजना जो आपने मॉड्यूल 1 में तय किए।"),
        B.h("7.1 Give every rupee a job","7.1 हर रुपये को काम दें"),
        B.p("Money that arrives without a plan tends to disappear — it gets spent on whatever is in front of you. The fix is simple but powerful: decide in advance what each rupee of income is FOR. Broadly, every rupee can be sent to one of four jobs: spend it, save it, invest it, or give it. When you assign these jobs before the money lands, you stay in control of it instead of wondering where it went.",
            "बिना योजना आने वाला पैसा अक्सर ग़ायब हो जाता है — जो सामने हो उस पर खर्च हो जाता है। हल सरल पर ताक़तवर है: पहले से तय करें कि आय का हर रुपया किसलिए है। मोटे तौर पर हर रुपया चार कामों में से एक को जा सकता है: खर्च, बचत, निवेश, या देना। जब आप ये काम पैसा आने से पहले सौंप देते हैं, तो आप उस पर नियंत्रण रखते हैं।"),
        B.h("7.2 Ask a better question","7.2 बेहतर सवाल पूछें"),
        B.idea("The single mindset shift that changes everything: stop asking \"What can I buy with this?\" and start asking \"What am I trying to achieve, and how does this money get me there?\" The first question empties your pocket; the second builds your future.",
               "एक मानसिक बदलाव जो सब बदल देता है: \"मैं इससे क्या खरीद सकता हूँ?\" पूछना बंद करें और पूछें \"मैं क्या हासिल करना चाहता हूँ, और यह पैसा मुझे वहाँ कैसे पहुँचाएगा?\" पहला सवाल जेब ख़ाली करता है; दूसरा भविष्य बनाता है।"),
        B.h("7.3 A simple starter framework: Spend · Save · Share","7.3 सरल शुरुआती ढाँचा: खर्च · बचत · दान"),
        B.p("A great beginner system is to split income into three 'jars' the moment it arrives. Spend covers your needs and some wants; Save builds your goals and emergency fund; Share is for giving or helping others. The exact percentages are yours to choose, but deciding them in advance — and moving the Save jar out of reach first — is what makes the plan stick. Remember from Module 1: every rupee placed in one jar can't be used in another. That trade-off is opportunity cost, and choosing it on purpose is the whole skill.",
            "एक बढ़िया शुरुआती तरीक़ा है — आय आते ही उसे तीन 'जार' में बाँटना। खर्च आपकी ज़रूरतों और कुछ चाहतों के लिए; बचत आपके लक्ष्यों और आपात फंड के लिए; दान दूसरों की मदद के लिए। सटीक प्रतिशत आपकी पसंद, पर इन्हें पहले से तय करना — और बचत जार को पहले पहुँच से दूर करना — योजना को टिकाता है। मॉड्यूल 1 से याद रखें: एक जार में रखा हर रुपया दूसरे में इस्तेमाल नहीं हो सकता। यही अवसर लागत है, और इसे सोच-समझकर चुनना ही पूरा कौशल है।"),
        B.p("Try it now with the calculator below — set a goal and see how a small, regular slice of your income gets you there.",
            "नीचे कैलकुलेटर से अभी आज़माएँ — एक लक्ष्य तय करें और देखें कि आपकी आय का छोटा, नियमित हिस्सा आपको कैसे वहाँ पहुँचाता है।"),
        B.tool("savings")
      ],
      key:[L("Income can be split into Spend, Save and Share."),L("Goal-focused planning beats 'what can I buy?'"),L("Allocating to one goal has an opportunity cost.")],
      quiz:[
        q(L("A better money question than \"What can I buy?\" is:"),["\"What's on sale?\"","\"What am I trying to achieve?\"","\"What do friends have?\"","\"What's newest?\""],1,L("Goal-first thinking guides better spending.")),
        q(L("The simple beginner framework in this lesson is:"),["Borrow, Spend, Repeat","Spend, Save, Share","Buy, Buy, Buy","Hide, Spend, Forget"],1,L("Spend · Save · Share gives every rupee a job.")),
        q(L("Allocating ₹500 to savings means that ₹500:"),["Can also be spent on snacks","Cannot be used elsewhere (opportunity cost)","Earns nothing ever","Is lost"],1,L("Money assigned to one purpose has an opportunity cost."))
      ],
      mini:{ prompt:L("You receive ₹1,000. Split it across Needs, Wants, Savings and Giving, and explain your choices.") }
    }
  ],
  overview:[
    q(L("Money's ability to be 'saved and used later' is which function?"),["Medium of exchange","Store of value","Unit of account","Barter"],1,L("That's the store-of-value function."),["2.1"]),
    q(L("Which ordering is correct, earliest to latest?"),["UPI → coins → barter","Barter → coins → paper → digital","Paper → barter → UPI","Coins → barter → grain"],1,L("Money evolved barter → coins → paper → digital."),["2.2"]),
    q(L("Salary is an example of income that is:"),["Passive","Active","A gift","Interest"],1,L("Salary is earned through work — active income."),["2.3","2.4"]),
    q(L("Rent from a property is usually:"),["Active income","Passive income","A loan","A scam"],1,L("Rent needs limited ongoing effort — passive income."),["2.5"]),
    q(L("Two people often earn differently mainly because of:"),["Luck only","Skills, experience and demand","Their height","The weather"],1,L("Value, demand and scarcity of skills drive pay."),["2.6"]),
    q(L("The Spend·Save·Share framework helps you:"),["Spend everything","Give each rupee a job toward goals","Avoid all saving","Borrow more"],1,L("It allocates income toward goals on purpose."),["2.7"])
  ],
  project: L("Personal financial project: identify a goal, list possible income sources, build a savings plan, label sources as active/passive, and reflect on the actions needed.")
});

/* =======================================================================
   MODULE 3 — Budgeting & Smart Spending  (embeds the Budget Builder tool)
   ======================================================================= */
Curriculum.modules.push({
  id:"3",
  icon:"📊",
  level:"Intermediate",
  title: L("Budgeting & Smart Spending","बजट और समझदारी से खर्च"),
  tagline: L("A budget tells your money where to go before you spend it.","बजट आपके पैसे को खर्च से पहले बताता है कि कहाँ जाना है।"),
  bigIdea: L("A budget is a plan for your money. People who know where their money goes are more likely to reach goals, avoid debt and decide with confidence. Budgeting isn't about restriction — it's about intentional choices.",
             "बजट आपके पैसे की योजना है। जो जानते हैं कि पैसा कहाँ जाता है वे लक्ष्य पाते हैं, कर्ज़ से बचते हैं और आत्मविश्वास से निर्णय लेते हैं। बजट रोक-टोक नहीं, सोच-समझकर चुनाव है।"),
  essentials:[
    L("What is a budget and why use one?","बजट क्या है और क्यों?"),
    L("How do I balance income and expenses?","आय और खर्च कैसे संतुलित करूँ?"),
    L("How do I track where my money goes?","पैसा कहाँ जाता है कैसे पता करूँ?"),
    L("How can I avoid common spending traps?","खर्च के जालों से कैसे बचूँ?")
  ],
  outcomes:[
    L("Explain the purpose of a budget"), L("Distinguish income from expenses"),
    L("Categorise expenses (fixed/variable, essential/discretionary)"),
    L("Track spending with simple methods"), L("Create a basic personal budget"),
    L("Identify spending traps and improve habits")
  ],
  learn:[
    L("Why a budget puts you in control"),
    L("Cash flow, and fixed vs variable expenses"),
    L("Tracking spending and finding 'money leaks'"),
    L("Building and improving your own budget with our Budget Builder")
  ],
  lessons:[
    {
      id:"3.1", title:L("Understanding Budgets","बजट को समझना"),
      objectives:[L("Define a budget"),L("Explain the purpose of budgeting"),L("Describe its benefits"),L("Recognise common myths")],
      blocks:[
        B.p("The word 'budget' makes many people uneasy — it sounds like restriction, sacrifice and saying no to everything fun. This lesson flips that idea on its head. A budget isn't a cage; it's a plan that puts YOU in charge of your money instead of wondering where it went. Once you see budgeting this way, it becomes one of the most freeing habits you can build.",
            "'बजट' शब्द कई लोगों को असहज करता है — यह रोक-टोक, त्याग और हर मज़ेदार चीज़ को ना कहने जैसा लगता है। यह पाठ उस सोच को पलट देता है। बजट पिंजरा नहीं; यह एक योजना है जो पैसे का नियंत्रण आपके हाथ देती है, बजाय इसके कि पैसा कहाँ गया यह सोचते रहें।"),

        B.h("1.1 What is a budget?","1.1 बजट क्या है?"),
        B.def("A budget is simply a plan for your money — deciding in advance how much will come in, and where it will go, over a set period (usually a month).",
              "बजट बस आपके पैसे की एक योजना है — पहले से तय करना कि कितना आएगा और एक तय अवधि (आम तौर पर एक महीने) में कहाँ जाएगा।"),
        B.idea("The core idea in one line: a budget tells your money where to go BEFORE you spend it. Without one, people spend first and only think later — usually when the money has already run out.",
               "मूल विचार एक पंक्ति में: बजट आपके पैसे को खर्च से पहले बताता है कि कहाँ जाना है। इसके बिना लोग पहले खर्च करते हैं और बाद में सोचते हैं — आम तौर पर तब, जब पैसा खत्म हो चुका होता है।"),
        B.p("A budget can be as simple as three numbers written on your phone (needs, wants, savings) or as detailed as a full breakdown of every category. The format doesn't matter — what matters is that you decided on purpose, instead of letting the month decide for you.",
            "बजट आपके फ़ोन पर लिखे तीन नंबरों (ज़रूरतें, चाहतें, बचत) जितना सरल हो सकता है, या हर श्रेणी के पूरे विवरण जितना विस्तृत। तरीक़ा मायने नहीं रखता — मायने यह रखता है कि आपने सोच-समझकर तय किया, बजाय इसके कि महीना आपके लिए तय करे।"),

        B.h("1.2 Why budgeting matters","1.2 बजट क्यों ज़रूरी है"),
        B.p("A good budget quietly delivers five real benefits — the difference between feeling anxious about money and feeling in control of it:",
            "एक अच्छा बजट चुपचाप पाँच असली फ़ायदे देता है — पैसे को लेकर बेचैनी और उस पर नियंत्रण के बीच का फ़र्क़:"),
        B.ul([L("Control — you always know where your money is going","नियंत्रण — आपको हमेशा पता रहता है पैसा कहाँ जा रहा है"),
              L("Less overspending — limits stop money slipping away unnoticed","कम फ़िज़ूलखर्ची — सीमाएँ पैसे को चुपके निकलने से रोकती हैं"),
              L("Faster goals — money is deliberately steered toward what you want","तेज़ लक्ष्य — पैसा जान-बूझकर आपकी चाहत की ओर मुड़ता है"),
              L("Less stress — fewer nasty surprises at month-end","कम तनाव — महीने-अंत में कम बुरे झटके"),
              L("Better in emergencies — a plan leaves room to absorb shocks","आपात में बेहतर — योजना झटके झेलने की गुंजाइश देती है")]),

        B.h("1.3 Three budgeting myths, busted","1.3 बजट के तीन मिथक, दूर"),
        B.p("Most people who avoid budgeting do so because of a myth they were never asked to question. Here are the three most common — and the reality behind each:",
            "बजट से बचने वाले ज़्यादातर लोग किसी ऐसे मिथक के कारण बचते हैं जिस पर उनसे कभी सवाल नहीं पूछा गया। यहाँ तीन सबसे आम — और हर के पीछे की सच्चाई:"),
        B.table([L("Myth","मिथक"),L("Reality","सच्चाई")],[
          [L("\"Budgets are only for people with little money.\"","\"बजट सिर्फ़ कम पैसे वालों के लिए है।\""),L("Everyone benefits — the more you plan, the more your money achieves.","हर किसी को फ़ायदा — जितना योजना बनाएँ, पैसा उतना हासिल करे।")],
          [L("\"Budgets stop people enjoying life.\"","\"बजट जीवन का आनंद रोकते हैं।\""),L("A budget gives you permission to enjoy your wants — guilt-free — after needs and savings are covered.","बजट ज़रूरत व बचत के बाद चाहतों का बिना अपराधबोध आनंद लेने की अनुमति देता है।")],
          [L("\"Budgeting is too complicated.\"","\"बजट बहुत जटिल है।\""),L("Even three numbers on your phone count. Simple and consistent beats complex and abandoned.","फ़ोन पर तीन नंबर भी काफ़ी। सरल और नियमित, जटिल और छोड़े हुए से बेहतर।")]
        ])
      ],
      key:[L("A budget is a plan for earning, spending and saving."),L("It puts you in control and reduces stress."),L("Even a very simple budget is effective.")],
      quiz:[
        q(L("A budget is best described as:"),["A way to never spend","A plan that tells your money where to go","A type of loan","A bank account"],1,L("A budget plans your money before you spend it.")),
        q(L("Which is a TRUE benefit of budgeting?"),["It guarantees wealth","It helps you reach goals faster","It removes all fun","It is only for the rich"],1,L("Budgets direct money toward goals.")),
        q(L("\"Budgeting is too complicated\" is a:"),["Fact","Myth — even a simple budget works","Law","Type of expense"],1,L("A simple budget is enough to be effective.")),
        q(L("Without a budget, people often:"),["Save automatically","Spend first and think later","Earn more","Avoid all spending"],1,L("No plan usually means spend-first behaviour."))
      ],
      mini:{ prompt:L("Write one reason budgeting could improve YOUR financial life this month.") }
    },
    {
      id:"3.2", title:L("Income vs Expenses & Cash Flow","आय बनाम खर्च और नकदी प्रवाह"),
      objectives:[L("Distinguish income from expenses"),L("Identify income sources"),L("Understand cash flow")],
      blocks:[
        B.p("Before you can build a budget, you need to master one simple equation that sits at the heart of all personal finance: money in, minus money out. Get this relationship right and everything else becomes manageable; ignore it and no amount of income will ever feel like enough. This lesson makes that equation — your cash flow — crystal clear.",
            "बजट बनाने से पहले आपको एक सरल समीकरण समझना ज़रूरी है जो पूरे व्यक्तिगत वित्त के केंद्र में है: आने वाला पैसा, घटाओ जाने वाला पैसा। इस रिश्ते को सही कर लें तो बाक़ी सब संभल जाता है; इसे अनदेखा करें तो कितनी भी आय कभी काफ़ी नहीं लगेगी।"),

        B.h("2.1 Income and expenses","2.1 आय और खर्च"),
        B.p("Every rupee in your life is either coming IN or going OUT. Income is the money flowing in — wages, pocket money, business takings, a gift. Expenses are the money flowing out — food, transport, your phone plan, entertainment, school supplies. It sounds obvious, but most money trouble comes from not tracking these two flows clearly enough to see when 'out' is quietly beating 'in'.",
            "आपकी ज़िंदगी का हर रुपया या तो अंदर आ रहा है या बाहर जा रहा है। आय अंदर आने वाला पैसा है — मज़दूरी, जेब-खर्च, व्यवसाय की कमाई, उपहार। खर्च बाहर जाने वाला पैसा है — खाना, आना-जाना, फ़ोन प्लान, मनोरंजन, स्कूल सामग्री। यह साफ़ लगता है, पर ज़्यादातर पैसे की परेशानी इन दो प्रवाहों को इतना साफ़ न देखने से आती है कि पता चले 'बाहर' चुपके 'अंदर' को कब हरा रहा है।"),

        B.h("2.2 Cash flow: the one equation that matters","2.2 नकदी प्रवाह: एक समीकरण जो मायने रखता है"),
        B.idea("Income − Expenses = what's left over. That leftover (your cash flow) decides whether you build savings, just get by, or slide into debt.",
               "आय − खर्च = जो बचता है। वही बचत (आपका नकदी प्रवाह) तय करता है कि आप बचत बनाते हैं, बस गुज़ारा करते हैं, या कर्ज़ में फिसलते हैं।"),
        B.p("Every month lands you in one of three situations. Knowing which one you're in — and steering toward the first — is the whole game:",
            "हर महीना आपको तीन में से एक स्थिति में ले जाता है। आप किसमें हैं यह जानना — और पहली की ओर बढ़ना — ही पूरा खेल है:"),
        B.table([L("Situation","स्थिति"),L("What it means","मतलब")],[
          [L("Positive cash flow","धनात्मक प्रवाह"),L("Income > Expenses — money is left over to save","आय > खर्च — बचाने को पैसा बचता है")],
          [L("Break-even","बराबरी"),L("Income = Expenses — nothing left, no cushion","आय = खर्च — कुछ नहीं बचता, कोई कवच नहीं")],
          [L("Negative cash flow","ऋणात्मक प्रवाह"),L("Expenses > Income — the gap must be borrowed","खर्च > आय — अंतर उधार लेना पड़ता है")]
        ]),
        B.eg("Income ₹4,000. Out: Food ₹800, Transport ₹500, Entertainment ₹700, Savings ₹1,000, Other ₹600 = ₹3,600 spent. Cash flow = ₹4,000 − ₹3,600 = +₹400. Positive — and notice savings was treated as a planned use, not leftover.",
             "आय ₹4,000। बाहर: खाना ₹800, आना-जाना ₹500, मनोरंजन ₹700, बचत ₹1,000, अन्य ₹600 = ₹3,600 खर्च। प्रवाह = ₹4,000 − ₹3,600 = +₹400। धनात्मक — और ध्यान दें, बचत को योजना का हिस्सा माना गया, बचा हुआ नहीं।"),
        B.warn("Saving is NOT 'money lost'. When you put ₹1,000 into savings, that money hasn't disappeared — you've simply moved it to your future self. Treat it as a planned expense that pays you, not as a loss.",
               "बचत 'खोया पैसा' नहीं है। जब आप ₹1,000 बचत में डालते हैं, वह पैसा ग़ायब नहीं हुआ — आपने बस उसे अपने भविष्य को दे दिया। इसे ऐसा नियोजित खर्च मानें जो आपको ही भुगतान करता है, नुक़सान नहीं।")
      ],
      key:[L("Income comes in; expenses go out."),L("Income − Expenses = cash flow."),L("Aim for positive cash flow; treat saving as a planned use, not a loss.")],
      quiz:[
        q(L("Cash flow is calculated as:"),["Expenses − Income","Income − Expenses","Income × Expenses","Savings only"],1,L("Income minus expenses equals remaining money.")),
        q(L("If expenses are greater than income, you have:"),["Positive cash flow","Break-even","Negative cash flow","No expenses"],2,L("Spending more than you earn is negative cash flow.")),
        q(L("Income ₹4,000 and expenses ₹3,600 leaves:"),["₹0","₹400","₹4,000","−₹400"],1,L("₹4,000 − ₹3,600 = ₹400.")),
        q(L("Money you save is best seen as:"),["Lost money","Money allocated to future goals","An expense with no value","A debt"],1,L("Saving assigns money to your future, not waste."))
      ],
      mini:{ prompt:L("Estimate your income and 4 main expenses for this week. Calculate your cash flow. Is it positive, break-even or negative?") }
    },
    {
      id:"3.3", title:L("Understanding Expenses","खर्चों को समझना"),
      objectives:[L("Categorise expenses"),L("Distinguish fixed vs variable"),L("Tell essential from discretionary spending")],
      blocks:[
        B.p("Not all expenses behave the same way, and treating them all alike is why budgets often fail. Some costs are locked in and hard to change this month; others are flexible and entirely under your control. Learning to sort your spending into the right buckets is what turns a vague feeling of 'money disappears' into a clear map of exactly where you can act.",
            "सभी खर्च एक जैसे व्यवहार नहीं करते, और सबको एक जैसा मानना ही बजट के अक्सर विफल होने का कारण है। कुछ खर्च तय होते हैं और इस महीने बदलना मुश्किल; कुछ लचीले और पूरी तरह आपके नियंत्रण में। अपने खर्च को सही श्रेणियों में बाँटना ही 'पैसा ग़ायब हो जाता है' की धुँधली भावना को एक साफ़ नक़्शे में बदलता है।"),

        B.h("3.1 Fixed vs variable expenses","3.1 फिक्स्ड बनाम वेरिएबल खर्च"),
        B.p("The first useful split is by how much a cost changes from month to month. FIXED expenses stay roughly the same each period — predictable but hard to change quickly. VARIABLE expenses go up and down — harder to predict, but this is exactly where you have day-to-day control and where quick savings live.",
            "पहला उपयोगी बँटवारा यह है कि कोई खर्च महीने-दर-महीने कितना बदलता है। फिक्स्ड खर्च हर अवधि लगभग एक जैसे रहते हैं — अनुमेय पर जल्दी बदलना कठिन। वेरिएबल खर्च घटते-बढ़ते हैं — अनुमान लगाना मुश्किल, पर यहीं आपका रोज़ का नियंत्रण है और तेज़ बचत भी।"),
        B.table([L("Type","प्रकार"),L("Does it change?","बदलता है?"),L("Examples","उदाहरण")],[
          [L("Fixed","फिक्स्ड"),L("Roughly constant each month","हर महीने लगभग स्थिर"),L("Rent, school fees, internet plan","किराया, स्कूल फीस, इंटरनेट प्लान")],
          [L("Variable","वेरिएबल"),L("Changes from period to period","अवधि-दर-अवधि बदलता"),L("Snacks, entertainment, transport","नाश्ता, मनोरंजन, आना-जाना")]
        ]),

        B.h("3.2 Essential vs discretionary expenses","3.2 ज़रूरी बनाम वैकल्पिक खर्च"),
        B.p("The second split is by how necessary a cost is. ESSENTIAL expenses are the ones you genuinely must pay to live and function. DISCRETIONARY expenses are optional extras — nice to have, but you could cut them without real harm. This is the line you'll lean on most when money gets tight.",
            "दूसरा बँटवारा यह है कि कोई खर्च कितना ज़रूरी है। ज़रूरी खर्च वे हैं जिन्हें जीने और काम करने के लिए सचमुच चुकाना ही पड़ता है। वैकल्पिक खर्च अतिरिक्त हैं — अच्छे लगते हैं, पर बिना असल नुक़सान के घटाए जा सकते हैं। तंगी में आप सबसे ज़्यादा इसी रेखा पर भरोसा करेंगे।"),
        B.table([L("Type","प्रकार"),L("Examples","उदाहरण")],[
          [L("Essential (must-pay)","ज़रूरी (चुकाना ही है)"),L("Food, basic housing, utilities, medicine","खाना, बुनियादी आवास, बिजली-पानी, दवा")],
          [L("Discretionary (optional)","वैकल्पिक (इच्छानुसार)"),L("Gaming purchases, streaming, eating out, luxury items","गेमिंग खरीद, स्ट्रीमिंग, बाहर खाना, विलासिता")]
        ]),

        B.h("3.3 Why categorising is so powerful","3.3 श्रेणीकरण इतना ताक़तवर क्यों है"),
        B.p("Sorting your spending into these buckets does something a running total never can: it shows you the SHAPE of your spending. Suddenly you can see which category is quietly eating your money, where you have room to cut, and which costs are truly fixed versus only feeling fixed. Awareness is the first step — you can't fix a leak you can't see.",
            "अपने खर्च को इन श्रेणियों में बाँटना वह करता है जो कुल जोड़ कभी नहीं कर सकता: यह आपके खर्च का आकार दिखाता है। अचानक आप देख पाते हैं कि कौन सी श्रेणी चुपचाप आपका पैसा खा रही है, कहाँ कटौती की गुंजाइश है, और कौन से खर्च सच में फिक्स्ड हैं बनाम सिर्फ़ फिक्स्ड लगते हैं। जागरूकता पहला कदम है — जो रिसाव दिखे ही नहीं उसे ठीक नहीं कर सकते।"),
        B.caseb("A student totals a week of spending and is shocked to find 35% went on snacks and cold drinks — more than transport and study materials combined. Nothing dramatic happened; the money simply leaked out ₹20–₹30 at a time. Seeing it as a category made it obvious, and fixable.",
                "एक छात्र हफ़्ते भर का खर्च जोड़ता है और चौंक जाता है कि 35% नाश्ते और ठंडे पेय पर गया — आना-जाना और पढ़ाई सामग्री मिलाकर से भी ज़्यादा। कुछ नाटकीय नहीं हुआ; पैसा बस ₹20–₹30 करके रिसता रहा। इसे एक श्रेणी के रूप में देखना ही इसे साफ़ और ठीक करने योग्य बना देता है।")
      ],
      key:[L("Fixed expenses stay roughly constant; variable ones change."),L("Essential = needed; discretionary = optional."),L("Categories reveal where you can cut and save.")],
      quiz:[
        q(L("Rent is usually a:"),["Variable expense","Fixed expense","Discretionary treat","Form of income"],1,L("Rent stays roughly the same each period — fixed.")),
        q(L("Which is a discretionary expense?"),["Basic food","Utilities","A streaming subscription","Rent"],2,L("Streaming is optional — discretionary.")),
        q(L("Snacks that change week to week are:"),["Fixed","Variable","Income","A loan"],1,L("Their amount changes — variable.")),
        q(L("Why categorise expenses?"),["To spend more","To spot patterns and chances to save","To confuse yourself","To avoid budgeting"],1,L("Categories show where money goes and where to cut."))
      ],
      mini:{ prompt:L("List 6 of your expenses. Mark each Fixed/Variable and Essential/Discretionary.") }
    },
    {
      id:"3.4", title:L("Expense Tracking","खर्च का हिसाब"),
      objectives:[L("Understand why tracking matters"),L("Use simple tracking methods"),L("Identify spending patterns")],
      blocks:[
        B.p("Here's a challenge: try to guess, right now, exactly how much you spent in the last seven days. Almost everyone guesses far too low. The reason is simple and human — and it's also why expense tracking, boring as it sounds, is one of the most powerful money habits you can build. The good news is you only need to do it for a short while to learn what you need.",
            "एक चुनौती: अभी अंदाज़ा लगाएँ कि पिछले सात दिनों में आपने ठीक कितना खर्च किया। लगभग हर कोई बहुत कम अंदाज़ा लगाता है। कारण सरल और मानवीय है — और यही वजह है कि खर्च-ट्रैकिंग, चाहे उबाऊ लगे, सबसे ताक़तवर पैसे-आदतों में से एक है। अच्छी बात यह है कि सीखने के लिए इसे थोड़े समय ही करना पड़ता है।"),

        B.h("4.1 Why we always underestimate our spending","4.1 हम हमेशा अपना खर्च कम क्यों आँकते हैं"),
        B.p("We remember the big, dramatic purchases but forget the steady trickle of small ones — a ₹20 snack here, a ₹49 data pack there, a quietly renewing ₹149 subscription. Each feels too trivial to remember, so our mental total ends up far below the real one. The forgotten small buys are usually where the hidden money goes.",
            "हम बड़ी, नाटकीय खरीद याद रखते हैं पर छोटी-छोटी की लगातार बूँद भूल जाते हैं — यहाँ ₹20 का नाश्ता, वहाँ ₹49 का डेटा पैक, चुपके नवीनीकृत ₹149 का सब्सक्रिप्शन। हर एक याद रखने को बहुत मामूली लगती है, इसलिए हमारा मानसिक कुल असली से कहीं नीचे रह जाता है। भूली गई छोटी खरीद ही आम तौर पर छिपा पैसा ले जाती है।"),
        B.idea("The 'awareness effect': people almost always spend less just by starting to track — because once a purchase has to be written down, the brain quietly asks 'do I really want this?' Tracking changes your behaviour before you've even cut anything.",
               "'जागरूकता प्रभाव': लोग ट्रैक करना शुरू करते ही लगभग हमेशा कम खर्च करते हैं — क्योंकि जब खरीद लिखनी पड़े, तो मन चुपके पूछता है 'क्या यह सच में चाहिए?' ट्रैकिंग कुछ काटने से पहले ही आपका व्यवहार बदल देती है।"),

        B.h("4.2 Simple ways to track","4.2 ट्रैक करने के सरल तरीक़े"),
        B.p("You don't need a fancy system — you need one you'll actually keep up. Pick whichever of these fits your life, and remember that with UPI most of your spending is already recorded in your app history; you just have to look:",
            "आपको आडंबरी प्रणाली नहीं चाहिए — ऐसी चाहिए जिसे आप सच में निभाएँ। इनमें से जो आपकी ज़िंदगी में फ़िट हो वह चुनें, और याद रखें UPI से आपका ज़्यादातर खर्च ऐप हिस्ट्री में पहले से दर्ज है; बस देखना है:"),
        B.ul([L("Notebook — jot each spend in a line as it happens","नोटबुक — जैसे ही खर्च हो, एक पंक्ति में लिखें"),
              L("Phone notes / spreadsheet — quick digital list","फ़ोन नोट्स/स्प्रेडशीट — त्वरित डिजिटल सूची"),
              L("UPI app history — review it each night; it tracks for you","UPI ऐप हिस्ट्री — हर रात देखें; यह आपके लिए ट्रैक करती है"),
              L("Budgeting app — auto-sorts spends into categories","बजट ऐप — खर्च को अपने-आप श्रेणियों में बाँटता है")]),
        B.warn("Three mistakes make tracking useless: forgetting the tiny buys (they matter most), doing it only some days (be consistent for a full week), and ignoring cash payments because there's no digital record. Catch every rupee, especially the small and cash ones.",
               "तीन ग़लतियाँ ट्रैकिंग को बेकार करती हैं: छोटी खरीद भूलना (वे सबसे ज़्यादा मायने रखती हैं), सिर्फ़ कुछ दिन करना (पूरा हफ़्ता नियमित रहें), और नक़द भुगतान अनदेखा करना क्योंकि डिजिटल रिकॉर्ड नहीं। हर रुपया पकड़ें, खासकर छोटे और नक़द।")
      ],
      key:[L("We underestimate spending because small buys are forgotten."),L("Tracking itself reduces spending (the awareness effect)."),L("Pick one simple method and use it consistently.")],
      quiz:[
        q(L("People underestimate spending mainly because:"),["Big bills are forgotten","Many small purchases are forgotten","They earn too much","Banks hide it"],1,L("Small, frequent buys add up and are easily missed.")),
        q(L("The 'awareness effect' means:"),["Spending rises when watched","People often spend less when they track","Tracking is useless","Cash is invisible"],1,L("Paying attention naturally curbs spending.")),
        q(L("A common tracking mistake is:"),["Recording every rupee","Ignoring cash purchases","Reviewing weekly","Using a notebook"],1,L("Cash spending is easy to miss but still counts."))
      ],
      mini:{ prompt:L("Do a 3-day spending tracker. Each day list items and amounts, then name your largest category.") , fields:["Item","Amount"]}
    },
    {
      id:"3.5", title:L("Building Your First Budget","अपना पहला बजट बनाना"),
      objectives:[L("Construct a simple budget"),L("Allocate income intentionally"),L("Balance needs, wants and savings")],
      blocks:[
        B.p("You've learned what a budget is, how cash flow works, how to categorise expenses and how to track them. Now you put it all together and build a real budget of your own. It's simpler than it sounds — just four steps and one golden rule — and by the end of this lesson you'll have an actual plan, not just an idea.",
            "आपने सीखा बजट क्या है, नकदी प्रवाह कैसे काम करता है, खर्च कैसे श्रेणीबद्ध करें और कैसे ट्रैक करें। अब इन सबको जोड़कर अपना असली बजट बनाएँ। यह सुनने में जितना लगता है उससे सरल है — बस चार कदम और एक सुनहरा नियम — और इस पाठ के अंत तक आपके पास सिर्फ़ विचार नहीं, एक असली योजना होगी।"),

        B.h("5.1 Build a budget in four steps","5.1 चार कदमों में बजट बनाएँ"),
        B.p("Every budget, however detailed, is built from the same four moves. Do them in order:",
            "हर बजट, चाहे कितना भी विस्तृत हो, इन्हीं चार कदमों से बनता है। इन्हें क्रम में करें:"),
        B.ol([L("Calculate your income — the real take-home amount you have to work with","अपनी आय निकालें — असल में हाथ आने वाली राशि"),
              L("List your expenses — both fixed and variable, from your tracking","अपने खर्च लिखें — फिक्स्ड और वेरिएबल, ट्रैकिंग से"),
              L("Set a savings target — decide this BEFORE filling in wants","बचत लक्ष्य तय करें — चाहतों से पहले यह तय करें"),
              L("Adjust spending so it all fits within your income","खर्च समायोजित करें ताकि सब आय में समा जाए")]),

        B.h("5.2 A simple framework: 50 / 30 / 20","5.2 सरल ढाँचा: 50 / 30 / 20"),
        B.p("If you're not sure how to split your income, start with the well-known 50-30-20 rule: about 50% to needs, 30% to wants, and 20% to savings. It's only a starting point — adjust the numbers to your reality. If needs already take 70%, save even 5% and grow it over time. What matters is having a deliberate split, not hitting the exact percentages.",
            "अगर आय कैसे बाँटें यह तय न कर पाएँ, तो प्रसिद्ध 50-30-20 नियम से शुरू करें: लगभग 50% ज़रूरतों को, 30% चाहतों को, 20% बचत को। यह सिर्फ़ शुरुआत है — संख्याएँ अपनी हक़ीक़त के अनुसार बदलें। अगर ज़रूरतें पहले से 70% लें, तो 5% भी बचाएँ और समय के साथ बढ़ाएँ। मायने रखता है सोचा-समझा बँटवारा, न कि सटीक प्रतिशत।"),
        B.eg("On a ₹2,000 income: Needs ₹1,000 (50%), Wants ₹600 (30%), Savings ₹400 (20%). Every rupee now has a job before the month begins.",
             "₹2,000 आय पर: ज़रूरतें ₹1,000 (50%), चाहतें ₹600 (30%), बचत ₹400 (20%)। महीना शुरू होने से पहले अब हर रुपये का काम तय है।"),

        B.h("5.3 The golden rule: pay yourself first","5.3 सुनहरा नियम: पहले खुद को दें"),
        B.idea("Most people do Income → Spend → Save, and find nothing is left to save. Flip it: Income → SAVE → Spend. Move your savings out the moment income arrives, and live on what remains. Saving stops being an afterthought and becomes the first thing you do.",
               "ज़्यादातर लोग करते हैं आय → खर्च → बचत, और पाते हैं बचाने को कुछ नहीं बचा। इसे पलटें: आय → बचत → खर्च। आय आते ही बचत हटाएँ, और बाक़ी पर जिएँ। बचत आख़िरी ख़याल नहीं, पहला काम बन जाती है।"),

        B.h("5.4 Build yours now","5.4 अभी अपना बनाएँ"),
        B.p("Use the Budget Builder below to make this real. Enter your income and your expense categories — it instantly shows what's left over and suggests a sensible saving target. When you're signed in, you can save your budget to your account and download it as a clean PDF to keep or print.",
            "इसे असली बनाने के लिए नीचे Budget Builder इस्तेमाल करें। अपनी आय और खर्च श्रेणियाँ भरें — यह तुरंत दिखाता है कितना बचा और एक समझदार बचत लक्ष्य सुझाता है। साइन इन होने पर आप अपना बजट अकाउंट में सेव कर सकते हैं और साफ़ PDF डाउनलोड कर सकते हैं।"),
        B.tool("budget")
      ],
      key:[L("Build a budget in 4 steps: income, expenses, savings target, adjust."),L("'Pay yourself first' — save before you spend."),L("Balance needs, wants and savings on purpose.")],
      quiz:[
        q(L("'Pay yourself first' means:"),["Spend, then save what's left","Save a portion before spending","Pay others first","Never save"],1,L("Saving first makes it a priority.")),
        q(L("The correct budgeting order is:"),["Income → Spend → Save","Income → Save → Spend","Spend → Income → Save","Save → Spend → Income"],1,L("Save right after income, before spending.")),
        q(L("On ₹2,000, a simple split might be:"),["₹2,000 wants, ₹0 savings","Needs ₹1,000, Wants ₹600, Savings ₹400","All on snacks","Borrow ₹2,000 more"],1,L("Balancing needs, wants and savings is the goal.")),
        q(L("Step 1 of building a budget is:"),["Spend freely","Calculate income","Take a loan","Ignore expenses"],1,L("You start by knowing your income."))
      ],
      mini:{ prompt:L("Use the Budget Builder above, then write: how much can you realistically save each month, and toward what goal?") }
    },
    {
      id:"3.6", title:L("Spending Traps & Money Leaks","खर्च के जाल और रिसाव"),
      objectives:[L("Identify common spending traps"),L("Understand psychological triggers"),L("Reduce unnecessary spending")],
      blocks:[
        B.p("Most money doesn't disappear in big, obvious ways — it leaks out slowly through small habits and clever traps designed by sellers to separate you from your cash. This lesson shines a light on exactly where money quietly escapes, and the psychological tricks used to make you spend. Once you can see the traps, you can step around them.",
            "ज़्यादातर पैसा बड़े, साफ़ तरीक़ों से नहीं जाता — यह छोटी आदतों और विक्रेताओं द्वारा बनाए चतुर जालों से धीरे-धीरे रिसता है। यह पाठ बताता है कि पैसा कहाँ चुपचाप निकलता है, और कौन सी मनोवैज्ञानिक चालें आपसे खर्च कराती हैं। जाल दिखने लगें तो आप उनसे बच सकते हैं।"),

        B.h("6.1 Money leaks: the slow drip","6.1 पैसे का रिसाव: धीमी बूँद"),
        B.def("A money leak is a small, repeated expense that drains your money quietly over time — a daily snack, a delivery fee, an unused subscription, the odd in-app purchase. Individually trivial; together, significant.",
              "पैसे का रिसाव एक छोटा, बार-बार का खर्च है जो समय के साथ चुपचाप आपका पैसा निकालता है — रोज़ का नाश्ता, डिलीवरी शुल्क, बेकार सब्सक्रिप्शन, कभी-कभार की ऐप खरीद। अकेले मामूली; मिलकर बड़े।"),
        B.idea("The 'latte effect' in rupees: a ₹50 daily habit is ₹1,500 a month and about ₹18,250 a year. You'd never knowingly hand over ₹18,000 for it — but ₹50 at a time, you might. Try your own habit in the Vampire Expense calculator under Tools.",
               "रुपयों में 'लाटे प्रभाव': रोज़ की ₹50 की आदत यानी ₹1,500 महीना और लगभग ₹18,250 साल। आप जानबूझकर इसके लिए ₹18,000 कभी न दें — पर ₹50 करके, शायद दे दें। Tools में Vampire Expense कैलकुलेटर में अपनी आदत आज़माएँ।"),

        B.h("6.2 How sellers are designed to make you spend","6.2 विक्रेता आपसे खर्च कैसे कराते हैं"),
        B.p("Shops, apps and ads use well-studied psychological tactics to push you past your own judgement. None of them are about the product's real value to you — they're about pressure. Learn to name them, and they lose most of their power:",
            "दुकानें, ऐप और विज्ञापन आपकी अपनी समझ को पार कराने के लिए सुनियोजित मनोवैज्ञानिक चालें इस्तेमाल करते हैं। इनमें से कोई उत्पाद के आपके लिए असली मूल्य की बात नहीं करती — सब दबाव की बात है। इन्हें नाम देना सीखें, और ये अपनी ज़्यादातर ताक़त खो देती हैं:"),
        B.table([L("Tactic","चाल"),L("Sounds like…","ऐसी लगती है…"),L("What it really does","असल में क्या करती है")],[
          [L("Scarcity","दुर्लभता"),L("\"Only 2 left — offer ends tonight!\"","\"सिर्फ़ 2 बचे — आज रात ऑफ़र खत्म!\""),L("Rushes you so you can't think","जल्दबाज़ी ताकि आप सोच न सकें")],
          [L("Social proof","सामाजिक प्रमाण"),L("\"Everyone is buying it.\"","\"सब इसे खरीद रहे हैं।\""),L("Uses fear of missing out","छूट जाने का डर इस्तेमाल करती है")],
          [L("Fake discounts","नक़ली छूट"),L("\"50% off!\"","\"50% छूट!\""),L("Shows a high 'original' price you'd never pay","ऐसी ऊँची 'असली' कीमत दिखाती है जो आप कभी न देते")],
          [L("Bundling","बंडलिंग"),L("\"Buy more to save more.\"","\"ज़्यादा खरीदें, ज़्यादा बचाएँ।\""),L("Makes you buy things you didn't want","आपसे अनचाही चीज़ें खरीदवाती है")]
        ]),

        B.h("6.3 Emotional spending and lifestyle inflation","6.3 भावनात्मक खर्च और जीवनशैली मुद्रास्फीति"),
        B.p("Two quieter traps work from the inside. EMOTIONAL spending is buying to manage a feeling — shopping when stressed, bored, sad or celebrating — where the real purchase is a mood, not an item. LIFESTYLE INFLATION is subtler still: as your income rises, your spending creeps up to match it almost automatically, so a raise leaves you saving no more than before. The cure for both is awareness plus a savings rate that rises WITH your income, on purpose.",
            "दो शांत जाल भीतर से काम करते हैं। भावनात्मक खर्च यानी भावना संभालने के लिए खरीदना — तनाव, ऊब, उदासी या जश्न में खरीदारी — जहाँ असली खरीद कोई चीज़ नहीं, एक मनोदशा है। जीवनशैली मुद्रास्फीति और भी सूक्ष्म है: जैसे-जैसे आय बढ़ती है, खर्च भी लगभग अपने-आप उसके बराबर रेंगता है, इसलिए वेतन-वृद्धि के बाद भी आप पहले जितना ही बचाते हैं। दोनों का इलाज है जागरूकता और एक बचत-दर जो आय के साथ, सोच-समझकर, बढ़े।")
      ],
      key:[L("Money leaks are small repeated costs that add up."),L("Sellers use scarcity, social proof, fake discounts and bundling."),L("Watch emotional spending and lifestyle inflation.")],
      quiz:[
        q(L("A 'money leak' is:"),["A big one-time cost","A small repeated expense that drains money","A type of savings","Bank interest"],1,L("Small, frequent costs quietly add up.")),
        q(L("\"Only 2 left — offer ends tonight!\" uses:"),["Bundling","Scarcity","Social proof","Honesty"],1,L("Creating urgency/scarcity pushes fast buying.")),
        q(L("Lifestyle inflation means:"),["Prices fall","Spending rises as income rises","Saving more automatically","A government policy"],1,L("Higher income often just raises spending.")),
        q(L("₹50/day for a year is closest to:"),["₹1,500","₹5,000","₹18,000","₹50"],2,L("₹50 × 365 ≈ ₹18,250."))
      ],
      mini:{ prompt:L("Do a 'money leak audit': list 3 small repeated expenses and estimate their yearly cost using the Vampire Expense tool.") }
    },
    {
      id:"3.7", title:L("Making Smarter Spending Decisions","समझदार खर्च निर्णय"),
      objectives:[L("Evaluate purchases before buying"),L("Compare alternatives"),L("Align spending with goals")],
      blocks:[
        B.p("Smart spending is not about buying the cheapest thing or never treating yourself — it's about getting genuine value for every rupee, on the things that actually matter to you. This lesson gives you three simple thinking tools that, used together, quietly upgrade almost every purchase decision you make.",
            "समझदार खर्च का मतलब सबसे सस्ती चीज़ खरीदना या कभी ख़ुद को न लाड़ करना नहीं — यह हर रुपये का सच्चा मूल्य पाना है, उन चीज़ों पर जो आपके लिए सचमुच मायने रखती हैं। यह पाठ तीन सरल सोच-उपकरण देता है जो साथ मिलकर आपके लगभग हर खरीद-निर्णय को चुपचाप बेहतर बनाते हैं।"),

        B.h("7.1 Pause before you purchase","7.1 खरीदने से पहले रुकें"),
        B.p("The single most effective spending habit is a short pause before any non-trivial buy. In those few seconds, ask four questions that turn an emotional impulse into a clear-eyed choice:",
            "सबसे असरदार खर्च-आदत है किसी भी मामूली से बड़ी खरीद से पहले एक छोटा ठहराव। उन कुछ सेकंडों में चार सवाल पूछें जो भावनात्मक आवेग को साफ़ सोचे चुनाव में बदल देते हैं:"),
        B.ol([L("Do I actually need this, or just want it right now?","क्या यह सच में चाहिए, या बस अभी की चाहत है?"),
              L("Will I still want it in a week?","क्या हफ़्ते बाद भी यह चाहूँगा?"),
              L("What goal am I delaying by buying this?","यह खरीदकर कौन सा लक्ष्य टाल रहा हूँ?"),
              L("What's the opportunity cost — the next best use of this money?","अवसर लागत क्या है — इस पैसे का अगला सबसे अच्छा उपयोग?")]),

        B.h("7.2 Think in 'cost per use', not just price","7.2 सिर्फ़ कीमत नहीं, 'प्रति-उपयोग लागत' सोचें"),
        B.p("The price on the tag can be misleading. What really matters for things you'll use repeatedly is the cost PER USE — the price divided by how many times you'll genuinely use it. By this measure, a well-made, more expensive item is often far cheaper than a flimsy bargain:",
            "टैग की कीमत भ्रामक हो सकती है। बार-बार इस्तेमाल होने वाली चीज़ों के लिए असल में मायने रखती है प्रति-उपयोग लागत — कीमत भाग कितनी बार सच में इस्तेमाल करेंगे। इस माप से, अच्छी बनी, महँगी चीज़ अक्सर कमज़ोर सस्ती से कहीं सस्ती पड़ती है:"),
        B.eg("₹2,000 shoes worn 200 times cost ₹10 per use. ₹800 shoes that fall apart after 20 wears cost ₹40 per use. The 'expensive' pair is actually four times cheaper to own — and you didn't have to keep replacing it.",
             "₹2,000 के जूते 200 बार पहने = ₹10 प्रति उपयोग। ₹800 के जूते जो 20 बार में टूट जाएँ = ₹40 प्रति उपयोग। 'महँगी' जोड़ी असल में चार गुना सस्ती पड़ती है — और बार-बार बदलनी भी नहीं पड़ी।"),

        B.h("7.3 Spend in line with your values","7.3 अपने मूल्यों के अनुसार खर्च"),
        B.p("Finally, the deepest test of smart spending: does this purchase support what genuinely matters to you? Money spent on your real priorities — your education, your health, a goal you care about — is money well used, even if it isn't the cheapest option. Money spent to impress others or out of habit is wasted, even when it's on sale. The aim isn't to spend less; it's to spend on what's truly yours.",
            "अंत में, समझदार खर्च की सबसे गहरी जाँच: क्या यह खरीद उस चीज़ का साथ देती है जो आपके लिए सचमुच मायने रखती है? आपकी असली प्राथमिकताओं — शिक्षा, स्वास्थ्य, कोई प्रिय लक्ष्य — पर खर्च पैसा अच्छा इस्तेमाल है, भले ही सबसे सस्ता न हो। दूसरों को प्रभावित करने या आदतन किया खर्च बर्बादी है, चाहे सेल पर हो। लक्ष्य कम खर्च नहीं; उस पर खर्च है जो सच में आपका है।")
      ],
      key:[L("Pause and ask four questions before buying."),L("'Cost per use' can make a pricier, durable item the better deal."),L("Spend in line with your goals and values.")],
      quiz:[
        q(L("'Cost per use' helps you see that:"),["Cheapest is always best","A durable item used often can be better value","Price doesn't matter","You should never buy shoes"],1,L("Dividing price by uses reveals true value.")),
        q(L("A good 'pause before purchase' question is:"),["\"Is it shiny?\"","\"Will I still want this next week?\"","\"What do ads say?\"","\"Is the box nice?\""],1,L("It reduces impulse and reveals real desire.")),
        q(L("Smart spending means aligning purchases with:"),["Ads","Friends' choices","Your goals and values","The newest trend"],2,L("Spending should support your priorities."))
      ],
      mini:{ prompt:L("Pick something you want to buy. Run the 4 pause questions and calculate its cost-per-use. Decide: buy now, wait, or skip?") }
    },
    {
      id:"3.8", title:L("Reviewing & Improving Your Budget","बजट की समीक्षा और सुधार"),
      objectives:[L("Review spending patterns"),L("Adjust budgets"),L("Improve financial habits")],
      blocks:[
        B.p("A budget is not something you write once and obey forever — it's a living plan that gets better every time you review it. The people who succeed with money aren't the ones who make a perfect budget; they're the ones who check in regularly, learn from what happened, and adjust. This final budgeting lesson turns your budget from a one-time document into an ongoing habit of control.",
            "बजट ऐसा नहीं जिसे एक बार लिखकर हमेशा माना जाए — यह एक जीवंत योजना है जो हर समीक्षा पर बेहतर होती है। पैसे में सफल लोग वे नहीं जो परफेक्ट बजट बनाते हैं; वे हैं जो नियमित जाँचते हैं, हुई बातों से सीखते हैं, और बदलते हैं। यह आख़िरी बजट पाठ आपके बजट को एक-बार के दस्तावेज़ से नियंत्रण की सतत आदत बनाता है।"),

        B.h("8.1 Why every budget must change","8.1 हर बजट क्यों बदलना चाहिए"),
        B.p("Your life is not fixed, so your budget can't be either. Income rises and falls, new expenses appear (a course, a phone repair), goals get reached and replaced, and prices shift. A budget that worked perfectly six months ago may not fit today. Reviewing and updating it isn't a sign you got it wrong — it's exactly how a good budget stays useful.",
            "आपकी ज़िंदगी स्थिर नहीं, इसलिए बजट भी नहीं हो सकता। आय घटती-बढ़ती है, नए खर्च आते हैं (कोर्स, फ़ोन मरम्मत), लक्ष्य पूरे होकर बदलते हैं, और कीमतें बदलती हैं। छह महीने पहले का परफेक्ट बजट आज फ़िट न हो। इसकी समीक्षा और अपडेट ग़लती का संकेत नहीं — यही तरीक़ा है जिससे अच्छा बजट उपयोगी बना रहता है।"),

        B.h("8.2 The monthly 10-minute review","8.2 मासिक 10-मिनट समीक्षा"),
        B.p("Once a month, spend ten minutes comparing your plan with what actually happened. Don't aim to feel guilty — aim to find ONE thing to adjust. Four questions are enough:",
            "महीने में एक बार दस मिनट अपनी योजना और असल में हुई बात की तुलना करें। अपराधबोध नहीं — बदलने के लिए एक चीज़ खोजना लक्ष्य रखें। चार सवाल काफ़ी हैं:"),
        B.ol([L("Did I stay within my budget overall?","क्या मैं कुल मिलाकर बजट में रहा?"),
              L("Which categories went over, and why?","कौन सी श्रेणियाँ ज़्यादा हुईं, और क्यों?"),
              L("What went well that I want to keep doing?","क्या अच्छा रहा जिसे जारी रखना है?"),
              L("What one thing will I adjust next month?","अगले महीने एक चीज़ क्या बदलूँगा?")]),

        B.idea("A budget is a tool, not a test you pass or fail. Going over in a category isn't a failure — it's information telling you the limit was unrealistic or a habit needs attention. This 'continuous-improvement' mindset — plan, live, review, adjust, repeat — is exactly what being in control of your money feels like in real life.",
               "बजट एक औज़ार है, पास/फ़ेल वाली परीक्षा नहीं। किसी श्रेणी में ज़्यादा होना असफलता नहीं — यह जानकारी है कि सीमा अयथार्थ थी या किसी आदत पर ध्यान चाहिए। यही 'सतत-सुधार' सोच — योजना, जिएँ, समीक्षा, बदलाव, दोहराएँ — असल में पैसे पर नियंत्रण जैसा महसूस होता है।")
      ],
      key:[L("Budgets must adapt as life changes."),L("Review monthly with four simple questions."),L("Treat overspends as information to adjust, not as failure.")],
      quiz:[
        q(L("Budgets should be reviewed because:"),["They never change","Life, income and goals change","Reviewing wastes time","Banks require it"],1,L("A budget must adapt to real life.")),
        q(L("A good monthly review question is:"),["\"What's new in shops?\"","\"Which categories went over budget?\"","\"What do ads suggest?\"","\"How can I spend more?\""],1,L("It pinpoints where to adjust.")),
        q(L("Going over budget in one category should be treated as:"),["A total failure","Useful information to adjust","A reason to quit","A punishment"],1,L("It's feedback for improvement."))
      ],
      mini:{ prompt:L("Review last month (estimate if needed). Name one category to cut and one realistic new limit for it.") }
    }
  ],
  overview:[
    q(L("A budget mainly helps you:"),["Spend without thinking","Plan money before spending","Avoid all purchases","Earn interest"],1,L("It directs money on purpose."),["3.1"]),
    q(L("Income ₹3,000, expenses ₹3,200 means:"),["Positive cash flow","Negative cash flow","Break-even","No expenses"],1,L("Expenses exceed income — negative cash flow."),["3.2"]),
    q(L("Rent and school fees are examples of:"),["Variable expenses","Fixed expenses","Income","Discretionary treats"],1,L("They stay roughly constant — fixed."),["3.3"]),
    q(L("Tracking spending tends to make people:"),["Spend more","Spend a little less (awareness effect)","Earn more","Forget expenses"],1,L("Attention curbs spending."),["3.4"]),
    q(L("'Pay yourself first' is the principle behind which order?"),["Income→Spend→Save","Income→Save→Spend","Spend→Save→Income","Save→Borrow→Spend"],1,L("Save right after income."),["3.5"]),
    q(L("A daily ₹40 snack habit is best called a:"),["One-time cost","Money leak","A saving","Income"],1,L("Small repeated costs are money leaks."),["3.6"]),
    q(L("₹2,000 shoes worn 200 times vs ₹800 worn 20 times — the better cost-per-use is:"),["₹800 shoes","₹2,000 shoes","Equal","Neither"],1,L("₹10 vs ₹40 per use — the ₹2,000 pair wins."),["3.7"]),
    q(L("A budget that no longer fits your life should be:"),["Abandoned","Reviewed and adjusted","Ignored","Kept unchanged"],1,L("Adjust it — budgets evolve."),["3.8"])
  ],
  project: L("Budget building project: track a week, categorise expenses, find money leaks, build a budget in the Budget Builder, set a savings target, and recommend improvements.")
});

/* =======================================================================
   MODULE 4 — Savings, Interest & Emergency Funds
   ======================================================================= */
Curriculum.modules.push({
  id:"4",
  icon:"🐖",
  level:"Intermediate",
  title: L("Savings, Interest & Emergency Funds","बचत, ब्याज और आपातकालीन फंड"),
  tagline: L("Make your money work for you — and build a safety net.","अपने पैसे को अपने लिए काम पर लगाएँ — और सुरक्षा कवच बनाएँ।"),
  bigIdea: L("Saving is the foundation of financial security. Every goal depends on saving consistently. Understanding interest — especially compound interest — helps your money grow over time.",
             "बचत वित्तीय सुरक्षा की नींव है। हर लक्ष्य नियमित बचत पर टिका है। ब्याज — खासकर चक्रवृद्धि ब्याज — समझना आपके पैसे को बढ़ाता है।"),
  essentials:[
    L("Why do people save money?"), L("How can small savings grow large?"),
    L("Simple vs compound interest — what's the difference?"), L("Why should everyone have an emergency fund?")
  ],
  outcomes:[
    L("Explain the benefits of saving"), L("Apply 'Pay Yourself First'"),
    L("Understand how savings accounts work"), L("Calculate simple interest"),
    L("Explain compound interest and its effects"), L("Design a basic emergency fund")
  ],
  learn:[
    L("Why saving early beats saving more"),
    L("Simple vs compound interest, with worked examples"),
    L("Building savings goals and an emergency fund"),
    L("Turning saving into a lasting habit")
  ],
  lessons:[
    {
      id:"4.1", title:L("Why Saving Matters","बचत क्यों ज़रूरी है"),
      objectives:[L("Define saving"),L("Explain why people save"),L("Recognise the benefit of saving early")],
      blocks:[
        B.p("Saving is the single habit that sits underneath every financial goal you'll ever have — a phone, a course, an emergency cushion, one day a home. Yet it's also the habit people most often believe they 'can't' manage. This lesson tackles that belief head-on and shows why saving matters far more than most people realise, and why starting now — even with tiny amounts — beats starting big later.",
            "बचत वह एक आदत है जो आपके हर वित्तीय लक्ष्य के नीचे बैठी है — फ़ोन, कोर्स, आपातकालीन कवच, एक दिन घर। फिर भी यही आदत है जिसे लोग सबसे ज़्यादा मानते हैं कि वे 'नहीं कर सकते'। यह पाठ उस सोच का सीधे सामना करता है और दिखाता है कि बचत क्यों उतनी मायने रखती है जितना लोग समझते नहीं — और अभी, छोटी रकम से भी, शुरू करना बाद में बड़ी रकम से शुरू करने से क्यों बेहतर है।"),

        B.h("1.1 What is saving?","1.1 बचत क्या है?"),
        B.def("Saving is choosing to set aside some money today for future use, instead of spending all of it right now. It is simply telling part of your income, 'not yet — you're for later.'",
              "बचत यानी आज कुछ पैसा भविष्य के उपयोग के लिए अलग रखने का चुनाव, बजाय इसके कि अभी सब खर्च कर दें। यह बस अपनी आय के एक हिस्से से कहना है, 'अभी नहीं — तुम बाद के लिए हो।'"),
        B.p("Saving isn't about being stingy or never enjoying your money. It's about making sure that some of today's money is still around when tomorrow brings a goal you want or a problem you didn't expect. Every saver is really sending a small gift forward in time to their future self.",
            "बचत कंजूसी या पैसे का कभी आनंद न लेना नहीं है। यह सुनिश्चित करना है कि आज के पैसे का कुछ हिस्सा तब भी मौजूद रहे जब कल कोई चाही गई चीज़ या अनचाही समस्या लाए। हर बचतकर्ता असल में अपने भविष्य के लिए समय में आगे एक छोटा उपहार भेज रहा होता है।"),

        B.h("1.2 Why people save","1.2 लोग क्यों बचाते हैं"),
        B.p("Saving quietly serves several purposes at once, which is why it's so foundational. People save to:",
            "बचत एक साथ कई उद्देश्य पूरे करती है, इसीलिए यह इतनी बुनियादी है। लोग बचाते हैं ताकि:"),
        B.ul([L("Achieve goals — a phone, a laptop, a course, a vehicle","लक्ष्य पाएँ — फ़ोन, लैपटॉप, कोर्स, वाहन"),
              L("Handle emergencies — medical bills, urgent repairs, lost income","आपात संभालें — मेडिकल बिल, ज़रूरी मरम्मत, आय का नुक़सान"),
              L("Reduce stress and gain flexibility — choices instead of panic","तनाव घटाएँ और लचीलापन पाएँ — घबराहट नहीं, विकल्प"),
              L("Create opportunities — education, a small business, new skills","अवसर बनाएँ — शिक्षा, छोटा व्यवसाय, नए कौशल")]),
        B.warn("\"I don't earn enough to save\" is the most common — and most costly — belief. Even tiny amounts, saved consistently, grow into real money: ₹20 a day is ₹600 a month and about ₹7,300 a year. The amount matters far less than the habit.",
               "\"मैं इतना नहीं कमाता कि बचा सकूँ\" सबसे आम — और सबसे महँगी — मान्यता है। छोटी रकमें भी, नियमित बचाई जाएँ, असली पैसा बन जाती हैं: रोज़ ₹20 यानी ₹600 महीना और लगभग ₹7,300 साल। राशि से कहीं ज़्यादा आदत मायने रखती है।"),

        B.h("1.3 Why starting early is so powerful","1.3 जल्दी शुरू करना इतना ताक़तवर क्यों"),
        B.idea("Time is the saver's secret weapon. Because savings grow on themselves over the years (you'll see exactly how in the interest lessons), starting small at a young age usually beats starting big much later. You can always add more money later — but you can never get back the years you didn't save.",
               "समय बचतकर्ता का गुप्त हथियार है। चूँकि बचत वर्षों में अपने-आप पर बढ़ती है (ब्याज वाले पाठों में आप ठीक देखेंगे कैसे), कम उम्र में छोटा शुरू करना अक्सर बहुत बाद में बड़ा शुरू करने से बेहतर है। आप बाद में और पैसा जोड़ सकते हैं — पर जो साल नहीं बचाए, वे कभी वापस नहीं ला सकते।")
      ],
      key:[L("Saving sets money aside today for tomorrow."),L("Even tiny, consistent amounts add up."),L("Starting early is more powerful than starting big.")],
      quiz:[
        q(L("Saving is:"),["Spending all your money","Setting aside money for future use","Borrowing money","A type of tax"],1,L("Saving keeps some money for later.")),
        q(L("₹20 saved daily for one year is about:"),["₹600","₹2,000","₹7,300","₹20"],2,L("₹20 × 365 ≈ ₹7,300.")),
        q(L("Which factor makes saving most powerful over time?"),["Luck","Time / starting early","A big salary only","Spending"],1,L("Time lets growth compound.")),
        q(L("\"I don't earn enough to save\" is best answered by:"),["It's true, never save","Even small, regular amounts grow","Only the rich save","Borrow instead"],1,L("Consistency matters more than size."))
      ],
      mini:{ prompt:L("List three short-term and three long-term goals that would need savings.") }
    },
    {
      id:"4.2", title:L("Paying Yourself First","पहले खुद को दें"),
      objectives:[L("Understand 'Pay Yourself First'"),L("Explain why saving should come before spending"),L("Apply it to a simple budget")],
      blocks:[
        B.p("Most people try to save whatever is left at the end of the month — and discover, month after month, that almost nothing is left. This lesson teaches the simple reversal that fixes that forever. It's the most important saving principle there is, and once you set it up, saving largely takes care of itself.",
            "ज़्यादातर लोग महीने के अंत में जो बचे उसे बचाने की कोशिश करते हैं — और हर महीने पाते हैं कि लगभग कुछ नहीं बचता। यह पाठ वह सरल उलटफेर सिखाता है जो इसे हमेशा के लिए ठीक कर देता है। यह सबसे ज़रूरी बचत-सिद्धांत है, और एक बार इसे लगा देने पर बचत काफ़ी हद तक ख़ुद हो जाती है।"),

        B.h("2.1 What 'Pay Yourself First' means","2.1 'पहले खुद को दें' का मतलब"),
        B.def("Pay Yourself First means saving a fixed portion of your income the MOMENT it arrives — before you spend on anything else, not after.",
              "'पहले खुद को दें' यानी आय आते ही उसका एक तय हिस्सा बचाना — किसी और चीज़ पर खर्च से पहले, बाद में नहीं।"),
        B.p("The name captures the idea perfectly: before you pay the shopkeeper, the phone company or anyone else, you pay your own future first. That small reversal of order changes everything, because it protects your savings from a simple truth — money that's still in your hand tends to get spent.",
            "नाम ही विचार को पूरी तरह पकड़ता है: दुकानदार, फ़ोन कंपनी या किसी और को देने से पहले, आप अपने भविष्य को पहले देते हैं। क्रम का यह छोटा उलटफेर सब बदल देता है, क्योंकि यह आपकी बचत को एक सरल सच से बचाता है — जो पैसा हाथ में रहता है वह अक्सर खर्च हो जाता है।"),
        B.table([L("The usual way (fails)","सामान्य तरीक़ा (विफल)"),L("Pay Yourself First (works)","पहले खुद को दें (सफल)")],[
          [L("Income → Spend → Save what's left","आय → खर्च → जो बचे वह बचत"),L("Income → Save → Spend the rest","आय → बचत → बाक़ी खर्च")],
          [L("Usually little or nothing is left","आम तौर पर कम या कुछ नहीं बचता"),L("Savings are funded first, every time","बचत हर बार पहले पूरी होती है")]
        ]),

        B.h("2.2 Why it works so well","2.2 यह इतना अच्छा क्यों चलता है"),
        B.p("Pay Yourself First succeeds because it removes the two things that usually defeat savers — forgetfulness and temptation:",
            "'पहले खुद को दें' इसलिए सफल होता है क्योंकि यह उन दो चीज़ों को हटा देता है जो बचतकर्ताओं को आम तौर पर हरा देती हैं — भूलना और प्रलोभन:"),
        B.ul([L("Saving becomes automatic — it happens whether or not you feel motivated","बचत स्वचालित हो जाती है — चाहे प्रेरणा हो या न हो"),
              L("There's less temptation — you never see the money, so you don't miss it","प्रलोभन कम — पैसा दिखता ही नहीं, इसलिए खटकता नहीं"),
              L("Goals get consistent funding — progress every single month","लक्ष्यों को नियमित धन — हर महीने प्रगति")]),

        B.h("2.3 Automating it: set it and forget it","2.3 स्वचालित करें: लगाएँ और भूल जाएँ"),
        B.p("The strongest version of Pay Yourself First doesn't rely on willpower at all — it runs by itself. Ask your bank to set up a standing instruction or auto-transfer that moves a fixed amount into a separate savings account on the day your income usually arrives. Once it's set up, your savings grow automatically in the background while you get on with life.",
            "'पहले खुद को दें' का सबसे मज़बूत रूप इच्छाशक्ति पर बिल्कुल निर्भर नहीं करता — यह ख़ुद चलता है। अपने बैंक से स्टैंडिंग इंस्ट्रक्शन या ऑटो-ट्रांसफ़र लगवाएँ जो आय आने के दिन एक तय राशि अलग बचत खाते में डाल दे। एक बार लग जाने पर आपकी बचत पृष्ठभूमि में अपने-आप बढ़ती है, और आप ज़िंदगी में लगे रहते हैं।"),
        B.idea("If you take just one action from this whole course, make it this: automate a transfer to savings on income day — even ₹500. It quietly turns you into a saver without any daily effort.",
               "अगर इस पूरे कोर्स से सिर्फ़ एक काम करें, तो यह: आय-दिन बचत में ऑटो-ट्रांसफ़र लगाएँ — ₹500 भी। यह बिना रोज़ की मेहनत आपको चुपचाप बचतकर्ता बना देता है।")
      ],
      key:[L("Save first, spend what remains."),L("Automating savings removes willpower from the equation."),L("Consistent funding beats occasional large saves.")],
      quiz:[
        q(L("'Pay Yourself First' means saving:"),["After all spending","Immediately, before spending","Only at year end","Never"],1,L("Saving comes first, not last.")),
        q(L("Why does it work?"),["Saving becomes automatic and protected","It increases income","It removes goals","It needs no plan"],0,L("Front-loading savings makes them stick.")),
        q(L("A tool to automate saving is:"),["A shopping app","A standing instruction / auto-transfer","A discount coupon","A loan"],1,L("Auto-transfers move money before you spend it."))
      ],
      mini:{ prompt:L("Design a 'Pay Yourself First' plan: what % or amount of any income will you save the moment it arrives?") }
    },
    {
      id:"4.3", title:L("Savings Accounts","बचत खाते"),
      objectives:[L("Understand what savings accounts are"),L("Explain how they work"),L("Recognise benefits and limits")],
      blocks:[
        B.p("Once you've decided to save, the next question is where to keep the money. Leaving it as cash at home feels simple, but it's quietly risky and earns you nothing. A savings account — something almost everyone in India can open for free — solves several problems at once. This lesson explains exactly what it does for you, and where its limits are.",
            "बचत का फैसला कर लेने के बाद अगला सवाल है पैसा कहाँ रखें। घर में नक़दी रखना सरल लगता है, पर चुपचाप जोखिम भरा है और कुछ कमाकर नहीं देता। बचत खाता — जो भारत में लगभग हर कोई मुफ़्त खोल सकता है — कई समस्याएँ एक साथ हल करता है। यह पाठ बताता है कि यह आपके लिए ठीक क्या करता है, और इसकी सीमाएँ कहाँ हैं।"),

        B.h("3.1 What is a savings account?","3.1 बचत खाता क्या है?"),
        B.def("A savings account is a bank account designed to hold your money safely while paying you a little interest on the balance. It keeps your money secure, accessible, and gently growing.",
              "बचत खाता एक बैंक खाता है जो आपके पैसे को सुरक्षित रखते हुए बैलेंस पर थोड़ा ब्याज देता है। यह आपके पैसे को सुरक्षित, सुलभ और धीरे-धीरे बढ़ता रखता है।"),
        B.p("Your money sits in the bank's safekeeping rather than in a drawer at home. You can add to it or withdraw from it when you need to, you get a record of every transaction, and the bank pays you interest for keeping it there. In India, even a free zero-balance 'Jan Dhan' account gives you most of these benefits — you don't need a minimum balance to start.",
            "आपका पैसा घर की दराज़ के बजाय बैंक की सुरक्षा में रहता है। ज़रूरत पर जोड़ या निकाल सकते हैं, हर लेन-देन का रिकॉर्ड मिलता है, और बैंक रखने के लिए ब्याज देता है। भारत में मुफ़्त ज़ीरो-बैलेंस 'जन धन' खाता भी ये ज़्यादातर लाभ देता है — शुरू करने को न्यूनतम बैलेंस की ज़रूरत नहीं।"),

        B.h("3.2 The benefits — and the limits","3.2 लाभ — और सीमाएँ"),
        B.p("A savings account is the safe, reliable home for money you might need soon. But it's important to understand it's built for SAFETY, not for big growth — its job is to protect your money, while other tools (which you'll meet in the investing module) are for growing it faster over the long term.",
            "बचत खाता उस पैसे का सुरक्षित, भरोसेमंद घर है जो जल्द चाहिए हो सकता है। पर समझना ज़रूरी है कि यह सुरक्षा के लिए बना है, बड़ी वृद्धि के लिए नहीं — इसका काम पैसे की रक्षा है, जबकि अन्य उपकरण (निवेश मॉड्यूल में) दीर्घकाल में तेज़ी से बढ़ाने के लिए हैं।"),
        B.table([L("Benefits","लाभ"),L("Limitations","सीमाएँ")],[
          [L("Far safer than cash at home (no theft/fire risk)","घर की नक़दी से कहीं सुरक्षित (चोरी/आग का जोखिम नहीं)"),L("Interest rates are usually low","ब्याज दर आम तौर पर कम")],
          [L("Convenient — pay, receive and keep records via UPI/app","सुविधाजनक — UPI/ऐप से भुगतान, प्राप्ति, रिकॉर्ड"),L("Easy access can tempt you to spend it","आसान पहुँच खर्च का प्रलोभन दे सकती है")],
          [L("Earns some interest while it sits","रखे रहने पर कुछ ब्याज कमाता है"),L("Returns lag well behind investments over time","समय के साथ रिटर्न निवेश से काफ़ी पीछे")]
        ]),
        B.caseb("Picture ₹10,000 kept in a tin at home: it could be stolen or lost in a fire, and a year later it's still exactly ₹10,000 — actually worth a little less, because prices rose. The same ₹10,000 in a savings account is protected, trackable, and has quietly earned interest. Same money, very different outcome.",
                "₹10,000 घर के डिब्बे में रखे की कल्पना करें: चोरी या आग में जा सकते हैं, और साल बाद भी ठीक ₹10,000 — असल में थोड़ा कम मूल्य के, क्योंकि कीमतें बढ़ीं। वही ₹10,000 बचत खाते में सुरक्षित, ट्रैक करने योग्य, और चुपचाप ब्याज कमा चुके। वही पैसा, बहुत अलग परिणाम।")
      ],
      key:[L("A savings account stores money safely and earns interest."),L("It beats cash at home for safety and records."),L("Returns are modest — it's for safety, not growth.")],
      quiz:[
        q(L("A savings account mainly offers:"),["High investment returns","Safe storage with some interest","Free loans","Guaranteed wealth"],1,L("Safety plus modest interest.")),
        q(L("Compared to cash at home, a savings account is:"),["Riskier","Safer and earns interest","Always worse","Untraceable"],1,L("It reduces theft/loss risk and earns interest.")),
        q(L("A limitation of savings accounts is:"),["They are unsafe","Interest is usually low","They can't be accessed","They charge huge fees"],1,L("Low interest is the trade-off for safety."))
      ],
      mini:{ prompt:L("List two advantages and one limitation of keeping ₹5,000 in a savings account instead of at home.") }
    },
    {
      id:"4.4", title:L("Simple Interest","साधारण ब्याज"),
      objectives:[L("Define simple interest"),L("Use the formula"),L("Calculate interest earned")],
      blocks:[
        B.p("Here's where saving starts to feel rewarding: money kept in the right place doesn't just sit there — it grows, because of interest. Interest is the reason a bank pays you to save and the reason borrowing costs you money. Understanding it is one of the most valuable things in this whole course, because the same idea makes saving work for you and makes careless borrowing work against you. We start with the simpler kind.",
            "यहीं से बचत फ़ायदेमंद लगने लगती है: सही जगह रखा पैसा बस पड़ा नहीं रहता — वह बढ़ता है, ब्याज के कारण। ब्याज ही वजह है कि बैंक आपको बचत पर भुगतान करता है और उधार आपको पैसा देता है। इसे समझना इस पूरे कोर्स की सबसे क़ीमती बातों में से एक है, क्योंकि यही विचार बचत को आपके पक्ष में और लापरवाह उधार को आपके ख़िलाफ़ कर देता है। हम सरल प्रकार से शुरू करते हैं।"),

        B.h("4.1 What is interest?","4.1 ब्याज क्या है?"),
        B.def("Interest is the money you EARN for letting a bank hold your savings — or the money you PAY for borrowing someone else's. Think of it as rent for money: when you save, the bank rents your money and pays you; when you borrow, you rent the lender's money and pay them.",
              "ब्याज वह पैसा है जो आप बैंक को अपनी बचत रखने देने के बदले कमाते हैं — या किसी और का पैसा उधार लेने के बदले चुकाते हैं। इसे पैसे का किराया समझें: बचत पर बैंक आपका पैसा किराए पर लेकर आपको देता है; उधार पर आप ऋणदाता का पैसा किराए पर लेकर उसे देते हैं।"),
        B.p("This lesson focuses on SIMPLE interest, which is the easiest type to understand: it is calculated only on your original amount — called the principal — and never on the interest you've already earned. (The next lesson covers compound interest, where things get more exciting.)",
            "यह पाठ साधारण ब्याज पर केंद्रित है, जो समझने में सबसे आसान प्रकार है: यह केवल आपकी मूल राशि — जिसे मूलधन कहते हैं — पर गिना जाता है, और पहले कमाए ब्याज पर कभी नहीं। (अगला पाठ चक्रवृद्धि ब्याज पर है, जहाँ बात और रोमांचक होती है।)"),

        B.h("4.2 The simple interest formula","4.2 साधारण ब्याज का सूत्र"),
        B.p("Three things decide how much simple interest you earn: how much money you put in (principal), the percentage rate, and how long you leave it. Multiply them together:",
            "तीन चीज़ें तय करती हैं कि आप कितना साधारण ब्याज कमाते हैं: कितना पैसा लगाया (मूलधन), प्रतिशत दर, और कितने समय छोड़ा। इन्हें आपस में गुणा करें:"),
        B.idea("Simple Interest = Principal × Rate × Time. (Rate as a decimal — 5% = 0.05; Time in years.)",
               "साधारण ब्याज = मूलधन × दर × समय। (दर दशमलव में — 5% = 0.05; समय वर्षों में।)"),
        B.eg("Worked example 1: ₹1,000 at 5% for 2 years → 1000 × 0.05 × 2 = ₹100 interest. Your money grows to ₹1,100.",
             "हल किया उदाहरण 1: ₹1,000, 5%, 2 साल → 1000 × 0.05 × 2 = ₹100 ब्याज। आपका पैसा ₹1,100 हो जाता है।"),
        B.eg("Worked example 2: ₹5,000 at 6% for 3 years → 5000 × 0.06 × 3 = ₹900 interest → ₹5,900 total. Notice the principal of ₹5,000 never changes; the interest is always figured on that same original number.",
             "हल किया उदाहरण 2: ₹5,000, 6%, 3 साल → 5000 × 0.06 × 3 = ₹900 ब्याज → ₹5,900 कुल। ध्यान दें ₹5,000 का मूलधन कभी नहीं बदलता; ब्याज हमेशा उसी मूल संख्या पर निकलता है।"),
        B.warn("The defining feature of simple interest: it does NOT earn interest on the interest. Your ₹100 of interest in year one doesn't itself earn anything in year two. That 'interest on interest' is compound interest — the more powerful idea you'll learn next.",
               "साधारण ब्याज की पहचान: यह ब्याज पर ब्याज नहीं कमाता। पहले साल का ₹100 ब्याज दूसरे साल ख़ुद कुछ नहीं कमाता। वह 'ब्याज पर ब्याज' चक्रवृद्धि ब्याज है — ज़्यादा ताक़तवर विचार जो आप आगे सीखेंगे।")
      ],
      key:[L("Interest = money for saving / cost of borrowing."),L("Simple interest = Principal × Rate × Time."),L("It ignores interest-on-interest.")],
      quiz:[
        q(L("Simple interest is calculated on:"),["Principal plus past interest","Only the original principal","Only the rate","Nothing"],1,L("Simple interest uses only the principal.")),
        q(L("₹1,000 at 5% for 2 years earns:"),["₹50","₹100","₹500","₹1,100"],1,L("1000 × 0.05 × 2 = ₹100.")),
        q(L("The simple interest formula is:"),["P + R + T","Principal × Rate × Time","Rate ÷ Time","P − R"],1,L("Multiply principal, rate and time.")),
        q(L("₹2,000 at 10% for 1 year earns:"),["₹20","₹200","₹2,000","₹100"],1,L("2000 × 0.10 × 1 = ₹200."))
      ],
      mini:{ prompt:L("Calculate simple interest on ₹4,000 at 7% for 2 years. Show your working.") }
    },
    {
      id:"4.5", title:L("Compound Interest","चक्रवृद्धि ब्याज"),
      objectives:[L("Define compound interest"),L("Explain why compounding is powerful"),L("Compare compound vs simple growth")],
      blocks:[
        B.p("If there's one idea that quietly makes ordinary people wealthy over a lifetime, it's this one. Albert Einstein is said to have called compound interest the most powerful force in the world. It sounds like a small twist on the last lesson, but over years it produces results that feel almost magical — and understanding it is what turns saving from a chore into a long game worth winning.",
            "अगर एक विचार है जो आम लोगों को जीवन भर में चुपचाप संपन्न बनाता है, तो यह वही है। कहा जाता है कि आइंस्टीन ने चक्रवृद्धि ब्याज को दुनिया की सबसे ताक़तवर शक्ति कहा था। यह पिछले पाठ का छोटा-सा मोड़ लगता है, पर वर्षों में ऐसे परिणाम देता है जो लगभग जादुई लगते हैं — और इसे समझना ही बचत को बोझ से जीतने योग्य लंबे खेल में बदल देता है।"),

        B.h("5.1 What is compound interest?","5.1 चक्रवृद्धि ब्याज क्या है?"),
        B.def("Compound interest is interest earned on BOTH your original principal AND all the interest you've already earned. In other words, your interest starts earning its own interest.",
              "चक्रवृद्धि ब्याज वह ब्याज है जो आपके मूलधन और अब तक कमाए सारे ब्याज — दोनों पर मिलता है। दूसरे शब्दों में, आपका ब्याज ख़ुद अपना ब्याज कमाने लगता है।"),
        B.p("This small difference from simple interest has huge consequences. With simple interest, only your original amount earns. With compound interest, last year's interest is added to your balance and then it ALSO earns interest the next year — and the year after that, and so on. Your money starts making money, and then that money makes more money.",
            "साधारण ब्याज से यह छोटा फ़र्क़ बड़े परिणाम देता है। साधारण ब्याज में केवल मूल राशि कमाती है। चक्रवृद्धि में पिछले साल का ब्याज आपके बैलेंस में जुड़ता है और फिर अगले साल वह भी ब्याज कमाता है — और उसके बाद भी, और आगे भी। आपका पैसा पैसा बनाने लगता है, और फिर वह पैसा और पैसा बनाता है।"),
        B.eg("Watch it begin: Year 1, ₹1,000 at 5% grows to ₹1,050. Year 2, the 5% is calculated on ₹1,050 (not just the original ₹1,000), giving ₹1,102.50. That extra ₹2.50 is interest earned on interest — tiny now, but it's the seed of something enormous.",
             "इसे शुरू होते देखें: साल 1, ₹1,000 पर 5% बढ़कर ₹1,050। साल 2, 5% ₹1,050 पर निकलता है (सिर्फ़ मूल ₹1,000 पर नहीं), यानी ₹1,102.50। वह अतिरिक्त ₹2.50 ब्याज पर कमाया ब्याज है — अभी छोटा, पर किसी विशाल चीज़ का बीज।"),

        B.h("5.2 The snowball effect","5.2 स्नोबॉल प्रभाव"),
        B.idea("Picture a snowball rolling downhill: it picks up more snow, which makes it bigger, which lets it pick up even more. Compound interest works the same way — and the key lesson is that it becomes powerful over LONG periods. Time matters even more than how much you save.",
               "ढलान पर लुढ़कते बर्फ़ के गोले की कल्पना करें: यह और बर्फ़ बटोरता है, जिससे बड़ा होता है, जिससे और भी बटोरता है। चक्रवृद्धि ब्याज ऐसे ही काम करता है — और मुख्य सबक यह है कि यह लंबे समय में ताक़तवर बनता है। समय इस बात से भी ज़्यादा मायने रखता है कि आप कितना बचाते हैं।"),
        B.table([L("Year","साल"),L("₹10,000 at 8% (simple)","₹10,000 पर 8% (साधारण)"),L("₹10,000 at 8% (compound)","₹10,000 पर 8% (चक्रवृद्धि)")],[
          [L("1","1"),L("₹10,800","₹10,800"),L("₹10,800","₹10,800")],
          [L("5","5"),L("₹14,000","₹14,000"),L("₹14,693","₹14,693")],
          [L("20","20"),L("₹26,000","₹26,000"),L("₹46,610","₹46,610")]
        ]),
        B.p("Look at year 1 — the two columns are identical, which is why compounding feels unimpressive at first and many people give up early. But by year 20 the compound column has raced far ahead. The magic is back-loaded: most of it arrives if you're patient enough to let it.",
            "साल 1 देखें — दोनों कॉलम एक जैसे हैं, इसीलिए चक्रवृद्धि शुरू में प्रभावहीन लगती है और कई लोग जल्दी छोड़ देते हैं। पर साल 20 तक चक्रवृद्धि कॉलम बहुत आगे निकल जाता है। जादू बाद में आता है: अधिकांश तभी मिलता है जब आप इसे चलने देने का धैर्य रखें।"),

        B.h("5.3 Start early — time is everything","5.3 जल्दी शुरू करें — समय ही सब कुछ"),
        B.p("Because compounding rewards time so heavily, WHEN you start matters more than how much you start with. Someone who begins saving a small amount at 18 will usually end up with far more than someone who starts a bigger amount at 25 — simply because the early starter's money compounds for seven extra years. You can always add more money later, but you can never buy back lost time. Try the Compound Growth comparison in Tools to see the gap for yourself.",
            "चूँकि चक्रवृद्धि समय को इतना इनाम देती है, आप कब शुरू करते हैं यह इस बात से ज़्यादा मायने रखता है कि कितने से शुरू करते हैं। 18 की उम्र में छोटी रकम बचाने वाला आम तौर पर 25 में बड़ी रकम शुरू करने वाले से कहीं ज़्यादा पाता है — सिर्फ़ इसलिए कि जल्दी शुरू करने वाले का पैसा सात अतिरिक्त साल चक्रवृद्धि करता है। आप बाद में और पैसा जोड़ सकते हैं, पर खोया समय कभी वापस नहीं ख़रीद सकते। Tools में Compound Growth तुलना से अंतर ख़ुद देखें।")
      ],
      key:[L("Compound interest earns interest on interest."),L("It snowballs — small early growth becomes large later."),L("Time in the market beats the size of contributions.")],
      quiz:[
        q(L("Compound interest is earned on:"),["Only the principal","Principal plus previously earned interest","Only the rate","Nothing"],1,L("It includes interest already earned.")),
        q(L("Compounding is most powerful over:"),["A single day","Long periods of time","One week","Never"],1,L("Time lets the snowball grow.")),
        q(L("Starting to save at 18 vs 25, same amount, usually means:"),["Less money at 18","More money for the earlier starter","No difference","A loss"],1,L("Earlier money compounds longer.")),
        q(L("Compared to simple interest, compound interest over many years gives:"),["Less","The same","More","Zero"],2,L("Interest-on-interest pulls ahead over time."))
      ],
      mini:{ prompt:L("In your own words, explain to a friend why starting to save early matters more than saving a lot later.") }
    },
    {
      id:"4.6", title:L("Building Savings Goals","बचत लक्ष्य बनाना"),
      objectives:[L("Create savings goals"),L("Calculate required amounts"),L("Break goals into targets")],
      blocks:[
        B.p("Saving without a goal is like rowing without a destination — you put in effort but drift, and it's easy to give up. The moment you attach your saving to a specific target, everything changes: you know how much you need, by when, and exactly what to set aside each week. This lesson turns the SMART goals from Module 1 into concrete savings plans you can actually run.",
            "बिना लक्ष्य की बचत बिना मंज़िल नाव खेने जैसी है — मेहनत करते हैं पर बहते हैं, और छोड़ना आसान होता है। जिस पल आप अपनी बचत को किसी निश्चित लक्ष्य से जोड़ते हैं, सब बदल जाता है: आपको पता होता है कितना चाहिए, कब तक, और हर हफ़्ते ठीक कितना अलग रखना है। यह पाठ मॉड्यूल 1 के SMART लक्ष्यों को असली बचत योजनाओं में बदलता है।"),

        B.h("6.1 Three types of savings goal","6.1 बचत लक्ष्य के तीन प्रकार"),
        B.p("Sorting your goals by how far away they are is useful, because the timeline decides both how much you must save each month AND where you should keep the money (you'll use this again in the investing module):",
            "अपने लक्ष्यों को उनकी दूरी से बाँटना उपयोगी है, क्योंकि समयसीमा तय करती है कि हर महीने कितना बचाना है और पैसा कहाँ रखना है (इसे आप निवेश मॉड्यूल में फिर इस्तेमाल करेंगे):"),
        B.table([L("Type","प्रकार"),L("Time frame","समय-सीमा"),L("Examples","उदाहरण")],[
          [L("Short-term","अल्पकालिक"),L("Less than 1 year","1 साल से कम"),L("Headphones, exam fees, a small trip","हेडफ़ोन, परीक्षा फीस, छोटी यात्रा")],
          [L("Medium-term","मध्यकालिक"),L("1–5 years","1–5 साल"),L("A laptop, a vehicle, a course","लैपटॉप, वाहन, कोर्स")],
          [L("Long-term","दीर्घकालिक"),L("More than 5 years","5 साल से ज़्यादा"),L("University, a home deposit, retirement","विश्वविद्यालय, घर का अग्रिम, रिटायरमेंट")]
        ]),

        B.h("6.2 Turn a goal into a weekly number","6.2 लक्ष्य को साप्ताहिक आँकड़े में बदलें"),
        B.p("A savings plan is just three numbers: the amount you need, the deadline, and what that works out to per month and per week. Divide the total down until you reach a weekly figure small enough to feel easy — that small number is the one you actually act on.",
            "बचत योजना बस तीन आँकड़े हैं: कितना चाहिए, समयसीमा, और वह प्रति माह व प्रति सप्ताह कितना बनता है। कुल को तब तक भाग दें जब तक ऐसा साप्ताहिक आँकड़ा न मिले जो आसान लगे — वही छोटा आँकड़ा है जिस पर आप सच में अमल करते हैं।"),
        B.eg("Goal: ₹6,000 in 12 months. → ₹500 per month → about ₹125 per week. '₹6,000' might feel out of reach, but '₹125 a week' is one or two skipped treats — clearly doable.",
             "लक्ष्य: ₹6,000, 12 महीने में। → ₹500 प्रति माह → लगभग ₹125 प्रति सप्ताह। '₹6,000' पहुँच से बाहर लग सकता है, पर 'हफ़्ते ₹125' एक-दो छोड़े गए ट्रीट हैं — साफ़ करने योग्य।"),
        B.p("Use the Savings & Goal Calculator below to do this instantly for any goal — it works out either how long a goal will take at the amount you can save, or how much per week you need to hit a deadline.",
            "किसी भी लक्ष्य के लिए इसे तुरंत करने को नीचे Savings & Goal Calculator इस्तेमाल करें — यह या तो बताता है कि आपकी बचत राशि पर लक्ष्य कितना समय लेगा, या समयसीमा पाने को हर हफ़्ते कितना चाहिए।"),
        B.tool("savings")
      ],
      key:[L("Goals are short-, medium- or long-term."),L("Divide a goal into monthly/weekly targets."),L("A clear target makes saving stick.")],
      quiz:[
        q(L("A goal under one year is:"),["Long-term","Short-term","Medium-term","Impossible"],1,L("Under a year is short-term.")),
        q(L("₹6,000 in 12 months needs about per month:"),["₹50","₹500","₹1,000","₹6,000"],1,L("₹6,000 ÷ 12 = ₹500.")),
        q(L("Saving without a clear goal often:"),["Works best","Fails or fades","Earns more interest","Is illegal"],1,L("A purpose keeps saving going."))
      ],
      mini:{ prompt:L("Create one short-term and one medium-term goal. For each, use the Savings Calculator to find your weekly amount.") }
    },
    {
      id:"4.7", title:L("Emergency Funds","आपातकालीन फंड"),
      objectives:[L("Define emergency funds"),L("Explain why they matter"),L("Create a basic plan")],
      blocks:[
        B.p("Of all the savings goals in your life, one comes before the rest: the emergency fund. It's the financial shock-absorber that stands between an unexpected event and a slide into debt. In India, a single hospital bill or job loss pushes countless families into borrowing at painful interest — and an emergency fund is the simplest, most powerful protection against exactly that. This lesson shows you how to build one, even on a small income.",
            "ज़िंदगी के सभी बचत लक्ष्यों में एक सबसे पहले आता है: आपातकालीन फंड। यह वित्तीय शॉक-अवशोषक है जो किसी अप्रत्याशित घटना और कर्ज़ में फिसलने के बीच खड़ा रहता है। भारत में एक अस्पताल बिल या नौकरी जाना अनगिनत परिवारों को ऊँचे ब्याज पर उधार में धकेल देता है — और आपातकालीन फंड ठीक इसी से सबसे सरल, सबसे ताक़तवर सुरक्षा है। यह पाठ बताता है कि इसे छोटी आय पर भी कैसे बनाएँ।"),

        B.h("7.1 What is an emergency fund?","7.1 आपातकालीन फंड क्या है?"),
        B.def("An emergency fund is a pot of money set aside ONLY for genuine, unexpected emergencies — never for planned spending or wants. It exists so that when something goes wrong, you can pay for it without borrowing or derailing your other goals.",
              "आपातकालीन फंड केवल असली, अप्रत्याशित आपात स्थितियों के लिए अलग रखा पैसा है — कभी नियोजित खर्च या चाहत के लिए नहीं। यह इसलिए है कि जब कुछ ग़लत हो, आप उधार लिए बिना या अपने दूसरे लक्ष्य बिगाड़े बिना उसे चुका सकें।"),
        B.p("The hardest part is being honest about what counts. A real emergency is unexpected, urgent and necessary. A sale, a holiday or a phone upgrade is none of those — they're planned wants wearing an 'emergency' disguise. Defining the line clearly, in advance, is what keeps the fund there when you truly need it.",
            "सबसे कठिन हिस्सा है ईमानदारी से तय करना कि क्या गिना जाए। असली आपात अप्रत्याशित, ज़रूरी और आवश्यक होता है। सेल, छुट्टी या फ़ोन अपग्रेड इनमें से कोई नहीं — ये 'आपात' का भेस बनाए नियोजित चाहतें हैं। पहले से, साफ़ रेखा खींचना ही फंड को तब बचाए रखता है जब आपको सच में ज़रूरत हो।"),
        B.table([L("Real emergencies (use it)","असली आपात (इस्तेमाल करें)"),L("NOT emergencies (don't touch it)","आपात नहीं (हाथ न लगाएँ)")],[
          [L("Urgent medical treatment","ज़रूरी मेडिकल इलाज"),L("A new phone upgrade","नया फ़ोन अपग्रेड")],
          [L("An essential repair (bike, home)","ज़रूरी मरम्मत (बाइक, घर)"),L("A holiday or festival splurge","छुट्टी या त्योहार की फ़िज़ूलखर्ची")],
          [L("Sudden loss of income","अचानक आय का नुक़सान"),L("Entertainment or shopping","मनोरंजन या खरीदारी")]
        ]),

        B.h("7.2 How much, and how to protect it","7.2 कितना, और इसे कैसे बचाएँ"),
        B.p("Don't aim for a giant number on day one — that scares people into doing nothing. Build it on a ladder, where each rung is a real win: first ₹1,000 (covers a small repair or doctor visit), then ₹5,000 (a bigger surprise), then one month of your basic expenses, then eventually two or three. By the time you reach the top, the saving habit is firmly built.",
            "पहले दिन विशाल आँकड़े का लक्ष्य न रखें — वह लोगों को डराकर कुछ न करने पर ले जाता है। इसे सीढ़ी पर बनाएँ, जहाँ हर पायदान असली जीत हो: पहले ₹1,000 (छोटी मरम्मत या डॉक्टर), फिर ₹5,000 (बड़ा झटका), फिर एक महीने का बुनियादी खर्च, फिर अंततः दो-तीन। ऊपर पहुँचते-पहुँचते बचत की आदत मज़बूती से बन जाती है।"),
        B.warn("Keep your emergency fund in a SEPARATE account from your everyday spending money. If it sits right next to your UPI balance, it quietly gets spent on non-emergencies. A little distance is what protects it.",
               "आपातकालीन फंड को रोज़ के खर्च के पैसे से अलग खाते में रखें। अगर यह आपके UPI बैलेंस के ठीक बगल हो, तो चुपचाप गैर-आपात पर खर्च हो जाता है। थोड़ी दूरी ही इसे बचाती है।"),
        B.p("Use the Emergency Fund Planner below to set a starter target based on your expenses and see how quickly you can reach it.",
            "अपने खर्च के आधार पर शुरुआती लक्ष्य तय करने और यह देखने को कि कितनी जल्दी पहुँच सकते हैं, नीचे Emergency Fund Planner इस्तेमाल करें।"),
        B.tool("emergency")
      ],
      key:[L("An emergency fund is only for genuine emergencies."),L("Start small and build the habit first."),L("Keep it separate and protected from everyday spending.")],
      quiz:[
        q(L("Which is a genuine emergency use?"),["A phone upgrade","Urgent medical treatment","A holiday","A new game"],1,L("Unexpected, essential needs qualify.")),
        q(L("A good beginner emergency target is:"),["6 months instantly","Start small (e.g., ₹1,000) and build","₹0 forever","All your income"],1,L("Build the habit with a small target first.")),
        q(L("To protect an emergency fund you should:"),["Keep it with spending money","Keep it separate with clear rules","Spend it on wants","Lend it out"],1,L("Separation prevents accidental spending."))
      ],
      mini:{ prompt:L("Use the Emergency Fund Planner to set a starter target and how many months it takes at your chosen monthly amount.") }
    },
    {
      id:"4.8", title:L("The Saving Habit","बचत की आदत"),
      objectives:[L("Understand the behaviour of saving"),L("Build sustainable habits"),L("Create a personal saving system")],
      blocks:[
        B.p("You now know why to save, where to keep it, how interest grows it, and what goals to aim for. This final lesson answers the question that decides whether any of it actually happens: how do you KEEP saving, month after month, year after year? The answer isn't more willpower — it's building saving into a habit so reliable that it runs almost on its own.",
            "अब आप जानते हैं क्यों बचाएँ, कहाँ रखें, ब्याज इसे कैसे बढ़ाता है, और किन लक्ष्यों के लिए। यह आख़िरी पाठ उस सवाल का जवाब देता है जो तय करता है कि यह सब सच में होगा या नहीं: आप महीने-दर-महीने, साल-दर-साल बचत कैसे जारी रखें? जवाब ज़्यादा इच्छाशक्ति नहीं — बचत को इतनी भरोसेमंद आदत बनाना है कि वह लगभग ख़ुद चले।"),

        B.h("8.1 Why habits beat willpower","8.1 आदतें इच्छाशक्ति से बेहतर क्यों"),
        B.p("Willpower is unreliable — it's strong on good days and gone on tired, stressed or tempting ones. People who save successfully for years rarely have more willpower than everyone else; they've simply set up systems so that saving doesn't depend on feeling motivated. The secret is consistency, not perfection: saving a small amount every single month beats saving a large amount once and then stopping.",
            "इच्छाशक्ति भरोसेमंद नहीं — अच्छे दिनों में मज़बूत और थके, तनावग्रस्त या प्रलोभन वाले दिनों में ग़ायब। सालों सफलतापूर्वक बचाने वाले लोगों के पास बाक़ी से ज़्यादा इच्छाशक्ति शायद ही हो; उन्होंने बस ऐसी व्यवस्थाएँ बना ली हैं कि बचत प्रेरणा महसूस करने पर निर्भर न रहे। राज़ निरंतरता है, परिपूर्णता नहीं: हर महीने छोटी रकम बचाना, एक बार बड़ी रकम बचाकर रुक जाने से बेहतर है।"),

        B.h("8.2 The habit loop: cue → action → reward","8.2 आदत-चक्र: संकेत → क्रिया → इनाम"),
        B.idea("Every habit has three parts. A CUE triggers it, you do the ACTION, and a REWARD makes your brain want to repeat it. Build saving into this loop: Cue (income arrives) → Action (₹50 moves to savings) → Reward (you tick your progress tracker and feel the win). Repeat it enough times and saving stops feeling like effort.",
               "हर आदत के तीन भाग होते हैं। एक संकेत इसे शुरू करता है, आप क्रिया करते हैं, और इनाम मस्तिष्क को दोहराने को प्रेरित करता है। बचत को इस चक्र में बनाएँ: संकेत (आय आती है) → क्रिया (₹50 बचत में जाते हैं) → इनाम (आप अपना प्रगति-ट्रैकर टिक करते और जीत महसूस करते हैं)। काफ़ी बार दोहराने पर बचत मेहनत जैसी लगनी बंद हो जाती है।"),

        B.h("8.3 Four strategies that make it stick","8.3 चार रणनीतियाँ जो इसे टिकाती हैं"),
        B.p("Design your saving so the easy path is the right path. These four moves do most of the work:",
            "अपनी बचत ऐसे डिज़ाइन करें कि आसान रास्ता ही सही रास्ता हो। ये चार कदम ज़्यादातर काम कर देते हैं:"),
        B.ul([L("Make it automatic — an auto-transfer means you never have to decide","स्वचालित करें — ऑटो-ट्रांसफ़र यानी हर बार तय नहीं करना पड़ता"),
              L("Start small — an amount so tiny you can't fail, then grow it","छोटा शुरू करें — इतनी छोटी राशि कि असफल न हों, फिर बढ़ाएँ"),
              L("Track it visually — seeing the line rise keeps you motivated","दिखाकर ट्रैक करें — रेखा बढ़ते देखना उत्साह बनाए रखता है"),
              L("Celebrate milestones — reward yourself (cheaply!) at each target","पड़ाव मनाएँ — हर लक्ष्य पर ख़ुद को (सस्ते में!) इनाम दें")]),
        B.idea("Done for a few months, saving shifts from something you DO to something you ARE. 'I'm a saver' becomes part of your identity — and that quiet identity is what carries your finances steadily for the rest of your life.",
               "कुछ महीनों तक करने पर बचत 'जो आप करते हैं' से 'जो आप हैं' में बदल जाती है। 'मैं बचतकर्ता हूँ' आपकी पहचान का हिस्सा बन जाता है — और यही शांत पहचान आपके वित्त को जीवन भर स्थिर रखती है।")
      ],
      key:[L("Consistency matters more than perfection."),L("Use the habit loop: cue → action → reward."),L("Automate, start small, track and celebrate.")],
      quiz:[
        q(L("Saving success depends most on:"),["Perfection","Consistency","Luck","A huge income"],1,L("Small consistent saving wins.")),
        q(L("The habit loop is:"),["Spend → Borrow → Repeat","Cue → Action → Reward","Earn → Lose → Forget","Save → Spend → Save"],1,L("A cue triggers the action, then a reward.")),
        q(L("A good habit strategy is to:"),["Wait for a big amount","Start small and automate","Track nothing","Save only once a year"],1,L("Small automatic saves build the habit."))
      ],
      mini:{ prompt:L("Design your saving system: the cue (when), the amount, and how you'll reward/track each save.") }
    }
  ],
  overview:[
    q(L("Even on a low income, the best response is to:"),["Never save","Save small amounts consistently","Borrow more","Spend it all"],1,L("Consistency makes small savings grow."),["4.1"]),
    q(L("'Pay Yourself First' uses which order?"),["Income→Spend→Save","Income→Save→Spend","Spend→Save→Income","Borrow→Spend→Save"],1,L("Save the moment income arrives."),["4.2"]),
    q(L("A savings account's main trade-off is:"),["Unsafe but high return","Safe but lower return","No interest ever","Hidden fees only"],1,L("Safety in exchange for modest returns."),["4.3"]),
    q(L("₹1,000 at 5% simple interest for 2 years earns:"),["₹50","₹100","₹500","₹1,100"],1,L("1000×0.05×2 = ₹100."),["4.4"]),
    q(L("Compound interest beats simple interest because it:"),["Pays less","Earns interest on interest","Ignores time","Charges fees"],1,L("Interest-on-interest snowballs over time."),["4.5"]),
    q(L("A goal of ₹6,000 in 12 months needs ~₹500/month — this is:"),["Reverse planning a savings goal","A loan","Compound interest","A scam"],0,L("Breaking the goal into monthly targets."),["4.6"]),
    q(L("Buying a new phone is NOT a valid use of:"),["Spending money","An emergency fund","Income","A budget"],1,L("Emergency funds are for genuine emergencies."),["4.7"]),
    q(L("Lasting saving depends most on:"),["A perfect month","A consistent habit","Luck","Borrowing"],1,L("Habit and consistency sustain saving."),["4.8"])
  ],
  project: L("Your first financial safety net: a short-term goal, an emergency-fund target, a monthly saving amount, a savings-account strategy, a habit tracker, and obstacles + solutions.")
});

/* =======================================================================
   MODULE 5 — Banking Basics & Digital Safety  (visual ATM / UPI guides)
   ======================================================================= */
Curriculum.modules.push({
  id:"5",
  icon:"🏦",
  level:"Intermediate",
  title: L("Banking Basics & Digital Safety","बैंकिंग की बुनियाद और डिजिटल सुरक्षा"),
  tagline: L("Use banks, ATMs and UPI with confidence — and spot scams.","बैंक, ATM और UPI आत्मविश्वास से इस्तेमाल करें — और ठगी पहचानें।"),
  bigIdea: L("Banks help people store money, make payments, receive income and save. As banking goes digital, understanding security and fraud prevention is as important as banking itself.",
             "बैंक पैसा रखने, भुगतान करने, आय पाने और बचत में मदद करते हैं। जैसे-जैसे बैंकिंग डिजिटल होती है, सुरक्षा और धोखाधड़ी से बचाव समझना उतना ही ज़रूरी है।"),
  essentials:[
    L("What do banks do?"), L("How do digital payments work?"),
    L("How can people bank safely?"), L("What are the most common scams?")
  ],
  outcomes:[
    L("Explain the role of banks"), L("Distinguish savings and current accounts"),
    L("Understand ATM cards, debit cards and UPI"), L("Perform transactions safely"),
    L("Identify common fraud and scam techniques"), L("Apply cybersecurity best practices")
  ],
  learn:[
    L("What banks do and which account suits you"),
    L("Using ATMs and UPI safely, step by step"),
    L("Spotting phishing, smishing, vishing and QR scams"),
    L("Building safe digital-banking habits")
  ],
  lessons:[
    {
      id:"5.1", title:L("What Banks Do","बैंक क्या करते हैं"),
      objectives:[L("Explain the purpose of banks"),L("Identify services banks offer"),L("Understand why people use banks")],
      blocks:[
        B.p("Banks are at the centre of modern financial life — they're where your money lives, how you get paid, and how you pay for almost everything. Yet many people use a bank without ever understanding what it actually does for them, or how to use it fully. This module makes you a confident, safe user of banking; we start with the basics of what a bank is and why being 'banked' changes your financial life.",
            "बैंक आधुनिक वित्तीय जीवन के केंद्र में हैं — यहीं आपका पैसा रहता है, यहीं से आपको भुगतान मिलता है, और लगभग हर चीज़ इसी से चुकती है। फिर भी कई लोग बैंक इस्तेमाल करते हैं बिना यह समझे कि वह उनके लिए क्या करता है, या उसका पूरा उपयोग कैसे करें। यह मॉड्यूल आपको आत्मविश्वासी, सुरक्षित बैंकिंग उपयोगकर्ता बनाता है; हम शुरू करते हैं कि बैंक क्या है और 'बैंक से जुड़ना' आपकी वित्तीय ज़िंदगी कैसे बदलता है।"),

        B.h("1.1 What is a bank?","1.1 बैंक क्या है?"),
        B.def("A bank is a financial institution that accepts your deposits, keeps your money safe, moves payments for you, pays interest on savings, and provides services like loans. In short, it's a secure, regulated home for your money and a toolkit for managing it.",
              "बैंक एक वित्तीय संस्था है जो आपकी जमा स्वीकारती है, आपका पैसा सुरक्षित रखती है, आपके लिए भुगतान करती है, बचत पर ब्याज देती है, और ऋण जैसी सेवाएँ देती है। संक्षेप में, यह आपके पैसे का सुरक्षित, नियमित घर और उसे संभालने का उपकरण-संग्रह है।"),
        B.p("Crucially, a bank doesn't lock your notes away untouched — it keeps your money safe on record, lends some of it to others, and pays you a little interest for the use. This is normal and tightly regulated. In India, deposits up to ₹5 lakh per bank are insured by the DICGC, so even if a bank were to fail, your basic savings are protected.",
            "ज़रूरी बात: बैंक आपके नोट छूए बिना बंद नहीं रखता — यह आपका पैसा सुरक्षित रिकॉर्ड में रखता है, कुछ हिस्सा दूसरों को उधार देता है, और उपयोग के बदले थोड़ा ब्याज देता है। यह सामान्य और कड़ाई से नियंत्रित है। भारत में हर बैंक में ₹5 लाख तक जमा DICGC द्वारा बीमित है, इसलिए बैंक विफल भी हो तो आपकी बुनियादी बचत सुरक्षित रहती है।"),

        B.h("1.2 Why people use banks","1.2 लोग बैंक क्यों इस्तेमाल करते हैं"),
        B.p("A bank account quietly does five valuable jobs at once. Each one is a reason that being 'banked' beats keeping cash at home:",
            "एक बैंक खाता चुपचाप पाँच क़ीमती काम एक साथ करता है। हर एक वजह है कि 'बैंक से जुड़ना' घर में नक़दी रखने से बेहतर क्यों है:"),
        B.ul([L("Safe storage — protected from theft, fire and loss","सुरक्षित भंडारण — चोरी, आग और नुक़सान से बचा"),
              L("Receiving money — salaries, scholarships, business income, government benefits (DBT)","पैसा प्राप्त करना — वेतन, छात्रवृत्ति, व्यापार आय, सरकारी लाभ (DBT)"),
              L("Making payments — bills, online purchases, UPI transfers, all free or near-free","भुगतान करना — बिल, ऑनलाइन खरीद, UPI ट्रांसफ़र, सब मुफ़्त या लगभग मुफ़्त"),
              L("Growing savings — your balance earns interest while it sits","बचत बढ़ाना — रखे रहने पर बैलेंस ब्याज कमाता है"),
              L("Building a record — statements that help you qualify for fair loans later","रिकॉर्ड बनाना — स्टेटमेंट जो भविष्य में उचित ऋण दिलाते हैं")]),
        B.warn("Keeping all your money as cash at home faces four quiet enemies at once: theft, fire or loss, the constant temptation to dip into it, and inflation slowly eating its value — all while earning you absolutely nothing. A bank account removes every one of these.",
               "घर में सारा पैसा नक़दी रखना एक साथ चार चुपके दुश्मनों का सामना करता है: चोरी, आग या नुक़सान, बार-बार खर्च का लालच, और महँगाई का धीरे-धीरे मूल्य खाना — और इस सब में कुछ भी कमाए बिना। बैंक खाता इनमें से हर एक को हटा देता है।")
      ],
      key:[L("Banks store money safely and move payments."),L("They help you receive income, save and borrow."),L("Home cash is riskier and earns nothing.")],
      quiz:[
        q(L("A bank's core job is to:"),["Sell phones","Accept deposits and facilitate payments safely","Give free money","Print currency"],1,L("Banks safekeep money and move payments.")),
        q(L("A risk of keeping all money at home is:"),["It earns high interest","Theft, fire or loss","It's safer than a bank","Automatic saving"],1,L("Home cash can be lost and earns nothing.")),
        q(L("Which is NOT a typical bank service?"),["Deposits","Transfers","Loans","Selling groceries"],3,L("Banks don't sell groceries."))
      ],
      mini:{ prompt:L("List the banking services you or your family use (e.g., deposits, UPI, statements).") }
    },
    {
      id:"5.2", title:L("Savings vs Current Accounts","बचत बनाम चालू खाता"),
      objectives:[L("Understand savings accounts"),L("Understand current accounts"),L("Choose the right account")],
      blocks:[
        B.p("When you go to open an account, you'll be asked which type you want — and the two most common are savings and current accounts. They look similar but are built for completely different people and purposes. Choosing the right one (and avoiding accounts that quietly charge you fees) is a small decision that saves you money for years.",
            "खाता खोलने जाते समय आपसे पूछा जाएगा कौन सा प्रकार चाहिए — और दो सबसे आम हैं बचत और चालू खाता। ये एक जैसे दिखते हैं पर बिल्कुल अलग लोगों और उद्देश्यों के लिए बने हैं। सही चुनना (और ऐसे खातों से बचना जो चुपचाप शुल्क लेते हैं) एक छोटा निर्णय है जो आपको सालों पैसा बचाता है।"),

        B.h("2.1 Savings vs current accounts","2.1 बचत बनाम चालू खाता"),
        B.p("The simplest way to understand the difference is to ask: is this account for HOLDING money or for MOVING lots of it? A savings account is built to hold and grow your money. A current account is built for businesses that make many payments every day and don't need interest.",
            "अंतर समझने का सबसे सरल तरीक़ा है पूछना: यह खाता पैसा रखने के लिए है या बहुत सारा हिलाने के लिए? बचत खाता पैसा रखने और बढ़ाने के लिए बना है। चालू खाता उन व्यवसायों के लिए है जो रोज़ कई भुगतान करते हैं और जिन्हें ब्याज नहीं चाहिए।"),
        B.table([L("Savings account","बचत खाता"),L("Current account","चालू खाता")],[
          [L("Designed for saving and everyday use","बचत और रोज़मर्रा उपयोग के लिए"),L("Designed for frequent, high-volume transactions","बार-बार, ज़्यादा लेन-देन के लिए")],
          [L("Earns some interest on your balance","बैलेंस पर कुछ ब्याज देता है"),L("Usually earns little or no interest","आम तौर पर कम या कोई ब्याज नहीं")],
          [L("Suits students, workers, individuals","छात्रों, कर्मचारियों, व्यक्तियों के लिए"),L("Suits businesses, traders, shops","व्यवसायों, व्यापारियों, दुकानों के लिए")]
        ]),

        B.h("2.2 Which account should YOU open?","2.2 आपको कौन सा खाता खोलना चाहिए?"),
        B.p("For almost every student and first-time earner, the answer is a basic SAVINGS account. A current account would be the wrong choice — it pays no interest and is meant for high-volume business use. Better still, ask for a zero-balance basic savings account (the Jan Dhan / BSBDA type), so you're never penalised for keeping a low balance.",
            "लगभग हर छात्र और पहली बार कमाने वाले के लिए जवाब है एक बेसिक बचत खाता। चालू खाता ग़लत चुनाव होगा — यह ब्याज नहीं देता और ज़्यादा लेन-देन वाले व्यापार के लिए है। और बेहतर — ज़ीरो-बैलेंस बेसिक बचत खाता (जन धन/BSBDA प्रकार) माँगें, ताकि कम बैलेंस रखने पर कभी जुर्माना न लगे।"),
        B.warn("Before opening any account, ask the bank to list ALL its charges — minimum-balance penalties, debit-card annual fees, SMS-alert charges. These small 'silent fees' quietly drain low-balance accounts, and a zero-balance account avoids most of them.",
               "कोई भी खाता खोलने से पहले बैंक से उसके सभी शुल्कों की सूची माँगें — न्यूनतम-बैलेंस जुर्माना, कार्ड वार्षिक शुल्क, SMS शुल्क। ये छोटे 'चुपके शुल्क' कम-बैलेंस खातों को चुपचाप ख़ाली करते हैं, और ज़ीरो-बैलेंस खाता इनमें से ज़्यादातर से बचाता है।")
      ],
      key:[L("Savings accounts are for saving and earn interest."),L("Current accounts are for high-volume business transactions."),L("Most individuals need a savings account.")],
      quiz:[
        q(L("A savings account usually:"),["Earns some interest","Charges per transaction always","Is only for companies","Pays no one"],0,L("Savings accounts earn interest and suit individuals.")),
        q(L("A current account is best for:"),["A student saving pocket money","A business with many daily transactions","Earning maximum interest","Hiding money"],1,L("It's built for frequent transactions.")),
        q(L("Which account suits a first-time earner saving small amounts?"),["Current account","Savings account","Neither","A loan account"],1,L("A basic savings account fits everyday saving."))
      ],
      mini:{ prompt:L("Decide which account fits each: a tailoring business, a college student, a delivery rider saving for a bike. Explain why.") }
    },
    {
      id:"5.3", title:L("ATM & Debit Cards — Using Them Safely","ATM और डेबिट कार्ड — सुरक्षित उपयोग"),
      objectives:[L("Understand ATM and debit cards"),L("Withdraw cash safely"),L("Recognise card risks")],
      blocks:[
        B.p("Your card and its PIN are the keys to your money — and like any keys, they're useful only if you keep them safe. This lesson covers what ATM and debit cards actually do, the right way to use an ATM step by step, and the simple habits that stop fraudsters from emptying your account. A few small routines here protect you for life.",
            "आपका कार्ड और उसका PIN आपके पैसे की चाबियाँ हैं — और किसी भी चाबी की तरह, ये तभी उपयोगी हैं जब आप इन्हें सुरक्षित रखें। यह पाठ बताता है कि ATM और डेबिट कार्ड असल में क्या करते हैं, ATM का सही उपयोग कदम-दर-कदम, और वे सरल आदतें जो ठगों को आपका खाता ख़ाली करने से रोकती हैं।"),

        B.h("3.1 ATM cards and debit cards","3.1 ATM और डेबिट कार्ड"),
        B.p("An ATM card lets you withdraw cash and do basic banking at a machine. A debit card does the same but also lets you pay directly at shops and online. The most important thing to understand: both spend YOUR OWN money — whatever you pay comes straight out of your account balance. (That's the key difference from a credit card, which spends borrowed money you have to repay — you'll meet those in the debt module.)",
            "ATM कार्ड आपको मशीन पर नक़दी निकालने और बुनियादी बैंकिंग करने देता है। डेबिट कार्ड वही करता है पर दुकानों और ऑनलाइन सीधे भुगतान भी करने देता है। सबसे ज़रूरी बात समझें: दोनों आपका अपना पैसा खर्च करते हैं — जो भी चुकाते हैं वह सीधे आपके खाता बैलेंस से निकलता है। (यही क्रेडिट कार्ड से मुख्य फ़र्क़ है, जो उधार का पैसा खर्च करता है जिसे चुकाना पड़ता है।)"),

        B.h("3.2 Using an ATM safely, step by step","3.2 ATM का सुरक्षित उपयोग, कदम-दर-कदम"),
        B.p("Withdrawing cash is simple, but a few safety habits should become automatic every single time:",
            "नक़दी निकालना सरल है, पर कुछ सुरक्षा आदतें हर बार अपने-आप होनी चाहिए:"),
        B.steps([
          {icon:"💳", text:L("Insert your card the right way up","कार्ड सही तरफ़ से डालें")},
          {icon:"🌐", text:L("Choose your language","अपनी भाषा चुनें")},
          {icon:"🙈", text:L("Shield the keypad with your other hand and enter your PIN","दूसरे हाथ से कीपैड ढककर PIN डालें")},
          {icon:"💰", text:L("Select 'Withdrawal' and enter the amount","'निकासी' चुनें और राशि भरें")},
          {icon:"👀", text:L("Take your cash, card AND receipt — never leave any behind","नक़दी, कार्ड और रसीद लें — कुछ न छोड़ें")},
          {icon:"🚫", text:L("Never accept 'help' from a stranger at the machine","मशीन पर किसी अजनबी की 'मदद' न लें")}
        ]),

        B.h("3.3 The card mistakes that cost people money","3.3 कार्ड की वे ग़लतियाँ जो लोगों को पैसा देती हैं"),
        B.warn("Most card fraud comes from a handful of avoidable mistakes: sharing your PIN with ANYONE, writing the PIN on the card or in your phone, letting a 'helpful' stranger touch your card, and leaving receipts lying around. Your PIN is a secret that should live only in your head.",
               "ज़्यादातर कार्ड धोखाधड़ी कुछ टालने योग्य ग़लतियों से होती है: किसी को भी PIN बताना, PIN कार्ड पर या फ़ोन में लिखना, किसी 'मददगार' अजनबी को कार्ड छूने देना, और रसीदें इधर-उधर छोड़ना। आपका PIN एक राज़ है जो केवल आपके दिमाग़ में रहना चाहिए।"),
        B.idea("Set a sensible daily withdrawal and spending limit on your card in the bank's app. If your card is ever lost or misused, that limit caps how much can disappear before you block it.",
               "बैंक के ऐप में अपने कार्ड पर एक उचित दैनिक निकासी और खर्च सीमा लगाएँ। कार्ड कभी खो या दुरुपयोग हो, तो वह सीमा तय कर देती है कि ब्लॉक करने से पहले कितना ग़ायब हो सकता है।")
      ],
      key:[L("ATM/debit cards spend your own money."),L("Always shield the keypad and protect your PIN."),L("Never accept help from strangers at an ATM.")],
      quiz:[
        q(L("A debit card spends:"),["Borrowed money","Your own account balance","The bank's money","A friend's money"],1,L("Debit draws from your own balance.")),
        q(L("At an ATM you should always:"),["Let a stranger help","Shield the keypad when entering your PIN","Write your PIN on the card","Share your PIN for safety"],1,L("Hide your PIN from cameras and onlookers.")),
        q(L("A common card mistake is:"),["Taking your receipt","Shielding the keypad","Writing the PIN on the card","Checking surroundings"],2,L("Never write your PIN where it can be found."))
      ],
      mini:{ prompt:L("Write the safe-ATM steps in your own words to teach a family member who has never used an ATM.") }
    },
    {
      id:"5.4", title:L("UPI & Digital Payments","UPI और डिजिटल भुगतान"),
      objectives:[L("Understand UPI"),L("Explain how digital payments work"),L("Use UPI safely")],
      blocks:[
        B.p("UPI has transformed how India pays — a tea stall, an auto driver and an online shop can all be paid in seconds from your phone, for free. But the same speed and ease that make UPI brilliant also make it a favourite tool for scammers. This lesson teaches you to use UPI confidently AND to recognise the one trick that's behind the vast majority of UPI fraud.",
            "UPI ने भारत के भुगतान का तरीक़ा बदल दिया — चाय की दुकान, ऑटो वाला और ऑनलाइन दुकान, सबको आपके फ़ोन से सेकंडों में, मुफ़्त भुगतान हो सकता है। पर वही गति और आसानी जो UPI को शानदार बनाती है, उसे ठगों का पसंदीदा औज़ार भी बना देती है। यह पाठ आपको UPI आत्मविश्वास से इस्तेमाल करना और ज़्यादातर UPI ठगी के पीछे की एक चाल पहचानना सिखाता है।"),

        B.h("4.1 What is UPI?","4.1 UPI क्या है?"),
        B.def("UPI (Unified Payments Interface) is a system that lets you send money instantly from one bank account to another using just a phone — any time of day, usually for free.",
              "UPI (यूनिफ़ाइड पेमेंट्स इंटरफ़ेस) एक प्रणाली है जो आपको सिर्फ़ फ़ोन से एक बैंक खाते से दूसरे में तुरंत पैसा भेजने देती है — किसी भी समय, आम तौर पर मुफ़्त।"),
        B.p("It's fast, works 24/7, and needs no exact change — which is exactly why it spread so quickly to small vendors and first-time earners across India. Behind the scenes, your UPI app simply moves money between bank accounts; the QR codes and phone numbers are just convenient ways to point at the right account.",
            "यह तेज़ है, 24/7 चलता है, और सही खुल्ले की ज़रूरत नहीं — इसीलिए यह छोटे विक्रेताओं और पहली बार कमाने वालों तक इतनी तेज़ी से फैला। पर्दे के पीछे आपका UPI ऐप बस बैंक खातों के बीच पैसा हिलाता है; QR कोड और फ़ोन नंबर बस सही खाते की ओर इशारा करने के सुविधाजनक तरीक़े हैं।"),

        B.h("4.2 Paying safely with UPI, step by step","4.2 UPI से सुरक्षित भुगतान, कदम-दर-कदम"),
        B.steps([
          {icon:"📷", text:L("Open your UPI app and scan the merchant's QR code (or choose a contact)","UPI ऐप खोलें और दुकानदार का QR स्कैन करें (या संपर्क चुनें)")},
          {icon:"🔢", text:L("Read the receiver's name and the amount carefully","पाने वाले का नाम और राशि ध्यान से पढ़ें")},
          {icon:"🔐", text:L("Enter your UPI PIN — but ONLY to send money","अपना UPI PIN डालें — पर सिर्फ़ पैसा भेजने को")},
          {icon:"✅", text:L("Confirm, and check for the success message","पुष्टि करें, और सफलता संदेश जाँचें")}
        ]),

        B.h("4.3 The one rule that stops most UPI scams","4.3 एक नियम जो ज़्यादातर UPI ठगी रोकता है"),
        B.warn("Burn this into memory: you enter your UPI PIN ONLY to SEND money — never to receive it. Receiving money never, ever needs a PIN. So any message saying 'enter your PIN to get your prize / claim your refund / receive this payment' is ALWAYS a scam trying to make you pay them while you think you're being paid.",
               "इसे याद कर लें: UPI PIN सिर्फ़ पैसा भेजने को डालें — पाने को कभी नहीं। पैसा पाने को PIN की कभी ज़रूरत नहीं होती। इसलिए 'इनाम/रिफंड/पेमेंट पाने के लिए PIN डालें' कहने वाला कोई भी संदेश हमेशा ठगी है जो आपको भुगतान करने वाला बनाते हुए यह सोचने पर मजबूर करती है कि आपको भुगतान मिल रहा है।"),
        B.idea("The same logic applies to QR codes: you scan a QR to PAY someone. If a stranger asks you to scan their QR 'to receive money', they have it backwards on purpose — scanning would send YOUR money to them.",
               "यही तर्क QR कोड पर लागू है: आप किसी को भुगतान के लिए QR स्कैन करते हैं। अगर कोई अजनबी 'पैसा पाने के लिए' अपना QR स्कैन करने को कहे, तो वह जानबूझकर उल्टा कह रहा है — स्कैन करने पर आपका पैसा उसे चला जाएगा।"),
        B.p("Other UPI habits to avoid: scanning unknown QR codes, accepting suspicious 'collect money' requests, and sharing payment screenshots that show sensitive details.",
            "टालने योग्य अन्य UPI आदतें: अनजान QR कोड स्कैन करना, संदिग्ध 'पैसा कलेक्ट' अनुरोध स्वीकारना, और संवेदनशील विवरण दिखाते भुगतान स्क्रीनशॉट साझा करना।")
      ],
      key:[L("UPI moves money instantly between accounts."),L("A PIN is ONLY for sending — never to receive."),L("Check the name and amount before you confirm.")],
      quiz:[
        q(L("You need your UPI PIN to:"),["Receive money","Send money","See your balance only","Read an SMS"],1,L("PIN authorises sending — never receiving.")),
        q(L("\"Enter your PIN to receive your refund\" is:"),["Normal","A scam","A bank rule","Required by UPI"],1,L("Receiving never needs a PIN — it's a scam.")),
        q(L("Before confirming a UPI payment you should check:"),["The weather","The receiver's name and the amount","Your friend's opinion","The phone colour"],1,L("Verify name and amount to avoid mistakes/fraud.")),
        q(L("A risky UPI habit is:"),["Checking the amount","Scanning unknown QR codes","Using your own app","Confirming the name"],1,L("Unknown QR codes can be scams."))
      ],
      mini:{ prompt:L("Write the one rule about UPI PINs that you will never forget, and why it protects you.") }
    },
    {
      id:"5.5", title:L("Online & Mobile Banking","ऑनलाइन और मोबाइल बैंकिंग"),
      objectives:[L("Understand online banking"),L("Use basic functions"),L("Apply security best practices")],
      blocks:[
        B.p("Online and mobile banking put a full bank branch in your pocket — you can check balances, move money, pay bills and download statements without ever standing in a queue. That convenience is wonderful, but it also means your phone is now a door to your money. This lesson shows you how to use online banking and, just as importantly, how to lock that door in about fifteen minutes.",
            "ऑनलाइन और मोबाइल बैंकिंग पूरी बैंक शाखा आपकी जेब में रख देती है — आप क़तार में खड़े हुए बिना बैलेंस देख सकते, पैसा हिला सकते, बिल चुका सकते और स्टेटमेंट ले सकते हैं। यह सुविधा शानदार है, पर इसका मतलब है कि आपका फ़ोन अब आपके पैसे का दरवाज़ा है। यह पाठ बताता है कि ऑनलाइन बैंकिंग कैसे इस्तेमाल करें और, उतना ही ज़रूरी, उस दरवाज़े को लगभग पंद्रह मिनट में कैसे बंद करें।"),

        B.h("5.1 What online banking lets you do","5.1 ऑनलाइन बैंकिंग से आप क्या कर सकते हैं"),
        B.p("Through your bank's official app or website you can do almost everything a branch offers: check your balance, transfer money (UPI, NEFT, IMPS), pay bills and recharges, view and download statements, and set up automatic transfers to savings. Used well, it's the control panel for your whole financial life.",
            "अपने बैंक के आधिकारिक ऐप या वेबसाइट से आप लगभग वह सब कर सकते हैं जो शाखा देती है: बैलेंस देखना, पैसा भेजना (UPI, NEFT, IMPS), बिल और रिचार्ज चुकाना, स्टेटमेंट देखना-डाउनलोड करना, और बचत में ऑटो-ट्रांसफ़र लगाना। अच्छे से इस्तेमाल हो तो यह आपकी पूरी वित्तीय ज़िंदगी का कंट्रोल पैनल है।"),

        B.h("5.2 Locking it down: risks and the fixes","5.2 इसे सुरक्षित करना: जोखिम और उपाय"),
        B.p("Every convenience has a matching risk, and each risk has a simple, one-time fix. Set these up once and you've protected yourself for years:",
            "हर सुविधा का एक मेल खाता जोखिम है, और हर जोखिम का एक सरल, एक-बार का उपाय। इन्हें एक बार लगा लें और आपने ख़ुद को सालों के लिए सुरक्षित कर लिया:"),
        B.table([L("Risk","जोखिम"),L("Your defence","आपका बचाव")],[
          [L("Phishing — fake links pretending to be your bank","फ़िशिंग — बैंक का भेस बनाते नक़ली लिंक"),L("Only ever open the official app, or type the address yourself — never a link someone sent","सिर्फ़ आधिकारिक ऐप, या ख़ुद पता टाइप करें — भेजा लिंक कभी नहीं")],
          [L("Weak or reused passwords","कमज़ोर या दोहराए पासवर्ड"),L("Use a long, unique password for banking, different from everything else","बैंकिंग के लिए लंबा, अनूठा पासवर्ड, बाक़ी सबसे अलग")],
          [L("Someone stealing your password","कोई आपका पासवर्ड चुराए"),L("Turn on two-factor authentication / OTP login","दो-कारक प्रमाणीकरण/OTP लॉगिन चालू करें")],
          [L("Snooping on public Wi-Fi","सार्वजनिक Wi-Fi पर ताक-झाँक"),L("Never bank on public/free Wi-Fi; use mobile data","सार्वजनिक/मुफ़्त Wi-Fi पर बैंकिंग न करें; मोबाइल डेटा")]
        ]),
        B.idea("Two-factor authentication (a one-time code sent to your phone, on top of your password) is the single most powerful setting here — it means that even if a fraudster steals your password, they still can't get into your account without your phone.",
               "दो-कारक प्रमाणीकरण (पासवर्ड के ऊपर आपके फ़ोन पर भेजा एक-बार का कोड) यहाँ सबसे ताक़तवर सेटिंग है — इसका मतलब है कि ठग आपका पासवर्ड चुरा भी ले, तो आपके फ़ोन के बिना खाते में नहीं घुस सकता।")
      ],
      key:[L("Online banking is convenient but needs care."),L("Use strong, unique passwords and two-factor auth."),L("Avoid banking over public Wi-Fi and suspicious links.")],
      quiz:[
        q(L("A strong password is:"),["'1234'","Long and unique","Your name","'password'"],1,L("Length and uniqueness make passwords strong.")),
        q(L("Two-factor authentication adds:"),["More ads","A second layer of security","A higher balance","Slower internet"],1,L("It protects you even if a password leaks.")),
        q(L("For banking, you should avoid:"),["The official app","Two-factor auth","Public Wi-Fi","Strong passwords"],2,L("Public Wi-Fi can be snooped."))
      ],
      mini:{ prompt:L("Rate your current passwords. Write one stronger password rule you'll start using today.") }
    },
    {
      id:"5.6", title:L("Understanding Digital Fraud","डिजिटल धोखाधड़ी को समझना"),
      objectives:[L("Identify common scams"),L("Understand how fraudsters manipulate people"),L("Recognise warning signs")],
      blocks:[
        B.p("As money has moved onto phones, so have the thieves. Digital fraud is now one of the biggest financial dangers for ordinary people in India, and fraudsters are clever, patient and convincing. But here's the empowering truth: almost every scam follows the same handful of patterns. Once you can recognise the patterns, you can spot a scam coming a mile away — even one you've never seen before.",
            "जैसे-जैसे पैसा फ़ोन पर आया, वैसे ही चोर भी। डिजिटल धोखाधड़ी अब भारत में आम लोगों के लिए सबसे बड़े वित्तीय ख़तरों में से एक है, और ठग चतुर, धैर्यवान और विश्वसनीय होते हैं। पर सशक्त करने वाला सच यह है: लगभग हर ठगी कुछ ही पैटर्न पर चलती है। पैटर्न पहचानते ही आप दूर से ठगी आते देख सकते हैं — वह भी जो कभी न देखी हो।"),

        B.h("6.1 What is financial fraud?","6.1 वित्तीय धोखाधड़ी क्या है?"),
        B.def("Financial fraud is any scheme designed to deceive you into handing over your money or your personal information — like your OTP, PIN, password or card details.",
              "वित्तीय धोखाधड़ी कोई भी ऐसी चाल है जो आपको धोखे से अपना पैसा या निजी जानकारी — जैसे OTP, PIN, पासवर्ड या कार्ड विवरण — सौंपने पर मजबूर करती है।"),
        B.p("Notice that fraudsters are usually after two things: your money directly, OR the secret information that lets them take your money. That's why protecting your secrets (covered next lesson) is just as important as guarding your cash.",
            "ध्यान दें कि ठग आम तौर पर दो चीज़ें चाहते हैं: सीधे आपका पैसा, या वह गुप्त जानकारी जिससे वे आपका पैसा ले सकें। इसीलिए अपने राज़ बचाना (अगले पाठ में) नक़दी की रक्षा जितना ही ज़रूरी है।"),

        B.h("6.2 The common scam types","6.2 आम ठगी के प्रकार"),
        B.p("Fraud arrives through every channel you use. Knowing the names and methods helps you recognise an attempt for what it is:",
            "धोखाधड़ी हर माध्यम से आती है जो आप इस्तेमाल करते हैं। नाम और तरीक़े जानना आपको किसी कोशिश को पहचानने में मदद करता है:"),
        B.table([L("Scam","ठगी"),L("How it reaches you","आप तक कैसे पहुँचती है")],[
          [L("Phishing","फ़िशिंग"),L("Fake emails or websites pretending to be a real bank/company","असली बैंक/कंपनी का भेस बनाते नक़ली ईमेल/वेबसाइट")],
          [L("Smishing","स्मिशिंग"),L("Fraud through SMS text messages","SMS संदेशों से धोखाधड़ी")],
          [L("Vishing","विशिंग"),L("Fraud through phone calls (fake 'bank officer')","फ़ोन कॉल से धोखाधड़ी (नक़ली 'बैंक अधिकारी')")],
          [L("QR code scams","QR कोड ठगी"),L("Tricking you into scanning a code that sends YOUR money","ऐसा कोड स्कैन कराना जो आपका पैसा भेज दे")],
          [L("Fake customer support","नक़ली कस्टमर सपोर्ट"),L("A fake helpline number that 'helps' you straight into a loss","नक़ली हेल्पलाइन जो 'मदद' के बहाने नुक़सान कराती है")],
          [L("Prize / lottery scams","इनाम/लॉटरी ठगी"),L("'You've won!' — but you must pay a fee or share details","'आप जीते!' — पर फ़ीस दें या विवरण साझा करें")]
        ]),

        B.h("6.3 Why scams work — and the universal warning signs","6.3 ठगी क्यों चलती है — और सार्वभौमिक चेतावनी संकेत"),
        B.p("Scams don't really attack your bank account — they attack your emotions. Fraudsters deliberately trigger fear ('your account is blocked!'), greed ('you've won ₹50,000!'), urgency ('act in 10 minutes!') or trust ('I'm calling from your bank'), because a flood of emotion switches off careful thinking. Whenever a message makes your heart race, treat that feeling itself as the warning sign.",
            "ठगी असल में आपके बैंक खाते पर हमला नहीं करती — वह आपकी भावनाओं पर हमला करती है। ठग जानबूझकर डर ('आपका खाता बंद!'), लालच ('आपने ₹50,000 जीते!'), जल्दबाज़ी ('10 मिनट में करें!') या भरोसा ('मैं आपके बैंक से बोल रहा हूँ') जगाते हैं, क्योंकि भावनाओं की बाढ़ सावधान सोच बंद कर देती है। जब भी कोई संदेश दिल धड़काए, उस भावना को ही चेतावनी संकेत मानें।"),
        B.warn("The clearest red flags, in any scam: someone demands urgent action, asks for your OTP/PIN/password, sends a suspicious link, or offers an unexpected prize. Remember — a genuine bank or company will NEVER ask for your OTP or PIN. Test any suspicious message with the Scam-Spotter checklist in Tools.",
               "किसी भी ठगी के सबसे साफ़ खतरे: कोई तुरंत कार्रवाई की माँग करे, आपका OTP/PIN/पासवर्ड माँगे, संदिग्ध लिंक भेजे, या अप्रत्याशित इनाम दे। याद रखें — असली बैंक या कंपनी कभी आपका OTP या PIN नहीं माँगती। किसी भी संदिग्ध संदेश को Tools के Scam-Spotter से जाँचें।")
      ],
      key:[L("Fraud tricks you out of money or information."),L("Know the family: phishing, smishing, vishing, QR, fake support, prizes."),L("Red flags: urgency, OTP/password requests, links, surprise prizes.")],
      quiz:[
        q(L("Fraud by SMS is called:"),["Phishing","Smishing","Vishing","Fishing"],1,L("'Smishing' = SMS phishing.")),
        q(L("A classic scam warning sign is:"),["No urgency","A request for your OTP/password","Clear official contact","Patience"],1,L("Genuine staff never ask for your OTP/PIN.")),
        q(L("Scammers most often exploit:"),["Calm reflection","Fear and urgency","Slow decisions","Careful checking"],1,L("Urgency stops you thinking clearly.")),
        q(L("A phone-call scam is called:"),["Smishing","Vishing","Phishing","Bunching"],1,L("'Vishing' = voice phishing."))
      ],
      mini:{ prompt:L("Describe one suspicious message you (or someone you know) received. List the warning signs in it.") }
    },
    {
      id:"5.7", title:L("Protecting Yourself Online","ऑनलाइन खुद को बचाना"),
      objectives:[L("Develop digital safety habits"),L("Respond to suspicious activity"),L("Protect financial information")],
      blocks:[
        B.p("Knowing how scams work is half the battle; this lesson is the other half — the concrete habits that keep your money safe day to day. The single most important rule is so simple it fits in one line, and if you take nothing else from this entire module, take this: protect your secrets, read your alerts, and know exactly what to do in the first hour if something goes wrong.",
            "ठगी कैसे काम करती है यह जानना आधी लड़ाई है; यह पाठ दूसरा आधा है — वे ठोस आदतें जो आपके पैसे को रोज़ सुरक्षित रखती हैं। सबसे ज़रूरी नियम इतना सरल है कि एक पंक्ति में आ जाता है, और अगर इस पूरे मॉड्यूल से कुछ और न लें तो यह लें: अपने राज़ बचाएँ, अपने अलर्ट पढ़ें, और जानें कि कुछ ग़लत हो तो पहले घंटे में ठीक क्या करना है।"),

        B.h("7.1 The secrets you must NEVER share","7.1 वे राज़ जो आपको कभी साझा नहीं करने"),
        B.p("There is a short list of secrets that, in the wrong hands, let someone take your money. No genuine bank, company or government office will ever ask you for them — so anyone who does is a fraudster, full stop. Never share, type into a link, or read out loud:",
            "कुछ राज़ों की एक छोटी सूची है जो ग़लत हाथों में किसी को आपका पैसा लेने देती है। कोई असली बैंक, कंपनी या सरकारी कार्यालय इन्हें कभी नहीं माँगेगा — इसलिए जो माँगे वह ठग है, बस। कभी साझा न करें, लिंक में न डालें, न ज़ोर से बोलें:"),
        B.ul([L("OTPs (one-time passwords)","OTP (एक-बार के पासवर्ड)"),
              L("Passwords","पासवर्ड"),
              L("PINs (card or UPI)","PIN (कार्ड या UPI)"),
              L("CVV (the 3 digits on the back of your card)","CVV (कार्ड के पीछे के 3 अंक)"),
              L("Answers to your security questions","सुरक्षा प्रश्नों के उत्तर")]),

        B.h("7.2 Reading an SMS alert safely","7.2 SMS अलर्ट सुरक्षित रूप से पढ़ना"),
        B.p("Banks send genuine SMS alerts, but scammers send fakes that look almost identical. Train yourself to read every money message like a detective, in four quick checks:",
            "बैंक असली SMS अलर्ट भेजते हैं, पर ठग लगभग एक जैसे नक़ली भेजते हैं। हर पैसे-संदेश को जासूस की तरह पढ़ना सीखें, चार त्वरित जाँचों में:"),
        B.steps([
          {icon:"🏦", text:L("Check the sender — is it your bank's official sender ID, not a personal mobile number?","प्रेषक जाँचें — क्या यह बैंक की आधिकारिक सेंडर ID है, निजी मोबाइल नंबर नहीं?")},
          {icon:"💸", text:L("Read whether money was DEBITED (left your account) or CREDITED (came in)","पढ़ें कि पैसा DEBIT हुआ (खाते से गया) या CREDIT (आया)")},
          {icon:"🔗", text:L("Never tap links inside alerts that ask you to 'verify' or 'unblock'","'सत्यापित' या 'अनब्लॉक' कहते अलर्ट के लिंक कभी न दबाएँ")},
          {icon:"📞", text:L("If unsure, call the number on the BACK OF YOUR CARD — never a number from the SMS","संदेह हो तो कार्ड के पीछे का नंबर कॉल करें — SMS का नंबर कभी नहीं")}
        ]),

        B.h("7.3 The 'first hour' plan if you suspect fraud","7.3 ठगी का शक हो तो 'पहला घंटा' योजना"),
        B.p("If money is taken or you fear you've been tricked, speed is everything — fast action can freeze or even reverse a fraudulent transfer. Do these four things immediately:",
            "अगर पैसा निकल जाए या लगे कि धोखा हुआ, तो गति ही सब कुछ है — तेज़ कार्रवाई धोखे का ट्रांसफ़र रोक या पलट भी सकती है। ये चार काम तुरंत करें:"),
        B.ol([L("Stop — don't take any more action the scammer is pushing","रुकें — ठग जो करा रहा है वह और न करें"),
              L("Call your bank immediately to block the card/account and report it","बैंक को तुरंत कॉल कर कार्ड/खाता ब्लॉक कराएँ और रिपोर्ट करें"),
              L("Report to the national cyber-crime helpline 1930 (or cybercrime.gov.in)","राष्ट्रीय साइबर-क्राइम हेल्पलाइन 1930 (या cybercrime.gov.in) पर रिपोर्ट करें"),
              L("Change your passwords and UPI PIN, then watch your account closely","अपने पासवर्ड और UPI PIN बदलें, फिर खाता ध्यान से देखें")]),
        B.idea("Save the number 1930 in your phone right now, before you ever need it. In a moment of panic, one less thing to search for can save your money.",
               "नंबर 1930 अभी अपने फ़ोन में सेव करें, ज़रूरत पड़ने से पहले। घबराहट के पल में एक कम चीज़ ढूँढना आपका पैसा बचा सकता है।")
      ],
      key:[L("Never share OTP, PIN, password, CVV or security answers."),L("Read SMS alerts carefully; don't tap links inside them."),L("If defrauded: stop, call the bank, change passwords, monitor.")],
      quiz:[
        q(L("Which should you NEVER share?"),["Your name","Your OTP/PIN","Your favourite colour","Your city"],1,L("OTP/PIN unlock your money — keep them secret.")),
        q(L("A bank SMS asks you to tap a link to 'unblock' your account. You should:"),["Tap it fast","Ignore the link and call the number on your card","Share your PIN","Forward it to friends"],1,L("Links in alerts are a common scam — verify independently.")),
        q(L("First step if you suspect fraud:"),["Wait a week","Stop and contact your bank immediately","Share more details","Ignore it"],1,L("Acting fast can stop or reverse damage."))
      ],
      mini:{ prompt:L("Create your personal Digital Safety Checklist — at least 5 rules you'll always follow.") }
    },
    {
      id:"5.8", title:L("Becoming a Fraud Detective","धोखाधड़ी जासूस बनें"),
      objectives:[L("Apply scam knowledge to realistic cases"),L("Explain why a message is suspicious"),L("Recommend the right action")],
      blocks:[
        B.p("Now let's put your scam knowledge to work the way it matters most — on real messages, in the moment. The goal of this lesson is to turn the warning signs you've learned into a fast, automatic 'detective' habit, so that when a clever scam lands in your inbox, you dismantle it in seconds instead of falling for it.",
            "अब आपकी ठगी-समझ को वहाँ काम पर लगाते हैं जहाँ सबसे ज़्यादा मायने रखती है — असली संदेशों पर, उसी पल। इस पाठ का लक्ष्य है आपके सीखे चेतावनी संकेतों को एक तेज़, स्वचालित 'जासूस' आदत में बदलना, ताकि जब कोई चतुर ठगी आपके इनबॉक्स में आए, तो आप उसमें फँसने के बजाय सेकंडों में उसे तोड़ दें।"),

        B.h("8.1 Case study: the 'account blocked' message","8.1 केस स्टडी: 'खाता बंद' संदेश"),
        B.caseb("You receive this SMS: \"URGENT: Your bank account has been BLOCKED. Click http://bit.ly/xy7z and enter your details to reactivate within 2 hours, or it will be permanently closed.\"",
                "आपको यह SMS मिलता है: \"ज़रूरी: आपका बैंक खाता बंद कर दिया गया है। 2 घंटे में फिर चालू करने को http://bit.ly/xy7z पर क्लिक कर विवरण भरें, वरना यह स्थायी रूप से बंद हो जाएगा।\""),
        B.p("Let's dismantle it. The red flags are everywhere: manufactured urgency ('2 hours', 'permanently closed') to stop you thinking; a shortened, odd-looking link instead of your bank's real website; and a request to 'enter your details'. The correct response is to NOT click anything, and instead contact your bank through an official channel you find yourself. If you had clicked and entered your details, the fraudster would have your login — and could empty your account within minutes.",
            "इसे तोड़ते हैं। खतरे हर जगह हैं: सोचने से रोकने को बनावटी जल्दबाज़ी ('2 घंटे', 'स्थायी रूप से बंद'); बैंक की असली वेबसाइट के बजाय छोटा, अजीब दिखता लिंक; और 'विवरण भरें' की माँग। सही प्रतिक्रिया है — कुछ भी क्लिक न करें, और बजाय इसके ख़ुद खोजे आधिकारिक माध्यम से बैंक से संपर्क करें। अगर आप क्लिक कर विवरण भरते, तो ठग के पास आपका लॉगिन होता — और वह मिनटों में खाता ख़ाली कर सकता।"),

        B.h("8.2 The four detective questions","8.2 चार जासूस सवाल"),
        B.p("For any message about money, run these four questions. If even one answer is troubling, stop and verify independently — it costs you nothing to be careful, and everything to be careless:",
            "किसी भी पैसे-संदेश के लिए ये चार सवाल चलाएँ। अगर एक भी जवाब परेशान करे, तो रुकें और स्वतंत्र रूप से जाँचें — सावधान रहने में कुछ नहीं जाता, लापरवाही में सब कुछ:"),
        B.ol([L("WHO really sent this — an official sender ID, or a random number?","किसने वास्तव में भेजा — आधिकारिक सेंडर ID, या कोई रैंडम नंबर?"),
              L("Is it deliberately creating URGENCY or FEAR?","क्या यह जानबूझकर जल्दबाज़ी या डर पैदा कर रहा है?"),
              L("Is it asking for an OTP/PIN/password, or a payment/fee?","क्या यह OTP/PIN/पासवर्ड, या भुगतान/फ़ीस माँग रहा है?"),
              L("Does the link or number look genuinely official?","क्या लिंक या नंबर सचमुच आधिकारिक दिखता है?")]),
        B.idea("A genuine bank never minds you hanging up and calling back on the official number — in fact they'd encourage it. Scammers, on the other hand, hate it, because verifying independently is exactly what breaks their script.",
               "असली बैंक को कभी बुरा नहीं लगता कि आप फ़ोन रखकर आधिकारिक नंबर पर वापस कॉल करें — बल्कि वे प्रोत्साहित करेंगे। दूसरी ओर ठग इससे नफ़रत करते हैं, क्योंकि स्वतंत्र जाँच ही उनकी स्क्रिप्ट तोड़ती है।")
      ],
      key:[L("Scam messages use urgency, odd links and info requests."),L("Verify through official channels, never the message itself."),L("Four detective questions expose most scams.")],
      quiz:[
        q(L("\"Click in 2 hours or your account is blocked\" is suspicious mainly because of:"),["Politeness","Manufactured urgency","Good grammar","A long deadline"],1,L("Urgency pressures you into mistakes.")),
        q(L("The safest response to a scary bank SMS is:"),["Click the link","Contact the bank via official channels","Reply with your PIN","Forward it widely"],1,L("Verify independently, never via the message.")),
        q(L("A genuine bank will NEVER ask you to:"),["Visit a branch","Share your full PIN/OTP","Use the official app","Call the helpline"],1,L("Real banks never ask for your PIN/OTP."))
      ],
      mini:{ prompt:L("Write a fake scam message, then annotate every warning sign in it as if teaching a friend.") }
    },
    {
      id:"5.9", title:L("Choosing Banking Services Wisely","समझदारी से बैंकिंग सेवाएँ चुनना"),
      objectives:[L("Compare banking options"),L("Evaluate features and fees"),L("Build healthy banking habits")],
      blocks:[
        B.p("Banking well isn't a single decision you make once — it's choosing the right services for your life and then keeping a few good habits going. This final lesson of the module pulls everything together: how to pick a bank and account that actually serve you, and the simple routines that keep your money safe, growing and under your control for the long run.",
            "अच्छी बैंकिंग एक बार का निर्णय नहीं — यह अपनी ज़िंदगी के लिए सही सेवाएँ चुनना और फिर कुछ अच्छी आदतें बनाए रखना है। मॉड्यूल का यह आख़िरी पाठ सब कुछ जोड़ता है: ऐसा बैंक और खाता कैसे चुनें जो सचमुच आपके काम आए, और वे सरल दिनचर्याएँ जो आपके पैसे को लंबे समय तक सुरक्षित, बढ़ता और नियंत्रण में रखती हैं।"),

        B.h("9.1 How to choose a bank and account","9.1 बैंक और खाता कैसे चुनें"),
        B.p("Ignore the flashy advertisements and compare the things that actually affect your money and convenience. For a student or first-time earner, the right choice is usually a low-fee account with a reliable, free app — not the bank with the biggest building or the catchiest jingle. Weigh these factors:",
            "चमकीले विज्ञापन अनदेखा करें और वे चीज़ें तुलना करें जो सचमुच आपके पैसे और सुविधा पर असर डालती हैं। छात्र या पहली बार कमाने वाले के लिए सही चुनाव आम तौर पर कम-शुल्क वाला खाता और भरोसेमंद, मुफ़्त ऐप है — सबसे बड़ी इमारत या सबसे आकर्षक जिंगल वाला बैंक नहीं। इन कारकों को तौलें:"),
        B.ul([L("Accessibility — are branches and ATMs nearby when you need them?","सुलभता — ज़रूरत पर शाखाएँ और ATM पास हैं?"),
              L("Digital features — a smooth, reliable app with UPI","डिजिटल सुविधाएँ — UPI वाला सहज, भरोसेमंद ऐप"),
              L("Fees — minimum-balance penalties, card and SMS charges (prefer zero-balance)","शुल्क — न्यूनतम-बैलेंस जुर्माना, कार्ड व SMS शुल्क (ज़ीरो-बैलेंस बेहतर)"),
              L("Customer support — can you reach a real person if something goes wrong?","कस्टमर सपोर्ट — कुछ ग़लत हो तो असली व्यक्ति तक पहुँच?"),
              L("Security — good fraud protection and easy ways to block a card","सुरक्षा — अच्छी धोखाधड़ी-सुरक्षा और कार्ड ब्लॉक करने के आसान तरीक़े")]),

        B.h("9.2 Healthy banking habits for life","9.2 जीवन भर की स्वस्थ बैंकिंग आदतें"),
        B.p("A good account only helps if you use it well. Four simple habits, kept up over time, will catch problems early, protect you from fraud, and quietly build your wealth:",
            "अच्छा खाता तभी मदद करता है जब आप उसे अच्छे से इस्तेमाल करें। चार सरल आदतें, समय के साथ बनाए रखी जाएँ, तो समस्याएँ जल्दी पकड़ेंगी, धोखाधड़ी से बचाएँगी, और चुपचाप आपकी संपत्ति बनाएँगी:"),
        B.ul([L("Monitor your account regularly — turn on instant alerts","अपना खाता नियमित देखें — तुरंत अलर्ट चालू करें"),
              L("Review your statement each month — catch errors, fraud and your own leaks early","हर महीने स्टेटमेंट देखें — ग़लती, धोखाधड़ी और अपने रिसाव जल्दी पकड़ें"),
              L("Save consistently — keep that auto-transfer running","नियमित बचाएँ — वह ऑटो-ट्रांसफ़र चलता रखें"),
              L("Stay alert for scams — apply the detective habits from this module","ठगी के प्रति सतर्क रहें — इस मॉड्यूल की जासूस आदतें लगाएँ")]),
        B.idea("Reading your monthly statement, line by line, is one of the most underrated money habits there is. It's how you spot an unfamiliar charge, an early sign of fraud, or a forgotten subscription — while the problem is still small.",
               "हर महीने अपना स्टेटमेंट पंक्ति-दर-पंक्ति पढ़ना सबसे कम-आँकी पैसे-आदतों में से एक है। यही तरीक़ा है जिससे आप कोई अनजान शुल्क, धोखाधड़ी का शुरुआती संकेत, या भूला सब्सक्रिप्शन पकड़ते हैं — जब समस्या अभी छोटी हो।")
      ],
      key:[L("Compare accessibility, fees, features and security."),L("Match the service to your real needs."),L("Healthy habits: monitor, review, save, stay alert.")],
      quiz:[
        q(L("When choosing a bank account, a key factor is:"),["The logo colour","Fees and minimum balance","The ad jingle","Branch paint"],1,L("Fees and balance rules affect you directly.")),
        q(L("A healthy banking habit is:"),["Never checking statements","Reviewing statements regularly","Sharing your PIN","Ignoring alerts"],1,L("Regular review catches errors and fraud early.")),
        q(L("Good digital features include:"),["No app at all","A reliable app with UPI","Hidden fees","No support"],1,L("A solid app and UPI make banking easier."))
      ],
      mini:{ prompt:L("List three things you'd check before opening your first bank account, and why each matters.") }
    }
  ],
  overview:[
    q(L("Banks primarily provide:"),["Free money","Safe storage and payments","Groceries","Phone repairs"],1,L("Safekeeping and moving money are core."),["5.1"]),
    q(L("A student saving pocket money should open a:"),["Current account","Savings account","Business loan","Demat only"],1,L("Savings accounts suit individuals."),["5.2"]),
    q(L("At an ATM, the safest habit is to:"),["Accept stranger help","Shield the keypad","Write the PIN down","Leave the receipt"],1,L("Protect your PIN from view."),["5.3"]),
    q(L("You need a UPI PIN to:"),["Receive money","Send money","Read SMS","See balance only"],1,L("PIN authorises sending — never receiving."),["5.4"]),
    q(L("To secure online banking you should use:"),["A weak password","Two-factor authentication","Public Wi-Fi","Shared logins"],1,L("2FA protects against leaked passwords."),["5.5"]),
    q(L("Fraud via SMS is called:"),["Vishing","Smishing","Phishing","Pharming"],1,L("Smishing is SMS-based fraud."),["5.6"]),
    q(L("You should NEVER share your:"),["First name","OTP/PIN/CVV","City","School name"],1,L("These secrets unlock your money."),["5.7","5.8"]),
    q(L("A key factor when choosing a bank is:"),["Fees & accessibility","Logo colour","Ad music","Building height"],0,L("Practical factors like fees and access matter most."),["5.9"])
  ],
  project: L("Banking & security project: compare savings vs current accounts, create a safe digital-payment guide, identify fraud risks in scenarios, and build a personal banking-security checklist.")
});

/* =======================================================================
   MODULE 6 — Debt, Borrowing & Credit  (uses the Debt-Cost visualiser)
   ======================================================================= */
Curriculum.modules.push({
  id:"6",
  icon:"🧾",
  level:"Advanced",
  title: L("Debt, Borrowing & Credit","कर्ज़, उधार और क्रेडिट"),
  tagline: L("Borrowing is a tool — learn to use it without getting trapped.","उधार एक साधन है — फँसे बिना इसे इस्तेमाल करना सीखें।"),
  bigIdea: L("Borrowing can be useful when used responsibly, but it can create serious problems when misunderstood. Understanding loans, interest, credit and repayment helps you avoid debt traps.",
             "ज़िम्मेदारी से इस्तेमाल हो तो उधार उपयोगी है, पर ग़लत समझ पर गंभीर समस्या बन जाता है। ऋण, ब्याज, क्रेडिट और चुकौती समझना कर्ज़-जाल से बचाता है।"),
  essentials:[
    L("Why do people borrow?"), L("What makes borrowing helpful or harmful?"),
    L("How do loans, interest and EMIs work?"), L("How can people avoid debt traps?")
  ],
  outcomes:[
    L("Explain how borrowing and debt work"), L("Distinguish productive vs harmful borrowing"),
    L("Calculate basic borrowing costs"), L("Understand EMIs and repayment"),
    L("Explain how credit scores are built"), L("Recognise debt-trap warning signs")
  ],
  learn:[
    L("Good vs bad debt and the true cost of borrowing"),
    L("EMIs, loan length and total interest"),
    L("Credit scores, credit cards and BNPL"),
    L("Spotting and escaping debt traps")
  ],
  lessons:[
    {
      id:"6.1", title:L("Understanding Debt & Borrowing","कर्ज़ और उधार को समझना"),
      objectives:[L("Define debt and borrowing"),L("Explain why people borrow"),L("Understand the responsibilities of borrowing")],
      blocks:[
        B.p("Debt is one of the most powerful tools in personal finance — and one of the most dangerous. Used wisely, borrowing can launch a business, fund an education or buy a home decades sooner than saving alone would allow. Used carelessly, it can trap a family for years. The difference comes entirely from understanding how debt really works, which is exactly what this module builds. We start with the basics: what borrowing is, and the trade-off hiding inside every loan.",
            "कर्ज़ व्यक्तिगत वित्त के सबसे ताक़तवर औज़ारों में से एक है — और सबसे ख़तरनाक में से भी। समझदारी से इस्तेमाल हो तो उधार व्यवसाय शुरू करा सकता है, शिक्षा दिला सकता है या घर सालों पहले ख़रीदवा सकता है। लापरवाही से इस्तेमाल हो तो परिवार को वर्षों फँसा सकता है। फ़र्क़ पूरी तरह इस समझ से आता है कि कर्ज़ असल में कैसे काम करता है — यही यह मॉड्यूल बनाता है।"),

        B.h("1.1 What are borrowing and debt?","1.1 उधार और कर्ज़ क्या हैं?"),
        B.def("Borrowing is receiving money now in exchange for a promise to repay it later — almost always with extra (interest) on top. Debt is the amount you currently owe.",
              "उधार यानी अभी पैसा पाना, बाद में चुकाने के वादे के बदले — लगभग हमेशा ऊपर से अतिरिक्त (ब्याज) के साथ। कर्ज़ वह राशि है जो आप इस समय किसी को देना चाहते हैं।"),
        B.p("Borrowing comes in many forms, and you'll meet most of them in this module. Each one is the same basic deal — money now, repayment later — just with different terms, costs and risks:",
            "उधार कई रूपों में आता है, और इस मॉड्यूल में आप इनमें से ज़्यादातर से मिलेंगे। हर एक वही बुनियादी सौदा है — अभी पैसा, बाद में चुकौती — बस अलग शर्तों, लागत और जोखिम के साथ:"),
        B.ul([L("Education loans — for courses, college, skills","शिक्षा ऋण — कोर्स, कॉलेज, कौशल के लिए"),
              L("Personal loans — general-purpose borrowing","व्यक्तिगत ऋण — सामान्य उद्देश्य उधार"),
              L("Home loans — to buy property","गृह ऋण — संपत्ति ख़रीदने को"),
              L("Credit-card balances — borrowing whenever you don't pay in full","क्रेडिट-कार्ड बैलेंस — पूरा न चुकाने पर उधार"),
              L("Buy Now, Pay Later (BNPL) — small instalment borrowing","अभी खरीदें, बाद में चुकाएँ (BNPL) — छोटी किश्त उधार")]),

        B.h("1.2 Why people borrow — and the hidden trade-off","1.2 लोग क्यों उधार लेते हैं — और छिपा सौदा"),
        B.p("People borrow for all sorts of reasons: education, a home, starting or growing a business, handling an emergency, or simply buying something now instead of saving for it (consumption). In every case, borrowing does the same thing — it solves a problem today by creating an obligation tomorrow.",
            "लोग हर तरह के कारणों से उधार लेते हैं: शिक्षा, घर, व्यवसाय शुरू या बढ़ाना, आपात संभालना, या बस बचत के बजाय अभी कुछ ख़रीदना (उपभोग)। हर मामले में उधार वही करता है — आज की समस्या हल करता है पर कल का दायित्व बना देता है।"),
        B.idea("The key principle to carry through this whole module: borrowing spends your FUTURE income today. Every loan you take commits a slice of the money you'll earn later to repaying it — plus interest. That's not a reason to never borrow; it's a reason to borrow only when the future-you would thank you for it.",
               "इस पूरे मॉड्यूल में साथ रखने वाला मुख्य सिद्धांत: उधार आज आपकी भविष्य की आय खर्च करता है। हर ऋण आपकी बाद की कमाई का एक हिस्सा उसे चुकाने को बाँध देता है — साथ ब्याज। यह कभी उधार न लेने का कारण नहीं; यह केवल तभी उधार लेने का कारण है जब भविष्य का आप इसके लिए आपको धन्यवाद दे।")
      ],
      key:[L("Borrowing = money now, repay later; debt = what you owe."),L("People borrow for many reasons, good and bad."),L("Debt commits your future income.")],
      quiz:[
        q(L("Debt is:"),["Money you own","The amount you owe","A type of income","A savings account"],1,L("Debt is what you owe to someone.")),
        q(L("Borrowing always creates:"),["Free money","A future repayment obligation","Instant wealth","Interest income for you"],1,L("You must repay, usually with interest.")),
        q(L("Borrowing commits your:"),["Past savings only","Future income","Friends' money","Nothing"],1,L("Repayments come from future income."))
      ],
      mini:{ prompt:L("List two situations where borrowing could be sensible and two where it could be risky.") }
    },
    {
      id:"6.2", title:L("Good Debt vs Bad Debt","अच्छा कर्ज़ बनाम बुरा कर्ज़"),
      objectives:[L("Distinguish productive vs harmful borrowing"),L("Evaluate borrowing decisions"),L("Understand the opportunity cost of debt")],
      blocks:[
        B.p("People often talk about debt as if it's always bad — something to fear and avoid completely. But that's too simple. Debt is a tool, like a knife: dangerous in careless hands, but genuinely useful in skilled ones. The real skill isn't avoiding all debt — it's telling the difference between borrowing that builds your future and borrowing that quietly robs it.",
            "लोग अक्सर कर्ज़ के बारे में ऐसे बात करते हैं जैसे यह हमेशा बुरा हो — डरने और पूरी तरह टालने वाली चीज़। पर यह बहुत सरल सोच है। कर्ज़ एक औज़ार है, चाकू की तरह: लापरवाह हाथों में ख़तरनाक, पर कुशल हाथों में सचमुच उपयोगी। असली कौशल सारा कर्ज़ टालना नहीं — यह पहचानना है कि कौन सा उधार आपका भविष्य बनाता है और कौन सा चुपचाप उसे लूटता है।"),

        B.h("2.1 Good debt vs bad debt","2.1 अच्छा कर्ज़ बनाम बुरा कर्ज़"),
        B.p("The useful question is not 'is debt bad?' but 'what is this debt FOR?' Productive (good) debt buys something that will still have value — or be earning you money — after the loan is repaid. Harmful (bad) debt funds short-lived consumption that's often gone long before you finish paying for it.",
            "उपयोगी सवाल 'कर्ज़ बुरा है?' नहीं, बल्कि 'यह कर्ज़ किसलिए है?' है। उत्पादक (अच्छा) कर्ज़ ऐसी चीज़ ख़रीदता है जिसका ऋण चुकने के बाद भी मूल्य रहेगा — या जो आपको पैसा कमाकर देगी। हानिकारक (बुरा) कर्ज़ अल्पकालिक उपभोग के लिए होता है जो अक्सर चुकाने से बहुत पहले ख़त्म हो जाता है।"),
        B.table([L("Productive (good) debt","उत्पादक (अच्छा) कर्ज़"),L("Harmful (bad) debt","हानिकारक (बुरा) कर्ज़")],[
          [L("Education loan — can raise your future income","शिक्षा ऋण — भविष्य की आय बढ़ा सकता है"),L("Financing luxury items you can't afford","अवहनीय विलासिता को उधार")],
          [L("Business loan — buys tools that earn money","व्यवसाय ऋण — कमाऊ औज़ार ख़रीदता है"),L("Borrowing for impulse buys","आवेगी खरीद के लिए उधार")],
          [L("Home loan — buys a lasting, often-appreciating asset","गृह ऋण — टिकाऊ, अक्सर बढ़ती संपत्ति"),L("Repeated credit-card debt for everyday spending","रोज़ खर्च के लिए बार-बार कार्ड कर्ज़")]
        ]),
        B.idea("A simple test you can apply to any loan: will the thing I'm borrowing for still be giving me value AFTER I've finished repaying it? If yes, it's probably good debt. If it'll be long gone — a party, a gadget you'll replace, a holiday — you'd be paying interest on a memory.",
               "किसी भी ऋण पर लगाने योग्य सरल जाँच: जिसके लिए उधार ले रहा हूँ, क्या वह चुकाने के बाद भी मुझे मूल्य देगा? अगर हाँ, तो शायद अच्छा कर्ज़। अगर वह बहुत पहले ख़त्म हो जाएगा — पार्टी, बदला गैजेट, छुट्टी — तो आप एक याद पर ब्याज चुका रहे होंगे।"),

        B.h("2.2 Beware the 'affordable EMI' trap","2.2 'किफ़ायती EMI' जाल से सावधान"),
        B.warn("\"If the monthly payment is affordable, the loan is fine\" is a dangerous myth. A small, comfortable EMI can hide a huge total cost when the loan runs for years at a high rate. Always ask the TOTAL you'll repay over the whole loan, not just the monthly figure — that's the number that tells the truth.",
               "\"अगर मासिक किश्त किफ़ायती है, तो ऋण ठीक है\" एक ख़तरनाक मिथक है। छोटी, आरामदायक EMI वर्षों तक ऊँची दर पर चलने पर भारी कुल लागत छिपा सकती है। हमेशा पूरे ऋण की कुल चुकौती पूछें, सिर्फ़ मासिक आँकड़ा नहीं — वही आँकड़ा सच बताता है।")
      ],
      key:[L("Debt is a tool — context decides good vs bad."),L("Good debt builds future value; bad debt funds consumption."),L("Judge total cost, not just the monthly payment.")],
      quiz:[
        q(L("Which is usually 'good' (productive) debt?"),["Loan for a luxury watch","Education loan","Borrowing for impulse buys","Gambling debt"],1,L("Education can raise future income.")),
        q(L("'Bad' debt is typically used for:"),["Building skills","Short-lived consumption","A productive asset","A home"],1,L("It funds things that don't build value.")),
        q(L("A loan with affordable EMIs can still be unwise if:"),["It's from a bank","The total cost over time is very high","It funds education","It's short"],1,L("Long, high-interest loans cost more overall."))
      ],
      mini:{ prompt:L("Think of a recent purchase someone financed. Was it good or bad debt? Explain using future value.") }
    },
    {
      id:"6.3", title:L("Interest & the True Cost of Borrowing","ब्याज और उधार की असली कीमत"),
      objectives:[L("Understand borrowing costs"),L("Explain why lenders charge interest"),L("Calculate simple loan interest")],
      blocks:[
        B.p("Every loan has a price, and that price is interest. The same idea you met as a friend in the savings module — interest — now shows up as the cost of borrowing. Understanding exactly what a loan costs, and learning to look past the tempting monthly payment to the true total, is the skill that separates people who use debt wisely from those who get quietly buried by it.",
            "हर ऋण की एक कीमत होती है, और वह कीमत ब्याज है। बचत मॉड्यूल में जो विचार आपको दोस्त के रूप में मिला — ब्याज — अब उधार की लागत के रूप में सामने आता है। ठीक-ठीक समझना कि ऋण की कीमत क्या है, और लुभावनी मासिक किश्त से आगे असली कुल देखना सीखना — यही कौशल समझदारी से कर्ज़ इस्तेमाल करने वालों को उनसे अलग करता है जो चुपचाप इसमें दब जाते हैं।"),

        B.h("3.1 Why lenders charge interest","3.1 ऋणदाता ब्याज क्यों लेते हैं"),
        B.p("Interest isn't just greed — it's the lender's payment for three real things: the RISK that you might not repay, the TIME they wait for their money back, and the INFLATION that makes that money worth a little less by the time it returns. The riskier the borrower or the longer the loan, the higher the rate tends to be — which is why a stable borrower with a good credit history gets cheaper loans.",
            "ब्याज सिर्फ़ लालच नहीं — यह ऋणदाता का तीन असली चीज़ों के लिए भुगतान है: जोखिम कि आप शायद न चुकाएँ, समय जो वे अपने पैसे की वापसी के लिए रुकते हैं, और महँगाई जो वापसी तक उस पैसे का मूल्य थोड़ा घटा देती है। उधारकर्ता जितना जोखिमी या ऋण जितना लंबा, दर उतनी ऊँची — इसीलिए अच्छे क्रेडिट इतिहास वाले स्थिर उधारकर्ता को सस्ते ऋण मिलते हैं।"),

        B.h("3.2 The key loan terms","3.2 ऋण के मुख्य शब्द"),
        B.p("Four words appear on every loan. Knowing them lets you read any loan offer with confidence:",
            "चार शब्द हर ऋण पर आते हैं। इन्हें जानना आपको किसी भी ऋण प्रस्ताव को आत्मविश्वास से पढ़ने देता है:"),
        B.table([L("Term","शब्द"),L("Meaning","मतलब")],[
          [L("Principal","मूलधन"),L("The amount you actually borrow","जो राशि आप वास्तव में उधार लेते हैं")],
          [L("Interest rate","ब्याज दर"),L("The percentage charged for borrowing it","उधार पर लिया जाने वाला प्रतिशत")],
          [L("Term","अवधि"),L("How long you have to repay","चुकाने का कितना समय")],
          [L("Total repayment","कुल चुकौती"),L("Principal + all the interest = the true cost","मूलधन + सारा ब्याज = असली लागत")]
        ]),
        B.eg("Simple example: borrow ₹10,000 at 10% for 1 year → ₹1,000 in interest → you repay ₹11,000 in total. The loan 'cost' you ₹1,000.",
             "सरल उदाहरण: ₹10,000, 10%, 1 साल उधार → ₹1,000 ब्याज → कुल ₹11,000 चुकाते हैं। ऋण की 'कीमत' ₹1,000 पड़ी।"),

        B.h("3.3 Look at the total, not the monthly payment","3.3 कुल देखें, मासिक किश्त नहीं"),
        B.idea("Lenders love to advertise a small monthly payment, because a low monthly number hides a big total. The figure that actually matters is the TOTAL amount you'll repay across the whole loan. A ₹50,000 loan stretched over several years at a high rate can quietly cost ₹70,000 or more — that extra ₹20,000 is the real price of borrowing. Use the Debt-Cost Visualiser below to see the total for any loan.",
               "ऋणदाता छोटी मासिक किश्त दिखाना पसंद करते हैं, क्योंकि कम मासिक संख्या बड़ा कुल छिपाती है। असल में मायने रखने वाला आँकड़ा है पूरे ऋण की कुल चुकौती। ₹50,000 का ऋण कई साल ऊँची दर पर खिंचने पर चुपचाप ₹70,000 या ज़्यादा पड़ सकता है — वह अतिरिक्त ₹20,000 उधार की असली कीमत है। किसी भी ऋण का कुल देखने को नीचे Debt-Cost Visualiser इस्तेमाल करें।"),
        B.tool("debt")
      ],
      key:[L("Interest pays lenders for risk, time and inflation."),L("Total repayment = principal + interest."),L("Compare loans by total cost, not monthly payment.")],
      quiz:[
        q(L("Borrow ₹10,000 at 10% for 1 year. Total repayment is:"),["₹10,000","₹11,000","₹1,000","₹9,000"],1,L("₹10,000 + ₹1,000 interest = ₹11,000.")),
        q(L("Lenders charge interest mainly to cover:"),["Their lunch","Risk, time and inflation","Your savings","Nothing"],1,L("Interest compensates for those factors.")),
        q(L("The most important cost to compare is:"),["The colour of the form","The total amount repaid","The bank's name","The branch location"],1,L("Total repayment reveals the real cost."))
      ],
      mini:{ prompt:L("Use the Debt-Cost Visualiser: try a ₹20,000 loan at two different rates. Note how total repayment changes.") }
    },
    {
      id:"6.4", title:L("EMIs & Loan Repayments","EMI और ऋण चुकौती"),
      objectives:[L("Define EMIs"),L("Understand repayment schedules"),L("Compare repayment options")],
      blocks:[
        B.p("Most loans aren't repaid in one lump — you pay them back in fixed monthly instalments called EMIs. Understanding how an EMI is built, and the crucial trade-off between a loan's length and its total cost, lets you choose loan terms that protect your wallet instead of quietly draining it. This is where many people make an expensive mistake without realising it.",
            "ज़्यादातर ऋण एकमुश्त नहीं चुकते — आप उन्हें तय मासिक किश्तों में चुकाते हैं जिन्हें EMI कहते हैं। EMI कैसे बनती है, और ऋण की लंबाई व उसकी कुल लागत के बीच का अहम सौदा समझना, आपको ऐसी ऋण-शर्तें चुनने देता है जो आपकी जेब बचाएँ, उसे चुपचाप ख़ाली न करें। यहीं कई लोग बिना जाने एक महँगी ग़लती करते हैं।"),

        B.h("4.1 What is an EMI?","4.1 EMI क्या है?"),
        B.def("EMI stands for Equated Monthly Installment — a fixed amount you pay every month until the loan is cleared. Each EMI is made of two parts: a bit of principal (reducing what you owe) and a bit of interest (the cost of borrowing).",
              "EMI का अर्थ है समान मासिक किश्त — एक तय राशि जो आप ऋण चुकने तक हर महीने चुकाते हैं। हर EMI के दो हिस्से होते हैं: कुछ मूलधन (जो आप देना चाहते हैं उसे घटाता) और कुछ ब्याज (उधार की लागत)।"),
        B.p("In the early months of a loan, more of each EMI goes toward interest; later on, more goes toward the principal. Either way, the monthly amount stays the same, which makes EMIs easy to budget for — as long as you've chosen them wisely.",
            "ऋण के शुरुआती महीनों में हर EMI का ज़्यादा हिस्सा ब्याज को जाता है; बाद में ज़्यादा हिस्सा मूलधन को। दोनों ही तरह, मासिक राशि एक जैसी रहती है, जिससे EMI का बजट बनाना आसान होता है — बशर्ते आपने इन्हें समझदारी से चुना हो।"),

        B.h("4.2 The length-vs-cost trade-off","4.2 अवधि बनाम लागत का सौदा"),
        B.p("Here's the trap. Stretching a loan over more years makes each EMI smaller and easier to afford — which feels great. But the longer you borrow, the more total interest you pay, because you're 'renting' the money for longer. A shorter loan pinches more each month but costs far less overall.",
            "यहाँ जाल है। ऋण को ज़्यादा वर्षों में खींचने से हर EMI छोटी और वहन करने में आसान हो जाती है — जो अच्छा लगता है। पर जितना लंबा उधार, उतना ज़्यादा कुल ब्याज, क्योंकि आप पैसा ज़्यादा समय 'किराए' पर रखते हैं। छोटा ऋण हर महीने ज़्यादा चुभता है पर कुल मिलाकर बहुत कम पड़ता है।"),
        B.table([L("Loan length","ऋण अवधि"),L("Monthly EMI","मासिक EMI"),L("Total interest paid","कुल ब्याज")],[
          [L("Shorter","छोटी"),L("Higher","ज़्यादा"),L("Lower","कम")],
          [L("Longer","लंबी"),L("Lower","कम"),L("Higher","ज़्यादा")]
        ]),
        B.warn("A longer loan feels easier every month but usually costs you a great deal more in total. The skill is to choose the SHORTEST term whose EMI you can still comfortably afford — even in a month when your income dips.",
               "लंबा ऋण हर महीने आसान लगता है पर कुल मिलाकर आम तौर पर बहुत ज़्यादा पड़ता है। कौशल है — सबसे छोटी अवधि चुनें जिसकी EMI आप फिर भी आराम से वहन कर सकें — उस महीने भी जब आय गिरे।"),

        B.h("4.3 The affordability check before you borrow","4.3 उधार से पहले वहन-क्षमता जाँच"),
        B.p("Before agreeing to any EMI, honestly answer three questions. If any answer worries you, the loan is too big or the term is wrong:",
            "किसी भी EMI पर सहमत होने से पहले, तीन सवालों का ईमानदारी से जवाब दें। अगर कोई जवाब परेशान करे, तो ऋण बहुत बड़ा है या अवधि ग़लत:"),
        B.ol([L("Can I comfortably make this payment every single month?","क्या मैं हर महीने यह किश्त आराम से चुका सकता हूँ?"),
              L("Could I still pay it if my income dropped, say, 20%?","अगर आय ~20% गिरे तब भी चुका सकूँगा?"),
              L("How much will I have repaid in TOTAL by the end?","अंत तक मैं कुल कितना चुका चुका हूँगा?")])
      ],
      key:[L("An EMI is a fixed monthly mix of principal and interest."),L("Longer loans = smaller EMIs but more total interest."),L("Check affordability and total cost before borrowing.")],
      quiz:[
        q(L("An EMI is:"),["A one-time fee","A fixed monthly loan payment","Interest only","A type of card"],1,L("Equated Monthly Installment — a fixed monthly payment.")),
        q(L("A longer loan usually means:"),["Lower total interest","Higher total interest","No interest","Instant payoff"],1,L("More months of interest add up.")),
        q(L("Each EMI is made up of:"),["Only interest","Principal repayment + interest","Only principal","Only fees"],1,L("Part repays the loan, part pays interest."))
      ],
      mini:{ prompt:L("For a goal like a ₹30,000 laptop, would you prefer a shorter or longer loan? Justify using total cost.") }
    },
    {
      id:"6.5", title:L("Credit Scores & Credit History","क्रेडिट स्कोर और इतिहास"),
      objectives:[L("Understand credit scores"),L("Explain how scores are built"),L("Recognise why credit history matters")],
      blocks:[
        B.p("Every time you borrow and repay in India, you're quietly building a reputation — a track record that lenders can look up before deciding whether to trust you. That reputation is captured in your credit score, and it has real power over your financial life: it decides whether you get a loan at all, how much, and at what interest rate. The encouraging part is that you build a good one not by being rich, but simply by being reliable.",
            "भारत में हर बार जब आप उधार लेकर चुकाते हैं, तो आप चुपचाप एक प्रतिष्ठा बना रहे होते हैं — एक रिकॉर्ड जिसे ऋणदाता आप पर भरोसा करने से पहले देख सकते हैं। वह प्रतिष्ठा आपके क्रेडिट स्कोर में दर्ज होती है, और इसका आपकी वित्तीय ज़िंदगी पर असली असर है: यह तय करता है कि आपको ऋण मिलेगा या नहीं, कितना, और किस ब्याज पर। उत्साहजनक बात — आप अच्छा स्कोर अमीर होकर नहीं, बस भरोसेमंद होकर बनाते हैं।"),

        B.h("5.1 What is a credit score?","5.1 क्रेडिट स्कोर क्या है?"),
        B.def("A credit score is a number — in India, usually between 300 and 900 (CIBIL is the best-known) — that sums up how reliably you repay what you borrow. A higher number means lenders see you as lower risk.",
              "क्रेडिट स्कोर एक संख्या है — भारत में आम तौर पर 300 से 900 के बीच (CIBIL सबसे प्रसिद्ध) — जो बताती है कि आप जो उधार लेते हैं उसे कितनी भरोसे से चुकाते हैं। ऊँची संख्या यानी ऋणदाता आपको कम जोखिम मानते हैं।"),
        B.p("Lenders check this score before they approve any credit. A strong score (commonly 750+) can unlock bigger loans at cheaper interest rates, saving you thousands over the years. A weak score can mean rejection, or loans only at painful rates. It quietly affects far more than most people realise.",
            "ऋणदाता कोई भी क्रेडिट मंज़ूर करने से पहले यह स्कोर जाँचते हैं। मज़बूत स्कोर (आम तौर पर 750+) बड़े ऋण सस्ती दरों पर खोल सकता है, जो वर्षों में हज़ारों बचाता है। कमज़ोर स्कोर अस्वीकृति, या सिर्फ़ ऊँची दरों पर ऋण का मतलब हो सकता है। यह ज़्यादातर लोगों की समझ से कहीं ज़्यादा को चुपचाप प्रभावित करता है।"),

        B.h("5.2 What builds — and breaks — your score","5.2 स्कोर क्या बनाता — और बिगाड़ता — है"),
        B.table([L("Factor","कारक"),L("Effect on your score","स्कोर पर असर")],[
          [L("Paying every bill & EMI on time","हर बिल व EMI समय पर चुकाना"),L("The single biggest positive — do this above all","सबसे बड़ा सकारात्मक — सबसे ज़रूरी")],
          [L("Missing or delaying payments","किश्तें छूटना या देर"),L("A strong negative — it lingers on your record","बड़ा नकारात्मक — रिकॉर्ड पर बना रहता है")],
          [L("Carrying high debt / maxed-out cards","ज़्यादा कर्ज़/भरे कार्ड"),L("Raises perceived risk — lowers score","जोखिम बढ़ाता — स्कोर घटाता")],
          [L("A longer, steady credit history","लंबा, स्थिर क्रेडिट इतिहास"),L("More information = more trust over time","ज़्यादा जानकारी = समय के साथ ज़्यादा भरोसा")]
        ]),
        B.idea("The number-one factor by far is simply paying on time, every time. You don't need a big income to have an excellent score — you need to be dependable. Set up reminders or auto-pay so a bill is never late, and check your free credit report once a year.",
               "अब तक का नंबर-एक कारक बस हर बार समय पर चुकाना है। बढ़िया स्कोर के लिए बड़ी आय नहीं, भरोसेमंद होना चाहिए। रिमाइंडर या ऑटो-पे लगाएँ ताकि कोई बिल कभी देर न हो, और साल में एक बार अपनी मुफ़्त क्रेडिट रिपोर्ट देखें।"),
        B.warn("Myth: 'credit scores only matter when buying a house.' Reality: they affect personal loans, vehicle loans, credit cards, even the interest rate you're offered on almost anything — so it's worth protecting from your very first loan.",
               "मिथक: 'क्रेडिट स्कोर सिर्फ़ घर ख़रीदते समय मायने रखता है।' सच: यह व्यक्तिगत ऋण, वाहन ऋण, क्रेडिट कार्ड, यहाँ तक कि लगभग हर चीज़ पर मिलने वाली ब्याज दर को प्रभावित करता है — इसलिए इसे अपने पहले ऋण से ही बचाना सार्थक है।")
      ],
      key:[L("A credit score summarises your borrowing reliability."),L("On-time payments help; misses and high debt hurt."),L("Good credit unlocks better loans and rates.")],
      quiz:[
        q(L("A credit score mainly reflects:"),["Your income","Your borrowing behaviour and risk","Your age","Your savings only"],1,L("It summarises how reliably you repay.")),
        q(L("Which most improves a credit score?"),["Missing payments","Paying on time","Maxing out cards","Ignoring loans"],1,L("On-time payments build good credit.")),
        q(L("Credit scores matter:"),["Only for houses","For many types of borrowing","Never","Only for the rich"],1,L("They affect many loans and rates."))
      ],
      mini:{ prompt:L("List three habits that build a strong credit history and one that damages it.") }
    },
    {
      id:"6.6", title:L("Credit Cards & Responsible Use","क्रेडिट कार्ड और ज़िम्मेदार उपयोग"),
      objectives:[L("Understand how credit cards work"),L("Evaluate benefits and risks"),L("Develop responsible habits")],
      blocks:[
        B.p("A credit card is one of the most misunderstood objects in personal finance. In careful hands it's genuinely useful — building your credit score, adding fraud protection, sometimes giving rewards. In careless hands it's a fast track into long-term, high-interest debt. The good news is that staying on the right side comes down to one simple rule, which this lesson makes crystal clear.",
            "क्रेडिट कार्ड व्यक्तिगत वित्त की सबसे ग़लत-समझी चीज़ों में से एक है। सावधान हाथों में यह सचमुच उपयोगी है — क्रेडिट स्कोर बनाना, धोखाधड़ी-सुरक्षा, कभी इनाम। लापरवाह हाथों में यह दीर्घकालिक, ऊँचे-ब्याज कर्ज़ का तेज़ रास्ता है। अच्छी बात — सही तरफ़ रहना एक सरल नियम पर टिका है, जिसे यह पाठ बिल्कुल साफ़ कर देता है।"),

        B.h("6.1 Credit card vs debit card","6.1 क्रेडिट कार्ड बनाम डेबिट कार्ड"),
        B.p("The two cards look identical but do opposite things. A DEBIT card spends your own money straight from your account. A CREDIT card spends the BANK'S money — it's a short-term loan you must pay back. Every credit-card swipe is borrowing, even if it doesn't feel like it.",
            "दोनों कार्ड एक जैसे दिखते हैं पर उल्टा काम करते हैं। डेबिट कार्ड आपके खाते से सीधे आपका अपना पैसा खर्च करता है। क्रेडिट कार्ड बैंक का पैसा खर्च करता है — यह एक अल्पकालिक ऋण है जिसे चुकाना पड़ता है। हर क्रेडिट-कार्ड स्वाइप उधार है, चाहे वैसा महसूस न हो।"),
        B.table([L("Debit card","डेबिट कार्ड"),L("Credit card","क्रेडिट कार्ड")],[
          [L("Spends your own money","आपका अपना पैसा खर्च"),L("Spends borrowed money","उधार का पैसा खर्च")],
          [L("Creates no debt","कोई कर्ज़ नहीं बनाता"),L("Creates debt until you repay it","चुकाने तक कर्ज़ बनाता है")]
        ]),

        B.h("6.2 The benefits — and the minimum-payment trap","6.2 लाभ — और न्यूनतम-भुगतान जाल"),
        B.p("Used responsibly, a credit card offers real benefits: convenience, strong fraud protection, and a steady way to build your credit score. But it carries equally real risks: it makes overspending easy, and any balance you don't clear is charged eye-watering interest — commonly 30–42% a year in India.",
            "ज़िम्मेदारी से इस्तेमाल हो तो क्रेडिट कार्ड असली लाभ देता है: सुविधा, मज़बूत धोखाधड़ी-सुरक्षा, और क्रेडिट स्कोर बनाने का स्थिर तरीक़ा। पर इसके उतने ही असली जोखिम हैं: यह ज़्यादा खर्च आसान बनाता है, और जो बैलेंस आप नहीं चुकाते उस पर चौंकाने वाला ब्याज लगता है — भारत में आम तौर पर 30–42% सालाना।"),
        B.warn("The most expensive mistake is paying only the 'minimum due' each month. That minimum is designed to keep you in debt: the rest of your balance rolls over at 30–42% interest, and a ₹20,000 balance paid at the minimum can take YEARS and cost more in interest than the original purchases. The golden rule: always pay the FULL statement balance, every month — and never charge anything you couldn't pay in cash today.",
               "सबसे महँगी ग़लती है हर महीने सिर्फ़ 'न्यूनतम देय' चुकाना। वह न्यूनतम आपको कर्ज़ में रखने के लिए बना है: बाक़ी बैलेंस 30–42% ब्याज पर आगे बढ़ता है, और न्यूनतम पर चुकाया ₹20,000 का बैलेंस सालों ले सकता है और मूल खरीद से ज़्यादा ब्याज में पड़ सकता है। सुनहरा नियम: हर महीने पूरा बिल चुकाएँ — और वह कभी न खर्चें जो आज नक़द न दे सकें।"),
        B.idea("A useful habit: treat your credit card exactly like a debit card. Only buy what you already have the money for, set up auto-pay for the FULL balance, and the card quietly builds your credit score for free while never charging you a rupee of interest.",
               "उपयोगी आदत: क्रेडिट कार्ड को बिल्कुल डेबिट कार्ड की तरह मानें। सिर्फ़ वह ख़रीदें जिसके लिए पैसा पहले से है, पूरे बिल का ऑटो-पे लगाएँ, और कार्ड चुपचाप आपका क्रेडिट स्कोर मुफ़्त में बनाता है, बिना एक रुपया ब्याज लिए।")
      ],
      key:[L("Credit cards spend borrowed money you must repay."),L("Used well they build credit and add protection."),L("Paying only the minimum traps you in long-term debt.")],
      quiz:[
        q(L("A credit card spends:"),["Your own money","Borrowed money","A friend's money","Nothing"],1,L("Credit = borrowed money to repay.")),
        q(L("Paying only the minimum due each month:"),["Clears debt fast","Can keep you in debt for years","Earns interest for you","Is always best"],1,L("Interest keeps the balance growing.")),
        q(L("A genuine benefit of responsible credit-card use is:"),["Guaranteed wealth","Building a credit history","Free unlimited money","No repayments"],1,L("On-time use builds credit history."))
      ],
      mini:{ prompt:L("Write two personal rules you'd follow if you had a credit card, to avoid the minimum-payment trap.") }
    },
    {
      id:"6.7", title:L("Buy Now, Pay Later (BNPL)","अभी खरीदें, बाद में चुकाएँ (BNPL)"),
      objectives:[L("Understand BNPL"),L("Evaluate benefits and risks"),L("Recognise hidden borrowing dangers")],
      blocks:[
        B.p("'Buy Now, Pay Later' has exploded across Indian shopping apps because it feels almost magical — you get what you want today and nothing seems to leave your account. But that feeling is exactly the danger. BNPL is borrowing wearing a friendly mask, and because it's so frictionless, it's one of the easiest ways for young earners to slide into debt without ever feeling like they took a loan.",
            "'अभी खरीदें, बाद में चुकाएँ' भारतीय शॉपिंग ऐप पर तेज़ी से फैला है क्योंकि यह लगभग जादुई लगता है — आज आपको जो चाहिए वह मिल जाता है और खाते से कुछ निकलता नहीं दिखता। पर यही एहसास ख़तरा है। BNPL दोस्ताना मुखौटे में उधार है, और इतना आसान होने से यह युवाओं के लिए बिना ऋण लिए महसूस किए कर्ज़ में फिसलने के सबसे आसान तरीक़ों में से एक है।"),

        B.h("7.1 What is BNPL?","7.1 BNPL क्या है?"),
        B.def("Buy Now, Pay Later lets you take a purchase home today and pay for it later, usually split into a few instalments. Approval is instant and effortless — but make no mistake, it is a loan, and it can carry late fees and interest.",
              "अभी खरीदें, बाद में चुकाएँ आपको आज खरीद घर ले जाने और बाद में चुकाने देता है, आम तौर पर कुछ किश्तों में बँटा। मंज़ूरी तुरंत और बिना मेहनत — पर ग़लती न करें, यह एक ऋण है, और इस पर लेट फ़ीस और ब्याज लग सकते हैं।"),

        B.h("7.2 Why BNPL is so risky","7.2 BNPL इतना जोखिमी क्यों"),
        B.p("The danger of BNPL isn't one big thing — it's several small ones that add up quietly:",
            "BNPL का ख़तरा कोई एक बड़ी चीज़ नहीं — कई छोटी हैं जो चुपचाप जुड़ती हैं:"),
        B.ul([L("It encourages overspending — splitting a price makes it feel cheaper than it is","यह ज़्यादा खर्च को बढ़ावा देता है — कीमत बाँटना उसे असल से सस्ता महसूस कराता है"),
              L("Many small instalments across different apps are hard to track","अलग-अलग ऐप की कई छोटी किश्तें ट्रैक करना मुश्किल"),
              L("Late fees pile up quickly if you miss a payment","किश्त छूटे तो लेट फ़ीस तेज़ी से जुड़ती है"),
              L("Several small debts can quietly add up to a big one","कई छोटे कर्ज़ चुपचाप एक बड़ा बन सकते हैं")]),
        B.idea("There's real psychology behind this: studies show people spend MORE when payment is delayed, because the 'pain' of paying is pushed into the future where it feels less real. BNPL is designed to use this against you.",
               "इसके पीछे असली मनोविज्ञान है: अध्ययन दिखाते हैं कि भुगतान टलने पर लोग ज़्यादा खर्च करते हैं, क्योंकि चुकाने का 'दर्द' भविष्य में धकेल दिया जाता है जहाँ कम असली लगता है। BNPL इसे आपके ख़िलाफ़ इस्तेमाल करने के लिए बना है।"),
        B.caseb("A student makes four BNPL purchases of ₹1,500 each over a month. Each felt tiny and harmless. But together they're a ₹6,000 obligation that falls due whether or not money is tight that month — and if a payment slips, late fees make it worse. The lesson: always add up your total BNPL commitments and treat them as the real debt they are.",
                "एक छात्र महीने भर में ₹1,500 की चार BNPL खरीद करता है। हर एक छोटी और हानिरहित लगी। पर मिलकर ये ₹6,000 का दायित्व हैं जो उस महीने पैसा तंग हो या न हो, देय हो जाता है — और किश्त छूटे तो लेट फ़ीस इसे बदतर करती है। सबक: हमेशा अपनी कुल BNPL प्रतिबद्धताएँ जोड़ें और इन्हें वह असली कर्ज़ मानें जो ये हैं।")
      ],
      key:[L("BNPL is borrowing with a friendly face."),L("Delayed payment quietly encourages overspending."),L("Track every BNPL commitment — small debts add up fast.")],
      quiz:[
        q(L("BNPL is essentially:"),["Free money","A form of borrowing","A savings plan","A scam by definition"],1,L("You still owe the money — it's borrowing.")),
        q(L("A key BNPL risk is:"),["Earning interest","Overspending and untracked instalments","Lower prices","Guaranteed savings"],1,L("Delayed payment encourages overspending.")),
        q(L("Four ₹1,500 BNPL buys create a total obligation of:"),["₹1,500","₹3,000","₹6,000","₹0"],2,L("4 × ₹1,500 = ₹6,000 owed."))
      ],
      mini:{ prompt:L("Add up an imagined month of BNPL buys. Would the total fit your real budget? What would you cut?") }
    },
    {
      id:"6.8", title:L("Debt Traps & Warning Signs","कर्ज़-जाल और चेतावनी संकेत"),
      objectives:[L("Identify dangerous debt situations"),L("Recognise warning signs"),L("Understand consequences")],
      blocks:[
        B.p("Debt rarely becomes a disaster overnight. It usually creeps up quietly, one 'small' loan at a time, until a person wakes up to find their income is being swallowed by repayments. This is the debt trap, and the most important skill in this whole module is learning to spot its warning signs early — while the problem is still small enough to escape. This lesson shows you the signs and the way out.",
            "कर्ज़ शायद ही रातोंरात आपदा बनता है। यह आम तौर पर चुपचाप रेंगता है, एक 'छोटा' ऋण एक बार में, जब तक व्यक्ति को होश आए कि उसकी आय चुकौती में निगली जा रही है। यही कर्ज़-जाल है, और इस पूरे मॉड्यूल का सबसे ज़रूरी कौशल है इसके चेतावनी संकेत जल्दी पहचानना सीखना — जब समस्या अभी भी इतनी छोटी हो कि बच निकलें। यह पाठ संकेत और निकलने का रास्ता दिखाता है।"),

        B.h("8.1 What is a debt trap?","8.1 कर्ज़-जाल क्या है?"),
        B.def("A debt trap is a situation where your debt becomes hard to repay and keeps GROWING — often because you start borrowing new debt just to pay off the old. Interest piles onto interest, and the total climbs faster than you can pay it down.",
              "कर्ज़-जाल वह स्थिति है जहाँ आपका कर्ज़ चुकाना मुश्किल हो जाता है और बढ़ता रहता है — अक्सर इसलिए कि आप पुराना चुकाने को नया उधार लेने लगते हैं। ब्याज पर ब्याज जुड़ता है, और कुल आपकी चुकाने की गति से तेज़ चढ़ता है।"),

        B.h("8.2 The warning signs","8.2 चेतावनी संकेत"),
        B.p("A debt trap announces itself well before it closes. Watch for these signs in your own finances — noticing even one is your cue to stop and act:",
            "कर्ज़-जाल बंद होने से काफ़ी पहले अपने संकेत देता है। अपने वित्त में इन संकेतों पर ध्यान दें — एक भी दिखे तो रुककर कार्रवाई करने का संकेत है:"),
        B.ul([L("Starting to miss or delay payments","किश्तें छूटना या देर होने लगना"),
              L("Borrowing from one lender (or card/app) to pay another","एक ऋणदाता (या कार्ड/ऐप) से दूसरा चुकाना"),
              L("Constant stress and worry about money","पैसे को लेकर लगातार तनाव और चिंता"),
              L("Balances that keep growing month after month","बैलेंस जो महीने-दर-महीने बढ़ते रहें")]),
        B.warn("The single clearest red flag is borrowing from one place to repay another — using a new loan, card or BNPL to cover an old one. That's the debt cycle beginning to spin, and each turn adds more interest. If you notice it, treat it as an emergency.",
               "सबसे साफ़ खतरा है एक जगह से उधार लेकर दूसरी चुकाना — पुराना ढकने को नया ऋण, कार्ड या BNPL। यही कर्ज़-चक्र घूमना शुरू करता है, और हर चक्कर ज़्यादा ब्याज जोड़ता है। यह दिखे तो इसे आपात मानें।"),

        B.h("8.3 The consequences — and the way out","8.3 परिणाम — और निकलने का रास्ता"),
        B.p("Left unmanaged, a debt trap does lasting damage: ongoing financial stress, a damaged credit score that follows you for years, reduced opportunities (harder to rent, borrow or sometimes even get a job), and long-term instability. But a debt trap is a maths problem with a method, not a life sentence. The way out: STOP adding any new debt, list every loan with its balance and interest rate, pay the minimum on all of them, and throw every spare rupee at the HIGHEST-interest debt first until it's gone — then the next. Watching the costliest debt die first shrinks the total fastest.",
            "बेक़ाबू छोड़ा कर्ज़-जाल स्थायी नुक़सान करता है: लगातार वित्तीय तनाव, बिगड़ा क्रेडिट स्कोर जो वर्षों साथ रहे, घटे अवसर (किराया, उधार, कभी नौकरी भी मुश्किल), और दीर्घकालिक अस्थिरता। पर कर्ज़-जाल एक विधि वाली गणित समस्या है, उम्रक़ैद नहीं। निकलने का रास्ता: नया कर्ज़ जोड़ना रोकें, हर ऋण बैलेंस व ब्याज दर सहित लिखें, सब पर न्यूनतम चुकाएँ, और हर अतिरिक्त रुपया सबसे ऊँचे-ब्याज कर्ज़ पर पहले फेंकें जब तक वह ख़त्म न हो — फिर अगला। सबसे महँगे कर्ज़ को पहले मरते देखना कुल को सबसे तेज़ी से घटाता है।")
      ],
      key:[L("A debt trap is debt that grows faster than you can repay."),L("Big red flag: borrowing to repay other debt."),L("Unmanaged debt damages credit and opportunities.")],
      quiz:[
        q(L("A clear debt-trap warning sign is:"),["Paying early","Borrowing to repay other debt","Saving regularly","Low balances"],1,L("The debt cycle keeps growing.")),
        q(L("A debt trap means debt that:"),["Shrinks automatically","Keeps growing and is hard to repay","Earns you interest","Disappears"],1,L("It snowballs against you.")),
        q(L("A consequence of unmanaged debt is:"),["Better credit","Damaged credit and stress","More opportunities","Higher savings"],1,L("It harms credit and wellbeing."))
      ],
      mini:{ prompt:L("Write a short 'early-warning checklist' you'd use to catch a debt problem before it grows.") }
    },
    {
      id:"6.9", title:L("Borrowing Responsibly","ज़िम्मेदारी से उधार लेना"),
      objectives:[L("Apply a borrowing decision framework"),L("Evaluate affordability"),L("Develop responsible habits")],
      blocks:[
        B.p("You now understand how debt works, what it costs, and how the trap closes. This final lesson turns all of it into a simple, repeatable habit you can use for the rest of your life: a checklist to run before you ever sign for a loan. Borrowers who stay safe aren't lucky — they simply never skip these questions. Make them your routine, and debt becomes a tool you control rather than one that controls you.",
            "अब आप समझते हैं कि कर्ज़ कैसे काम करता है, क्या ख़र्च करता है, और जाल कैसे बंद होता है। यह आख़िरी पाठ इन सबको एक सरल, दोहराने योग्य आदत में बदलता है जिसे आप जीवन भर इस्तेमाल कर सकते हैं: किसी भी ऋण पर साइन करने से पहले चलाने वाली चेकलिस्ट। सुरक्षित रहने वाले उधारकर्ता भाग्यशाली नहीं — वे बस इन सवालों को कभी नहीं छोड़ते। इन्हें अपनी दिनचर्या बनाएँ, और कर्ज़ आपके नियंत्रण का औज़ार बन जाता है, न कि आपको नियंत्रित करने वाला।"),

        B.h("9.1 The borrowing checklist","9.1 उधार चेकलिस्ट"),
        B.p("Before you agree to ANY loan, EMI or BNPL, run these five questions out loud. If even one answer makes you uneasy, pause — that hesitation is usually right:",
            "किसी भी ऋण, EMI या BNPL पर सहमत होने से पहले, ये पाँच सवाल ज़ोर से चलाएँ। अगर एक भी जवाब असहज करे, तो रुकें — वह झिझक आम तौर पर सही होती है:"),
        B.ol([L("Do I truly need this now — or do I just want it?","क्या यह सच में अभी चाहिए — या बस चाहत है?"),
              L("Could I save up and buy it without borrowing at all?","क्या मैं बचत कर बिना उधार के ख़रीद सकता हूँ?"),
              L("Can I comfortably afford the repayments, every month?","क्या मैं हर महीने आराम से किश्तें वहन कर सकता हूँ?"),
              L("What is the TOTAL I'll repay (principal + all interest)?","कुल कितना चुकाऊँगा (मूलधन + सारा ब्याज)?"),
              L("What happens if my income drops or an emergency hits?","अगर आय गिरे या आपात आए तो क्या होगा?")]),

        B.h("9.2 Smarter alternatives and principles","9.2 बेहतर विकल्प और सिद्धांत"),
        B.p("Borrowing should rarely be your first move. Before you reach for a loan, consider the alternatives — and if you do borrow, follow a few principles that keep you safe:",
            "उधार शायद ही आपका पहला कदम हो। ऋण की ओर बढ़ने से पहले विकल्पों पर विचार करें — और उधार लें तो कुछ सिद्धांत निभाएँ जो आपको सुरक्षित रखें:"),
        B.ul([L("Save first or delay the purchase — the cheapest loan is the one you avoid","पहले बचाएँ या खरीद टालें — सबसे सस्ता ऋण वह जो टल जाए"),
              L("Increase income, or use your emergency fund for a true emergency","आय बढ़ाएँ, या असली आपात के लिए आपात फंड इस्तेमाल करें"),
              L("Borrow only what you genuinely need — never the maximum offered","सिर्फ़ वह उधार लें जो सच में चाहिए — दी गई अधिकतम कभी नहीं"),
              L("Choose legitimate lenders and read every fee and term","वैध ऋणदाता चुनें और हर शुल्क व शर्त पढ़ें"),
              L("Repay on time to protect your credit score, and never borrow for impulse buys","समय पर चुकाएँ ताकि क्रेडिट स्कोर बचे, और आवेगी खरीद के लिए कभी उधार न लें")]),
        B.warn("Be especially wary of instant-loan apps that approve in minutes, demand access to your contacts and photos, and charge punishing rates. They are a classic debt trap. Prefer banks, verified NBFCs, or the formal government schemes you'll meet in Module 9.",
               "मिनटों में मंज़ूर करने, आपके संपर्क व फ़ोटो की पहुँच माँगने और भारी दर लेने वाले इंस्टैंट-लोन ऐप से ख़ास तौर पर सावधान रहें। ये क्लासिक कर्ज़-जाल हैं। बैंक, सत्यापित NBFC, या मॉड्यूल 9 की औपचारिक सरकारी योजनाएँ चुनें।")
      ],
      key:[L("Run the 5-question checklist before borrowing."),L("Consider alternatives: save, delay, earn more."),L("Borrow only what you need and repay on time.")],
      quiz:[
        q(L("Before borrowing you should ask:"),["\"Is it shiny?\"","\"Can I afford the repayments and total cost?\"","\"What do ads say?\"","\"Is it on sale?\""],1,L("Affordability and total cost come first.")),
        q(L("A good alternative to borrowing is:"),["Borrowing more","Saving first or delaying the purchase","Ignoring the cost","Using a loan shark"],1,L("Saving avoids interest entirely.")),
        q(L("Responsible borrowing means:"),["Borrowing the maximum offered","Borrowing only what you need","Skipping the terms","Borrowing for impulse buys"],1,L("Take only what you need and understand it."))
      ],
      mini:{ prompt:L("Apply the 5-question borrowing checklist to a real decision (e.g., a phone). What's your conclusion?") }
    }
  ],
  overview:[
    q(L("Borrowing commits your:"),["Past savings","Future income","Friends' money","Nothing"],1,L("Repayments come from future income."),["6.1"]),
    q(L("An education loan is usually:"),["Bad debt","Good (productive) debt","A scam","Free money"],1,L("It can raise future earning power."),["6.2"]),
    q(L("Borrow ₹10,000 at 10% for a year; total repaid is:"),["₹10,000","₹11,000","₹9,000","₹1,000"],1,L("Principal + ₹1,000 interest."),["6.3"]),
    q(L("Choosing a longer loan term generally:"),["Lowers total interest","Raises total interest","Removes interest","Repays instantly"],1,L("More months means more interest."),["6.4"]),
    q(L("On-time payments mainly improve your:"),["Height","Credit score","Income","Luck"],1,L("Reliability builds credit."),["6.5"]),
    q(L("Paying only the credit-card minimum tends to:"),["Clear debt fast","Keep you in debt for years","Earn you money","Lower the price"],1,L("Interest keeps the balance high."),["6.6"]),
    q(L("BNPL mainly encourages:"),["Saving","Overspending via delayed payment","Higher income","Lower prices"],1,L("Delayed pain → more spending."),["6.7"]),
    q(L("Borrowing to repay other debt is a sign of:"),["Good planning","A debt trap","Wealth","Saving"],1,L("It's a classic debt-cycle red flag."),["6.8"]),
    q(L("Before borrowing, the FIRST question is:"),["\"What's newest?\"","\"Do I truly need this and can I afford it?\"","\"What colour?\"","\"What do friends think?\""],1,L("Need and affordability come first."),["6.9"])
  ],
  project: L("Borrowing decision challenge: for buying a laptop, paying for education, funding a business and buying luxury items — decide if borrowing is appropriate, calculate costs, identify risks and recommend a decision.")
});

/* =======================================================================
   MODULE 7 — Protecting Yourself: Risk, Insurance & Scams
   ======================================================================= */
Curriculum.modules.push({
  id:"7",
  icon:"🛡️",
  level:"Advanced",
  title: L("Risk, Insurance & Scams","जोखिम, बीमा और ठगी"),
  tagline: L("Life is uncertain. Learn to manage risk and never get scammed.","जीवन अनिश्चित है। जोखिम संभालना सीखें और कभी न ठगे जाएँ।"),
  bigIdea: L("Life is uncertain — illness, accidents, theft or fraud can create big financial trouble. Risk can't be removed but it can be managed through good habits, emergency savings, insurance and scam awareness.",
             "जीवन अनिश्चित है — बीमारी, दुर्घटना, चोरी या ठगी बड़ी वित्तीय परेशानी ला सकती है। जोखिम मिटाया नहीं जा सकता पर अच्छी आदतों, बचत, बीमा और सतर्कता से संभाला जा सकता है।"),
  essentials:[
    L("What is financial risk?"), L("Why do people need insurance?"),
    L("How does insurance work?"), L("How can people protect themselves from fraud?")
  ],
  outcomes:[
    L("Define financial risk and identify common risks"), L("Explain the purpose of insurance"),
    L("Distinguish major types of insurance"), L("Understand premiums, claims and coverage"),
    L("Identify common scams and warning signs"), L("Build a personal risk-management plan")
  ],
  learn:[
    L("Identifying and ranking risks with a risk matrix"),
    L("How insurance pools risk — health, life and property"),
    L("Spotting scams, Ponzi schemes and unrealistic returns"),
    L("Building your four-layer personal protection plan")
  ],
  lessons:[
    {
      id:"7.1", title:L("Understanding Risk","जोखिम को समझना"),
      objectives:[L("Define risk"),L("Identify common financial risks"),L("Explain why risk management matters")],
      blocks:[
        B.p("You can budget perfectly, save diligently and avoid bad debt — and still be knocked off course by a single unexpected event: an illness, an accident, a theft, a scam. Life is uncertain, and uncertainty is a financial force you have to plan for, not just hope away. This module is about protecting everything you've built. The good news: while you can't remove risk, you absolutely can manage it — and this first lesson gives you the framework for doing so.",
            "आप बजट परफेक्ट बना सकते, लगन से बचा सकते और बुरे कर्ज़ से बच सकते हैं — और फिर भी एक अप्रत्याशित घटना से रास्ते से हट सकते हैं: बीमारी, दुर्घटना, चोरी, ठगी। जीवन अनिश्चित है, और अनिश्चितता एक वित्तीय शक्ति है जिसकी योजना बनानी होती है, सिर्फ़ उम्मीद नहीं। यह मॉड्यूल आपके बनाए सब कुछ की रक्षा के बारे में है। अच्छी बात: जोखिम हटा नहीं सकते, पर उसे संभाल ज़रूर सकते हैं।"),

        B.h("1.1 What is risk?","1.1 जोखिम क्या है?"),
        B.def("Risk is the possibility that an event causes you loss, harm or financial difficulty — the chance that something important could go wrong. It's not a certainty; it's a 'maybe' that you prepare for.",
              "जोखिम वह संभावना है कि कोई घटना आपको नुक़सान, हानि या वित्तीय कठिनाई पहुँचाए — यह आशंका कि कुछ ज़रूरी ग़लत हो सकता है। यह निश्चितता नहीं; यह एक 'शायद' है जिसके लिए आप तैयारी करते हैं।"),
        B.p("Risk surrounds everyday life, and most of it has a financial cost attached. A few common examples:",
            "जोखिम रोज़मर्रा के जीवन को घेरे रहता है, और इसमें ज़्यादातर के साथ एक वित्तीय लागत जुड़ी होती है। कुछ आम उदाहरण:"),
        B.ul([L("Losing or breaking your phone","फ़ोन खोना या टूटना"),
              L("Falling ill or having an accident","बीमार पड़ना या दुर्घटना"),
              L("Being unable to work and losing income","काम न कर पाना और आय खोना"),
              L("Damage to your home or belongings","घर या सामान को नुक़सान"),
              L("Identity theft or a financial scam","पहचान चोरी या वित्तीय ठगी")]),

        B.h("1.2 The main types of financial risk","1.2 वित्तीय जोखिम के मुख्य प्रकार"),
        B.p("It helps to group risks into a few types, so you can think about each one and make sure none is left unguarded:",
            "जोखिमों को कुछ प्रकारों में बाँटना मदद करता है, ताकि आप हर एक पर सोच सकें और सुनिश्चित कर सकें कि कोई असुरक्षित न रहे:"),
        B.table([L("Type","प्रकार"),L("Example","उदाहरण")],[
          [L("Health risk","स्वास्थ्य जोखिम"),L("Illness or injury, and its medical costs","बीमारी या चोट, और उसकी चिकित्सा लागत")],
          [L("Property risk","संपत्ति जोखिम"),L("Damage to or loss of your belongings","सामान को नुक़सान या नुक़सान")],
          [L("Income risk","आय जोखिम"),L("Losing your job or ability to earn","नौकरी या कमाने की क्षमता खोना")],
          [L("Fraud risk","धोखाधड़ी जोखिम"),L("Scams and theft of money or information","पैसे या जानकारी की ठगी और चोरी")]
        ]),

        B.h("1.3 The four ways to manage any risk","1.3 किसी भी जोखिम को संभालने के चार तरीक़े"),
        B.p("For every risk you face, you have exactly four possible responses. The skill of risk management is simply choosing the right one for each situation — and you already use all four in daily life without naming them:",
            "हर जोखिम के लिए आपके पास ठीक चार संभावित प्रतिक्रियाएँ हैं। जोखिम प्रबंधन का कौशल बस हर स्थिति के लिए सही चुनना है — और आप इन चारों को रोज़ बिना नाम दिए इस्तेमाल करते हैं:"),
        B.table([L("Approach","तरीक़ा"),L("What it means","मतलब"),L("Everyday example","रोज़मर्रा उदाहरण")],[
          [L("Avoid","टालें"),L("Don't take the risk at all","जोखिम बिल्कुल न लें"),L("Not lending money you can't afford to lose","ऐसा पैसा उधार न देना जो खो न सकें")],
          [L("Reduce","घटाएँ"),L("Lower the chance it happens","होने की संभावना घटाएँ"),L("Locking your bike, using strong passwords","बाइक लॉक, मज़बूत पासवर्ड")],
          [L("Transfer","स्थानांतरित करें"),L("Pass the cost to someone else — insurance","लागत किसी और को — बीमा"),L("Health insurance covering a big hospital bill","बड़े अस्पताल बिल को कवर करता स्वास्थ्य बीमा")],
          [L("Accept","स्वीकारें"),L("Keep a buffer for small risks","छोटे जोखिम के लिए बफ़र"),L("An emergency fund for a cracked screen","टूटी स्क्रीन के लिए आपात फंड")]
        ])
      ],
      key:[L("Risk is the chance something costly goes wrong."),L("Types include health, property, income and fraud risk."),L("Manage risk by avoiding, reducing, transferring or accepting it.")],
      quiz:[
        q(L("Risk is best defined as:"),["A guaranteed loss","The possibility of loss or harm","A type of insurance","A scam"],1,L("Risk is a possibility, not a certainty.")),
        q(L("Using insurance to handle a risk is which approach?"),["Avoid","Reduce","Transfer","Accept"],2,L("Insurance transfers risk to the insurer.")),
        q(L("Losing income because you can't work is:"),["Property risk","Income risk","Fraud risk","No risk"],1,L("That's income risk.")),
        q(L("Installing a lock to lower theft chances is:"),["Transferring risk","Reducing risk","Accepting risk","Ignoring risk"],1,L("It lowers the likelihood — reducing risk."))
      ],
      mini:{ prompt:L("List four risks you face. For each, choose: avoid, reduce, transfer or accept.") }
    },
    {
      id:"7.2", title:L("Managing Risk in Everyday Life","रोज़मर्रा में जोखिम प्रबंधन"),
      objectives:[L("Apply risk-management strategies"),L("Evaluate ways to reduce risk"),L("Use a risk matrix")],
      blocks:[
        B.p("Knowing the four ways to manage risk is useful, but real protection comes from two practical skills: preventing the risks you can, and figuring out which remaining risks are worth spending money to protect against. This lesson gives you both — a set of everyday prevention habits, and a simple tool (the risk matrix) for deciding where to focus your limited protection money.",
            "जोखिम संभालने के चार तरीक़े जानना उपयोगी है, पर असली सुरक्षा दो व्यावहारिक कौशलों से आती है: जिन जोखिमों को रोक सकते हैं उन्हें रोकना, और यह तय करना कि बचे जोखिमों में से किनसे बचने पर पैसा खर्च करना सार्थक है। यह पाठ दोनों देता है — रोज़मर्रा की रोकथाम आदतें, और एक सरल उपकरण (जोखिम मैट्रिक्स) यह तय करने को कि अपना सीमित सुरक्षा-पैसा कहाँ लगाएँ।"),

        B.h("2.1 Prevention: stop risks before they start","2.1 रोकथाम: जोखिमों को शुरू होने से पहले रोकें"),
        B.p("Many risks can be made far less likely with simple, mostly free habits. This is the cheapest layer of protection there is, so it's always where you start:",
            "कई जोखिमों को सरल, ज़्यादातर मुफ़्त आदतों से काफ़ी कम संभावित बनाया जा सकता है। यह सुरक्षा की सबसे सस्ती परत है, इसलिए शुरुआत हमेशा यहीं से:"),
        B.ul([L("Health — exercise, regular check-ups, basic safety","स्वास्थ्य — व्यायाम, नियमित जाँच, बुनियादी सुरक्षा"),
              L("Property — locks, alarms, keeping backups of important things","संपत्ति — ताले, अलार्म, ज़रूरी चीज़ों का बैकअप"),
              L("Digital — strong, unique passwords and two-factor authentication","डिजिटल — मज़बूत, अनूठे पासवर्ड और दो-कारक प्रमाणीकरण"),
              L("Financial — savings, budgeting and an emergency fund","वित्तीय — बचत, बजट और आपातकालीन फंड")]),

        B.h("2.2 The risk matrix: likelihood × impact","2.2 जोखिम मैट्रिक्स: संभावना × प्रभाव"),
        B.p("You can't pay to protect against everything, so you need a way to prioritise. Score each risk on two questions: how LIKELY is it to happen, and how big would the IMPACT be if it did? Plotting risks this way instantly shows you which ones deserve your attention and money:",
            "आप हर चीज़ से बचने का भुगतान नहीं कर सकते, इसलिए प्राथमिकता तय करने का तरीक़ा चाहिए। हर जोखिम को दो सवालों पर आँकें: यह होने की संभावना कितनी है, और हुआ तो प्रभाव कितना बड़ा होगा? जोखिमों को इस तरह रखना तुरंत दिखाता है कि किन्हें आपका ध्यान और पैसा चाहिए:"),
        B.table([L("Risk","जोखिम"),L("Likelihood","संभावना"),L("Impact","प्रभाव")],[
          [L("Lost or broken phone","फ़ोन खोना/टूटना"),L("Medium","मध्यम"),L("Medium","मध्यम")],
          [L("House fire","घर में आग"),L("Low","कम"),L("High","ऊँचा")],
          [L("Minor illness","मामूली बीमारी"),L("High","ऊँची"),L("Medium","मध्यम")]
        ]),
        B.idea("Use the matrix to decide your response. High-likelihood OR high-impact risks deserve real protection. Rare-but-devastating events (a fire, a major hospital stay) are exactly what insurance is for — one of them could wipe out years of savings, so you transfer that risk for a small premium. Cheap, frequent risks (a cracked screen) are better handled by your emergency fund than by insurance.",
               "प्रतिक्रिया तय करने को मैट्रिक्स इस्तेमाल करें। ऊँची-संभावना या ऊँचे-प्रभाव वाले जोखिमों को असली सुरक्षा चाहिए। दुर्लभ पर विनाशकारी घटनाएँ (आग, बड़ा अस्पताल) ठीक वही हैं जिनके लिए बीमा है — इनमें से एक वर्षों की बचत मिटा सकती है, इसलिए उस जोखिम को छोटे प्रीमियम पर स्थानांतरित करें। सस्ते, बार-बार के जोखिम (टूटी स्क्रीन) बीमा से बेहतर आपात फंड से संभाले जाते हैं।")
      ],
      key:[L("Reduce risk with everyday prevention habits."),L("Rank risks by likelihood and impact."),L("Insure against rare but high-impact events.")],
      quiz:[
        q(L("A risk matrix ranks risks by:"),["Colour and size","Likelihood and impact","Name and date","Cost only"],1,L("Likelihood × impact guides priorities.")),
        q(L("A rare but devastating risk (e.g., house fire) is best handled by:"),["Ignoring it","Insurance","Spending more","Hoping"],1,L("Insurance covers low-likelihood, high-impact risks.")),
        q(L("Two-factor authentication mainly reduces:"),["Health risk","Digital/fraud risk","Property fire","Income risk"],1,L("It protects digital accounts."))
      ],
      mini:{ prompt:L("Make your own 3-row risk matrix with Likelihood and Impact, and a protection idea for each.") }
    },
    {
      id:"7.3", title:L("Insurance Basics","बीमा की बुनियाद"),
      objectives:[L("Define insurance"),L("Understand how it works"),L("Explain key terms")],
      blocks:[
        B.p("Insurance is how you handle the rare-but-devastating risks from the last lesson — the ones too big to pay for yourself. It can seem confusing or even like a waste of money, but the idea behind it is beautifully simple and fair. Once you understand how insurance actually works and learn its handful of key terms, you can choose cover wisely and avoid both being uninsured against disaster and over-paying for things you don't need.",
            "बीमा वही तरीक़ा है जिससे आप पिछले पाठ के दुर्लभ-पर-विनाशकारी जोखिमों को संभालते हैं — वे जो ख़ुद चुकाने को बहुत बड़े हैं। यह उलझा या पैसे की बर्बादी जैसा लग सकता है, पर इसके पीछे का विचार ख़ूबसूरती से सरल और न्यायसंगत है। बीमा असल में कैसे काम करता है यह समझकर और इसके कुछ मुख्य शब्द सीखकर, आप समझदारी से कवर चुन सकते हैं।"),

        B.h("3.1 What is insurance, really?","3.1 बीमा असल में क्या है?"),
        B.def("Insurance is a shared-risk arrangement: a large group of people each pay a small amount (a premium) into a common pool, and when one of them suffers a covered loss, the pool pays for it. You're swapping a small, certain cost for protection against a large, unlikely one.",
              "बीमा एक साझा-जोखिम व्यवस्था है: लोगों का बड़ा समूह हर एक छोटी राशि (प्रीमियम) एक साझा पूल में डालता है, और जब उनमें से किसी को कवर किया नुक़सान होता है, तो पूल उसे चुकाता है। आप एक छोटी, निश्चित लागत को एक बड़ी, असंभव लागत से सुरक्षा के बदले बदल रहे होते हैं।"),
        B.p("Here's why it's fair, not a scam: in any year, most people in the pool won't face the big disaster, so their premiums help pay for the unlucky few who do. Next year it might be you who needs help. Everyone trades a little certainty for protection against catastrophe — which is exactly what you want for risks you couldn't possibly afford alone.",
            "यह क्यों न्यायसंगत है, ठगी नहीं: किसी भी साल पूल के ज़्यादातर लोगों को बड़ी आपदा नहीं होती, इसलिए उनका प्रीमियम कुछ बदक़िस्मतों की मदद करता है। अगले साल मदद की ज़रूरत आपको हो सकती है। हर कोई थोड़ी निश्चितता को आपदा से सुरक्षा के बदले देता है — ठीक वही जो आप उन जोखिमों के लिए चाहते हैं जिन्हें अकेले वहन नहीं कर सकते।"),

        B.h("3.2 The key insurance terms","3.2 बीमा के मुख्य शब्द"),
        B.p("Five words appear in every insurance policy. Knowing them lets you read and compare any policy with confidence — and the last one, exclusions, is the one most people skip and later regret:",
            "हर बीमा पॉलिसी में पाँच शब्द आते हैं। इन्हें जानना आपको किसी भी पॉलिसी को आत्मविश्वास से पढ़ने-तुलना करने देता है — और आख़िरी, अपवाद, वही है जिसे ज़्यादातर लोग छोड़ देते हैं और बाद में पछताते हैं:"),
        B.table([L("Term","शब्द"),L("Meaning","मतलब")],[
          [L("Premium","प्रीमियम"),L("The regular payment you make for the cover","कवर के लिए आपका नियमित भुगतान")],
          [L("Policy","पॉलिसी"),L("The insurance contract and its rules","बीमा अनुबंध और उसके नियम")],
          [L("Coverage","कवरेज"),L("What the policy actually protects","पॉलिसी असल में क्या बचाती है")],
          [L("Claim","दावा"),L("Your request for the insurer to pay after a loss","नुक़सान के बाद बीमाकर्ता से भुगतान का अनुरोध")],
          [L("Exclusion","अपवाद"),L("Situations the policy will NOT pay for — always read these","जिन स्थितियों में पॉलिसी भुगतान नहीं करेगी — हमेशा पढ़ें")]
        ]),
        B.warn("Myth: \"If I never make a claim, my insurance was wasted.\" Reality: insurance buys protection and peace of mind, not a guaranteed payout. It's like a helmet you hope never to crash in — you didn't 'waste' money because you stayed safe; you paid for the security of being covered if the worst had happened.",
               "मिथक: \"अगर मैंने कभी दावा नहीं किया, तो मेरा बीमा बर्बाद हुआ।\" सच: बीमा सुरक्षा और मन की शांति ख़रीदता है, गारंटीड भुगतान नहीं। यह उस हेलमेट जैसा है जिसमें आप कभी दुर्घटना न चाहें — सुरक्षित रहने से आपने पैसा 'बर्बाद' नहीं किया; आपने सबसे बुरा होने पर कवर रहने की सुरक्षा के लिए भुगतान किया।")
      ],
      key:[L("Insurance pools many small payments to cover big losses."),L("Know the terms: premium, policy, coverage, claim, exclusion."),L("Not claiming isn't 'waste' — you paid for protection.")],
      quiz:[
        q(L("The regular payment you make for insurance is the:"),["Claim","Premium","Exclusion","Policy"],1,L("The premium buys your coverage.")),
        q(L("Insurance works by:"),["Preventing all bad events","Pooling risk among many people","Doubling your money","Avoiding all costs"],1,L("Many contribute; the unlucky are helped.")),
        q(L("A request for compensation after a loss is a:"),["Premium","Claim","Policy","Exclusion"],1,L("That's a claim.")),
        q(L("\"I never claimed, so it was wasted\" is:"),["True","A myth — you paid for protection","A law","Always correct"],1,L("Protection has value even unused."))
      ],
      mini:{ prompt:L("Match these in your own words: premium, claim, coverage, exclusion — with a simple example each.") }
    },
    {
      id:"7.4", title:L("Health Insurance","स्वास्थ्य बीमा"),
      objectives:[L("Understand health insurance"),L("Explain why medical costs are a risk"),L("Evaluate benefits and limits")],
      blocks:[
        B.p("Of all the types of insurance, health cover is the one that matters most for ordinary families — and the one most likely to save you from financial ruin. In India, a single serious hospitalisation is one of the biggest reasons families fall into debt. This lesson explains why health insurance should usually be your first insurance priority, and how even people on low incomes can get it.",
            "सभी प्रकार के बीमा में, स्वास्थ्य कवर आम परिवारों के लिए सबसे ज़रूरी है — और वित्तीय बर्बादी से बचाने की सबसे ज़्यादा संभावना वाला। भारत में एक गंभीर अस्पताल-भर्ती परिवारों के कर्ज़ में गिरने के सबसे बड़े कारणों में से एक है। यह पाठ बताता है कि स्वास्थ्य बीमा आम तौर पर आपकी पहली बीमा-प्राथमिकता क्यों होना चाहिए, और कम आय वाले लोग भी इसे कैसे पा सकते हैं।"),

        B.h("4.1 Why health insurance matters so much","4.1 स्वास्थ्य बीमा इतना ज़रूरी क्यों"),
        B.p("Medical treatment can be extremely expensive, and unexpected illness or accident can strike anyone, at any time, with no warning. A single hospital stay — surgery, intensive care, a long treatment — can cost more than a family earns in a year. Health insurance covers exactly this: hospitalisation, surgery, treatment and emergency care, turning a potentially ruinous bill into a small, manageable premium.",
            "चिकित्सा बेहद महँगी हो सकती है, और अप्रत्याशित बीमारी या दुर्घटना किसी को भी, कभी भी, बिना चेतावनी आ सकती है। एक अस्पताल-भर्ती — सर्जरी, गहन देखभाल, लंबा इलाज — परिवार की साल भर की कमाई से ज़्यादा पड़ सकती है। स्वास्थ्य बीमा ठीक इसी को कवर करता है: भर्ती, सर्जरी, इलाज और आपातकालीन देखभाल, जो संभावित बर्बाद करने वाले बिल को छोटे, संभालने योग्य प्रीमियम में बदल देता है।"),
        B.caseb("Two families face the identical medical emergency — a ₹2 lakh hospital bill. The insured family pays a small premium and the insurer covers most of the bill; life carries on. The uninsured family must drain years of savings and then borrow the rest, often at high interest — one event sets them back for years. The only difference was a modest insurance premium.",
                "दो परिवार एक जैसी मेडिकल आपात का सामना करते हैं — ₹2 लाख का अस्पताल बिल। बीमित परिवार छोटा प्रीमियम चुकाता है और बीमाकर्ता ज़्यादातर बिल कवर करता है; ज़िंदगी चलती रहती है। बिना बीमा वाले परिवार को सालों की बचत ख़र्च कर फिर बाक़ी उधार लेना पड़ता है, अक्सर ऊँचे ब्याज पर — एक घटना उन्हें वर्षों पीछे कर देती है। फ़र्क़ सिर्फ़ एक मामूली बीमा प्रीमियम का था।"),

        B.h("4.2 How to get covered — including for free","4.2 कवर कैसे पाएँ — मुफ़्त भी"),
        B.p("Crucially, you don't have to be well-off to be protected. India's government scheme Ayushman Bharat (PM-JAY) offers eligible families health cover of up to ₹5 lakh per year at no cost — so the first step is to check whether you or your family qualify. If not, even a modest private health policy is one of the most valuable purchases a young earner can make.",
            "ज़रूरी बात: सुरक्षित होने के लिए संपन्न होना ज़रूरी नहीं। भारत की सरकारी योजना आयुष्मान भारत (PM-JAY) पात्र परिवारों को ₹5 लाख/साल तक स्वास्थ्य कवर मुफ़्त देती है — इसलिए पहला कदम है जाँचना कि आप या परिवार पात्र हैं या नहीं। नहीं तो, एक मामूली निजी स्वास्थ्य पॉलिसी भी युवा कमाने वाले की सबसे क़ीमती खरीद में से एक है।"),
        B.warn("Coverage always varies — no policy pays for everything, and some treatments or pre-existing conditions may be excluded. Before buying, always check exactly what a policy covers AND what it excludes, so there are no nasty surprises at the hospital counter.",
               "कवरेज हमेशा अलग होती है — कोई पॉलिसी सब कुछ नहीं चुकाती, और कुछ इलाज या पहले से मौजूद बीमारियाँ अपवाद हो सकती हैं। ख़रीदने से पहले हमेशा जाँचें कि पॉलिसी ठीक क्या कवर करती है और क्या अपवाद है, ताकि अस्पताल काउंटर पर कोई बुरा झटका न हो।")
      ],
      key:[L("Medical costs are a major, unpredictable risk."),L("Health insurance reduces the financial burden of treatment."),L("Coverage varies — read what's included and excluded.")],
      quiz:[
        q(L("Health insurance mainly protects against:"),["Phone theft","High medical costs","Job boredom","Bad weather"],1,L("It covers expensive medical events.")),
        q(L("A benefit of health insurance is:"),["It prevents illness","It reduces the cost of treatment","It pays your salary","It doubles money"],1,L("It lowers the financial burden, not the illness itself.")),
        q(L("Before buying a policy you should check the:"),["Logo","Coverage and exclusions","Colour","Ad"],1,L("Know what is and isn't covered."))
      ],
      mini:{ prompt:L("Why might a low-income family especially benefit from even basic health cover? Write 2–3 sentences.") }
    },
    {
      id:"7.5", title:L("Life Insurance","जीवन बीमा"),
      objectives:[L("Understand the purpose of life insurance"),L("Identify who may need it"),L("Explain its role in planning")],
      blocks:[
        B.p("Life insurance is the most misunderstood type of cover — partly because its name is confusing. It isn't really insurance on your life for you; it's protection for the PEOPLE WHO DEPEND ON YOUR INCOME, in case you're no longer there to provide it. Understanding this one shift makes everything about life insurance clear: who needs it, who doesn't, and how to buy the right kind without overpaying.",
            "जीवन बीमा सबसे ग़लत-समझा कवर है — कुछ हद तक इसके भ्रामक नाम के कारण। यह सचमुच आपके लिए आपके जीवन का बीमा नहीं; यह उन लोगों की सुरक्षा है जो आपकी आय पर निर्भर हैं, इस स्थिति में कि आप उसे देने को न रहें। यह एक बदलाव समझना जीवन बीमा की हर बात साफ़ कर देता है: किसे चाहिए, किसे नहीं, और सही प्रकार बिना ज़्यादा भुगतान के कैसे ख़रीदें।"),

        B.h("5.1 What is life insurance, and who is it for?","5.1 जीवन बीमा क्या है, और किसके लिए?"),
        B.def("Life insurance pays a sum of money to your chosen family members (your beneficiaries or dependents) if you die. Its purpose is to replace your income so the people who relied on you can still pay for food, rent, education and debts.",
              "जीवन बीमा आपके चुने परिवार-सदस्यों (आपके लाभार्थी या आश्रित) को एक राशि देता है यदि आपकी मृत्यु हो जाए। इसका उद्देश्य आपकी आय की जगह लेना है ताकि आप पर निर्भर लोग फिर भी खाना, किराया, शिक्षा और कर्ज़ चुका सकें।"),
        B.p("This tells you exactly who needs it: people who have others depending on their income — children, a spouse, ageing parents — or significant debts that family would inherit. And it tells you who probably doesn't: a single young person with no dependents and no debts has little need for life insurance yet, and shouldn't be pressured into buying it.",
            "यह ठीक बताता है किसे चाहिए: जिनकी आय पर दूसरे निर्भर हैं — बच्चे, जीवनसाथी, बुज़ुर्ग माता-पिता — या बड़े कर्ज़ जो परिवार को विरासत में मिलेंगे। और यह बताता है किसे शायद नहीं: बिना आश्रित और बिना कर्ज़ वाले अकेले युवा को अभी जीवन बीमा की कम ज़रूरत है, और उसे ख़रीदने का दबाव नहीं डालना चाहिए।"),

        B.h("5.2 Choosing the right kind: keep it simple","5.2 सही प्रकार चुनना: सरल रखें"),
        B.p("If you do need life cover, the simplest and most cost-effective choice is TERM insurance — pure protection that pays out if you die during the policy term, for a very low premium. Avoid expensive 'investment + insurance' combo products (endowment plans, ULIPs) as a beginner; they bundle two jobs and usually do both poorly. The wiser approach is to keep insurance and investing separate: buy cheap term cover for protection, and invest the money you save elsewhere.",
            "अगर जीवन कवर चाहिए, तो सबसे सरल और किफ़ायती चुनाव है टर्म बीमा — शुद्ध सुरक्षा जो पॉलिसी अवधि में मृत्यु पर भुगतान करती है, बहुत कम प्रीमियम पर। शुरुआती के रूप में महँगे 'निवेश + बीमा' कॉम्बो उत्पादों (एंडोमेंट, ULIP) से बचें; ये दो काम जोड़ते हैं और आम तौर पर दोनों ख़राब करते हैं। समझदार तरीक़ा है बीमा और निवेश अलग रखना: सुरक्षा को सस्ता टर्म कवर ख़रीदें, और बचा पैसा कहीं और निवेश करें।"),
        B.warn("Myth: 'everyone needs the same amount of life insurance.' Reality: the right amount depends entirely on your situation — how many people depend on you, what they'd need, and what debts you'd leave. More dependents and bigger obligations mean more cover; none means none needed yet.",
               "मिथक: 'हर किसी को एक जैसा जीवन बीमा चाहिए।' सच: सही राशि पूरी तरह आपकी स्थिति पर निर्भर — कितने लोग आप पर निर्भर हैं, उन्हें क्या चाहिए, और कौन से कर्ज़ छोड़ेंगे। ज़्यादा आश्रित और बड़े दायित्व यानी ज़्यादा कवर; कोई नहीं यानी अभी ज़रूरत नहीं।")
      ],
      key:[L("Life insurance protects dependents from income loss."),L("It matters most for those with people relying on them."),L("The right amount depends on your situation.")],
      quiz:[
        q(L("Life insurance mainly protects:"),["Your phone","Your dependents after your death","Your car","Your savings interest"],1,L("It supports those who depend on your income.")),
        q(L("Who most needs life insurance?"),["A single teen with no dependents","A parent supporting children","A person with no obligations","Nobody"],1,L("Dependents create the need.")),
        q(L("The right amount of life cover:"),["Is the same for everyone","Varies with dependents and obligations","Is always zero","Is decided by ads"],1,L("It depends on your responsibilities."))
      ],
      mini:{ prompt:L("Describe one person who clearly needs life insurance and one who probably doesn't — and why.") }
    },
    {
      id:"7.6", title:L("Property Insurance","संपत्ति बीमा"),
      objectives:[L("Understand property insurance"),L("Identify common covered risks"),L("Evaluate protection strategies")],
      blocks:[
        B.p("Health and life insurance protect your body and your family; property insurance protects your THINGS — especially the valuable ones whose loss you couldn't easily absorb. For many people, their most important possession is also the one that earns their living, which makes protecting it a financial priority, not a luxury. This lesson shows you what property insurance covers and how to decide what's worth insuring.",
            "स्वास्थ्य और जीवन बीमा आपके शरीर और परिवार की रक्षा करते हैं; संपत्ति बीमा आपकी चीज़ों की — ख़ासकर उन क़ीमती चीज़ों की जिनका नुक़सान आप आसानी से नहीं झेल सकते। कई लोगों के लिए उनकी सबसे ज़रूरी संपत्ति वही होती है जो उनकी रोज़ी कमाती है, जिससे उसकी रक्षा विलासिता नहीं, वित्तीय प्राथमिकता बन जाती है। यह पाठ बताता है कि संपत्ति बीमा क्या कवर करता है और किसका बीमा करना सार्थक है यह कैसे तय करें।"),

        B.h("6.1 What property insurance protects","6.1 संपत्ति बीमा क्या बचाता है"),
        B.p("Property insurance covers your physical assets — a home, a vehicle, a business, valuable belongings — against sudden, expensive damage or loss. Commonly covered risks include fire, theft, natural disasters and accidental damage. Its job is to protect you from a large, unexpected replacement cost that could otherwise wipe out your savings or force you into debt.",
            "संपत्ति बीमा आपकी भौतिक संपत्ति — घर, वाहन, व्यवसाय, क़ीमती सामान — को अचानक, महँगे नुक़सान या हानि से बचाता है। आम तौर पर कवर जोखिम: आग, चोरी, प्राकृतिक आपदा और आकस्मिक क्षति। इसका काम आपको बड़ी, अप्रत्याशित प्रतिस्थापन लागत से बचाना है जो वरना आपकी बचत मिटा सकती या कर्ज़ में डाल सकती है।"),

        B.h("6.2 Insure what you couldn't afford to replace","6.2 जो बदल न सकें उसका बीमा करें"),
        B.p("Decide what to insure by asking how badly its loss would hurt. The top priority is anything that EARNS your income or provides your shelter — because losing it stops the money or the roof. For a delivery rider, that's the two-wheeler; for a tailor, the sewing machine and stock; for a family, the home. Protecting these isn't optional — they're the foundation everything else stands on.",
            "किसका बीमा करें यह तय करें इस सवाल से कि उसका नुक़सान कितना चोट पहुँचाएगा। सर्वोच्च प्राथमिकता वह है जो आपकी आय कमाता या आश्रय देता है — क्योंकि उसे खोना पैसा या छत रोक देता है। डिलीवरी राइडर के लिए दोपहिया; दर्ज़ी के लिए सिलाई मशीन और माल; परिवार के लिए घर। इनकी रक्षा वैकल्पिक नहीं — ये वह नींव हैं जिस पर बाक़ी सब टिका है।"),
        B.caseb("A delivery rider's two-wheeler is destroyed in an accident. With insurance (beyond the legally-required third-party cover), the bike is repaired or replaced and they're back earning within days. Without it, the very thing that paid their bills is gone, and they must borrow to replace it — a small premium would have protected their entire livelihood.",
                "एक डिलीवरी राइडर का दोपहिया दुर्घटना में नष्ट हो जाता है। बीमा के साथ (कानूनी थर्ड-पार्टी से आगे), बाइक की मरम्मत/प्रतिस्थापन होता है और वे कुछ दिनों में फिर कमाने लगते हैं। बिना इसके, वही चीज़ जो बिल चुकाती थी चली जाती है, और उन्हें बदलने को उधार लेना पड़ता है — एक छोटा प्रीमियम उनकी पूरी रोज़ी बचा लेता।")
      ],
      key:[L("Property insurance covers physical assets."),L("Common covered risks: fire, theft, disasters, damage."),L("It protects against large, sudden replacement costs.")],
      quiz:[
        q(L("Property insurance covers:"),["Your mood","Physical assets like homes and vehicles","Your exam results","Your friendships"],1,L("It protects physical belongings.")),
        q(L("A commonly covered property risk is:"),["Boredom","Fire or theft","A bad grade","Slow internet"],1,L("Fire, theft and disasters are typical.")),
        q(L("Property insurance mainly protects against:"),["Small daily costs","Large replacement costs","Interest charges","Taxes"],1,L("It cushions big, sudden losses."))
      ],
      mini:{ prompt:L("List two belongings worth protecting and one low-cost way (besides insurance) to reduce their risk.") }
    },
    {
      id:"7.7", title:L("Financial Scams & Fraud","वित्तीय ठगी और धोखाधड़ी"),
      objectives:[L("Identify common scam types"),L("Understand how scammers operate"),L("Recognise warning signs")],
      blocks:[
        B.p("Insurance protects you from accidents of fate; this lesson protects you from accidents of trust — scams. Financial fraud is everywhere now, targeting people of every age and income, and scammers are skilled professionals who study human psychology. But you have a powerful advantage: almost every scam relies on the same emotional tricks and the same red flags. Learn to recognise them and you become a very hard target.",
            "बीमा आपको भाग्य की दुर्घटनाओं से बचाता है; यह पाठ आपको भरोसे की दुर्घटनाओं — ठगी — से बचाता है। वित्तीय धोखाधड़ी अब हर जगह है, हर उम्र और आय के लोगों को निशाना बनाती, और ठग कुशल पेशेवर हैं जो मानव मनोविज्ञान पढ़ते हैं। पर आपके पास एक ताक़तवर फ़ायदा है: लगभग हर ठगी वही भावनात्मक चालें और वही खतरे इस्तेमाल करती है। इन्हें पहचानना सीखें और आप बहुत मुश्किल निशाना बन जाते हैं।"),

        B.h("7.1 What is a financial scam?","7.1 वित्तीय ठगी क्या है?"),
        B.def("A scam is a deliberate deception designed to trick you into handing over your money or your information. The scammer's whole skill is making a lie feel trustworthy and urgent enough that you act before you think.",
              "ठगी एक जानबूझकर किया धोखा है जो आपको चालाकी से अपना पैसा या जानकारी सौंपने पर मजबूर करता है। ठग का पूरा कौशल एक झूठ को इतना भरोसेमंद और ज़रूरी बना देना है कि आप सोचने से पहले कार्रवाई कर दें।"),
        B.p("Underneath, every scam works the same way — it attacks your EMOTIONS, not your logic. Scammers deliberately trigger fear, greed, urgency or trust, because a flood of emotion switches off careful thinking. That's the secret weakness all scams share, and your single best defence is to slow down whenever a money message makes you feel a sudden rush.",
            "अंदर से, हर ठगी एक ही तरह काम करती है — यह आपकी भावनाओं पर हमला करती है, तर्क पर नहीं। ठग जानबूझकर डर, लालच, जल्दबाज़ी या भरोसा जगाते हैं, क्योंकि भावनाओं की बाढ़ सावधान सोच बंद कर देती है। यही कमज़ोरी सभी ठगी में समान है, और आपका सबसे अच्छा बचाव है — जब भी कोई पैसे-संदेश अचानक हड़बड़ी कराए, धीमे हो जाएँ।"),

        B.h("7.2 The common scams and their hooks","7.2 आम ठगी और उनके हुक"),
        B.p("Each scam type has a signature 'hook' — the bait it uses. Knowing the hooks lets you recognise an attempt instantly, even a new variation you've never seen:",
            "हर ठगी प्रकार का एक ख़ास 'हुक' होता है — वह चारा जो इस्तेमाल करता है। हुक जानना आपको किसी कोशिश को तुरंत पहचानने देता है, वह भी नई जो कभी न देखी हो:"),
        B.table([L("Scam","ठगी"),L("Its hook","इसका हुक")],[
          [L("Phishing","फ़िशिंग"),L("Fake emails/websites that look official","आधिकारिक दिखते नक़ली ईमेल/वेबसाइट")],
          [L("Lottery / prize scams","लॉटरी/इनाम ठगी"),L("A surprise 'win' that needs a fee to claim","अचानक 'जीत' जिसके लिए फ़ीस")],
          [L("Impersonation","प्रतिरूपण"),L("Pretends to be your bank, an officer, a company","बैंक, अधिकारी, कंपनी का भेस")],
          [L("Job scams","नौकरी ठगी"),L("A fake job that asks for an upfront payment","नक़ली नौकरी जो पहले भुगतान माँगे")],
          [L("Investment scams","निवेश ठगी"),L("'Guaranteed high returns, no risk'","'गारंटीड ऊँचा रिटर्न, बिना जोखिम'")]
        ]),
        B.warn("Memorise these universal red flags — if you see ONE, stop: guaranteed profits or 'no risk' returns, an urgent deadline, a request for your OTP/PIN/password, a demand for upfront payment to receive something, or a message full of spelling and grammar mistakes. Score any suspicious offer with the Scam-Spotter checklist in Tools.",
               "इन सार्वभौमिक खतरों को याद करें — एक भी दिखे तो रुकें: गारंटीड मुनाफ़ा या 'बिना जोखिम' रिटर्न, जल्दबाज़ी की समयसीमा, OTP/PIN/पासवर्ड की माँग, कुछ पाने के लिए पहले भुगतान की माँग, या वर्तनी-व्याकरण की ग़लतियों से भरा संदेश। किसी भी संदिग्ध ऑफ़र को Tools के Scam-Spotter से जाँचें।")
      ],
      key:[L("Scams exploit fear, urgency, greed and trust."),L("Know the common types and their hooks."),L("Red flags: guarantees, urgency, OTP/fee requests.")],
      quiz:[
        q(L("A classic scam red flag is:"),["No pressure","'Guaranteed high returns, no risk'","Clear official contact","Patience"],1,L("Guarantees with no risk are a lie.")),
        q(L("A job that asks for an upfront 'registration fee' is:"),["Normal","Likely a scam","A good deal","Required by law"],1,L("Legitimate jobs don't charge you to start.")),
        q(L("Scammers commonly exploit:"),["Slow thinking","Greed and urgency","Careful checking","Official channels"],1,L("Emotions like greed and urgency cloud judgment."))
      ],
      mini:{ prompt:L("Write down one 'too good to be true' offer you've seen and list every red flag in it.") }
    },
    {
      id:"7.8", title:L("Investment Scams & Ponzi Schemes","निवेश ठगी और पोंज़ी योजनाएँ"),
      objectives:[L("Understand investment fraud"),L("Identify unrealistic promises"),L("Evaluate opportunities critically")],
      blocks:[
        B.p("Of all scams, investment fraud is the most dangerous, because it doesn't target your spare change — it targets your life savings and your dreams of a better future. These scams are dressed up to look sophisticated and trustworthy, often spreading through friends and community, which makes them especially convincing. This lesson teaches you to see through them with a simple set of questions that no genuine scammer can survive.",
            "सभी ठगी में, निवेश धोखाधड़ी सबसे ख़तरनाक है, क्योंकि यह आपके फालतू पैसे को नहीं — आपकी जीवन भर की बचत और बेहतर भविष्य के सपनों को निशाना बनाती है। ये ठगी परिष्कृत और भरोसेमंद दिखने को सजाई जाती हैं, अक्सर दोस्तों और समुदाय के ज़रिए फैलती हैं, जो इन्हें ख़ासकर विश्वसनीय बनाता है। यह पाठ आपको इन्हें भेदना सिखाता है कुछ सरल सवालों से जिन्हें कोई असली ठग नहीं झेल सकता।"),

        B.h("8.1 Why investment scams are so dangerous","8.1 निवेश ठगी इतनी ख़तरनाक क्यों"),
        B.p("Investment scams go straight for your savings and your goals. They lure you with the one thing every investor wishes were real: high returns with little or no risk. They add pressure to 'act fast before the opportunity closes', and often a personal touch — a friend or relative who's already 'making money'. Because the bait is exactly what you want to be true, these scams bypass normal caution.",
            "निवेश ठगी सीधे आपकी बचत और लक्ष्यों पर जाती है। वे आपको उस एक चीज़ से लुभाती हैं जो हर निवेशक चाहता है कि असली हो: कम या बिना जोखिम के ऊँचा रिटर्न। वे 'अवसर बंद होने से पहले जल्दी करें' का दबाव जोड़ती हैं, और अक्सर व्यक्तिगत स्पर्श — कोई दोस्त या रिश्तेदार जो पहले से 'पैसा बना रहा' है। चूँकि चारा ठीक वही है जो आप सच चाहते हैं, ये ठगी सामान्य सावधानी को पार कर जाती हैं।"),

        B.h("8.2 What is a Ponzi scheme?","8.2 पोंज़ी योजना क्या है?"),
        B.def("A Ponzi scheme pays 'returns' to earlier investors not from any real profit, but from the money put in by newer investors. There's no genuine business creating value underneath — it's just money being shuffled from new victims to old ones.",
              "पोंज़ी योजना पुराने निवेशकों को 'रिटर्न' किसी असली मुनाफ़े से नहीं, बल्कि नए निवेशकों के डाले पैसे से देती है। नीचे मूल्य बनाता कोई असली व्यवसाय नहीं — बस पैसा नए शिकारों से पुरानों को सरकाया जाता है।"),
        B.p("This is why every Ponzi scheme is doomed to collapse. As long as new investors keep joining, the early ones get paid and everyone tells their friends — which makes it grow. But the moment new money slows, there's nothing real to pay anyone, the whole thing falls apart, and the vast majority lose everything. The 'returns' people saw were never real profit; they were other victims' money.",
            "इसीलिए हर पोंज़ी योजना ढहने को अभिशप्त है। जब तक नए निवेशक जुड़ते रहें, शुरुआती को भुगतान मिलता है और सब अपने दोस्तों को बताते हैं — जिससे यह बढ़ती है। पर जैसे ही नया पैसा धीमा हो, किसी को चुकाने को कुछ असली नहीं, पूरी चीज़ बिखर जाती है, और अधिकांश सब कुछ खो देते हैं। लोगों ने जो 'रिटर्न' देखे वे कभी असली मुनाफ़ा नहीं थे; वे दूसरे शिकारों का पैसा थे।"),

        B.h("8.3 The critical-thinking framework","8.3 आलोचनात्मक-सोच ढाँचा"),
        B.p("Before putting money into ANY investment 'opportunity', run these four questions. A genuine investment can answer them clearly; a scam falls apart on at least one:",
            "किसी भी निवेश 'अवसर' में पैसा डालने से पहले, ये चार सवाल चलाएँ। असली निवेश इन्हें साफ़ जवाब दे सकता है; ठगी कम-से-कम एक पर बिखर जाती है:"),
        B.ol([L("How exactly does this generate its returns? (Where does the money really come from?)","यह ठीक कैसे रिटर्न बनाता है? (पैसा असल में कहाँ से आता है?)"),
              L("What are the risks? (A real investment always has some.)","जोखिम क्या हैं? (असली निवेश में हमेशा कुछ होते हैं।)"),
              L("Who regulates it? (In India: SEBI for markets, RBI for deposits, IRDAI for insurance.)","कौन नियंत्रित करता है? (भारत में: बाज़ार SEBI, जमा RBI, बीमा IRDAI।)"),
              L("Can I explain it simply to someone else?","क्या मैं इसे किसी और को सरल शब्दों में समझा सकता हूँ?")]),
        B.warn("The golden rule: if the returns are 'guaranteed', unusually high, and you can't clearly explain where they come from — walk away. Add to that any pressure to recruit other investors, and you're almost certainly looking at a Ponzi scheme. There is no such thing as a high, guaranteed, risk-free return; anyone who promises it is lying.",
               "सुनहरा नियम: अगर रिटर्न 'गारंटीड', असामान्य रूप से ऊँचे हैं, और आप साफ़ नहीं बता सकते वे कहाँ से आते हैं — दूर हट जाएँ। इसमें दूसरों को जोड़ने का दबाव जोड़ें, तो लगभग निश्चित पोंज़ी योजना है। ऊँचा, गारंटीड, बिना-जोखिम रिटर्न जैसी कोई चीज़ नहीं; जो इसका वादा करे वह झूठ बोल रहा है।")
      ],
      key:[L("Investment scams promise high returns with 'no risk'."),L("Ponzi schemes pay old investors with new investors' money."),L("Ask how returns are really generated — and who regulates it.")],
      quiz:[
        q(L("A Ponzi scheme pays returns using:"),["Real company profits","Money from newer investors","Bank interest","Government grants"],1,L("It recycles new investors' money — until it collapses.")),
        q(L("A major warning sign of an investment scam is:"),["Clear risks explained","'Guaranteed' high returns with no risk","Slow, steady growth","Regulation"],1,L("No real investment guarantees high returns.")),
        q(L("A good critical-thinking question is:"),["\"Is it trending?\"","\"How exactly are these returns generated?\"","\"Do friends like it?\"","\"Is the app pretty?\""],1,L("Understand the source of returns."))
      ],
      mini:{ prompt:L("Apply the four critical-thinking questions to any 'investment' offer you can recall. Would you invest?") }
    },
    {
      id:"7.9", title:L("Your Personal Protection Plan","आपकी सुरक्षा योजना"),
      objectives:[L("Integrate risk-management concepts"),L("Create a personal protection strategy"),L("Evaluate vulnerabilities")],
      blocks:[
        B.p("This final lesson brings the whole module together into one personal protection plan. Real financial security isn't a single thing you buy — it's built in layers, each one cheaper and more fundamental than the next. The beautiful part is that most of your protection comes from the cheapest layers, so even with very little money you can be remarkably well shielded against life's shocks.",
            "यह आख़िरी पाठ पूरे मॉड्यूल को एक व्यक्तिगत सुरक्षा योजना में जोड़ता है। असली वित्तीय सुरक्षा कोई एक चीज़ नहीं जो आप ख़रीदते हैं — यह परतों में बनती है, हर एक अगली से सस्ती और बुनियादी। ख़ूबसूरत बात यह है कि आपकी ज़्यादातर सुरक्षा सबसे सस्ती परतों से आती है, इसलिए बहुत कम पैसे में भी आप ज़िंदगी के झटकों से उल्लेखनीय रूप से सुरक्षित रह सकते हैं।"),

        B.h("9.1 The four layers of protection","9.1 सुरक्षा की चार परतें"),
        B.p("Build your protection in this order, because each layer is cheaper than the one after it — and most people are dramatically safer after just the first two, which cost almost nothing:",
            "अपनी सुरक्षा इस क्रम में बनाएँ, क्योंकि हर परत अगली से सस्ती है — और ज़्यादातर लोग पहली दो के बाद ही नाटकीय रूप से सुरक्षित हो जाते हैं, जो लगभग मुफ़्त हैं:"),
        B.steps([
          {icon:"🧠", text:L("Layer 1 — Good habits: safety, strong passwords, careful spending, the scam pause (free)","परत 1 — अच्छी आदतें: सुरक्षा, मज़बूत पासवर्ड, सोच-समझकर खर्च, ठगी पर ठहराव (मुफ़्त)")},
          {icon:"💰", text:L("Layer 2 — Emergency savings: a fund for the common, everyday surprises","परत 2 — आपातकालीन बचत: आम, रोज़मर्रा की आकस्मिकताओं के लिए फंड")},
          {icon:"🛡️", text:L("Layer 3 — Insurance: for the rare, big disasters (health first, then life/assets)","परत 3 — बीमा: दुर्लभ, बड़ी आपदाओं के लिए (पहले स्वास्थ्य, फिर जीवन/संपत्ति)")},
          {icon:"🔍", text:L("Layer 4 — Scam awareness: woven through everything you do with money","परत 4 — ठगी-जागरूकता: पैसे से जुड़ी हर बात में बुनी")}
        ]),

        B.h("9.2 Build your own protection plan","9.2 अपनी सुरक्षा योजना बनाएँ"),
        B.p("Now make it personal. List the risks that would most affect YOUR life, and for each one note a prevention (to lower the chance) and a protection (to cover the cost if it still happens). A couple of examples to start you off:",
            "अब इसे व्यक्तिगत बनाएँ। उन जोखिमों को लिखें जो आपकी ज़िंदगी को सबसे ज़्यादा प्रभावित करेंगे, और हर के लिए एक रोकथाम (संभावना घटाने को) और एक सुरक्षा (फिर भी हुआ तो लागत कवर करने को) लिखें। शुरुआत के लिए कुछ उदाहरण:"),
        B.table([L("Risk","जोखिम"),L("Prevention (lower the chance)","रोकथाम (संभावना घटाएँ)"),L("Protection (cover the cost)","सुरक्षा (लागत कवर करें)")],[
          [L("Phone theft / damage","फ़ोन चोरी/नुक़सान"),L("Careful storage, a lock screen, backups","सावधान भंडारण, लॉक स्क्रीन, बैकअप"),L("Emergency fund (or insurance)","आपात फंड (या बीमा)")],
          [L("Medical emergency","मेडिकल आपात"),L("Healthy habits, regular check-ups","स्वस्थ आदतें, नियमित जाँच"),L("Health insurance + emergency fund","स्वास्थ्य बीमा + आपात फंड")],
          [L("Loss of income","आय का नुक़सान"),L("Building skills, multiple income sources","कौशल, कई आय स्रोत"),L("Emergency fund of a few months","कुछ महीनों का आपात फंड")]
        ]),
        B.idea("The goal of all this is financial resilience — the ability to take a hit, recover, and keep moving toward your goals. A resilient person isn't one who never faces problems; it's one who has quietly built the layers to absorb them. That resilience is the real reward of this entire module.",
               "इस सबका लक्ष्य है वित्तीय लचीलापन — झटका सहने, उबरने, और अपने लक्ष्यों की ओर बढ़ते रहने की क्षमता। लचीला व्यक्ति वह नहीं जो कभी समस्या न झेले; वह है जिसने चुपचाप उन्हें झेलने की परतें बना ली हैं। यही लचीलापन इस पूरे मॉड्यूल का असली इनाम है।")
      ],
      key:[L("Protection has four layers: habits, savings, insurance, awareness."),L("Match each risk to a prevention and a protection."),L("Resilience = recovering from setbacks and continuing.")],
      quiz:[
        q(L("The four layers of protection include:"),["Spending, debt, ads, luck","Habits, emergency savings, insurance, scam awareness","Only insurance","Only savings"],1,L("Those four layers work together.")),
        q(L("Financial resilience means:"),["Never facing problems","Recovering from setbacks and continuing","Being rich","Avoiding all banks"],1,L("It's the ability to bounce back.")),
        q(L("Emergency savings act as which layer?"),["Layer 1","Layer 2","Layer 3","Layer 4"],1,L("Savings are the second protection layer."))
      ],
      mini:{ prompt:L("Build your four-layer protection plan: one concrete action you'll take in each layer.") }
    }
  ],
  overview:[
    q(L("Using insurance to handle a risk is called:"),["Avoiding","Reducing","Transferring","Accepting"],2,L("Insurance transfers risk."),["7.1"]),
    q(L("A rare but high-impact event is best handled by:"),["Ignoring it","Insurance","Spending","Hoping"],1,L("Insurance covers low-likelihood, high-impact risks."),["7.2"]),
    q(L("The regular payment for insurance is the:"),["Claim","Premium","Exclusion","Bonus"],1,L("Premiums buy coverage."),["7.3"]),
    q(L("Health insurance mainly reduces:"),["Illness itself","The cost of treatment","Your salary","Your taxes"],1,L("It lowers the financial burden."),["7.4"]),
    q(L("Life insurance is most needed by someone with:"),["No dependents","Dependents relying on their income","No income","No debts"],1,L("Dependents create the need."),["7.5"]),
    q(L("Property insurance covers:"),["Moods","Physical assets","Exam results","Friendships"],1,L("Homes, vehicles, belongings."),["7.6"]),
    q(L("'Guaranteed high returns, no risk' is a sign of a:"),["Safe bank","Scam","Good budget","Savings account"],1,L("No real investment guarantees that."),["7.7","7.8"]),
    q(L("A Ponzi scheme pays old investors with:"),["Profits","New investors' money","Bank interest","Taxes"],1,L("It recycles new money until collapse."),["7.8"]),
    q(L("Emergency savings are which protection layer?"),["Habits","Emergency savings","Insurance","Awareness"],1,L("They are the second layer."),["7.9"])
  ],
  project: L("Risk-manager challenge: for a fictional family, identify risks, build a risk matrix, recommend insurance solutions, spot scam attempts and design a four-layer protection plan.")
});

/* =======================================================================
   MODULE 8 — Basics of Investing & Building Wealth
   ======================================================================= */
Curriculum.modules.push({
  id:"8",
  icon:"📈",
  level:"Advanced",
  title: L("Basics of Investing & Building Wealth","निवेश और संपत्ति निर्माण की बुनियाद"),
  tagline: L("Saving protects money; investing grows it. Learn the basics safely.","बचत पैसा बचाती है; निवेश उसे बढ़ाता है। बुनियाद सुरक्षित रूप से सीखें।"),
  bigIdea: L("Saving preserves money; investing grows it. Long-term goals often need investing. Success comes from understanding risk, return, time and diversification — not stock-picking or speculation.",
             "बचत पैसा सुरक्षित रखती है; निवेश उसे बढ़ाता है। दीर्घकालिक लक्ष्यों के लिए अक्सर निवेश ज़रूरी है। सफलता जोखिम, रिटर्न, समय और विविधीकरण समझने से आती है — सट्टेबाज़ी से नहीं।"),
  essentials:[
    L("How is investing different from saving?"), L("What is the link between risk and return?"),
    L("What are the major asset classes?"), L("How does diversification reduce risk?")
  ],
  outcomes:[
    L("Distinguish saving from investing"), L("Explain the risk-return relationship"),
    L("Identify major asset classes"), L("Understand how mutual funds work"),
    L("Explain diversification"), L("Create a simple beginner investment strategy")
  ],
  learn:[
    L("Why inflation makes investing necessary for long-term goals"),
    L("Risk vs return, and the main asset classes"),
    L("How mutual funds and diversification work"),
    L("Building a goal-based beginner investment plan")
  ],
  lessons:[
    {
      id:"8.1", title:L("Saving vs Investing","बचत बनाम निवेश"),
      objectives:[L("Distinguish saving from investing"),L("Identify when each is appropriate"),L("Explain why investing matters for long-term goals")],
      blocks:[
        B.p("You've learned to earn, budget, save, bank safely, borrow wisely and protect what you have. This final core module is about the last piece: making your money GROW. Investing can feel like something only rich or expert people do, but the basics are simple and accessible to everyone — and understanding them is what turns a lifetime of saving into real, lasting wealth. We begin by clearing up the most important distinction of all: saving versus investing.",
            "आपने कमाना, बजट, बचत, सुरक्षित बैंकिंग, समझदारी से उधार और जो है उसकी रक्षा सीखी। यह आख़िरी मुख्य मॉड्यूल आख़िरी टुकड़े के बारे में है: अपने पैसे को बढ़ाना। निवेश ऐसा लग सकता है जो सिर्फ़ अमीर या विशेषज्ञ करते हैं, पर बुनियाद सरल और सबके लिए सुलभ है — और इसे समझना ही जीवन भर की बचत को असली, टिकाऊ संपत्ति में बदलता है। हम सबसे ज़रूरी अंतर साफ़ करके शुरू करते हैं: बचत बनाम निवेश।"),

        B.h("1.1 Saving vs investing","1.1 बचत बनाम निवेश"),
        B.p("Saving and investing sound similar but do two different jobs. Saving PROTECTS your money — it keeps it safe and ready, with low risk and predictable value, perfect for short-term needs. Investing GROWS your money — it puts it to work in assets that can rise in value over time, accepting some ups and downs in exchange for higher long-term growth. You need both, matched to the right purpose:",
            "बचत और निवेश एक जैसे लगते हैं पर दो अलग काम करते हैं। बचत आपके पैसे की रक्षा करती है — इसे सुरक्षित और तैयार रखती है, कम जोखिम और अनुमेय मूल्य के साथ, अल्पकालिक ज़रूरतों के लिए आदर्श। निवेश आपके पैसे को बढ़ाता है — इसे ऐसी संपत्ति में काम पर लगाता है जो समय के साथ मूल्य में बढ़ सकती है, ज़्यादा दीर्घकालिक वृद्धि के बदले कुछ उतार-चढ़ाव स्वीकारते हुए। आपको दोनों चाहिए, सही उद्देश्य से मिलाकर:"),
        B.table([L("Saving","बचत"),L("Investing","निवेश")],[
          [L("Protects your money","पैसे की रक्षा करती"),L("Grows your money","पैसे को बढ़ाता")],
          [L("Lower risk, predictable","कम जोखिम, अनुमेय"),L("Higher risk, less predictable","ज़्यादा जोखिम, कम अनुमेय")],
          [L("Best for short-term goals & emergencies","अल्पकालिक लक्ष्य व आपात के लिए"),L("Best for long-term goals (5+ years)","दीर्घकालिक लक्ष्यों (5+ साल) के लिए")]
        ]),

        B.h("1.2 Why saving alone isn't enough","1.2 सिर्फ़ बचत क्यों काफ़ी नहीं"),
        B.p("If saving is safe, why bother with investing at all? Because of a quiet, relentless force called inflation — the slow rise in prices over time. As prices climb, the same money buys less and less. Money left sitting idle in cash doesn't just fail to grow; it actually LOSES real value every year. At around 6% inflation, money left idle loses roughly half its buying power in about 12 years. For long-term goals, you need your money to grow at least as fast as prices rise — and that's investing's job.",
            "अगर बचत सुरक्षित है, तो निवेश की परवाह ही क्यों करें? एक शांत, निरंतर शक्ति के कारण जिसे महँगाई कहते हैं — समय के साथ कीमतों का धीमा बढ़ना। जैसे-जैसे कीमतें चढ़ती हैं, वही पैसा कम-कम ख़रीदता है। बेकार पड़ी नक़दी सिर्फ़ बढ़ने में विफल नहीं होती; वह असल में हर साल असली मूल्य खोती है। ~6% महँगाई पर, बेकार पैसा ~12 साल में लगभग आधी ताक़त खो देता है। दीर्घकालिक लक्ष्यों के लिए, आपको पैसा कम-से-कम कीमतों जितनी तेज़ी से बढ़ाना होता है — यही निवेश का काम है।"),
        B.warn("Myth: \"Investing is just gambling.\" Reality: gambling is a pure bet on luck; investing is the informed, long-term ownership of real assets — companies, bonds, property — that produce value over time. There's risk, yes, but it's managed risk, not a coin flip. And you don't need to be rich to start: many investments in India begin with as little as ₹500 a month.",
               "मिथक: \"निवेश बस जुआ है।\" सच: जुआ शुद्ध भाग्य पर दाँव है; निवेश असली संपत्ति — कंपनियों, बॉन्ड, संपत्ति — का सोच-समझकर, दीर्घकालिक स्वामित्व है जो समय के साथ मूल्य पैदा करती है। जोखिम है, हाँ, पर वह संभाला गया जोखिम है, सिक्का उछाल नहीं। और शुरू करने को अमीर होना ज़रूरी नहीं: भारत में कई निवेश ₹500 महीने से भी शुरू होते हैं।")
      ],
      key:[L("Saving protects money; investing grows it."),L("Use saving for short-term, investing for long-term goals."),L("Inflation makes pure cash lose value over time.")],
      quiz:[
        q(L("Compared to saving, investing usually has:"),["Lower risk and return","Higher potential return and higher risk","No risk","Guaranteed returns"],1,L("More growth potential comes with more risk.")),
        q(L("For a goal 10+ years away, you'd typically lean toward:"),["Only cash at home","Investing","Spending it","Borrowing"],1,L("Long horizons suit investing.")),
        q(L("\"Investing is just gambling\" is:"),["True","A myth — investing is informed long-term ownership","A law","Always correct"],1,L("Investing is informed, not a bet.")),
        q(L("Leaving money idle for years risks losing value because of:"),["Interest","Inflation","Saving","Banks"],1,L("Inflation erodes purchasing power."))
      ],
      mini:{ prompt:L("List two goals better suited to saving and two better suited to investing. Explain why.") }
    },
    {
      id:"8.2", title:L("Risk and Return","जोखिम और रिटर्न"),
      objectives:[L("Define investment risk"),L("Understand the risk-return relationship"),L("Evaluate trade-offs")],
      blocks:[
        B.p("There is one relationship at the very heart of investing, and if you understand only this, you'll already avoid most beginner mistakes (and most scams). It's the link between risk and return. Everything in investing — from a humble fixed deposit to the stock market — is really just a different point on this single trade-off. Master it, and you can judge any investment offer for yourself.",
            "निवेश के बिल्कुल केंद्र में एक रिश्ता है, और अगर आप सिर्फ़ यही समझ लें, तो आप पहले से ही ज़्यादातर शुरुआती ग़लतियाँ (और ज़्यादातर ठगी) टाल देंगे। यह जोखिम और रिटर्न के बीच की कड़ी है। निवेश में सब कुछ — एक साधारण FD से शेयर बाज़ार तक — असल में इसी एक सौदे पर एक अलग बिंदु है। इसे समझ लें, और आप किसी भी निवेश प्रस्ताव को ख़ुद आँक सकते हैं।"),

        B.h("2.1 The risk–return relationship","2.1 जोखिम–रिटर्न रिश्ता"),
        B.def("Risk is the chance that an investment's outcome differs from what you hoped — including the chance of losing money. Return is the gain (or loss) the investment produces.",
              "जोखिम वह आशंका है कि निवेश का परिणाम आपकी उम्मीद से अलग हो — पैसा खोने की आशंका सहित। रिटर्न वह लाभ (या हानि) है जो निवेश पैदा करता है।"),
        B.idea("The iron law of investing: higher potential return ALWAYS comes with higher risk, and lower risk ALWAYS means lower potential return. You cannot escape this trade-off — and anyone who claims they can (high return with no risk) is either mistaken or lying. This one sentence will protect you from a lifetime of scams.",
               "निवेश का लौह नियम: ऊँचा संभावित रिटर्न हमेशा ज़्यादा जोखिम के साथ आता है, और कम जोखिम हमेशा कम संभावित रिटर्न का मतलब है। आप इस सौदे से बच नहीं सकते — और जो दावा करे कि वह बच सकता है (ऊँचा रिटर्न बिना जोखिम), वह या तो ग़लत है या झूठ बोल रहा है। यह एक वाक्य आपको जीवन भर की ठगी से बचाएगा।"),
        B.p("You can see the trade-off clearly by lining up common options from lowest to highest risk. Notice how return rises only as risk does:",
            "आम विकल्पों को सबसे कम से सबसे ज़्यादा जोखिम तक पंक्तिबद्ध कर आप सौदा साफ़ देख सकते हैं। ध्यान दें रिटर्न तभी बढ़ता है जब जोखिम बढ़े:"),
        B.table([L("Investment","निवेश"),L("Risk","जोखिम"),L("Potential return","संभावित रिटर्न")],[
          [L("Savings account","बचत खाता"),L("Low","कम"),L("Low","कम")],
          [L("Fixed deposit","सावधि जमा"),L("Low","कम"),L("Low–Moderate","कम–मध्यम")],
          [L("Mutual fund","म्यूचुअल फंड"),L("Moderate","मध्यम"),L("Moderate–High","मध्यम–ऊँचा")],
          [L("Individual stocks","अकेले शेयर"),L("High","ऊँचा"),L("High","ऊँचा")]
        ]),

        B.h("2.2 Risk tolerance: how much is right for YOU","2.2 जोखिम सहनशीलता: आपके लिए कितना सही"),
        B.p("Since you can't avoid the trade-off, the real skill is choosing the RIGHT amount of risk for your situation — not too much, not too little. How much is right for you depends on your age, your goals, your financial situation, and above all your time horizon (how long until you need the money). Money you need next year should take almost no risk; money you won't touch for twenty years can ride out the ups and downs of higher-growth investments. Match the risk to the timeline, and never take on more than lets you sleep at night.",
            "चूँकि आप सौदे से बच नहीं सकते, असली कौशल है अपनी स्थिति के लिए सही मात्रा में जोखिम चुनना — न बहुत ज़्यादा, न बहुत कम। आपके लिए कितना सही यह आपकी उम्र, लक्ष्यों, वित्तीय स्थिति, और सबसे बढ़कर समय-सीमा (पैसे की ज़रूरत में कितना समय) पर निर्भर है। अगले साल चाहिए पैसा लगभग कोई जोखिम न ले; बीस साल न छूना पैसा ऊँची-वृद्धि निवेश के उतार-चढ़ाव झेल सकता है। जोखिम को समय-सीमा से मिलाएँ, और इतना कभी न लें कि रात की नींद उड़े।")
      ],
      key:[L("Risk = uncertainty of outcome; return = gain or loss."),L("Higher potential return generally means higher risk."),L("Your risk tolerance depends on age, goals and time.")],
      quiz:[
        q(L("In general, higher potential returns come with:"),["Lower risk","Higher risk","No risk","Guarantees"],1,L("Risk and return move together.")),
        q(L("Which is typically lowest risk?"),["Individual stocks","A savings account","A single small-company share","Crypto"],1,L("Savings accounts are low risk, low return.")),
        q(L("Your risk tolerance depends on:"),["Your shoe size","Age, goals and time horizon","The weather","Your phone brand"],1,L("Personal circumstances shape it.")),
        q(L("A moderate-risk, moderate-return option is often a:"),["Savings account","Mutual fund","Cash at home","Lottery ticket"],1,L("Mutual funds sit in the middle."))
      ],
      mini:{ prompt:L("Rank these by risk: savings account, mutual fund, individual stock, fixed deposit. Explain your order.") }
    },
    {
      id:"8.3", title:L("Understanding Inflation","महँगाई को समझना"),
      objectives:[L("Define inflation"),L("Understand its impact on purchasing power"),L("Explain why investors care")],
      blocks:[
        B.p("Inflation is the invisible reason investing matters at all. It's a quiet force that's working against your money every single day, whether you notice it or not — and learning to think in terms of inflation completely changes how you judge whether your money is really growing. This is one of those ideas that, once it clicks, you can never un-see.",
            "महँगाई वह अदृश्य कारण है जिससे निवेश मायने रखता ही है। यह एक शांत शक्ति है जो आपके पैसे के ख़िलाफ़ हर दिन काम करती है, चाहे आप ध्यान दें या न दें — और महँगाई के संदर्भ में सोचना सीखना पूरी तरह बदल देता है कि आप कैसे आँकते हैं कि आपका पैसा सच में बढ़ रहा या नहीं। यह उन विचारों में से एक है जो एक बार समझ आ जाए तो भुलाया नहीं जा सकता।"),

        B.h("3.1 What is inflation?","3.1 महँगाई क्या है?"),
        B.def("Inflation is the general rise in prices over time. As prices go up, each rupee buys a little less than it did before — so inflation quietly reduces the 'purchasing power' of your money.",
              "महँगाई समय के साथ कीमतों का सामान्य बढ़ना है। जैसे-जैसे कीमतें चढ़ती हैं, हर रुपया पहले से थोड़ा कम ख़रीदता है — इसलिए महँगाई चुपचाप आपके पैसे की 'क्रय शक्ति' घटाती है।"),
        B.eg("A snack that costs ₹100 today might cost ₹106 next year and ₹112 the year after. The price didn't change because the snack got better — your money simply became worth a little less. See how this stacks up over many years on the Inflation Visualiser in Tools.",
             "जो नाश्ता आज ₹100 का है वह अगले साल ₹106 और उससे अगले साल ₹112 का हो सकता है। कीमत इसलिए नहीं बदली कि नाश्ता बेहतर हुआ — बस आपका पैसा थोड़ा कम मूल्य का हो गया। यह कई सालों में कैसे जुड़ता है, Tools के Inflation Visualiser में देखें।"),

        B.h("3.2 Real vs nominal return — the number that matters","3.2 असली बनाम नाममात्र रिटर्न — असली आँकड़ा"),
        B.p("This is the key insight. The return an investment 'reports' (the nominal return) isn't your true gain — what matters is the REAL return, which is what's left after subtracting inflation. A return that doesn't beat inflation isn't really growing your wealth at all; it's just helping you tread water.",
            "यही मुख्य अंतर्दृष्टि है। निवेश जो रिटर्न 'बताता' है (नाममात्र रिटर्न) आपका असली लाभ नहीं — मायने रखता है असली रिटर्न, जो महँगाई घटाने के बाद बचता है। ऐसा रिटर्न जो महँगाई को न हराए, असल में आपकी संपत्ति बढ़ाता ही नहीं; बस आपको एक जगह तैरते रहने में मदद करता है।"),
        B.table([L("Term","शब्द"),L("Meaning","मतलब")],[
          [L("Nominal return","नाममात्र रिटर्न"),L("The headline growth an investment reports","निवेश जो बढ़त बताता है")],
          [L("Real return","असली रिटर्न"),L("Nominal return MINUS inflation — your true gain","नाममात्र रिटर्न घटाओ महँगाई — आपका असली लाभ")]
        ]),
        B.eg("If your investment returns 8% in a year when inflation is 5%, your real return is only about 3% — that 3% is the amount your buying power actually grew. And a savings account paying 3% during 6% inflation has a real return of MINUS 3%: it's quietly losing you money every year, even though the number went up.",
             "अगर आपका निवेश 8% रिटर्न दे उस साल जब महँगाई 5% हो, तो असली रिटर्न सिर्फ़ ~3% है — वही 3% जितना आपकी क्रय शक्ति सच में बढ़ी। और 6% महँगाई में 3% देता बचत खाता का असली रिटर्न शून्य से 3% कम है: यह हर साल चुपचाप आपका पैसा घटा रहा है, भले संख्या बढ़ी हो।"),
        B.idea("This is exactly why long-term money usually needs to be invested, not just saved: to grow your real wealth, your money has to grow FASTER than inflation. Always ask of any investment: 'is this beating inflation?'",
               "ठीक इसीलिए दीर्घकालिक पैसे को आम तौर पर निवेश करना होता है, सिर्फ़ बचाना नहीं: असली संपत्ति बढ़ाने को पैसे को महँगाई से तेज़ बढ़ना होता है। किसी भी निवेश से हमेशा पूछें: 'क्या यह महँगाई हरा रहा है?'"),
        B.tool("inflation")
      ],
      key:[L("Inflation raises prices and lowers purchasing power."),L("Real return = nominal return − inflation."),L("Investments should ideally beat inflation.")],
      quiz:[
        q(L("Inflation means:"),["Prices generally rise over time","Prices always fall","Money grows by itself","Banks close"],0,L("It's the general rise in prices.")),
        q(L("If returns are 8% and inflation is 5%, real return is about:"),["13%","3%","8%","0%"],1,L("8% − 5% ≈ 3% real return.")),
        q(L("Inflation matters to investors because investments should:"),["Lose to inflation","Grow faster than inflation","Ignore inflation","Stop growing"],1,L("Beating inflation preserves real value."))
      ],
      mini:{ prompt:L("Use the Inflation Visualiser: what could ₹1,000 buy in 10 years at 6% inflation? Note the drop.") }
    },
    {
      id:"8.4", title:L("Fixed Deposits & Low-Risk Investments","सावधि जमा और कम-जोखिम निवेश"),
      objectives:[L("Understand fixed deposits"),L("Evaluate low-risk options"),L("Compare risk and return")],
      blocks:[
        B.p("Now we'll meet the actual investment options, starting at the safe end of the risk–return scale. Fixed deposits (FDs) and their cousins are the steady, predictable workhorses of Indian saving — familiar, trusted, and offered by every bank. They're a genuinely useful tool, but only when you understand exactly what job they're good for, and where they fall short. This lesson makes that crystal clear.",
            "अब हम असली निवेश विकल्पों से मिलेंगे, जोखिम–रिटर्न पैमाने के सुरक्षित सिरे से शुरू करते हुए। सावधि जमा (FD) और इनके सगे भारतीय बचत के स्थिर, अनुमेय कार्यकर्ता हैं — परिचित, भरोसेमंद, और हर बैंक में उपलब्ध। ये सचमुच उपयोगी औज़ार हैं, पर तभी जब आप ठीक-ठीक समझें कि ये किस काम के लिए अच्छे हैं, और कहाँ कम पड़ते हैं।"),

        B.h("4.1 What is a fixed deposit (FD)?","4.1 सावधि जमा (FD) क्या है?"),
        B.def("A fixed deposit is money you lock away with a bank for a set period (say, 1 to 5 years) at an interest rate agreed in advance. You know exactly how much you'll get back and exactly when — there are no surprises.",
              "सावधि जमा वह पैसा है जो आप बैंक में एक तय अवधि (मान लें 1 से 5 साल) के लिए पहले से तय ब्याज दर पर लॉक करते हैं। आपको ठीक पता होता है कितना वापस मिलेगा और ठीक कब — कोई आश्चर्य नहीं।"),
        B.p("That certainty is the whole appeal. Unlike the stock market, an FD's value never falls — it only grows, at the steady rate you were promised. A close relative is the Recurring Deposit (RD), where instead of one lump sum you deposit a fixed amount every month — perfect for disciplined small savers building toward a goal.",
            "वही निश्चितता पूरा आकर्षण है। शेयर बाज़ार के उलट, FD का मूल्य कभी नहीं गिरता — यह सिर्फ़ बढ़ता है, उसी स्थिर दर पर जिसका वादा था। एक क़रीबी रिश्तेदार है आवर्ती जमा (RD), जहाँ एकमुश्त के बजाय आप हर महीने तय राशि जमा करते हैं — किसी लक्ष्य की ओर बढ़ते अनुशासित छोटे बचतकर्ताओं के लिए आदर्श।"),

        B.h("4.2 Strengths and limits","4.2 ताक़त और सीमाएँ"),
        B.table([L("Advantages","फ़ायदे"),L("Limitations","सीमाएँ")],[
          [L("Predictable and stable — value never drops","अनुमेय और स्थिर — मूल्य कभी नहीं गिरता"),L("Lower returns than growth investments","वृद्धि-निवेश से कम रिटर्न")],
          [L("Very low risk and simple to use","बहुत कम जोखिम और इस्तेमाल में सरल"),L("May barely beat inflation (low real return)","महँगाई बमुश्किल हराए (कम असली रिटर्न)")],
          [L("Great for short-to-medium goals & part of an emergency fund","अल्प-मध्यम लक्ष्य व आपात फंड के हिस्से के लिए बढ़िया"),L("Money is locked in until maturity","परिपक्वता तक पैसा लॉक")]
        ]),
        B.idea("The right way to think about FDs: they are for SAFETY, not for building long-term wealth. Use them for money you'll need in a few years, or to hold the stable part of your savings — but don't park ALL your long-term money here, because their modest returns may barely keep pace with inflation. They're the calm, dependable base of your money, with higher-growth investments layered on top for the long run. (Other low-risk options include government securities and certain bonds.)",
               "FD के बारे में सोचने का सही तरीक़ा: ये सुरक्षा के लिए हैं, दीर्घकालिक संपत्ति बनाने के लिए नहीं। इन्हें कुछ साल में चाहिए पैसे के लिए, या बचत के स्थिर हिस्से को रखने के लिए इस्तेमाल करें — पर सारा दीर्घकालिक पैसा यहाँ न रखें, क्योंकि इनका मामूली रिटर्न महँगाई के साथ बमुश्किल चले। ये आपके पैसे का शांत, भरोसेमंद आधार हैं, ऊपर दीर्घकाल के लिए ऊँची-वृद्धि निवेश। (अन्य कम-जोखिम विकल्पों में सरकारी प्रतिभूतियाँ और कुछ बॉन्ड शामिल हैं।)")
      ],
      key:[L("FDs offer fixed interest and a known maturity date."),L("They're stable and simple but return less."),L("Their money is locked in and can lag inflation.")],
      quiz:[
        q(L("A fixed deposit offers:"),["Variable, unknown returns","A fixed rate and known maturity","Guaranteed doubling","High risk"],1,L("Fixed rate, fixed term — predictable.")),
        q(L("A limitation of FDs is:"),["High risk","Lower returns and reduced liquidity","No safety","Hidden gambling"],1,L("Stability comes with lower returns and lock-in.")),
        q(L("FDs are best described as:"),["High-risk, high-return","Low-risk, modest-return","A scam","Free money"],1,L("Low risk, modest, predictable return."))
      ],
      mini:{ prompt:L("When would an FD be a good choice, and when would it be a poor one? Give one example each.") }
    },
    {
      id:"8.5", title:L("Mutual Funds","म्यूचुअल फंड"),
      objectives:[L("Understand how mutual funds work"),L("Explain pooling and diversification"),L("Recognise benefits and limits")],
      blocks:[
        B.p("If FDs are the safe end of investing, mutual funds are the practical on-ramp to growth — and for most ordinary people, they are the single most useful investment to understand. They solve the two biggest problems a beginner faces: 'I don't have much money' and 'I don't know which companies to pick'. This lesson shows how a mutual fund works and why a small monthly SIP into one is the realistic path to building wealth.",
            "अगर FD निवेश का सुरक्षित सिरा है, तो म्यूचुअल फंड वृद्धि का व्यावहारिक रास्ता है — और ज़्यादातर आम लोगों के लिए, समझने योग्य सबसे उपयोगी एकमात्र निवेश। ये शुरुआती की दो सबसे बड़ी समस्याएँ हल करते हैं: 'मेरे पास ज़्यादा पैसा नहीं' और 'मुझे नहीं पता कौन सी कंपनियाँ चुनूँ'। यह पाठ बताता है कि म्यूचुअल फंड कैसे काम करता है और इसमें छोटी मासिक SIP संपत्ति बनाने का यथार्थ रास्ता क्यों है।"),

        B.h("5.1 What is a mutual fund?","5.1 म्यूचुअल फंड क्या है?"),
        B.def("A mutual fund pools money from thousands of investors into one big basket, and a professional fund manager invests that pool across many different companies or bonds on everyone's behalf.",
              "म्यूचुअल फंड हज़ारों निवेशकों का पैसा एक बड़ी टोकरी में जोड़ता है, और एक पेशेवर फंड मैनेजर उस पूल को सबकी ओर से कई अलग कंपनियों या बॉन्ड में निवेश करता है।"),
        B.p("This simple idea is powerful. By pooling money, even a ₹500 investment gets spread across dozens of companies — diversification you could never achieve alone. And you don't have to research and pick stocks yourself; a professional does it for the whole fund. It's the easiest way for a beginner to own a small slice of a wide, sensible mix of investments.",
            "यह सरल विचार ताक़तवर है। पैसा जोड़कर, ₹500 का निवेश भी दर्जनों कंपनियों में फैल जाता है — ऐसा विविधीकरण जो अकेले कभी हासिल नहीं कर सकते। और आपको ख़ुद शोध कर शेयर चुनने नहीं पड़ते; पूरे फंड के लिए एक पेशेवर करता है। शुरुआती के लिए यह विस्तृत, समझदार निवेश-मिश्रण का छोटा हिस्सा रखने का सबसे आसान तरीक़ा है।"),

        B.h("5.2 Types of mutual fund","5.2 म्यूचुअल फंड के प्रकार"),
        B.p("Mutual funds come in a few broad types, depending on what they mainly invest in — which sets their risk and return:",
            "म्यूचुअल फंड कुछ मोटे प्रकारों में आते हैं, इस पर निर्भर कि ये मुख्यतः किसमें निवेश करते हैं — जो इनका जोखिम और रिटर्न तय करता है:"),
        B.table([L("Type","प्रकार"),L("Mainly invests in","मुख्यतः निवेश")],[
          [L("Equity funds","इक्विटी फंड"),L("Stocks — higher risk, higher long-term growth","शेयर — ज़्यादा जोखिम, ज़्यादा दीर्घकालिक वृद्धि")],
          [L("Debt funds","डेट फंड"),L("Bonds & fixed-income — lower risk, steadier","बॉन्ड व निश्चित-आय — कम जोखिम, स्थिर")],
          [L("Hybrid funds","हाइब्रिड फंड"),L("A balanced mix of both","दोनों का संतुलित मिश्रण")]
        ]),
        B.ul([L("Benefits: instant diversification, professional management, and you can start with very small amounts","फ़ायदे: तुरंत विविधीकरण, पेशेवर प्रबंधन, और बहुत छोटी राशि से शुरुआत"),
              L("Risks: returns are NOT guaranteed and the value goes up and down — so they're for long-term money","जोखिम: रिटर्न गारंटीड नहीं और मूल्य घटता-बढ़ता है — इसलिए दीर्घकालिक पैसे के लिए")]),
        B.idea("The beginner-friendly way to invest in a mutual fund is an SIP (Systematic Investment Plan): a fixed amount — even ₹500 — invested automatically every month. An SIP turns investing into a painless habit, and by buying a little at many different prices it smooths out the market's ups and downs. A small SIP started young and kept up for years can grow into a surprisingly large sum, thanks to compounding.",
               "म्यूचुअल फंड में निवेश का शुरुआती-अनुकूल तरीक़ा है SIP (सिस्टमैटिक इन्वेस्टमेंट प्लान): तय राशि — ₹500 भी — हर महीने अपने-आप निवेश। SIP निवेश को आसान आदत बनाता है, और अलग-अलग कीमतों पर थोड़ा-थोड़ा ख़रीदकर बाज़ार के उतार-चढ़ाव संतुलित करता है। जवानी में शुरू और सालों चलाई छोटी SIP चक्रवृद्धि के कारण आश्चर्यजनक रूप से बड़ी रक़म बन सकती है।")
      ],
      key:[L("Mutual funds pool money and spread it across assets."),L("They offer diversification and professional management."),L("Returns vary — they are not guaranteed.")],
      quiz:[
        q(L("A mutual fund:"),["Holds one stock only","Pools money to invest across many assets","Is a savings account","Guarantees profit"],1,L("Pooling enables diversification.")),
        q(L("A key benefit of mutual funds is:"),["Guaranteed returns","Diversification with small amounts","No risk","Free money"],1,L("They spread risk affordably.")),
        q(L("Equity funds mainly invest in:"),["Bonds","Stocks","Cash only","Gold bars"],1,L("Equity = stocks."))
      ],
      mini:{ prompt:L("Explain to a friend, in 2–3 simple sentences, how a mutual fund spreads their risk.") }
    },
    {
      id:"8.6", title:L("Stocks, Bonds & Asset Classes","शेयर, बॉन्ड और संपत्ति वर्ग"),
      objectives:[L("Identify major asset classes"),L("Understand basic characteristics"),L("Compare risk and return")],
      blocks:[
        B.p("To invest with confidence, you don't need to pick individual stocks — but you should understand the main families of investments, called asset classes, and what each one is actually for. Each behaves differently, with its own balance of risk, return and accessibility. Knowing them lets you understand what a mutual fund holds, match investments to your goals, and never be confused by financial jargon again.",
            "आत्मविश्वास से निवेश करने को आपको अलग शेयर चुनने की ज़रूरत नहीं — पर आपको निवेश के मुख्य परिवार, जिन्हें संपत्ति वर्ग कहते हैं, और हर एक किसलिए है यह समझना चाहिए। हर अलग व्यवहार करता है, अपने जोखिम, रिटर्न और सुलभता के संतुलन के साथ। इन्हें जानना आपको समझाता है कि म्यूचुअल फंड क्या रखता है, निवेश को लक्ष्यों से मिलाने देता है, और वित्तीय शब्दजाल से फिर कभी भ्रमित नहीं होने देता।"),

        B.h("6.1 What is an asset class?","6.1 संपत्ति वर्ग क्या है?"),
        B.def("An asset class is a category of investments that share similar characteristics and behave in similar ways. The four main ones are cash, bonds, stocks and real estate.",
              "संपत्ति वर्ग निवेशों की एक श्रेणी है जिनकी विशेषताएँ समान होती हैं और जो एक जैसा व्यवहार करते हैं। चार मुख्य हैं: नक़दी, बॉन्ड, शेयर और रियल एस्टेट।"),
        B.p("Each asset class sits at a different point on the risk–return scale you learned earlier. Lined up together, you can see the trade-off clearly — and see why a good investment plan usually holds a mix of them:",
            "हर संपत्ति वर्ग पहले सीखे जोखिम–रिटर्न पैमाने पर एक अलग बिंदु पर है। साथ रखने पर आप सौदा साफ़ देख सकते हैं — और देख सकते हैं कि एक अच्छी निवेश योजना में आम तौर पर इनका मिश्रण क्यों होता है:"),
        B.table([L("Asset class","संपत्ति वर्ग"),L("Risk","जोखिम"),L("Return potential","संभावित रिटर्न")],[
          [L("Cash / FD","नक़दी / FD"),L("Low","कम"),L("Low","कम")],
          [L("Bonds","बॉन्ड"),L("Low–Moderate","कम–मध्यम"),L("Moderate","मध्यम")],
          [L("Stocks","शेयर"),L("High","ऊँचा"),L("High","ऊँचा")],
          [L("Real estate","रियल एस्टेट"),L("Moderate–High","मध्यम–ऊँचा"),L("Moderate–High","मध्यम–ऊँचा")]
        ]),

        B.h("6.2 What each one actually is","6.2 हर एक असल में क्या है"),
        B.p("Behind the jargon, each asset class is a simple idea — and the most important distinction is between OWNING and LENDING:",
            "शब्दजाल के पीछे, हर संपत्ति वर्ग एक सरल विचार है — और सबसे ज़रूरी अंतर है स्वामित्व बनाम उधार देने में:"),
        B.ul([L("Stocks (equity) = you OWN a small piece of a company. You share in its growth and profits (dividends), but also its losses — so the value swings up and down.","शेयर (इक्विटी) = आप किसी कंपनी का छोटा हिस्सा रखते हैं। आप उसकी वृद्धि व मुनाफ़े (लाभांश) में हिस्सेदार, पर नुक़सान में भी — इसलिए मूल्य घटता-बढ़ता है।"),
              L("Bonds = you LEND money to a government or company, and they pay you interest. Steadier and lower-risk than stocks, but lower return.","बॉन्ड = आप सरकार या कंपनी को पैसा उधार देते हैं, और वे आपको ब्याज देते हैं। शेयरों से स्थिर व कम-जोखिम, पर कम रिटर्न।"),
              L("Real estate = property that can earn rent and rise in value, but is costly to buy and hard to sell quickly (illiquid).","रियल एस्टेट = संपत्ति जो किराया दे और मूल्य में बढ़े, पर ख़रीदना महँगा और जल्दी बेचना मुश्किल (तरल नहीं)।"),
              L("Cash / FD = the safest, most accessible, but barely grows.","नक़दी / FD = सबसे सुरक्षित, सबसे सुलभ, पर बमुश्किल बढ़ती।")]),
        B.idea("There's no single 'best' asset class — only the right MIX for your goals and timeline. Stocks for long-term growth, bonds and FDs for stability, cash for what you need soon. A simple mutual fund can give you a ready-made blend of several at once.",
               "कोई एक 'सबसे अच्छा' संपत्ति वर्ग नहीं — सिर्फ़ आपके लक्ष्यों व समय-सीमा के लिए सही मिश्रण। दीर्घकालिक वृद्धि को शेयर, स्थिरता को बॉन्ड व FD, जल्द ज़रूरत को नक़दी। एक सरल म्यूचुअल फंड आपको एक साथ कई का तैयार मिश्रण दे सकता है।")
      ],
      key:[L("Asset classes: cash, bonds, stocks, real estate."),L("Stocks own companies; bonds lend to them."),L("Each class has its own risk-return profile.")],
      quiz:[
        q(L("A stock represents:"),["A loan to a company","Ownership in a company","A bank account","A scam"],1,L("Shareholders own part of the company.")),
        q(L("A bond is essentially:"),["Ownership","A loan to a government or company","Cash","Property"],1,L("Bonds are loans that pay interest.")),
        q(L("Which asset class is typically highest risk/return?"),["Cash","Bonds","Stocks","Savings account"],2,L("Stocks have the highest risk and return."))
      ],
      mini:{ prompt:L("Match a goal to an asset class: emergency money, a 20-year goal, steady income. Explain.") }
    },
    {
      id:"8.7", title:L("Diversification","विविधीकरण"),
      objectives:[L("Define diversification"),L("Explain why it matters"),L("Apply diversification principles")],
      blocks:[
        B.p("There's one principle that protects investors more than any other, and it's so simple your grandmother probably already told you: don't put all your eggs in one basket. In finance it's called diversification, and it's the closest thing to a free lunch that investing offers — a way to reduce your risk without giving up much return. This short lesson could save you from the single most common way people lose their savings.",
            "एक सिद्धांत किसी भी अन्य से ज़्यादा निवेशकों की रक्षा करता है, और यह इतना सरल है कि शायद आपकी दादी ने पहले ही बता दिया हो: सारे अंडे एक टोकरी में न रखें। वित्त में इसे विविधीकरण कहते हैं, और यह निवेश की सबसे क़रीबी 'मुफ़्त लाभ' वाली चीज़ है — ज़्यादा रिटर्न छोड़े बिना जोखिम घटाने का तरीक़ा। यह छोटा पाठ आपको लोगों के बचत खोने के सबसे आम तरीक़े से बचा सकता है।"),

        B.h("7.1 What is diversification?","7.1 विविधीकरण क्या है?"),
        B.def("Diversification means spreading your money across several different investments, instead of putting it all into one. That way, if any single investment does badly, it can't sink your whole financial future.",
              "विविधीकरण यानी अपना पैसा कई अलग निवेशों में फैलाना, बजाय सब एक में डालने के। इस तरह, अगर कोई एक निवेश ख़राब करे, तो वह आपका पूरा वित्तीय भविष्य नहीं डुबो सकता।"),
        B.idea("The logic is that different investments perform differently under different conditions — when one zigs, another zags. By holding a mix, the winners cushion the losers, and your overall journey gets much smoother. You don't have to predict which one will do best; you just refuse to bet everything on a single guess.",
               "तर्क यह है कि अलग निवेश अलग परिस्थितियों में अलग प्रदर्शन करते हैं — जब एक गिरे, दूसरा चढ़े। मिश्रण रखकर, जीतने वाले हारने वालों को संभालते हैं, और आपका कुल सफ़र बहुत सहज हो जाता है। आपको भविष्यवाणी नहीं करनी कि कौन सबसे अच्छा करेगा; आप बस सब कुछ एक अनुमान पर लगाने से इनकार करते हैं।"),
        B.eg("Two investors each have ₹1,00,000. Investor A puts it all into one 'hot tip' company's stock. Investor B spreads it across many companies (easily done through a single mutual fund). If that one company collapses, Investor A loses almost everything — while Investor B barely feels it, because that company was just a tiny slice of their basket.",
             "दो निवेशकों के पास ₹1,00,000 हैं। निवेशक A सब एक 'हॉट टिप' कंपनी के शेयर में डालता है। निवेशक B इसे कई कंपनियों में फैलाता है (एक म्यूचुअल फंड से आसानी से)। अगर वह एक कंपनी ढह जाए, निवेशक A लगभग सब खो देता है — जबकि निवेशक B को बमुश्किल महसूस होता है, क्योंकि वह कंपनी उसकी टोकरी का छोटा हिस्सा भर थी।"),
        B.warn("Two honest limits: diversification REDUCES risk but never eliminates it — even a spread-out portfolio can fall in a bad year. And it can't rescue a bad, high-fee or fraudulent product. The goal is to diversify across sensible, legitimate investments — not to spread your money thinly across many scams.",
               "दो ईमानदार सीमाएँ: विविधीकरण जोखिम घटाता है पर कभी नहीं हटाता — फैला पोर्टफ़ोलियो भी बुरे साल गिर सकता है। और यह बुरे, ऊँचे-शुल्क या ठगी उत्पाद को नहीं बचा सकता। लक्ष्य है समझदार, वैध निवेशों में विविधीकरण — न कि पैसा कई ठगी में पतला फैलाना।")
      ],
      key:[L("Diversification spreads money across different assets."),L("It cushions you when one investment does badly."),L("It reduces risk but can't remove it entirely.")],
      quiz:[
        q(L("Diversification means:"),["Putting all money in one place","Spreading money across different assets","Avoiding all investing","Borrowing to invest"],1,L("Spreading risk is the core idea.")),
        q(L("Diversification helps because:"),["All assets move together","Different assets perform differently","It guarantees profit","It removes all risk"],1,L("Mixed performance cushions losses.")),
        q(L("Diversification:"),["Eliminates risk","Reduces but doesn't eliminate risk","Increases risk","Does nothing"],1,L("It lowers, not removes, risk."))
      ],
      mini:{ prompt:L("Design a simple, diversified mix for a beginner (e.g., across cash, a fund, etc.) and explain the logic.") }
    },
    {
      id:"8.8", title:L("Building Wealth Over Time","समय के साथ संपत्ति बनाना"),
      objectives:[L("Understand long-term wealth building"),L("Explain compounding in investing"),L("Recognise the importance of consistency")],
      blocks:[
        B.p("Now we put the pieces together into the big picture: how ordinary people actually build wealth over a lifetime. The surprising truth is that it has very little to do with being clever, picking winners, or getting lucky. It comes down to two unglamorous things — time and consistency — working quietly in your favour. Understand this, and you'll be calmer and richer than most investors who chase excitement.",
            "अब हम टुकड़ों को बड़ी तस्वीर में जोड़ते हैं: आम लोग असल में जीवन भर में संपत्ति कैसे बनाते हैं। चौंकाने वाला सच यह है कि इसका चतुर होने, विजेता चुनने, या भाग्यशाली होने से बहुत कम लेना-देना है। यह दो साधारण चीज़ों पर आता है — समय और निरंतरता — जो चुपचाप आपके पक्ष में काम करती हैं। इसे समझ लें, और आप उत्साह के पीछे भागने वाले ज़्यादातर निवेशकों से शांत और अमीर होंगे।"),

        B.h("8.1 The power of time and compounding","8.1 समय और चक्रवृद्धि की ताक़त"),
        B.p("Wealth building simply means accumulating assets that grow in value over time. And the engine that does the heavy lifting is compounding — the same snowball effect you met in the savings module, now working on your investments. The longer your money compounds, the more dramatic the result. An investor who starts at 20 usually ends up far ahead of one who starts at 30 with the same monthly amount, purely because of those ten extra years of growth. Time is the one ingredient you can't buy later, which is why the best moment to start is always now.",
            "संपत्ति बनाना बस ऐसी संपत्ति जमा करना है जो समय के साथ मूल्य में बढ़े। और भारी काम करने वाला इंजन है चक्रवृद्धि — वही स्नोबॉल प्रभाव जो बचत मॉड्यूल में मिला, अब आपके निवेश पर। जितना लंबा आपका पैसा चक्रवृद्धि करे, परिणाम उतना नाटकीय। 20 में शुरू करने वाला आम तौर पर 30 में वही मासिक राशि शुरू करने वाले से कहीं आगे रहता है, सिर्फ़ उन दस अतिरिक्त वर्षों की वृद्धि के कारण। समय वह एक चीज़ है जो बाद में नहीं ख़रीद सकते, इसीलिए शुरू करने का सबसे अच्छा पल हमेशा अभी है।"),

        B.h("8.2 Consistency beats cleverness","8.2 निरंतरता चतुराई से बेहतर"),
        B.idea("'Time IN the market beats timing the market.' Trying to guess the perfect moment to buy and sell almost always loses to simply investing a steady amount regularly (an SIP) and staying invested through the ups and downs. Boring, automatic consistency quietly outperforms exciting, clever moves — because it lets compounding work uninterrupted and removes emotion from your decisions.",
               "'बाज़ार में समय, बाज़ार का समय भाँपने से बेहतर।' खरीदने-बेचने का सही पल भाँपना लगभग हमेशा तय राशि नियमित निवेश (SIP) और उतार-चढ़ाव में टिके रहने से हार जाता है। उबाऊ, स्वचालित निरंतरता चुपचाप रोमांचक, चतुर चालों से बेहतर करती है — क्योंकि यह चक्रवृद्धि को बिना रुकावट चलने देती है और निर्णयों से भावना हटाती है।"),

        B.h("8.3 The common investing mistakes to avoid","8.3 टालने योग्य आम निवेश ग़लतियाँ"),
        B.p("If consistency and time are what work, then the things that destroy wealth are mostly emotional and impatient. Steer clear of these classic mistakes and you're already ahead:",
            "अगर निरंतरता और समय काम करते हैं, तो संपत्ति नष्ट करने वाली चीज़ें ज़्यादातर भावनात्मक और अधीर हैं। इन क्लासिक ग़लतियों से दूर रहें और आप पहले से आगे हैं:"),
        B.ul([L("Chasing trends — buying whatever is 'hot' (usually after it's already risen)","ट्रेंड के पीछे भागना — जो 'हॉट' हो वह ख़रीदना (आम तौर पर चढ़ने के बाद)"),
              L("Emotional decisions — panic-selling when prices fall, locking in losses","भावनात्मक निर्णय — गिरने पर घबराकर बेचना, नुक़सान पक्का करना"),
              L("Lack of diversification — betting too much on one thing","विविधीकरण की कमी — एक चीज़ पर बहुत दाँव"),
              L("Unrealistic expectations — believing 'get rich quick' promises","अयथार्थ अपेक्षाएँ — 'जल्दी अमीर' वादों पर विश्वास"),
              L("Frequent trading — buying and selling constantly, racking up costs and mistakes","बार-बार ट्रेडिंग — लगातार ख़रीद-बेच, लागत और ग़लतियाँ बढ़ाना")])
      ],
      key:[L("Time + compounding builds wealth quietly."),L("Consistent contributions beat market-timing."),L("Avoid trend-chasing, emotion and over-trading.")],
      quiz:[
        q(L("The biggest ally in building wealth is:"),["Luck","Time and consistency","Frequent trading","Borrowing"],1,L("Time lets compounding do the work.")),
        q(L("Starting to invest at 20 vs 30 (same amounts) usually means:"),["Less wealth at 20","More wealth for the earlier starter","No difference","A loss"],1,L("Earlier money compounds longer.")),
        q(L("A common investing mistake is:"),["Diversifying","Staying consistent","Chasing trends emotionally","Thinking long-term"],2,L("Emotional trend-chasing hurts returns."))
      ],
      mini:{ prompt:L("Write three rules for your future investing self that guard against emotional mistakes.") }
    },
    {
      id:"8.9", title:L("Your Beginner Investment Plan","आपकी शुरुआती निवेश योजना"),
      objectives:[L("Apply investment concepts"),L("Build a simple framework"),L("Align investing with goals")],
      blocks:[
        B.p("This is the lesson where everything in the course comes together into a single, sensible plan of action. You now understand risk, inflation, the asset classes, mutual funds, diversification and the power of time. The final question is: in what ORDER should a beginner actually do all this? Getting the order right is what makes investing safe and steady rather than a gamble — and it's simpler than you might expect.",
            "यही वह पाठ है जहाँ कोर्स की हर चीज़ एक समझदार कार्य-योजना में जुड़ती है। अब आप जोखिम, महँगाई, संपत्ति वर्ग, म्यूचुअल फंड, विविधीकरण और समय की ताक़त समझते हैं। आख़िरी सवाल है: एक शुरुआती को यह सब किस क्रम में करना चाहिए? क्रम सही करना ही निवेश को जुआ नहीं, सुरक्षित और स्थिर बनाता है — और यह आपकी सोच से सरल है।"),

        B.h("9.1 Build the foundation BEFORE you invest","9.1 निवेश से पहले नींव बनाएँ"),
        B.p("Investing is the last step, not the first. Before you put a single rupee into the market, make sure these foundations are in place — they protect your investments from being sold at the worst possible moment:",
            "निवेश आख़िरी कदम है, पहला नहीं। बाज़ार में एक रुपया डालने से पहले, सुनिश्चित करें कि ये नींव तैयार हों — ये आपके निवेश को सबसे बुरे पल बेचे जाने से बचाती हैं:"),
        B.ol([L("Build a small emergency fund first — so you're never forced to sell investments in a crisis","पहले छोटा आपात फंड बनाएँ — ताकि संकट में निवेश बेचना न पड़े"),
              L("Clear any high-interest debt — paying off a 30% credit-card balance is a guaranteed 30% 'return', far better than a risky 12%","ऊँचे-ब्याज कर्ज़ चुकाएँ — 30% कार्ड चुकाना गारंटीड 30% 'रिटर्न', जोखिमी 12% से कहीं बेहतर"),
              L("Know your goals — what are you investing FOR?","अपने लक्ष्य जानें — किसलिए निवेश कर रहे हैं?"),
              L("Know your time horizon — when will you need the money?","अपनी समय-सीमा जानें — पैसा कब चाहिए?")]),

        B.h("9.2 Match each goal to the right approach","9.2 हर लक्ष्य को सही तरीक़े से मिलाएँ"),
        B.p("With the foundation in place, invest goal by goal, matching the risk to each goal's timeline. The longer until you need the money, the more growth (and short-term ups and downs) you can accept:",
            "नींव तैयार होने पर, लक्ष्य-दर-लक्ष्य निवेश करें, हर लक्ष्य की समय-सीमा से जोखिम मिलाते हुए। पैसे की ज़रूरत में जितना ज़्यादा समय, उतनी ज़्यादा वृद्धि (और अल्पकालिक उतार-चढ़ाव) आप स्वीकार सकते हैं:"),
        B.table([L("Goal","लक्ष्य"),L("Time horizon","समय-सीमा"),L("Leans toward","झुकाव")],[
          [L("A new laptop","नया लैपटॉप"),L("About 1 year","लगभग 1 साल"),L("Saving / FD (safe)","बचत / FD (सुरक्षित)")],
          [L("University / a course","विश्वविद्यालय / कोर्स"),L("About 5 years","लगभग 5 साल"),L("A mix of funds","फंड का मिश्रण")],
          [L("Retirement / long-term wealth","रिटायरमेंट / दीर्घकालिक संपत्ति"),L("20–40 years","20–40 साल"),L("Mostly growth assets (equity)","ज़्यादातर वृद्धि-संपत्ति (इक्विटी)")]
        ]),
        B.idea("Put simply: start a small monthly SIP into a diversified fund matched to a long-term goal, increase the amount as your income grows, review it once a year (not every day), and let time and compounding do the rest. That's it — a calm, automatic, lifelong plan that quietly turns a modest income into real wealth. You now have everything you need to begin.",
               "सरल शब्दों में: दीर्घकालिक लक्ष्य से मेल खाती विविध फंड में छोटी मासिक SIP शुरू करें, आय बढ़ने पर राशि बढ़ाएँ, साल में एक बार समीक्षा करें (रोज़ नहीं), और समय व चक्रवृद्धि को बाक़ी करने दें। बस इतना ही — एक शांत, स्वचालित, जीवन भर की योजना जो चुपचाप मामूली आय को असली संपत्ति में बदल देती है। शुरू करने को अब आपके पास सब कुछ है।")
      ],
      key:[L("Build the foundation first: emergency fund, then debt."),L("Match each goal's asset mix to its time horizon."),L("Longer horizons can hold more growth assets.")],
      quiz:[
        q(L("Before investing, you should first have:"),["A new phone","An emergency fund","Many credit cards","A loan"],1,L("Safety foundation comes before investing.")),
        q(L("Money you need in 1 year is best kept in:"),["High-risk stocks","Saving / FD","A single share","Crypto"],1,L("Short horizons need stability.")),
        q(L("For a 40-year goal you can usually accept:"),["No risk at all","More growth assets and short-term ups/downs","Only cash","Only FDs"],1,L("Long horizons suit growth assets."))
      ],
      mini:{ prompt:L("Pick one real goal. Note its time horizon and a suitable, diversified, beginner-friendly approach.") }
    }
  ],
  overview:[
    q(L("Investing differs from saving mainly because it aims to:"),["Protect money","Grow money over the long term","Avoid all risk","Hide money"],1,L("Investing targets growth for long-term goals."),["8.1"]),
    q(L("Higher potential returns generally come with:"),["Lower risk","Higher risk","No risk","Guarantees"],1,L("Risk and return move together."),["8.2"]),
    q(L("If returns are 8% and inflation 5%, your real return is about:"),["13%","3%","8%","0%"],1,L("Subtract inflation from nominal return."),["8.3"]),
    q(L("A fixed deposit is best described as:"),["High-risk, high-return","Low-risk, modest-return","A scam","Free money"],1,L("Predictable and low risk."),["8.4"]),
    q(L("A mutual fund's core advantage is:"),["One stock only","Diversification with small amounts","Guaranteed profit","No risk"],1,L("Pooling spreads risk affordably."),["8.5"]),
    q(L("A stock represents:"),["A loan","Ownership in a company","A savings account","A bond"],1,L("Shares are part-ownership."),["8.6"]),
    q(L("Diversification's main effect is to:"),["Eliminate risk","Reduce risk","Increase risk","Guarantee profit"],1,L("It lowers, not removes, risk."),["8.7"]),
    q(L("The most important ally in building wealth is:"),["Luck","Time and consistency","Frequent trading","Borrowing"],1,L("Time + compounding builds wealth."),["8.8"]),
    q(L("Before you start investing you should have:"),["A new phone","An emergency fund and a handle on high-interest debt","Many loans","A sports car"],1,L("Build the safety foundation first."),["8.9"])
  ],
  project: L("Build-a-portfolio challenge: allocate a fictional ₹1,00,000 across a savings account, FD, bonds, mutual funds, stocks and a real-estate fund — justify allocations, explain risks and connect choices to goals.")
});

/* =======================================================================
   MODULE 9 — Government Schemes & Financial Inclusion (India)
   New module: the biggest practical gap for the target audience.
   ======================================================================= */
Curriculum.modules.push({
  id:"9",
  icon:"🇮🇳",
  level:"Beginner",
  title: L("Government Schemes & Financial Inclusion","सरकारी योजनाएँ और वित्तीय समावेशन"),
  tagline: L("Use the official system built to help you — accounts, benefits and protection for very little.","आपकी मदद के लिए बनी आधिकारिक व्यवस्था का उपयोग करें — खाते, लाभ और सुरक्षा बहुत कम में।"),
  bigIdea: L("India has built a powerful set of low-cost accounts, benefits and protection schemes specifically to include people the old system left out. Knowing how to access them — safely and without middlemen — can change a family's financial life.",
             "भारत ने वंचित लोगों को शामिल करने के लिए कम-लागत खाते, लाभ और सुरक्षा योजनाएँ बनाई हैं। इन्हें सुरक्षित रूप से, बिचौलियों के बिना पाना जानना परिवार की वित्तीय ज़िंदगी बदल सकता है।"),
  essentials:[
    L("What is financial inclusion and why do documents matter?"),
    L("How do I open a free bank account (Jan Dhan)?"),
    L("Which government savings and protection schemes suit me?"),
    L("How do benefits reach me, and how do I avoid scheme scams?")
  ],
  outcomes:[
    L("Explain financial inclusion and the role of Aadhaar/PAN"),
    L("Open and use a basic zero-balance bank account"),
    L("Identify suitable government savings schemes (PPF, SSY, RD)"),
    L("Understand Direct Benefit Transfer (DBT)"),
    L("Use low-cost insurance and pension schemes"),
    L("Get help safely and avoid scheme-related scams")
  ],
  learn:[
    L("Why documents like Aadhaar and PAN unlock everything"),
    L("Opening a free Jan Dhan account and what it includes"),
    L("Safe government schemes for savings, insurance and pension"),
    L("How benefits reach you via DBT — and how to avoid middlemen")
  ],
  lessons:[
    {
      id:"9.1", title:L("Financial Inclusion & Your Key Documents","वित्तीय समावेशन और आपके दस्तावेज़"),
      objectives:[L("Define financial inclusion"),L("Identify your key documents (Aadhaar, PAN)"),L("Explain why documents unlock services"),L("Protect your documents from misuse")],
      blocks:[
        B.p("This final module is the most India-specific — and for many learners, the most immediately useful. Over the last decade, India has built one of the world's most powerful systems to bring ordinary people into the financial system: free bank accounts, benefits paid straight to you, safe savings schemes and tiny-cost insurance. Knowing how to access it all — safely, without middlemen — can genuinely change a family's life. It all starts with understanding inclusion and your key documents.",
            "यह आख़िरी मॉड्यूल सबसे ज़्यादा भारत-केंद्रित है — और कई शिक्षार्थियों के लिए सबसे तुरंत उपयोगी। पिछले दशक में, भारत ने आम लोगों को वित्तीय व्यवस्था में लाने के लिए दुनिया की सबसे ताक़तवर प्रणालियों में से एक बनाई है: मुफ़्त बैंक खाते, सीधे आपको मिलते लाभ, सुरक्षित बचत योजनाएँ और बहुत कम लागत का बीमा। इस सबको सुरक्षित रूप से, बिचौलियों के बिना पाना जानना परिवार की ज़िंदगी सचमुच बदल सकता है। यह सब समावेशन और आपके मुख्य दस्तावेज़ों को समझने से शुरू होता है।"),

        B.h("1.1 What is financial inclusion?","1.1 वित्तीय समावेशन क्या है?"),
        B.def("Financial inclusion means that everyone — regardless of their income — can access basic, affordable financial services: a bank account, digital payments, savings, credit and insurance. It's the idea that the financial system should be open to all, not just the well-off.",
              "वित्तीय समावेशन यानी हर कोई — चाहे आय कुछ भी हो — बुनियादी, किफ़ायती वित्तीय सेवाओं तक पहुँच सके: बैंक खाता, डिजिटल भुगतान, बचत, ऋण और बीमा। यह विचार कि वित्तीय व्यवस्था सबके लिए खुली हो, सिर्फ़ संपन्न के लिए नहीं।"),
        B.p("For a long time, millions of low-income families in India were 'unbanked' — shut out of the formal system and forced to rely on cash kept at home and moneylenders charging crushing interest. Financial inclusion brings them inside the safe, regulated system, where money is protected, earns interest, can receive government benefits directly, and builds a record that helps them get fair loans. It quietly removes the disadvantages of being poor in a cash-only world.",
            "लंबे समय तक, भारत में लाखों कम-आय परिवार 'बिना बैंक' थे — औपचारिक व्यवस्था से बाहर और घर की नक़दी व कुचलने वाला ब्याज लेते साहूकारों पर निर्भर। वित्तीय समावेशन उन्हें सुरक्षित, नियमित व्यवस्था के अंदर लाता है, जहाँ पैसा सुरक्षित रहता, ब्याज कमाता, सीधे सरकारी लाभ पा सकता, और ऐसा रिकॉर्ड बनाता है जो उचित ऋण दिलाने में मदद करे। यह चुपचाप नक़दी-मात्र दुनिया में ग़रीब होने के नुक़सान हटाता है।"),

        B.h("1.2 Your documents are the keys","1.2 आपके दस्तावेज़ चाबियाँ हैं"),
        B.p("Here's the practical heart of it: almost every account, scheme, benefit and fair loan in India is unlocked by a few key documents. Without them, the door to the financial system stays shut; with them, it opens. Getting these sorted is one of the highest-value things you can do for your finances:",
            "यहाँ इसका व्यावहारिक केंद्र है: भारत में लगभग हर खाता, योजना, लाभ और उचित ऋण कुछ मुख्य दस्तावेज़ों से खुलता है। इनके बिना वित्तीय व्यवस्था का दरवाज़ा बंद रहता है; इनके साथ खुल जाता है। इन्हें दुरुस्त करना आपके वित्त के लिए सबसे क़ीमती कामों में से एक है:"),
        B.table([L("Document","दस्तावेज़"),L("What it unlocks","यह क्या खोलता है")],[
          [L("Aadhaar","आधार"),L("Identity & address proof; links your government benefits (DBT)","पहचान व पता प्रमाण; आपके सरकारी लाभ (DBT) जोड़ता है")],
          [L("PAN","PAN"),L("Tax, larger transactions, and opening investments","कर, बड़े लेन-देन, और निवेश खोलना")],
          [L("Bank account / passbook","बैंक खाता / पासबुक"),L("Proof of your account — where income and benefits land","आपके खाते का प्रमाण — जहाँ आय और लाभ आते हैं")]
        ]),
        B.idea("Think of Aadhaar as the master key — almost every account, scheme and benefit begins with it. Make sure you have one, that your current mobile number is linked to it (you'll need it for OTPs), and that its details are up to date.",
               "आधार को मास्टर चाबी समझें — लगभग हर खाता, योजना और लाभ इसी से शुरू होता है। सुनिश्चित करें कि आपके पास एक हो, उससे आपका मौजूदा मोबाइल नंबर लिंक हो (OTP के लिए चाहिए), और इसके विवरण अद्यतन हों।"),
        B.warn("Guard these documents carefully. Never share your Aadhaar number, OTP, or a photo of your Aadhaar with unknown callers or agents. Scammers use fake 'Aadhaar/KYC update' threats to steal access to your accounts and benefits. Use Aadhaar only through official channels you reached yourself.",
               "इन दस्तावेज़ों को सावधानी से बचाएँ। अपना आधार नंबर, OTP, या आधार की फ़ोटो अनजान कॉल या एजेंट से कभी साझा न करें। ठग नक़ली 'आधार/KYC अपडेट' धमकियों से आपके खातों और लाभों तक पहुँच चुराते हैं। आधार सिर्फ़ ख़ुद पहुँचे आधिकारिक माध्यम से इस्तेमाल करें।")
      ],
      key:[L("Financial inclusion = safe, affordable services for everyone."),L("Aadhaar and PAN unlock accounts, benefits and investments."),L("Protect your documents; never share Aadhaar OTP with strangers.")],
      quiz:[
        q(L("Financial inclusion means:"),
          [L("Only rich people get banking"),L("Everyone can access basic, affordable financial services"),L("Avoiding all banks"),L("A type of loan")],1,
          L("It's about access for all — accounts, payments, savings, credit, insurance.")),
        q(L("The document that links most government benefits (DBT) to you is:"),
          ["PAN","Aadhaar",L("Voter ID only"),L("Ration card only")],1,
          L("Aadhaar links your identity to your bank account for Direct Benefit Transfer.")),
        q(L("A caller says your Aadhaar will be 'blocked' unless you share an OTP now. You should:"),
          [L("Share the OTP quickly"),L("Refuse — never share Aadhaar OTP with unsolicited callers"),L("Pay a fee"),L("Send a photo of your Aadhaar")],1,
          L("Genuine services never demand your OTP by surprise call — it's a scam."))
      ],
      mini:{ prompt:L("List which key documents you already have (Aadhaar, PAN, bank account) and which one you'll get next, and where you'd apply for it officially.") }
    },
    {
      id:"9.2", title:L("Jan Dhan & Opening a Basic Account","जन धन और बेसिक खाता खोलना"),
      objectives:[L("Understand PMJDY / Jan Dhan"),L("Know what's needed to open an account"),L("Recognise the benefits of a basic account")],
      blocks:[
        B.p("The single most important step into financial inclusion is opening a bank account — and in India, thanks to a landmark scheme, this is now free and available to literally everyone. If you or someone in your family doesn't yet have an account, this lesson is the one to act on. An account isn't just a place to keep money; it's the doorway to the entire formal financial system.",
            "वित्तीय समावेशन में सबसे ज़रूरी कदम है बैंक खाता खोलना — और भारत में, एक ऐतिहासिक योजना के कारण, यह अब मुफ़्त और सचमुच हर किसी के लिए उपलब्ध है। अगर आपके या परिवार के किसी के पास अभी खाता नहीं, तो यही पाठ अमल करने वाला है। खाता सिर्फ़ पैसा रखने की जगह नहीं; यह पूरी औपचारिक वित्तीय व्यवस्था का द्वार है।"),

        B.h("2.1 A bank account is now a right, not a privilege","2.1 बैंक खाता अब अधिकार है, विशेषाधिकार नहीं"),
        B.def("PMJDY (Pradhan Mantri Jan Dhan Yojana) gives every household the right to a basic, zero-balance bank account, known as a BSBDA. There's no minimum balance to maintain and no penalty for keeping it empty — so cost is no longer a barrier to being banked.",
              "PMJDY (प्रधानमंत्री जन धन योजना) हर परिवार को एक बेसिक, ज़ीरो-बैलेंस बैंक खाते का अधिकार देती है, जिसे BSBDA कहते हैं। न कोई न्यूनतम बैलेंस रखना है, न ख़ाली रखने पर जुर्माना — इसलिए लागत अब बैंक से जुड़ने में बाधा नहीं।"),

        B.h("2.2 What a Jan Dhan account gives you","2.2 जन धन खाता आपको क्या देता है"),
        B.p("A Jan Dhan account is far more than an empty box for money. It bundles together several genuinely valuable benefits, many of which people don't even realise they have:",
            "जन धन खाता पैसे के ख़ाली डिब्बे से कहीं ज़्यादा है। यह कई सचमुच क़ीमती लाभ एक साथ देता है, जिनमें से कई लोगों को पता ही नहीं होता कि उनके पास हैं:"),
        B.ul([L("Zero minimum balance — never a penalty for a low or empty account","ज़ीरो न्यूनतम बैलेंस — कम या ख़ाली खाते पर कभी जुर्माना नहीं"),
              L("A RuPay debit card for withdrawals and payments","निकासी और भुगतान के लिए RuPay डेबिट कार्ड"),
              L("A small built-in accident insurance cover that comes with the RuPay card","RuPay कार्ड के साथ आने वाला छोटा दुर्घटना बीमा कवर"),
              L("Access to Direct Benefit Transfer — government benefits paid straight in","प्रत्यक्ष लाभ अंतरण तक पहुँच — सरकारी लाभ सीधे जमा"),
              L("An overdraft facility for eligible account holders","पात्र खाताधारकों के लिए ओवरड्राफ़्ट सुविधा")]),

        B.h("2.3 How to open one","2.3 इसे कैसे खोलें"),
        B.p("Opening an account is simple and quick. You just need:",
            "खाता खोलना सरल और तेज़ है। आपको बस चाहिए:"),
        B.ul([L("Aadhaar (or another valid ID)","आधार (या अन्य वैध पहचान)"),
              L("A passport-size photo","एक पासपोर्ट-आकार फ़ोटो"),
              L("A visit to a bank branch — or a nearby Banking Correspondent (Bank Mitra) if there's no branch close by","बैंक शाखा जाना — या पास शाखा न हो तो नज़दीकी बैंकिंग कॉरेस्पॉन्डेंट (बैंक मित्र)")]),
        B.caseb("Sunita, a domestic worker, used to keep her cash at home — until ₹4,000 was lost in a theft, wiping out months of saving. After opening a free Jan Dhan account, her wages now arrive safely by UPI, the balance earns a little interest, and — for the first time in her life — a small monthly saving actually sticks. The account didn't change her income; it changed what her income could do.",
                "सुनीता, एक घरेलू कामगार, अपनी नक़दी घर रखती थी — जब तक चोरी में ₹4,000 चले नहीं गए, महीनों की बचत मिटाते हुए। मुफ़्त जन धन खाता खोलने के बाद, उसकी मज़दूरी अब UPI से सुरक्षित आती है, बैलेंस थोड़ा ब्याज कमाता है, और — ज़िंदगी में पहली बार — छोटी मासिक बचत सच में टिकती है। खाते ने उसकी आय नहीं बदली; इसने बदला कि उसकी आय क्या कर सकती है।"),
        B.idea("The account is the foundation everything else in this module rests on. Without one, you can't receive DBT benefits, save safely, enrol in the cheap insurance and pension schemes, or build the banking record that helps you get fair loans later. Step one is always: get banked.",
               "खाता वह नींव है जिस पर इस मॉड्यूल की बाक़ी हर चीज़ टिकी है। इसके बिना आप DBT लाभ नहीं पा सकते, सुरक्षित नहीं बचा सकते, सस्ती बीमा-पेंशन योजनाओं में नामांकन नहीं कर सकते, या वह बैंकिंग रिकॉर्ड नहीं बना सकते जो भविष्य में उचित ऋण दिलाए। पहला कदम हमेशा है: बैंक से जुड़ें।")
      ],
      key:[L("PMJDY gives a free, zero-balance bank account to everyone."),L("It brings a debit card, small insurance and DBT access."),L("All you need is ID, a photo, and a branch or Bank Mitra.")],
      quiz:[
        q(L("A Jan Dhan (PMJDY) account requires a minimum balance of:"),
          ["₹500","₹1,000",L("₹0 — no minimum"),"₹5,000"],2,
          L("It's a zero-balance account — no penalty for keeping it empty.")),
        q(L("A Jan Dhan account's RuPay debit card usually includes:"),
          [L("A free car"),L("A small built-in accident insurance cover"),L("Guaranteed loans"),L("Free shopping")],1,
          L("The RuPay card carries a small accident insurance cover.")),
        q(L("The main reason to open a bank account first is to:"),
          [L("Impress friends"),L("Receive DBT benefits and save money safely"),L("Avoid Aadhaar"),L("Get rich instantly")],1,
          L("An account lets benefits reach you and your savings stay safe."))
      ],
      mini:{ prompt:L("Find your nearest bank branch or Bank Mitra. Write the documents you'd carry and one goal you'd use the account to save toward.") }
    },
    {
      id:"9.3", title:L("Government Savings Schemes","सरकारी बचत योजनाएँ"),
      objectives:[L("Identify key safe savings schemes"),L("Understand who each suits"),L("Match schemes to long-term goals")],
      blocks:[
        B.p("Once you have a bank account, the government offers some of the safest, most rewarding ways in the country to grow your long-term savings — backed by the government itself, often paying more than a regular savings account, and some completely tax-free. These schemes are perfect for the patient, long-term money you learned about in the savings and investing modules. This lesson helps you pick the right one for your goals.",
            "खाता खुलने के बाद, सरकार आपकी दीर्घकालिक बचत बढ़ाने के देश के कुछ सबसे सुरक्षित, सबसे लाभकारी तरीक़े देती है — ख़ुद सरकार समर्थित, अक्सर सामान्य बचत खाते से ज़्यादा देते, और कुछ पूरी तरह कर-मुक्त। ये योजनाएँ उस धैर्यवान, दीर्घकालिक पैसे के लिए आदर्श हैं जो आपने बचत व निवेश मॉड्यूल में सीखा। यह पाठ आपके लक्ष्यों के लिए सही चुनने में मदद करता है।"),

        B.h("3.1 Safe, government-backed savings schemes","3.1 सुरक्षित, सरकार-समर्थित बचत योजनाएँ"),
        B.p("Each of these schemes suits a particular kind of saver or goal. Choosing by purpose makes it easy to pick the right one:",
            "इनमें से हर योजना किसी ख़ास बचतकर्ता या लक्ष्य के लिए उपयुक्त है। मक़सद से चुनना सही योजना चुनना आसान बनाता है:"),
        B.table([L("Scheme","योजना"),L("Especially good for","ख़ासकर किसके लिए")],[
          [L("PPF (Public Provident Fund)","PPF (पब्लिक प्रॉविडेंट फंड)"),L("Long-term, tax-free saving over 15 years","दीर्घकालिक, कर-मुक्त बचत, 15 साल")],
          [L("Sukanya Samriddhi (SSY)","सुकन्या समृद्धि (SSY)"),L("Saving for a girl child's education & future","बेटी की शिक्षा व भविष्य के लिए बचत")],
          [L("Post Office RD","पोस्ट ऑफ़िस RD"),L("Building a disciplined fixed monthly saving habit","अनुशासित तय मासिक बचत आदत")],
          [L("NSC / term deposits","NSC / सावधि जमा"),L("Safe, fixed-term lump-sum savings","सुरक्षित, तय-अवधि एकमुश्त बचत")]
        ]),
        B.p("What these all share is safety and reliability: they're backed by the government, carry very low risk, and often pay better interest than a plain savings account. PPF and SSY go further by being tax-free, which makes them especially powerful for long-term goals.",
            "इन सबमें समान है सुरक्षा और भरोसा: ये सरकार-समर्थित हैं, बहुत कम जोखिम वाली, और अक्सर सामान्य बचत खाते से ज़्यादा ब्याज देती हैं। PPF और SSY कर-मुक्त होकर और आगे जाती हैं, जो इन्हें दीर्घकालिक लक्ष्यों के लिए ख़ासकर ताक़तवर बनाता है।"),
        B.idea("PPF is one of the safest long-term wealth builders available to any ordinary Indian: small yearly deposits, completely tax-free growth, and the magic of compounding working over a 15-year term. It's a wonderful, low-effort foundation for far-off goals like a child's education or your own retirement.",
               "PPF किसी भी आम भारतीय के लिए उपलब्ध सबसे सुरक्षित दीर्घकालिक संपत्ति-निर्माताओं में से एक है: छोटी सालाना जमा, पूरी तरह कर-मुक्त वृद्धि, और 15-साल की अवधि में चक्रवृद्धि का जादू। यह बच्चे की शिक्षा या अपने रिटायरमेंट जैसे दूर के लक्ष्यों के लिए शानदार, कम-मेहनत नींव है।"),
        B.warn("These schemes reward patience and usually have lock-in periods (your money is committed for years). That makes them ideal for long-term goals — but the WRONG place for your emergency fund, which must stay easy to reach. Keep short-term money in a savings account, and long-term money here.",
               "ये योजनाएँ धैर्य को इनाम देती हैं और आम तौर पर लॉक-इन अवधि रखती हैं (आपका पैसा वर्षों के लिए बँधा)। यह इन्हें दीर्घकालिक लक्ष्यों के लिए आदर्श बनाता है — पर आपके आपातकालीन फंड के लिए ग़लत जगह, जो सुलभ रहना चाहिए। अल्पकालिक पैसा बचत खाते में, दीर्घकालिक यहाँ रखें।")
      ],
      key:[L("PPF, SSY, RD and NSC are safe, government-backed savings."),L("They often beat a savings account and some are tax-free."),L("Best for long-term goals — they have lock-ins.")],
      quiz:[
        q(L("The scheme designed to save for a girl child's future is:"),
          ["PPF","Sukanya Samriddhi Yojana (SSY)",L("Post Office RD"),"NSC"],1,
          L("SSY is specifically for a girl child's education and future.")),
        q(L("PPF is best described as:"),
          [L("A risky stock"),L("A safe, long-term, tax-advantaged savings scheme"),L("A type of loan"),L("A scam")],1,
          L("PPF is safe, long-term and tax-advantaged — great for patient saving.")),
        q(L("Government savings schemes like PPF are best used for:"),
          [L("Your emergency fund"),L("Money you won't need soon (long-term goals)"),L("Daily spending"),L("This week's groceries")],1,
          L("Their lock-ins make them ideal for long-term money, not emergencies."))
      ],
      mini:{ prompt:L("Pick one government savings scheme that fits a real long-term goal of yours. Write the goal, the scheme, and why it suits the timeline.") }
    },
    {
      id:"9.4", title:L("Direct Benefit Transfer & Subsidies","प्रत्यक्ष लाभ अंतरण और सब्सिडी"),
      objectives:[L("Understand DBT"),L("Know how subsidies reach you"),L("Avoid middlemen and 'fees'")],
      blocks:[
        B.p("One of the quiet revolutions in India has been the way government help now reaches people: not through layers of officials and agents, but straight into your own bank account. This system, called Direct Benefit Transfer, has put money where it belongs — in your hands — and cut out the middlemen who used to take a slice. This lesson explains how it works and, crucially, how to make sure no one cheats you out of what's rightfully yours.",
            "भारत में एक शांत क्रांति यह रही है कि सरकारी मदद अब लोगों तक कैसे पहुँचती है: अधिकारियों और एजेंटों की परतों से नहीं, बल्कि सीधे आपके अपने बैंक खाते में। यह प्रणाली, जिसे प्रत्यक्ष लाभ अंतरण कहते हैं, पैसा वहाँ ले आई है जहाँ का है — आपके हाथ में — और उन बिचौलियों को हटा दिया जो हिस्सा लेते थे। यह पाठ बताता है कि यह कैसे काम करता है और, सबसे ज़रूरी, यह सुनिश्चित कैसे करें कि जो आपका हक़ है उससे कोई आपको ठगे नहीं।"),

        B.h("4.1 Money straight to your account","4.1 पैसा सीधे आपके खाते में"),
        B.def("DBT (Direct Benefit Transfer) sends government benefits — scholarships, pensions, work-scheme wages, the LPG (cooking gas) subsidy and more — directly into your Aadhaar-linked bank account, with no middleman in between.",
              "DBT (प्रत्यक्ष लाभ अंतरण) सरकारी लाभ — छात्रवृत्ति, पेंशन, कार्य-योजना मज़दूरी, LPG (गैस) सब्सिडी और बहुत कुछ — सीधे आपके आधार-लिंक बैंक खाते में भेजता है, बीच में बिना किसी बिचौलिए के।"),
        B.p("This was a genuine change for the better. Before DBT, benefits passed through many hands on their way to you, and 'leakage' — money quietly disappearing — along with bribes to release it, were common. Now the money lands directly in your account, where you can see it and use it. It's a powerful protection against corruption, built right into the system.",
            "यह सचमुच एक बेहतरी का बदलाव था। DBT से पहले, लाभ आप तक पहुँचने में कई हाथों से गुज़रते थे, और 'रिसाव' — पैसे का चुपचाप ग़ायब होना — साथ ही इसे जारी करने को रिश्वत, आम थे। अब पैसा सीधे आपके खाते में आता है, जहाँ आप उसे देख और इस्तेमाल कर सकते हैं। यह भ्रष्टाचार के ख़िलाफ़ एक ताक़तवर सुरक्षा है, व्यवस्था में ही बनी हुई।"),
        B.p("Benefits that commonly arrive by DBT include:",
            "DBT से आम तौर पर आने वाले लाभ:"),
        B.ul([L("Scholarship money for students","छात्रों के लिए छात्रवृत्ति"),
              L("MGNREGA and other work-scheme wages","मनरेगा और अन्य कार्य-योजना मज़दूरी"),
              L("The LPG (cooking gas) subsidy","LPG (रसोई गैस) सब्सिडी"),
              L("Pension payments","पेंशन भुगतान")]),
        B.warn("This is vital: NO ONE should ever charge you a 'fee' or 'commission' to release your own DBT money. The whole point of DBT is that the benefit comes straight to you, automatically. If an agent or official demands a cut of your benefit, that is corruption or a scam — refuse, and report it.",
               "यह बेहद ज़रूरी है: आपके अपने DBT पैसे को जारी करने को कोई भी कभी 'फ़ीस' या 'कमीशन' न ले। DBT का पूरा मक़सद यह है कि लाभ सीधे, अपने-आप आपके पास आए। अगर कोई एजेंट या अधिकारी आपके लाभ का हिस्सा माँगे, तो वह भ्रष्टाचार या ठगी है — मना करें, और रिपोर्ट करें।"),
        B.idea("To make sure your benefits arrive without delay, keep your bank account active and properly Aadhaar-linked — that link is exactly how DBT finds the right account to pay.",
               "अपने लाभ बिना देरी आएँ इसके लिए, अपना बैंक खाता सक्रिय और ठीक से आधार-लिंक रखें — वही लिंक है जिससे DBT भुगतान के लिए सही खाता ढूँढता है।")
      ],
      key:[L("DBT pays benefits straight into your bank account."),L("It cuts out middlemen who used to take a cut."),L("Never pay anyone to 'release' a benefit that is yours.")],
      quiz:[
        q(L("DBT (Direct Benefit Transfer) sends benefits:"),
          [L("Through a local agent"),L("Directly into your bank account"),L("In cash by a middleman"),L("Only to rich people")],1,
          L("DBT lands money straight in your Aadhaar-linked account.")),
        q(L("An agent asks for a 'commission' to release your scholarship DBT. This is:"),
          [L("Normal"),L("Corruption / a scam — refuse and report it"),L("Required"),L("A government rule")],1,
          L("Your benefit is yours — no fee is needed to receive it.")),
        q(L("DBT reaches you reliably when your account is:"),
          [L("Closed"),L("Active and Aadhaar-linked"),L("Empty"),L("Shared with an agent")],1,
          L("An active, Aadhaar-linked account ensures benefits arrive on time."))
      ],
      mini:{ prompt:L("Name one benefit or subsidy you or your family could receive via DBT, and write the rule you'll remember about agents asking for a 'fee'.") }
    },
    {
      id:"9.5", title:L("Low-Cost Insurance & Pension Schemes","कम-लागत बीमा और पेंशन योजनाएँ"),
      objectives:[L("Know the major low-cost government schemes"),L("Understand who they protect"),L("Enrol through official channels")],
      blocks:[
        B.p("In the risk and insurance module, you learned why protection matters but that good cover can seem expensive. Here's the wonderful news for low-income workers: the government runs a set of insurance and pension schemes that give real, meaningful protection for just a few rupees a year. These are some of the best-value financial products in the entire country, designed specifically for people who most need protection but can least afford it. Signing up for them is one of the smartest, cheapest moves you can make.",
            "जोखिम और बीमा मॉड्यूल में, आपने सीखा कि सुरक्षा क्यों ज़रूरी है पर अच्छा कवर महँगा लग सकता है। कम-आय कामगारों के लिए शानदार ख़बर: सरकार कुछ बीमा और पेंशन योजनाएँ चलाती है जो सिर्फ़ कुछ रुपये साल में असली, सार्थक सुरक्षा देती हैं। ये पूरे देश के सबसे अच्छे-मूल्य वित्तीय उत्पादों में से कुछ हैं, ख़ासकर उन लोगों के लिए बनी जिन्हें सुरक्षा सबसे ज़्यादा चाहिए पर जो सबसे कम वहन कर सकते हैं। इनमें नामांकन आपके सबसे समझदार, सबसे सस्ते कदमों में से एक है।"),

        B.h("5.1 Real protection for a few rupees","5.1 कुछ रुपयों में असली सुरक्षा"),
        B.p("Look at the cost column carefully — these are not typos. For the price of a couple of snacks a year, these schemes protect you and your family against life's biggest financial shocks:",
            "लागत वाला कॉलम ध्यान से देखें — ये ग़लती नहीं हैं। साल में कुछ नाश्तों की क़ीमत पर, ये योजनाएँ आपको और आपके परिवार को ज़िंदगी के सबसे बड़े वित्तीय झटकों से बचाती हैं:"),
        B.table([L("Scheme","योजना"),L("Protects against","किससे बचाती है"),L("Rough cost","अनुमानित लागत")],[
          [L("PMJJBY","PMJJBY"),L("Life cover (payout on death)","जीवन कवर (मृत्यु पर भुगतान)"),L("~₹436 / year","~₹436 / साल")],
          [L("PMSBY","PMSBY"),L("Accidental death / disability","दुर्घटना मृत्यु / विकलांगता"),L("~₹20 / year","~₹20 / साल")],
          [L("APY (Atal Pension Yojana)","APY (अटल पेंशन योजना)"),L("Income in old age","बुढ़ापे में आय"),L("Small monthly amount","छोटी मासिक राशि")],
          [L("PM-JAY (Ayushman Bharat)","PM-JAY (आयुष्मान भारत)"),L("Hospital bills up to ₹5 lakh/year","अस्पताल बिल ₹5 लाख/साल तक"),L("Free for eligible families","पात्र परिवारों के लिए मुफ़्त")]
        ]),
        B.p("To put it plainly: PMSBY gives accident cover for roughly ₹20 a year, and PMJJBY gives life cover for about ₹436 a year. For a low-income worker, this is the cheapest possible way to get the strong, basic protection that the insurance module showed you everyone needs.",
            "सीधे कहें तो: PMSBY लगभग ₹20 साल में दुर्घटना कवर देती है, और PMJJBY लगभग ₹436 साल में जीवन कवर। कम-आय कामगार के लिए, यह वह मज़बूत, बुनियादी सुरक्षा पाने का सबसे सस्ता संभव तरीक़ा है जिसकी ज़रूरत बीमा मॉड्यूल ने सबको दिखाई।"),
        B.idea("APY (Atal Pension Yojana) is especially worth starting young: it builds a guaranteed pension for your old age from small monthly contributions, and the earlier you begin, the LESS you have to pay each month for the same pension. Starting at 20 instead of 35 makes a huge difference — your future self will thank you.",
               "APY (अटल पेंशन योजना) ख़ासकर जवानी में शुरू करने योग्य है: यह छोटे मासिक योगदान से बुढ़ापे के लिए गारंटीड पेंशन बनाती है, और जितना जल्दी शुरू करें, उसी पेंशन के लिए हर महीने उतना कम चुकाना पड़ता है। 35 की जगह 20 में शुरू करना बड़ा फ़र्क़ डालता है — आपका भविष्य का आप धन्यवाद देगा।"),
        B.warn("Enrol through your own bank or official channels, and check the current premiums and eligibility before you sign up — the exact figures are reviewed and updated from time to time. And for health, first check whether your family qualifies for the free PM-JAY cover.",
               "अपने ही बैंक या आधिकारिक माध्यम से नामांकन करें, और साइन अप से पहले मौजूदा प्रीमियम व पात्रता जाँचें — सटीक आँकड़े समय-समय पर समीक्षित और अद्यतन होते हैं। और स्वास्थ्य के लिए, पहले जाँचें कि आपका परिवार मुफ़्त PM-JAY कवर का पात्र है या नहीं।")
      ],
      key:[L("PMJJBY (life), PMSBY (accident), APY (pension), PM-JAY (health)."),L("They give big protection for very small cost."),L("Enrol via your bank; verify current premiums officially.")],
      quiz:[
        q(L("PMSBY provides accident cover for roughly:"),
          [L("₹20 per year"),L("₹2,000 per year"),L("₹20,000 per year"),L("It is not insurance")],0,
          L("PMSBY costs about ₹20 a year — very low-cost accident cover.")),
        q(L("Atal Pension Yojana (APY) helps you build:"),
          [L("A car loan"),L("A pension for old age"),L("A credit score"),L("A stock portfolio")],1,
          L("APY provides a guaranteed pension funded by small monthly contributions.")),
        q(L("For a low-income worker, the cheapest way to get strong basic protection is usually:"),
          [L("Expensive private plans"),L("Government schemes like PMJJBY and PMSBY"),L("No insurance at all"),L("A high-interest loan")],1,
          L("These schemes are purpose-built to protect low-income workers cheaply."))
      ],
      mini:{ prompt:L("Choose one protection scheme (life, accident, pension or health) that would help your situation, and note where you'd enrol for it.") }
    },
    {
      id:"9.6", title:L("Getting Help Safely & Avoiding Scheme Scams","सुरक्षित मदद और योजना-ठगी से बचाव"),
      objectives:[L("Know where to get genuine help"),L("Recognise scheme-related scams"),L("Never pay bribes for benefits")],
      blocks:[
        B.p("This is the final lesson of the entire course, and it ties together two of its biggest themes — using the financial system, and staying safe within it. The government's schemes are genuinely there to help you, but wherever there's money and benefits, scammers and corrupt middlemen appear too. This lesson gives you a simple, powerful rule that protects you across all of them, so you can claim everything you're entitled to without ever being cheated.",
            "यह पूरे कोर्स का आख़िरी पाठ है, और यह इसके दो सबसे बड़े विषयों को जोड़ता है — वित्तीय व्यवस्था का उपयोग, और उसमें सुरक्षित रहना। सरकार की योजनाएँ सचमुच आपकी मदद के लिए हैं, पर जहाँ पैसा और लाभ हों, वहाँ ठग और भ्रष्ट बिचौलिए भी आते हैं। यह पाठ आपको एक सरल, ताक़तवर नियम देता है जो इन सबमें आपकी रक्षा करता है, ताकि आप जो हक़ है वह सब पा सकें बिना कभी ठगे जाए।"),

        B.h("6.1 Where to get genuine help","6.1 असली मदद कहाँ से लें"),
        B.p("When you need help with a scheme, an account or a benefit, go only to trustworthy, official sources. These are the people and places genuinely there to assist you — and they will never ask you for a bribe:",
            "जब आपको किसी योजना, खाते या लाभ में मदद चाहिए, तो सिर्फ़ भरोसेमंद, आधिकारिक स्रोतों पर जाएँ। ये वे लोग और जगहें हैं जो सचमुच आपकी मदद के लिए हैं — और वे आपसे कभी रिश्वत नहीं माँगेंगे:"),
        B.ul([L("Your bank branch, or its Banking Correspondent (Bank Mitra / CSP)","आपकी बैंक शाखा, या उसका बैंकिंग कॉरेस्पॉन्डेंट (बैंक मित्र / CSP)"),
              L("The scheme's official website (these end in .gov.in)","योजना की आधिकारिक वेबसाइट (ये .gov.in पर ख़त्म होती हैं)"),
              L("Your bank's official helpline number","आपके बैंक का आधिकारिक हेल्पलाइन नंबर"),
              L("A Common Service Centre (CSC)","एक कॉमन सर्विस सेंटर (CSC)")]),

        B.h("6.2 Red flags of scheme scams","6.2 योजना-ठगी के खतरे"),
        B.p("Scammers prey on people trying to access government help, often impersonating officials. Watch for these warning signs — seeing any one of them means stop:",
            "ठग सरकारी मदद पाने की कोशिश करने वालों का शिकार करते हैं, अक्सर अधिकारियों का भेस बनाकर। इन चेतावनी संकेतों पर ध्यान दें — इनमें से एक भी दिखे तो रुकें:"),
        B.ul([L("Anyone asking for your OTP, PIN or card details","कोई आपका OTP, PIN या कार्ड विवरण माँगे"),
              L("A 'processing fee' or bribe to get a government benefit released","सरकारी लाभ जारी कराने को 'प्रोसेसिंग फ़ीस' या रिश्वत"),
              L("A 'guaranteed loan or subsidy' that needs an upfront payment","'गारंटीड ऋण या सब्सिडी' जिसके लिए पहले भुगतान"),
              L("Links to fake 'government' websites that don't end in .gov.in","नक़ली 'सरकारी' वेबसाइटों के लिंक जो .gov.in पर ख़त्म नहीं होते")]),
        B.warn("Carry this rule with you for life: government benefits NEVER require an agent's bribe or fee. If someone says 'pay me and I'll get your scheme or loan approved', it is always a scam — your benefits are yours by right, free of any cut.",
               "इस नियम को जीवन भर साथ रखें: सरकारी लाभ को कभी एजेंट की रिश्वत या फ़ीस की ज़रूरत नहीं। अगर कोई कहे 'मुझे पैसा दो और मैं तुम्हारी योजना/ऋण मंज़ूर करा दूँगा', तो यह हमेशा ठगी है — आपके लाभ आपके अधिकार से हैं, बिना किसी हिस्से के।"),
        B.idea("Your single, all-purpose rule for anything involving a government scheme, benefit or 'sarkari' loan: VERIFY FIRST, PAY NEVER. Verify it yourself in person at the bank branch or on the official .gov.in website — never through a link or number someone messaged you — and never pay a fee or bribe for something that is free or yours by right. With that one habit, you can safely use everything this remarkable system offers. Congratulations — you've completed the whole course, and you now have the knowledge to manage, protect and grow your money for life.",
               "किसी भी सरकारी योजना, लाभ या 'सरकारी' ऋण के लिए आपका एकमात्र, सर्व-उद्देश्यीय नियम: पहले जाँचें, फ़ीस कभी नहीं। इसे ख़ुद बैंक शाखा में या आधिकारिक .gov.in वेबसाइट पर जाँचें — किसी के भेजे लिंक या नंबर से कभी नहीं — और जो मुफ़्त या आपका हक़ है उसके लिए कभी फ़ीस या रिश्वत न दें। इस एक आदत से, आप इस उल्लेखनीय व्यवस्था की हर चीज़ सुरक्षित रूप से इस्तेमाल कर सकते हैं। बधाई — आपने पूरा कोर्स पूरा कर लिया, और अब आपके पास जीवन भर अपने पैसे को संभालने, बचाने और बढ़ाने का ज्ञान है।")
      ],
      key:[L("Get help from banks, Bank Mitra/CSC and official .gov.in sites."),L("Never pay a fee or bribe to receive a government benefit."),L("Verify in person or on official sites — not via sent links.")],
      quiz:[
        q(L("Someone offers to get your government subsidy approved for an upfront 'fee'. This is:"),
          [L("A good deal"),L("A scam — benefits don't require such fees"),L("Required by law"),L("Normal")],1,
          L("Genuine benefits never need a bribe or processing fee to an agent.")),
        q(L("The safest place to verify a government scheme is:"),
          [L("A link someone sent you"),L("The official .gov.in site or your bank branch in person"),L("A random phone call"),L("A social-media advert")],1,
          L("Official .gov.in sites and your bank are the trustworthy sources.")),
        q(L("A Banking Correspondent (Bank Mitra) is:"),
          [L("A scammer"),L("An authorised person who provides banking where there's no branch"),L("A moneylender"),L("A type of loan")],1,
          L("Bank Mitras officially extend banking to areas without a branch."))
      ],
      mini:{ prompt:L("Write your personal 'verify-first' rule for any scheme/benefit offer, and one official place you'd check before acting.") }
    }
  ],
  overview:[
    q(L("Financial inclusion means:"),[L("Only banks profit"),L("Everyone can access basic, affordable financial services"),L("Avoiding banks"),L("A loan type")],1,
      L("Access for all is the whole idea of financial inclusion."),["9.1"]),
    q(L("A free, zero-balance basic bank account is provided under:"),["PAN","PMJDY (Jan Dhan)","SEBI","GST"],1,
      L("Jan Dhan / PMJDY gives a zero-balance account to everyone."),["9.2"]),
    q(L("For safe, long-term, tax-advantaged saving, a good scheme is:"),[L("A 10%/month app"),"PPF",L("A lottery"),L("BNPL")],1,
      L("PPF is safe, long-term and tax-advantaged."),["9.3"]),
    q(L("Government subsidies now reach you mainly through:"),[L("A local agent's hands"),L("DBT — direct to your bank account"),L("Cash middlemen"),L("The post only")],1,
      L("DBT sends benefits straight into your Aadhaar-linked account."),["9.4"]),
    q(L("Accident cover for roughly ₹20 a year is provided by:"),["PMJJBY","PMSBY","APY","PPF"],1,
      L("PMSBY is the ~₹20/year accidental-cover scheme."),["9.5"]),
    q(L("Paying an agent a 'fee' to release your own government benefit is:"),[L("Required"),L("A scam / corruption — refuse and report"),L("Normal"),L("A good idea")],1,
      L("Benefits are yours; no fee or bribe is ever needed to receive them."),["9.6"])
  ],
  project: L("Inclusion action plan: list the documents you have and need (Aadhaar, PAN), choose a basic account to open, pick one government savings scheme and one protection scheme suited to you, and write where you would verify each one officially.")
});

/* <<END MODULES>> */
