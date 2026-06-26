/* =========================================================================
   quizbank.js — EXTRA question pools for randomised quizzes
   --------------------------------------------------------------------------
   Loaded after the curriculum files. These questions are MERGED with the base
   questions by the views at render time, then quizengine.js (Quiz.prepare)
   randomly selects the display count and shuffles options — so quizzes are
   different each time.

     QUIZBANK.start          extra Start-Here diagnostic questions
     QUIZBANK.overview["3"]  extra Module-3 Mastery-Check questions (mapped to
                             a lesson via the 5th q() arg so they can grant
                             per-lesson "overview" credit)
     QUIZBANK.lessons["1.1"] extra Quick-Check questions for that lesson

   Uses the same global helpers q() and L() defined in curriculum.js. Fully
   bilingual (English + Hindi) via L("en","hi").
   ========================================================================= */

const QUIZBANK = { start: [], overview: {}, lessons: {} };

/* ============================ START HERE ============================ */
QUIZBANK.start = [
  q(L("A sensible first emergency-fund target for a beginner is about:","शुरुआत में आपातकालीन फंड का अच्छा लक्ष्य लगभग:"),
    [L("1 day of expenses","1 दिन का खर्च"),L("3 months of basic expenses","3 महीने का बुनियादी खर्च"),L("10 years of income","10 साल की आय"),"₹50"], 1,
    L("Beginners usually aim for about 3 months of basic expenses.","शुरुआत में लगभग 3 महीने का बुनियादी खर्च रखें।")),
  q(L("Which place actually pays you interest for keeping money there?","पैसा रखने पर असल में ब्याज कौन देता है?"),
    [L("A savings account","बचत खाता"),L("Cash under the mattress","गद्दे के नीचे नकद"),L("A friend's pocket","दोस्त की जेब"),L("A spend-it-daily wallet","रोज़ खर्च वाला वॉलेट")], 0,
    L("A bank savings account pays interest; idle cash does not.","बचत खाता ब्याज देता है; बेकार नकद नहीं।")),
  q(L("Inflation means that over time the same ₹100 will generally:","महँगाई का मतलब समय के साथ वही ₹100 आमतौर पर:"),
    [L("buy more","ज़्यादा खरीदेगा"),L("buy less","कम खरीदेगा"),L("stay exactly the same","बिलकुल वही रहेगा"),L("disappear","ग़ायब हो जाएगा")], 1,
    L("Rising prices mean money slowly buys less.","बढ़ती क़ीमतें यानी पैसा धीरे-धीरे कम खरीदता है।")),
  q(L("The safest way to check if a 'bank' SMS is real is to:","'बैंक' SMS असली है या नहीं, जाँचने का सबसे सुरक्षित तरीका:"),
    [L("click the link in it","उसमें दिए लिंक पर क्लिक करें"),L("reply with your OTP","अपना OTP भेजें"),L("use the official number from your card/app","कार्ड/ऐप का आधिकारिक नंबर इस्तेमाल करें"),L("ignore your account forever","खाता हमेशा अनदेखा करें")], 2,
    L("Verify using a number you find yourself — never one they send.","खुद ढूँढे नंबर से जाँचें — उनका भेजा कभी नहीं।")),
  q(L("A budget is best described as:","बजट को सबसे अच्छा क्या बताता है:"),
    [L("a limit set by your bank","बैंक की तय सीमा"),L("a plan for your money before you spend","खर्च से पहले पैसे की योजना"),L("a kind of loan","एक तरह का कर्ज़"),L("a tax","एक कर")], 1,
    L("A budget tells your money where to go before you spend.","बजट खर्च से पहले बताता है पैसा कहाँ जाए।")),
  q(L("Buying on EMI usually means you pay:","EMI पर खरीदने का आमतौर पर मतलब आप चुकाते हैं:"),
    [L("less than the price","क़ीमत से कम"),L("exactly the price","ठीक क़ीमत"),L("more than the price, due to interest","ब्याज के कारण क़ीमत से ज़्यादा"),L("nothing","कुछ नहीं")], 2,
    L("Interest makes the total higher than the cash price.","ब्याज कुल को नकद क़ीमत से ज़्यादा बनाता है।")),
  q(L("'Diversifying' investments mainly helps to:","निवेश में 'विविधता' मुख्यतः किसमें मदद करती है:"),
    [L("guarantee profit","मुनाफ़े की गारंटी"),L("reduce risk by not putting all money in one place","सारा पैसा एक जगह न रखकर जोखिम घटाना"),L("avoid all taxes","सारे कर बचाना"),L("get rich overnight","रातोंरात अमीर बनना")], 1,
    L("Spreading money lowers the risk of any single thing failing.","पैसा फैलाना किसी एक के विफल होने का जोखिम घटाता है।")),
  q(L("Compound interest is powerful because:","चक्रवृद्धि ब्याज शक्तिशाली है क्योंकि:"),
    [L("it is paid only once","यह सिर्फ़ एक बार मिलता है"),L("you earn returns on your past returns too","आप पिछले रिटर्न पर भी रिटर्न कमाते हैं"),L("it removes all risk","यह सारा जोखिम हटाता है"),L("it is illegal","यह ग़ैर-क़ानूनी है")], 1,
    L("You earn returns on both your money and earlier returns.","आप पैसे और पुराने रिटर्न दोनों पर रिटर्न कमाते हैं।")),
  q(L("'Guaranteed: double your money in 30 days' is most likely:","'गारंटी: 30 दिन में पैसा दोगुना' सबसे संभवतः:"),
    [L("a great deal","बढ़िया सौदा"),L("a scam","ठगी"),L("a government plan","सरकारी योजना"),L("a savings account","बचत खाता")], 1,
    L("Guaranteed, very high, very fast returns are a classic scam sign.","गारंटीड, बहुत ऊँचा, बहुत तेज़ रिटर्न पक्की ठगी का संकेत है।")),
  q(L("If you can only partly pay your debts, you should usually clear first the one with the:","अगर कर्ज़ का कुछ हिस्सा ही चुका सकें, तो पहले चुकाएँ जिसका:"),
    [L("lowest interest","सबसे कम ब्याज"),L("highest interest","सबसे ज़्यादा ब्याज"),L("nicest lender","सबसे अच्छा ऋणदाता"),L("smallest balance always","हमेशा सबसे छोटी राशि")], 1,
    L("Killing the highest-interest debt first saves the most money.","सबसे ऊँचे ब्याज वाला पहले चुकाना सबसे ज़्यादा बचाता है।")),
  q(L("The main purpose of insurance is to:","बीमा का मुख्य उद्देश्य है:"),
    [L("make money quickly","जल्दी पैसा बनाना"),L("protect against large, rare losses","बड़े, दुर्लभ नुक़सान से बचाव"),L("replace savings","बचत की जगह लेना"),L("avoid taxes","कर बचाना")], 1,
    L("Insurance shields you from big, unexpected costs.","बीमा बड़े, अप्रत्याशित खर्च से बचाता है।")),
  q(L("You get an OTP you did NOT request. You should:","आपको ऐसा OTP मिला जो आपने नहीं माँगा। आपको चाहिए:"),
    [L("share it to be safe","सुरक्षा के लिए साझा करें"),L("enter it on any site","किसी भी साइट पर डालें"),L("never share it and stay alert","कभी साझा न करें और सतर्क रहें"),L("send it to the caller","कॉलर को भेजें")], 2,
    L("An unexpected OTP can mean someone is trying to get into your account.","अप्रत्याशित OTP मतलब कोई आपके खाते में घुसने की कोशिश कर रहा है।")),
  q(L("Paying only the credit-card 'minimum due' every month usually leads to:","हर महीने सिर्फ़ कार्ड का 'न्यूनतम बकाया' भरने से आमतौर पर:"),
    [L("fast repayment","तेज़ चुकौती"),L("interest piling up for years","सालों ब्याज जमा होना"),L("a refund","रिफंड"),L("a higher score instantly","तुरंत ऊँचा स्कोर")], 1,
    L("Minimum payments let interest grow for a long time.","न्यूनतम भुगतान ब्याज को लंबे समय बढ़ने देते हैं।")),
  q(L("A fixed deposit (FD) is generally:","फिक्स्ड डिपॉज़िट (FD) आमतौर पर:"),
    [L("high risk, high return","ऊँचा जोखिम, ऊँचा रिटर्न"),L("lower risk with a fixed interest rate","कम जोखिम, तय ब्याज दर"),L("a scam","ठगी"),L("free money","मुफ़्त पैसा")], 1,
    L("An FD offers a fixed, relatively safe return.","FD तय, अपेक्षाकृत सुरक्षित रिटर्न देता है।")),
  q(L("The 50/30/20 rule suggests roughly 20% of income goes to:","50/30/20 नियम में आय का लगभग 20% जाता है:"),
    [L("wants","चाहतों में"),L("needs","ज़रूरतों में"),L("savings and debt repayment","बचत और कर्ज़ चुकौती में"),L("entertainment","मनोरंजन में")], 2,
    L("50% needs, 30% wants, 20% savings/debt.","50% ज़रूरत, 30% चाहत, 20% बचत/कर्ज़।")),
  q(L("'Lifestyle inflation' means:","'जीवनशैली महँगाई' का मतलब:"),
    [L("shop prices rising","दुकान की क़ीमतें बढ़ना"),L("spending more every time you earn more, so you never save","जब-जब ज़्यादा कमाओ ज़्यादा खर्च करना, तो बचत कभी नहीं"),L("saving more as you earn","कमाते ही ज़्यादा बचाना"),L("a government policy","सरकारी नीति")], 1,
    L("When spending rises with income, savings stay stuck at zero.","आय के साथ खर्च बढ़े तो बचत शून्य पर अटकी रहती है।")),
  q(L("Most experts say that before you start investing you should first:","ज़्यादातर विशेषज्ञ कहते हैं निवेश शुरू करने से पहले आप:"),
    [L("take a loan","कर्ज़ लें"),L("build an emergency fund and clear costly debt","आपातकालीन फंड बनाएँ और महँगा कर्ज़ चुकाएँ"),L("quit your job","नौकरी छोड़ें"),L("buy lottery tickets","लॉटरी टिकट खरीदें")], 1,
    L("A safety net and clearing expensive debt come before investing.","सुरक्षा-जाल और महँगा कर्ज़ चुकाना निवेश से पहले आते हैं।")),
  q(L("PM Jan Dhan Yojana is mainly about:","पीएम जन धन योजना मुख्यतः किस बारे में है:"),
    [L("basic bank accounts for everyone","सबके लिए बुनियादी बैंक खाते"),L("stock trading","शेयर ट्रेडिंग"),L("luxury credit cards","लग्ज़री क्रेडिट कार्ड"),L("foreign loans","विदेशी कर्ज़")], 0,
    L("Jan Dhan Yojana promotes basic banking access for all.","जन धन योजना सबके लिए बुनियादी बैंकिंग को बढ़ावा देती है।")),
  q(L("A credit score mainly reflects:","क्रेडिट स्कोर मुख्यतः दिखाता है:"),
    [L("your salary","आपका वेतन"),L("how reliably you repay borrowed money","आप उधार कितनी भरोसेमंदी से चुकाते हैं"),L("your age","आपकी उम्र"),L("how much cash you carry","आप कितना नकद रखते हैं")], 1,
    L("It shows lenders how dependably you repay debt.","यह ऋणदाताओं को बताता है आप कर्ज़ कितनी भरोसेमंदी से चुकाते हैं।")),
  q(L("The cheapest way to handle an emergency cost is usually:","आपात खर्च संभालने का सबसे सस्ता तरीका आमतौर पर:"),
    [L("a moneylender at 10%/month","10%/महीना वाला साहूकार"),L("your own emergency fund","आपका अपना आपातकालीन फंड"),L("a payday app","पेडे ऐप"),L("a card cash advance","कार्ड कैश एडवांस")], 1,
    L("Your own fund costs no interest at all.","आपके अपने फंड पर कोई ब्याज नहीं।")),
  q(L("A SMART goal is one that is:","SMART लक्ष्य वह है जो:"),
    [L("secret","गुप्त"),L("specific, measurable, achievable, relevant, time-bound","विशिष्ट, मापने योग्य, प्राप्य, प्रासंगिक, समयबद्ध"),L("spontaneous","अचानक"),L("simple only","सिर्फ़ सरल")], 1,
    L("SMART = Specific, Measurable, Achievable, Relevant, Time-bound.","SMART = विशिष्ट, मापने योग्य, प्राप्य, प्रासंगिक, समयबद्ध।")),
  q(L("Which is clearly a NEED for most people?","ज़्यादातर लोगों के लिए स्पष्ट रूप से ज़रूरत क्या है?"),
    [L("the newest phone","सबसे नया फ़ोन"),L("basic food and medicine","बुनियादी खाना और दवा"),L("branded shoes","ब्रांडेड जूते"),L("a gaming subscription","गेमिंग सब्सक्रिप्शन")], 1,
    L("Food and medicine are essentials; the rest are wants.","खाना और दवा ज़रूरी हैं; बाक़ी चाहतें हैं।")),
  q(L("Keeping all your savings as idle cash at home is risky mainly because of:","सारी बचत घर में बेकार नकद रखना मुख्यतः जोखिम भरा है किसके कारण:"),
    [L("theft only","सिर्फ़ चोरी"),L("inflation eroding its value over time","समय के साथ महँगाई से मूल्य घटना"),L("banks","बैंक"),L("interest","ब्याज")], 1,
    L("Idle cash quietly loses purchasing power.","बेकार नकद चुपचाप ख़रीद-शक्ति खोती है।")),
  q(L("Report financial fraud in India to the helpline number:","भारत में वित्तीय धोखाधड़ी की रिपोर्ट किस हेल्पलाइन नंबर पर करें:"),
    ["100","1930","1800","112"], 1,
    L("1930 is the national cyber-crime financial-fraud helpline.","1930 राष्ट्रीय साइबर-क्राइम वित्तीय-धोखाधड़ी हेल्पलाइन है।"))
];

/* ============================ MODULE OVERVIEWS ============================ */

/* Module 1 — Financial Mindset & Goal Setting */
QUIZBANK.overview["1"] = [
  q(L("Spending ₹60/day on something you don't need adds up to about how much a year?","रोज़ ₹60 ग़ैर-ज़रूरी पर खर्च साल में लगभग कितना बनता है?"),
    ["₹600","₹6,000","₹21,900","₹60"], 2, L("₹60 × 365 ≈ ₹21,900.","₹60 × 365 ≈ ₹21,900।"), ["1.1"]),
  q(L("Studying now instead of watching a film — the film you gave up is the:","फ़िल्म की जगह अभी पढ़ना — जो फ़िल्म छोड़ी वह है:"),
    [L("interest","ब्याज"),L("opportunity cost","अवसर लागत"),L("profit","मुनाफ़ा"),L("budget","बजट")], 1, L("The next best thing you gave up is the opportunity cost.","जो अगली सबसे अच्छी चीज़ छोड़ी वही अवसर लागत है।"), ["1.3"]),
  q(L("Which is the clearest NEED?","सबसे स्पष्ट ज़रूरत कौन है?"),
    [L("a festival outfit","त्योहारी पोशाक"),L("daily medicine for an illness","बीमारी की रोज़ की दवा"),L("a new headset","नया हेडसेट"),L("a movie ticket","फ़िल्म टिकट")], 1, L("Essential medicine is a need.","ज़रूरी दवा एक ज़रूरत है।"), ["1.2"]),
  q(L("'Save ₹500/month for 10 months to buy a ₹5,000 cycle' is a good goal because it is:","'₹5,000 की साइकिल को 10 महीने ₹500/महीना बचाना' अच्छा लक्ष्य है क्योंकि यह:"),
    [L("vague","अस्पष्ट"),L("specific and time-bound","विशिष्ट और समयबद्ध"),L("impossible","असंभव"),L("secret","गुप्त")], 1, L("It states the amount, method and deadline.","यह राशि, तरीका और समय-सीमा बताता है।"), ["1.5"]),
  q(L("Resisting a small treat today to reach a bigger goal later is called:","बड़े लक्ष्य के लिए आज छोटा सुख टालना कहलाता है:"),
    [L("delayed gratification","विलंबित संतुष्टि"),L("inflation","महँगाई"),L("borrowing","उधार"),L("diversification","विविधीकरण")], 0, L("Delayed gratification chooses a bigger later reward.","विलंबित संतुष्टि बड़े बाद के इनाम को चुनती है।"), ["1.4"]),
  q(L("A growth mindset about money means believing you:","पैसे को लेकर विकास-मानसिकता का मतलब मानना कि आप:"),
    [L("are born good or bad with money","पैसे में जन्म से अच्छे/बुरे हैं"),L("can improve money skills with practice","अभ्यास से पैसे-कौशल सुधार सकते हैं"),L("should never learn","कभी न सीखें"),L("must stay poor","ग़रीब रहना ही है")], 1, L("Skills grow with effort.","कौशल मेहनत से बढ़ते हैं।"), ["1.7"]),
  q(L("Breaking a ₹3,600 yearly goal into '₹10 a day' is an example of:","₹3,600 सालाना लक्ष्य को '₹10 रोज़' में तोड़ना उदाहरण है:"),
    [L("inflation","महँगाई"),L("reverse planning into small steps","उल्टी योजना से छोटे कदम"),L("a scam","ठगी"),L("a tax","कर")], 1, L("Splitting a big total into daily steps is reverse planning.","बड़े कुल को रोज़ के कदमों में बाँटना उल्टी योजना है।"), ["1.6"]),
  q(L("The biggest reason small daily choices matter is that they:","छोटे रोज़ के चुनाव सबसे ज़्यादा क्यों मायने रखते हैं — क्योंकि वे:"),
    [L("are large each time","हर बार बड़े होते हैं"),L("repeat hundreds of times a year","साल में सैकड़ों बार दोहराते हैं"),L("are forced by banks","बैंक मजबूर करते हैं"),L("are illegal","ग़ैर-क़ानूनी हैं")], 1, L("Repetition turns small amounts into large totals.","दोहराव छोटी रकमों को बड़ी बनाता है।"), ["1.1"]),
  q(L("Wants are not wrong to have, but they should come:","चाहतें रखना ग़लत नहीं, पर वे आनी चाहिए:"),
    [L("before needs","ज़रूरतों से पहले"),L("before savings","बचत से पहले"),L("after needs and savings","ज़रूरत और बचत के बाद"),L("always first","हमेशा पहले")], 2, L("Fund needs and savings first, then enjoy wants.","पहले ज़रूरत व बचत, फिर चाहतों का आनंद।"), ["1.2"]),
  q(L("Which habit most helps people reach financial goals?","लक्ष्य पाने में कौन सी आदत सबसे ज़्यादा मदद करती है?"),
    [L("spending whatever is left after fun","मौज के बाद जो बचे वो खर्चना"),L("saving a set amount first, automatically","पहले तय रकम अपने-आप बचाना"),L("avoiding all goals","सारे लक्ष्य टालना"),L("relying on luck","क़िस्मत पर भरोसा")], 1, L("Paying yourself first, consistently, builds goals.","पहले खुद को देना, लगातार, लक्ष्य बनाता है।"), ["1.4"])
];

/* Module 2 — Foundations of Money, Income & Goals */
QUIZBANK.overview["2"] = [
  q(L("'Net income' is the money you:","'शुद्ध आय' वह पैसा है जो आप:"),
    [L("earn before deductions","कटौती से पहले कमाते हैं"),L("actually take home after deductions","कटौती के बाद असल में घर लाते हैं"),L("spend on wants","चाहतों पर खर्चते हैं"),L("owe","देनदार हैं")], 1, L("Net = take-home pay after deductions.","शुद्ध = कटौती के बाद हाथ में आया वेतन।"), ["2.1"]),
  q(L("Earning rent from a room you own is an example of:","अपने कमरे से किराया कमाना उदाहरण है:"),
    [L("earned income","अर्जित आय"),L("passive income","निष्क्रिय आय"),L("a loan","कर्ज़"),L("a tax","कर")], 1, L("Passive income arrives without active daily work.","निष्क्रिय आय रोज़ के सक्रिय काम बिना आती है।"), ["2.2"]),
  q(L("The most reliable income for planning a budget is:","बजट योजना के लिए सबसे भरोसेमंद आय:"),
    [L("a one-time gift","एक-बार का उपहार"),L("a regular monthly salary","नियमित मासिक वेतन"),L("lottery winnings","लॉटरी जीत"),L("a guess","अंदाज़ा")], 1, L("Predictable income is easiest to plan around.","अनुमानित आय की योजना सबसे आसान है।"), ["2.1"]),
  q(L("Money works as all of these EXCEPT:","पैसा इन सब के रूप में काम करता है सिवाय:"),
    [L("a medium of exchange","विनिमय का माध्यम"),L("a store of value","मूल्य का भंडार"),L("a unit of account","लेखा की इकाई"),L("a guarantee of happiness","ख़ुशी की गारंटी")], 3, L("Money is a tool, not a guarantee of happiness.","पैसा एक उपकरण है, ख़ुशी की गारंटी नहीं।"), ["2.3"]),
  q(L("Saving a fixed share of every income, whatever the amount, is called:","हर आय का तय हिस्सा, चाहे जितना हो, बचाना कहलाता है:"),
    [L("paying yourself first","पहले खुद को देना"),L("minimum due","न्यूनतम बकाया"),L("opportunity cost","अवसर लागत"),L("inflation","महँगाई")], 0, L("Pay yourself first = save before spending.","पहले खुद को देना = खर्च से पहले बचत।"), ["2.4"]),
  q(L("A short-term goal is one you aim to reach within roughly:","अल्पकालिक लक्ष्य वह है जिसे आप लगभग कितने में पाना चाहते हैं:"),
    [L("a few weeks to a year","कुछ हफ़्तों से एक साल"),L("20 years","20 साल"),L("one lifetime","एक जीवनकाल"),L("never","कभी नहीं")], 0, L("Short-term goals are roughly under a year.","अल्पकालिक लक्ष्य लगभग एक साल से कम।"), ["2.5"]),
  q(L("Two people earn the same; the one who grows wealthier usually:","दो लोग बराबर कमाते हैं; जो ज़्यादा अमीर होता है वह आमतौर पर:"),
    [L("spends more","ज़्यादा खर्चता है"),L("saves and invests a larger share","ज़्यादा हिस्सा बचाता-निवेश करता है"),L("borrows more","ज़्यादा उधार लेता है"),L("ignores money","पैसे को अनदेखा करता है")], 1, L("Habits, not just income, decide outcomes.","सिर्फ़ आय नहीं, आदतें नतीजे तय करती हैं।"), ["2.4"]),
  q(L("Gross pay becomes net pay after:","ग्रॉस वेतन शुद्ध वेतन बनता है किसके बाद:"),
    [L("deductions like tax and PF","कर और PF जैसी कटौतियाँ"),L("the weather","मौसम"),L("your mood","आपका मूड"),L("the day of week","सप्ताह का दिन")], 0, L("Deductions reduce gross to net.","कटौतियाँ ग्रॉस को शुद्ध बनाती हैं।"), ["2.1"]),
  q(L("A realistic income goal is based on:","वास्तविक आय लक्ष्य आधारित होता है:"),
    [L("wishful thinking","ख़याली सोच पर"),L("your actual skills, time and market","आपके असली कौशल, समय और बाज़ार पर"),L("a friend's salary","दोस्त के वेतन पर"),L("luck","क़िस्मत पर")], 1, L("Ground goals in what you can really do.","लक्ष्य उसी पर रखें जो आप सच में कर सकें।"), ["2.6"]),
  q(L("The first step to managing money well is to:","पैसे को अच्छे से संभालने का पहला कदम:"),
    [L("know what comes in and goes out","जानें क्या आता और जाता है"),L("take a loan","कर्ज़ लें"),L("ignore small amounts","छोटी रकमें अनदेखा करें"),L("buy stocks","शेयर खरीदें")], 0, L("Awareness of income and spending comes first.","आय और खर्च की जागरूकता पहले आती है।"), ["2.3"])
];

/* Module 3 — Budgeting & Smart Spending */
QUIZBANK.overview["3"] = [
  q(L("Zero-based budgeting means:","ज़ीरो-बेस्ड बजटिंग का मतलब:"),
    [L("spending nothing","कुछ न खर्चना"),L("giving every rupee a job until income − plan = 0","हर रुपये को काम देना जब तक आय − योजना = 0"),L("having zero income","शून्य आय"),L("saving zero","शून्य बचत")], 1, L("Every rupee is assigned a purpose.","हर रुपये को एक मक़सद मिलता है।"), ["3.1"]),
  q(L("The 50/30/20 rule puts 50% toward:","50/30/20 नियम 50% रखता है:"),
    [L("wants","चाहतों में"),L("needs","ज़रूरतों में"),L("savings","बचत में"),L("giving","दान में")], 1, L("50% needs, 30% wants, 20% savings.","50% ज़रूरत, 30% चाहत, 20% बचत।"), ["3.2"]),
  q(L("Tracking expenses for a week mainly helps you:","एक हफ़्ते खर्च ट्रैक करना मुख्यतः मदद करता है:"),
    [L("impress friends","दोस्तों को प्रभावित करने में"),L("see where money actually goes","देखने में पैसा असल में कहाँ जाता है"),L("earn interest","ब्याज कमाने में"),L("avoid tax","कर बचाने में")], 1, L("You can't manage what you don't measure.","जो नहीं नापते, उसे संभाल नहीं सकते।"), ["3.3"]),
  q(L("A simple defence against impulse buys is the:","आवेगी खरीद से बचाव का सरल उपाय:"),
    [L("buy-two rule","दो-खरीदो नियम"),L("24-hour rule","24-घंटे का नियम"),L("never-save rule","कभी-न-बचाओ नियम"),L("loan rule","कर्ज़ नियम")], 1, L("Waiting a day kills most impulse purchases.","एक दिन रुकना ज़्यादातर आवेगी खरीद खत्म करता है।"), ["3.5"]),
  q(L("If you overspend one category, a budget lets you:","अगर एक श्रेणी में ज़्यादा खर्च हो, बजट आपको देता है:"),
    [L("ignore it","अनदेखा करने"),L("move money from another category on purpose","सोच-समझकर दूसरी श्रेणी से पैसा हटाने"),L("auto-take a loan","अपने-आप कर्ज़ लेने"),L("do nothing","कुछ न करने")], 1, L("Budgets let you rebalance intentionally.","बजट सोच-समझकर पुनर्संतुलन देता है।"), ["3.4"]),
  q(L("'Vampire expenses' are:","'वैम्पायर खर्च' हैं:"),
    [L("big one-time costs","बड़े एक-बार खर्च"),L("small repeated costs that quietly drain money","छोटे बार-बार खर्च जो चुपचाप पैसा सोखते हैं"),L("savings","बचत"),L("taxes","कर")], 1, L("Tiny recurring spends add up over a year.","छोटे बार-बार खर्च साल भर में जुड़ जाते हैं।"), ["3.6"]),
  q(L("The cheapest grocery strategy is usually to:","सबसे सस्ती किराना रणनीति आमतौर पर:"),
    [L("shop hungry with no list","भूखे, बिना सूची खरीदें"),L("plan a list and compare prices","सूची बनाएँ और क़ीमतें तुलना करें"),L("buy only branded items","सिर्फ़ ब्रांडेड खरीदें"),L("order delivery daily","रोज़ डिलीवरी मँगाएँ")], 1, L("A list and price comparison cut waste.","सूची और क़ीमत तुलना बर्बादी घटाती है।"), ["3.7"]),
  q(L("A budget should be reviewed:","बजट की समीक्षा होनी चाहिए:"),
    [L("never","कभी नहीं"),L("regularly, e.g. monthly","नियमित, जैसे मासिक"),L("once in a lifetime","जीवन में एक बार"),L("only when broke","सिर्फ़ कंगाल होने पर")], 1, L("Regular reviews keep it realistic.","नियमित समीक्षा इसे वास्तविक रखती है।"), ["3.8"]),
  q(L("In a budget, needs should be funded:","बजट में ज़रूरतों को पैसा मिलना चाहिए:"),
    [L("last","आख़िर में"),L("before wants","चाहतों से पहले"),L("never","कभी नहीं"),L("only at year end","सिर्फ़ साल के अंत में")], 1, L("Cover needs first, then wants.","पहले ज़रूरतें, फिर चाहतें।"), ["3.2"]),
  q(L("The main benefit of budgeting is:","बजट बनाने का मुख्य लाभ:"),
    [L("spending more","ज़्यादा खर्च"),L("control and less month-end stress","नियंत्रण और महीने-अंत कम तनाव"),L("higher prices","ऊँची क़ीमतें"),L("more debt","ज़्यादा कर्ज़")], 1, L("Budgets give control and reduce stress.","बजट नियंत्रण देता और तनाव घटाता है।"), ["3.1"])
];

/* Module 4 — Savings, Interest & Emergency Funds */
QUIZBANK.overview["4"] = [
  q(L("Compound interest means you earn interest on:","चक्रवृद्धि ब्याज का मतलब आप ब्याज कमाते हैं:"),
    [L("only your deposit","सिर्फ़ अपनी जमा पर"),L("your deposit AND past interest","अपनी जमा और पुराने ब्याज पर"),L("nothing","कुछ नहीं पर"),L("loans only","सिर्फ़ कर्ज़ पर")], 1, L("Interest is added on top of earlier interest.","ब्याज पुराने ब्याज के ऊपर जुड़ता है।"), ["4.2"]),
  q(L("An emergency fund should be kept:","आपातकालीन फंड रखना चाहिए:"),
    [L("in risky stocks","जोखिम भरे शेयरों में"),L("easily accessible and separate from daily spending","आसानी से उपलब्ध और रोज़ के खर्च से अलग"),L("as cash you spend","खर्च होने वाली नकद के रूप में"),L("in a friend's account","दोस्त के खाते में")], 1, L("It must be safe and quick to reach.","यह सुरक्षित और जल्दी उपलब्ध हो।"), ["4.3"]),
  q(L("Simple interest of 10% on ₹1,000 for one year is:","₹1,000 पर एक साल का 10% साधारण ब्याज है:"),
    ["₹10","₹100","₹1,000","₹0"], 1, L("10% of ₹1,000 = ₹100.","₹1,000 का 10% = ₹100।"), ["4.2"]),
  q(L("The earlier you start saving, the more you benefit from:","जितनी जल्दी बचत शुरू करें, उतना ज़्यादा लाभ किससे:"),
    [L("inflation","महँगाई"),L("time and compounding","समय और चक्रवृद्धि"),L("debt","कर्ज़"),L("luck","क़िस्मत")], 1, L("Time lets compounding work harder.","समय चक्रवृद्धि को ज़्यादा काम करने देता है।"), ["4.2"]),
  q(L("A recurring deposit (RD) helps you:","रिकरिंग डिपॉज़िट (RD) मदद करता है:"),
    [L("spend more","ज़्यादा खर्चने में"),L("save a fixed amount every month","हर महीने तय रकम बचाने में"),L("borrow","उधार लेने में"),L("gamble","जुआ खेलने में")], 1, L("RDs build a monthly saving habit.","RD मासिक बचत आदत बनाते हैं।"), ["4.4"]),
  q(L("A common emergency-fund target is about:","आम आपातकालीन फंड लक्ष्य लगभग:"),
    [L("1 day","1 दिन"),L("3–6 months of basic expenses","3–6 महीने का बुनियादी खर्च"),L("20 years","20 साल"),L("nothing","कुछ नहीं")], 1, L("Three to six months is typical.","तीन से छह महीने सामान्य है।"), ["4.3"]),
  q(L("Which usually pays MORE for locking money longer?","पैसा लंबे समय रोकने पर आमतौर पर ज़्यादा कौन देता है?"),
    [L("a current account","करंट खाता"),L("a fixed deposit","फिक्स्ड डिपॉज़िट"),L("cash at home","घर की नकद"),L("a wallet","वॉलेट")], 1, L("FDs reward leaving money untouched.","FD पैसा न छूने का इनाम देते हैं।"), ["4.5"]),
  q(L("'Pay yourself first' means saving:","'पहले खुद को देना' का मतलब बचाना:"),
    [L("whatever is left at month-end","महीने-अंत जो बचे"),L("a set amount as soon as income arrives","आय आते ही तय रकम"),L("only on holidays","सिर्फ़ छुट्टियों पर"),L("never","कभी नहीं")], 1, L("Save first, spend the rest.","पहले बचाएँ, बाक़ी खर्चें।"), ["4.1"]),
  q(L("Idle cash is risky to rely on mainly because of:","बेकार नकद पर भरोसा मुख्यतः जोखिम भरा है किसके कारण:"),
    [L("theft only","सिर्फ़ चोरी"),L("inflation eroding its value","महँगाई से मूल्य घटना"),L("banks","बैंक"),L("interest","ब्याज")], 1, L("Cash loses purchasing power over time.","नकद समय के साथ ख़रीद-शक्ति खोती है।"), ["4.6"]),
  q(L("A sustainable savings rate for many beginners is about:","कई शुरुआती लोगों के लिए टिकाऊ बचत दर लगभग:"),
    ["0%","10–20%","100%","90%"], 1, L("10–20% is a realistic start.","10–20% वास्तविक शुरुआत है।"), ["4.1"])
];

/* Module 5 — Banking Basics & Digital Safety */
QUIZBANK.overview["5"] = [
  q(L("Your UPI PIN is needed to:","आपका UPI PIN चाहिए:"),
    [L("receive money","पैसा पाने को"),L("send money","पैसा भेजने को"),L("read an SMS","SMS पढ़ने को"),L("check the weather","मौसम देखने को")], 1, L("A PIN authorises sending, never receiving.","PIN भेजने को मंज़ूरी देता है, पाने को कभी नहीं।"), ["5.3"]),
  q(L("KYC ('Know Your Customer') is used to:","KYC ('अपने ग्राहक को जानें') इस्तेमाल होता है:"),
    [L("sell your data","आपका डेटा बेचने को"),L("verify your identity for an account","खाते के लिए पहचान जाँचने को"),L("increase fees","फ़ीस बढ़ाने को"),L("block you","आपको ब्लॉक करने को")], 1, L("KYC confirms who you are.","KYC पुष्टि करता है आप कौन हैं।"), ["5.1"]),
  q(L("A genuine bank will NEVER ask you for your:","असली बैंक कभी नहीं माँगेगा आपका:"),
    [L("name","नाम"),L("OTP or full PIN/password","OTP या पूरा PIN/पासवर्ड"),L("branch location","शाखा का स्थान"),L("account opening date","खाता खुलने की तारीख़")], 1, L("No real staff asks for OTP/PIN/password.","कोई असली स्टाफ़ OTP/PIN/पासवर्ड नहीं माँगता।"), ["5.6"]),
  q(L("Two-factor authentication is safer because it:","टू-फैक्टर ऑथेंटिकेशन ज़्यादा सुरक्षित है क्योंकि यह:"),
    [L("removes passwords","पासवर्ड हटाता है"),L("needs a second proof like an OTP","OTP जैसा दूसरा प्रमाण माँगता है"),L("shares your PIN","आपका PIN साझा करता है"),L("is just faster","बस तेज़ है")], 1, L("A second factor blocks stolen-password logins.","दूसरा कारक चुराए पासवर्ड से लॉगिन रोकता है।"), ["5.7"]),
  q(L("A current account differs from a savings account mainly because it:","करंट खाता बचत खाते से मुख्यतः अलग है क्योंकि यह:"),
    [L("earns high interest","ऊँचा ब्याज कमाता है"),L("suits frequent business use, with little interest","बार-बार व्यापारिक इस्तेमाल के लिए, कम ब्याज"),L("is illegal","ग़ैर-क़ानूनी है"),L("cannot be opened","खोला नहीं जा सकता")], 1, L("Current accounts suit high-volume use.","करंट खाते ज़्यादा लेन-देन के लिए ठीक हैं।"), ["5.2"]),
  q(L("If you lose your debit card you should first:","डेबिट कार्ड खो जाए तो पहले:"),
    [L("wait a week","एक हफ़्ता रुकें"),L("block it immediately","तुरंत ब्लॉक करें"),L("tell no one","किसी को न बताएँ"),L("share the PIN","PIN साझा करें")], 1, L("Block it at once to prevent misuse.","दुरुपयोग रोकने को तुरंत ब्लॉक करें।"), ["5.6"]),
  q(L("Banking on public Wi-Fi is risky because:","पब्लिक वाई-फ़ाई पर बैंकिंग जोखिम भरी है क्योंकि:"),
    [L("it is slow","यह धीमी है"),L("data can be intercepted","डेटा बीच में पकड़ा जा सकता है"),L("it costs money","इसमें पैसा लगता है"),L("banks ban it","बैंक मना करते हैं")], 1, L("Open networks can expose your data.","खुले नेटवर्क आपका डेटा उजागर कर सकते हैं।"), ["5.7"]),
  q(L("A 'crossed' cheque (two lines) must be:","'क्रॉस्ड' चेक (दो लाइनें) होना चाहिए:"),
    [L("cancelled","रद्द"),L("paid into a bank account, not cash","बैंक खाते में जमा, नकद नहीं"),L("treated as a scam","ठगी माना जाए"),L("free","मुफ़्त")], 1, L("Crossing routes payment through an account.","क्रॉसिंग भुगतान को खाते से ले जाती है।"), ["5.4"]),
  q(L("UPI is best described as:","UPI को सबसे अच्छा क्या बताता है:"),
    [L("a loan","कर्ज़"),L("an instant bank-to-bank payment system","तुरंत बैंक-से-बैंक भुगतान प्रणाली"),L("a credit score","क्रेडिट स्कोर"),L("an FD","FD")], 1, L("UPI moves money instantly between accounts.","UPI खातों के बीच तुरंत पैसा भेजता है।"), ["5.3"]),
  q(L("The safest place to type a net-banking password is:","नेट-बैंकिंग पासवर्ड टाइप करने की सबसे सुरक्षित जगह:"),
    [L("any link sent to you","आपको भेजा कोई भी लिंक"),L("the official app/site you opened yourself","आधिकारिक ऐप/साइट जो आपने खुद खोली"),L("a search-result ad","सर्च-रिज़ल्ट विज्ञापन"),L("an email form","ईमेल फ़ॉर्म")], 1, L("Always start from the official app yourself.","हमेशा आधिकारिक ऐप खुद से शुरू करें।"), ["5.6"])
];

/* Module 6 — Debt, Borrowing & Credit */
QUIZBANK.overview["6"] = [
  q(L("APR tells you the:","APR आपको बताता है:"),
    [L("loan length","कर्ज़ की अवधि"),L("yearly cost of borrowing including interest","ब्याज सहित उधार की सालाना लागत"),L("your salary","आपका वेतन"),L("bank's profit only","सिर्फ़ बैंक का मुनाफ़ा")], 1, L("APR is the annual cost of a loan.","APR कर्ज़ की सालाना लागत है।"), ["6.2"]),
  q(L("'Good debt' is most often debt that:","'अच्छा कर्ज़' अक्सर वह है जो:"),
    [L("funds a depreciating want","घटते मूल्य की चाहत पर लगे"),L("may raise income or assets (e.g. education)","आय या संपत्ति बढ़ाए (जैसे शिक्षा)"),L("comes from a moneylender","साहूकार से आए"),L("funds daily snacks","रोज़ के नाश्ते पर लगे")], 1, L("Debt that builds earning power can be worthwhile.","कमाई बढ़ाने वाला कर्ज़ सार्थक हो सकता है।"), ["6.1"]),
  q(L("Paying only the credit-card minimum causes:","सिर्फ़ कार्ड न्यूनतम भरने से होता है:"),
    [L("fast payoff","तेज़ चुकौती"),L("interest to pile up for a long time","लंबे समय ब्याज जमा"),L("a refund","रिफंड"),L("a bonus","बोनस")], 1, L("Minimums stretch debt for years.","न्यूनतम कर्ज़ को सालों खींचता है।"), ["6.4"]),
  q(L("Your credit score improves most when you:","आपका क्रेडिट स्कोर सबसे ज़्यादा सुधरता है जब आप:"),
    [L("miss payments","भुगतान चूकते हैं"),L("repay on time and keep balances low","समय पर चुकाते और बैलेंस कम रखते हैं"),L("max out cards","कार्ड सीमा भरते हैं"),L("never use credit at all","कभी क्रेडिट इस्तेमाल नहीं करते")], 1, L("On-time payment and low usage build scores.","समय पर भुगतान और कम इस्तेमाल स्कोर बनाते हैं।"), ["6.5"]),
  q(L("A 10%/month loan becomes a debt trap because interest:","10%/महीना कर्ज़ कर्ज़-जाल बनता है क्योंकि ब्याज:"),
    [L("is zero","शून्य है"),L("compounds to ~120%+ a year","सालाना ~120%+ चक्रवृद्धि होता है"),L("is banned","प्रतिबंधित है"),L("is small","छोटा है")], 1, L("~120%/yr can outgrow what you can repay.","~120%/साल आपकी चुकौती क्षमता से आगे बढ़ सकता है।"), ["6.3"]),
  q(L("Before taking any loan, check the:","कोई कर्ज़ लेने से पहले जाँचें:"),
    [L("colour of the form","फ़ॉर्म का रंग"),L("total repayment and interest rate","कुल चुकौती और ब्याज दर"),L("lender's car","ऋणदाता की कार"),L("weather","मौसम")], 1, L("Know the full cost before borrowing.","उधार से पहले पूरी लागत जानें।"), ["6.2"]),
  q(L("The 'snowball' and 'avalanche' methods are ways to:","'स्नोबॉल' और 'एवलांच' तरीके किसके हैं:"),
    [L("earn interest","ब्याज कमाने के"),L("pay off multiple debts systematically","कई कर्ज़ व्यवस्थित चुकाने के"),L("invest","निवेश के"),L("budget for fun","मौज के बजट के")], 1, L("They are structured debt-repayment strategies.","ये व्यवस्थित कर्ज़-चुकौती रणनीतियाँ हैं।"), ["6.6"]),
  q(L("A loan guarantor is someone who:","कर्ज़ का गारंटर वह है जो:"),
    [L("gets the money","पैसा पाता है"),L("must repay if the borrower cannot","उधारकर्ता न चुका सके तो चुकाना पड़े"),L("sets the rate","दर तय करता है"),L("is the bank","बैंक है")], 1, L("A guarantor is liable if you default.","आप चूकें तो गारंटर ज़िम्मेदार है।"), ["6.7"]),
  q(L("Refinancing one loan with another helps ONLY if the new loan:","एक कर्ज़ को दूसरे से रिफाइनेंस तभी मदद करता है जब नया कर्ज़:"),
    [L("has a higher rate","ऊँची दर का हो"),L("has a clearly lower rate and you stop new debt","साफ़ कम दर का हो और नया उधार रुके"),L("is from a moneylender","साहूकार से हो"),L("is bigger","बड़ा हो")], 1, L("It helps only at a genuinely lower cost.","यह तभी मदद करता जब असल लागत कम हो।"), ["6.8"]),
  q(L("The cheapest 'loan' in a crisis is usually:","संकट में सबसे सस्ता 'कर्ज़' आमतौर पर:"),
    [L("a payday app","पेडे ऐप"),L("your own emergency savings","आपकी अपनी आपातकालीन बचत"),L("a card cash advance","कार्ड कैश एडवांस"),L("a moneylender","साहूकार")], 1, L("Your own fund charges no interest.","आपके अपने फंड पर कोई ब्याज नहीं।"), ["6.1"])
];

/* Module 7 — Risk, Insurance & Scams */
QUIZBANK.overview["7"] = [
  q(L("Insurance works by:","बीमा कैसे काम करता है:"),
    [L("guaranteeing profit","मुनाफ़े की गारंटी देकर"),L("many people pooling small premiums to cover rare big losses","कई लोग छोटे प्रीमियम जोड़कर दुर्लभ बड़े नुक़सान कवर करते हैं"),L("avoiding tax","कर बचाकर"),L("doubling money","पैसा दोगुना करके")], 1, L("Pooled premiums pay the few who suffer losses.","जुड़े प्रीमियम उन कुछ को मिलते हैं जिन्हें नुक़सान होता है।"), ["7.2"]),
  q(L("A 'premium' is the:","'प्रीमियम' है:"),
    [L("payout","भुगतान राशि"),L("amount you pay for cover","कवर के लिए आपका भुगतान"),L("interest","ब्याज"),L("fine","जुर्माना")], 1, L("The premium is the cost of the cover.","प्रीमियम कवर की लागत है।"), ["7.2"]),
  q(L("Term life insurance is mainly useful to:","टर्म जीवन बीमा मुख्यतः किसके लिए उपयोगी:"),
    [L("get rich","अमीर बनने"),L("protect dependents if the earner dies","कमाने वाले की मृत्यु पर आश्रितों की रक्षा"),L("earn interest","ब्याज कमाने"),L("skip KYC","KYC टालने")], 1, L("It replaces income for those who depend on you.","यह आप पर निर्भर लोगों की आय की भरपाई करता है।"), ["7.3"]),
  q(L("A message demanding an urgent fee to 'unblock' your account is:","खाता 'अनब्लॉक' करने को तुरंत फ़ीस माँगता संदेश है:"),
    [L("genuine","असली"),L("a likely scam using fear and urgency","डर और जल्दबाज़ी वाली संभावित ठगी"),L("a government order","सरकारी आदेश"),L("a refund","रिफंड")], 1, L("Urgency plus a fee request is a classic scam.","जल्दबाज़ी और फ़ीस की माँग पक्की ठगी है।"), ["7.5"]),
  q(L("Health insurance mainly protects you from:","स्वास्थ्य बीमा मुख्यतः बचाता है:"),
    [L("small daily costs","छोटे रोज़ के खर्च से"),L("large, unexpected medical bills","बड़े, अप्रत्याशित मेडिकल बिल से"),L("grocery prices","किराना क़ीमतों से"),L("fun spending","मौज के खर्च से")], 1, L("It covers big, rare medical costs.","यह बड़े, दुर्लभ मेडिकल खर्च कवर करता है।"), ["7.4"]),
  q(L("A 'deductible' (excess) is the part of a claim that:","'डिडक्टिबल' (एक्सेस) क्लेम का वह हिस्सा है जो:"),
    [L("the insurer pays","बीमाकर्ता चुकाता है"),L("you pay yourself before cover kicks in","कवर शुरू होने से पहले आप खुद चुकाते हैं"),L("is illegal","ग़ैर-क़ानूनी है"),L("is a bonus","बोनस है")], 1, L("You bear the deductible; the insurer pays the rest.","डिडक्टिबल आप उठाते हैं; बाक़ी बीमाकर्ता।"), ["7.2"]),
  q(L("The safest response to 'guaranteed 5%/month' investing is to:","'गारंटीड 5%/महीना' निवेश पर सबसे सुरक्षित जवाब:"),
    [L("invest fast","जल्दी निवेश करें"),L("walk away — almost certainly a scam","दूर हटें — लगभग पक्की ठगी"),L("borrow to invest","निवेश को उधार लें"),L("share your PIN","अपना PIN साझा करें")], 1, L("Guaranteed high monthly returns signal a scam.","गारंटीड ऊँचे मासिक रिटर्न ठगी का संकेत हैं।"), ["7.6"]),
  q(L("Diversifying reduces risk because:","विविधीकरण जोखिम घटाता है क्योंकि:"),
    [L("one failure can't sink everything","एक नाकामी सब नहीं डुबा सकती"),L("it guarantees gains","यह लाभ की गारंटी है"),L("it removes tax","यह कर हटाता है"),L("it is fast","यह तेज़ है")], 0, L("Spreading money limits damage from any one loss.","पैसा फैलाना किसी एक नुक़सान का असर सीमित करता है।"), ["7.7"]),
  q(L("'Phishing' is when scammers:","'फ़िशिंग' तब है जब ठग:"),
    [L("fish in a lake","झील में मछली पकड़ते हैं"),L("trick you into revealing details via fake messages/sites","नकली संदेश/साइट से जानकारी उगलवाते हैं"),L("sell insurance","बीमा बेचते हैं"),L("lower rates","दरें घटाते हैं")], 1, L("Phishing fakes a trusted source to steal data.","फ़िशिंग भरोसेमंद स्रोत का भेस धरकर डेटा चुराती है।"), ["7.5"]),
  q(L("Report financial fraud in India to:","भारत में वित्तीय धोखाधड़ी की रिपोर्ट करें:"),
    ["100","1930","1800","112"], 1, L("1930 is the cyber-crime financial-fraud helpline.","1930 साइबर-क्राइम वित्तीय-धोखाधड़ी हेल्पलाइन है।"), ["7.5"])
];

/* Module 8 — Basics of Investing & Building Wealth */
QUIZBANK.overview["8"] = [
  q(L("Higher potential return almost always comes with:","ऊँचे संभावित रिटर्न के साथ लगभग हमेशा आता है:"),
    [L("lower risk","कम जोखिम"),L("higher risk","ज़्यादा जोखिम"),L("no risk","कोई जोखिम नहीं"),L("a guarantee","गारंटी")], 1, L("Risk and return move together.","जोखिम और रिटर्न साथ चलते हैं।"), ["8.1"]),
  q(L("A mutual fund:","म्यूचुअल फंड:"),
    [L("is a single stock","एक शेयर है"),L("pools many people's money into a managed portfolio","कई लोगों का पैसा प्रबंधित पोर्टफोलियो में जोड़ता है"),L("is a bank account","बैंक खाता है"),L("is a loan","कर्ज़ है")], 1, L("Investors' money is pooled and diversified.","निवेशकों का पैसा जोड़ा और विविधित किया जाता है।"), ["8.3"]),
  q(L("An SIP lets you:","SIP आपको देता है:"),
    [L("invest a fixed amount regularly","नियमित तय रकम निवेश करने"),L("get guaranteed profit","गारंटीड मुनाफ़ा"),L("avoid all risk","सारा जोखिम टालना"),L("borrow","उधार लेना")], 0, L("SIPs invest a set sum at regular intervals.","SIP नियमित अंतराल पर तय रकम निवेश करते हैं।"), ["8.4"]),
  q(L("'Rupee-cost averaging' from regular investing means you:","नियमित निवेश से 'रुपया-लागत औसत' का मतलब आप:"),
    [L("always buy at the top","हमेशा ऊँचे पर खरीदें"),L("buy more units when prices are low and fewer when high","कम दाम पर ज़्यादा, ऊँचे पर कम यूनिट खरीदें"),L("time the market perfectly","बाज़ार बिलकुल भाँप लें"),L("pay no fees","कोई फ़ीस न दें")], 1, L("Regular buying smooths out price swings.","नियमित खरीद क़ीमत के उतार-चढ़ाव को समतल करती है।"), ["8.4"]),
  q(L("A share of stock represents:","एक शेयर दर्शाता है:"),
    [L("a loan to a company","कंपनी को कर्ज़"),L("part ownership of a company","कंपनी का आंशिक स्वामित्व"),L("a bank deposit","बैंक जमा"),L("insurance","बीमा")], 1, L("Stock = a small ownership stake.","शेयर = छोटा स्वामित्व हिस्सा।"), ["8.2"]),
  q(L("The biggest advantage young investors have is:","युवा निवेशकों का सबसे बड़ा लाभ है:"),
    [L("a big salary","बड़ा वेतन"),L("time for compounding to work","चक्रवृद्धि के काम करने का समय"),L("luck","क़िस्मत"),L("tips","टिप्स")], 1, L("Time is the most powerful investing edge.","समय निवेश की सबसे बड़ी ताक़त है।"), ["8.5"]),
  q(L("Investments should be matched to your:","निवेश मेल खाने चाहिए आपके:"),
    [L("neighbour's choices","पड़ोसी के चुनाव से"),L("goals and risk tolerance","लक्ष्यों और जोखिम-सहनशीलता से"),L("favourite colour","पसंदीदा रंग से"),L("horoscope","राशिफल से")], 1, L("Fit investments to your goals and risk comfort.","निवेश को अपने लक्ष्य और जोखिम-आराम से मिलाएँ।"), ["8.6"]),
  q(L("Index funds are popular because they:","इंडेक्स फंड लोकप्रिय हैं क्योंकि वे:"),
    [L("beat the market always","हमेशा बाज़ार को हराते हैं"),L("track the whole market at low cost","कम लागत पर पूरे बाज़ार को ट्रैक करते हैं"),L("guarantee profit","मुनाफ़े की गारंटी देते हैं"),L("need daily trading","रोज़ ट्रेडिंग माँगते हैं")], 1, L("They cheaply track a broad market index.","वे सस्ते में व्यापक बाज़ार सूचकांक ट्रैक करते हैं।"), ["8.3"]),
  q(L("'Don't put all your eggs in one basket' is the idea behind:","'सारे अंडे एक टोकरी में न रखें' किसका विचार है:"),
    [L("leverage","लीवरेज"),L("diversification","विविधीकरण"),L("inflation","महँगाई"),L("KYC","KYC")], 1, L("Diversification spreads risk across assets.","विविधीकरण जोखिम को संपत्तियों में फैलाता है।"), ["8.7"]),
  q(L("Reinvesting returns instead of spending them:","रिटर्न खर्चने की जगह दोबारा निवेश करना:"),
    [L("slows growth","वृद्धि धीमी करता है"),L("speeds up compounding","चक्रवृद्धि तेज़ करता है"),L("is illegal","ग़ैर-क़ानूनी है"),L("loses money","पैसा खोता है")], 1, L("Reinvested returns compound faster.","दोबारा निवेशित रिटर्न तेज़ी से चक्रवृद्धि होता है।"), ["8.5"])
];

/* Module 9 — Government Schemes & Financial Inclusion */
QUIZBANK.overview["9"] = [
  q(L("PM Jan Dhan Yojana mainly promotes:","पीएम जन धन योजना मुख्यतः बढ़ावा देती है:"),
    [L("luxury accounts","लग्ज़री खाते"),L("basic no-frills bank accounts for all","सबके लिए बुनियादी सादे बैंक खाते"),L("stock trading","शेयर ट्रेडिंग"),L("loans to the rich","अमीरों को कर्ज़")], 1, L("It brings basic banking to everyone.","यह सबको बुनियादी बैंकिंग देती है।"), ["9.1"]),
  q(L("'Financial inclusion' means:","'वित्तीय समावेशन' का मतलब:"),
    [L("only banks profit","सिर्फ़ बैंक कमाएँ"),L("everyone can access useful, affordable financial services","सबको उपयोगी, किफ़ायती वित्तीय सेवाएँ मिलें"),L("excluding the poor","ग़रीबों को बाहर रखना"),L("cash only","सिर्फ़ नकद")], 1, L("Inclusion = access for all, especially the underserved.","समावेशन = सबके लिए पहुँच, ख़ासकर वंचितों के लिए।"), ["9.1"]),
  q(L("Sukanya Samriddhi Yojana helps save for:","सुकन्या समृद्धि योजना बचत में मदद करती है:"),
    [L("cars","कारों के लिए"),L("a girl child's future","बेटी के भविष्य के लिए"),L("festivals","त्योहारों के लिए"),L("stocks","शेयरों के लिए")], 1, L("It's a savings scheme for a girl child.","यह बेटी के लिए बचत योजना है।"), ["9.3"]),
  q(L("The Atal Pension Yojana helps workers get:","अटल पेंशन योजना श्रमिकों को देती है:"),
    [L("a lump-sum loan","एकमुश्त कर्ज़"),L("a guaranteed pension in old age","बुढ़ापे में गारंटीड पेंशन"),L("free shares","मुफ़्त शेयर"),L("a credit card","क्रेडिट कार्ड")], 1, L("It provides a pension for unorganised-sector workers.","यह असंगठित-क्षेत्र श्रमिकों को पेंशन देती है।"), ["9.4"]),
  q(L("Direct Benefit Transfer (DBT) sends subsidies:","डायरेक्ट बेनिफिट ट्रांसफ़र (DBT) सब्सिडी भेजता है:"),
    [L("in cash by hand","हाथ से नकद"),L("straight into bank accounts to cut leakage","सीधे बैंक खातों में, रिसाव घटाने को"),L("to middlemen","बिचौलियों को"),L("abroad","विदेश")], 1, L("DBT pays beneficiaries directly.","DBT लाभार्थियों को सीधे भुगतान करता है।"), ["9.2"]),
  q(L("A key document enabling many schemes and DBT is:","कई योजनाओं और DBT को सक्षम करने वाला अहम दस्तावेज़:"),
    [L("a bus pass","बस पास"),L("Aadhaar linked to a bank account","बैंक खाते से जुड़ा आधार"),L("a gym card","जिम कार्ड"),L("a movie ticket","फ़िल्म टिकट")], 1, L("Aadhaar-linked accounts enable direct transfers.","आधार-लिंक खाते सीधे ट्रांसफ़र सक्षम करते हैं।"), ["9.2"]),
  q(L("Mudra loans are designed to support:","मुद्रा लोन का उद्देश्य सहारा देना:"),
    [L("large corporations","बड़ी कंपनियों को"),L("small and micro businesses","छोटे और सूक्ष्म व्यवसायों को"),L("foreign banks","विदेशी बैंकों को"),L("gambling","जुए को")], 1, L("MUDRA funds small and micro enterprises.","मुद्रा छोटे और सूक्ष्म उद्यमों को धन देती है।"), ["9.5"]),
  q(L("Schemes like PMJJBY / PMSBY offer:","PMJJBY / PMSBY जैसी योजनाएँ देती हैं:"),
    [L("expensive cover","महँगा कवर"),L("very low-cost life/accident cover","बहुत कम लागत का जीवन/दुर्घटना कवर"),L("stock tips","शेयर टिप्स"),L("loans","कर्ज़")], 1, L("They give affordable basic insurance.","वे किफ़ायती बुनियादी बीमा देती हैं।"), ["9.4"]),
  q(L("The main goal of these schemes is to:","इन योजनाओं का मुख्य लक्ष्य है:"),
    [L("help only cities","सिर्फ़ शहरों की मदद"),L("bring savings, credit, insurance and pensions to all","सबको बचत, कर्ज़, बीमा और पेंशन देना"),L("raise prices","क़ीमतें बढ़ाना"),L("reduce banks","बैंक घटाना")], 1, L("They widen access to core financial services.","वे मुख्य वित्तीय सेवाओं की पहुँच बढ़ाती हैं।"), ["9.1"]),
  q(L("Before using any scheme, verify details at:","कोई योजना इस्तेमाल से पहले जानकारी जाँचें:"),
    [L("a random WhatsApp forward","किसी WhatsApp फ़ॉरवर्ड पर"),L("official government/bank sources","आधिकारिक सरकारी/बैंक स्रोतों पर"),L("a moneylender","साहूकार पर"),L("an unknown agent","अनजान एजेंट पर")], 1, L("Always check official sources to avoid fraud.","धोखे से बचने को हमेशा आधिकारिक स्रोत जाँचें।"), ["9.6"])
];

/* ============================ LESSON QUICK CHECKS ============================
   Module 1 lessons are populated here as the template. Every OTHER lesson still
   gets fresh order + shuffled options each time via quizengine.js; add more
   pools here in the same shape (QUIZBANK.lessons["x.y"] = [ q(...), ... ]).      */

QUIZBANK.lessons["1.1"] = [
  q(L("Saving ₹50 a day for a year is closest to:","रोज़ ₹50, एक साल बचाना सबसे क़रीब है:"),
    ["₹1,500","₹18,250","₹500","₹50,000"], 1, L("₹50 × 365 ≈ ₹18,250.","₹50 × 365 ≈ ₹18,250।")),
  q(L("Which of these counts as a financial decision?","इनमें से कौन वित्तीय निर्णय गिना जाता है?"),
    [L("choosing not to buy a snack","नाश्ता न खरीदने का चुनाव"),L("lending ₹100 to a friend","दोस्त को ₹100 उधार देना"),L("putting ₹20 in a piggy bank","गुल्लक में ₹20 डालना"),L("all of these","ये सभी")], 3, L("Any choice involving money is a financial decision.","पैसे से जुड़ा कोई भी चुनाव वित्तीय निर्णय है।")),
  q(L("Two friends get the same pocket money; one always has savings. The likely reason is:","दो दोस्तों को बराबर जेब-ख़र्च मिलता है; एक के पास हमेशा बचत है। संभावित कारण:"),
    [L("luck","क़िस्मत"),L("different daily choices","अलग रोज़ के चुनाव"),L("different banks","अलग बैंक"),L("inflation","महँगाई")], 1, L("Everyday choices, not luck, create the gap.","रोज़ के चुनाव, क़िस्मत नहीं, यह फ़र्क़ बनाते हैं।"))
];
QUIZBANK.lessons["1.2"] = [
  q(L("Which pair is (need, then want)?","कौन सी जोड़ी (पहले ज़रूरत, फिर चाहत) है?"),
    [L("designer shoes, rice","डिज़ाइनर जूते, चावल"),L("basic medicine, premium streaming","बुनियादी दवा, प्रीमियम स्ट्रीमिंग"),L("movie, gym fee","फ़िल्म, जिम फीस"),L("branded bag, school fee","ब्रांडेड बैग, स्कूल फीस")], 1, L("Medicine is a need; premium streaming is a want.","दवा ज़रूरत है; प्रीमियम स्ट्रीमिंग चाहत है।")),
  q(L("A want disguised as a need is often:","ज़रूरत का भेस धरी चाहत अक्सर होती है:"),
    [L("the cheapest option","सबसे सस्ता विकल्प"),L("the expensive 'upgrade' of a real need","असली ज़रूरत का महँगा 'अपग्रेड'"),L("free","मुफ़्त"),L("illegal","ग़ैर-क़ानूनी")], 1, L("Upgrades hide overspending inside real needs.","अपग्रेड असली ज़रूरतों में फ़िज़ूलखर्ची छिपाते हैं।")),
  q(L("When money is tight you should cut first:","पैसा तंग हो तो पहले काटें:"),
    [L("needs","ज़रूरतें"),L("savings","बचत"),L("wants","चाहतें"),L("food","खाना")], 2, L("Trim wants before needs or savings.","ज़रूरत/बचत से पहले चाहतें घटाएँ।"))
];
QUIZBANK.lessons["1.3"] = [
  q(L("You spend your only ₹500 on a game instead of a needed book. The book is the:","अपने इकलौते ₹500 ज़रूरी किताब की जगह गेम पर खर्चे। किताब है:"),
    [L("profit","मुनाफ़ा"),L("opportunity cost","अवसर लागत"),L("interest","ब्याज"),L("discount","छूट")], 1, L("The next best use you gave up is the opportunity cost.","जो अगला सबसे अच्छा उपयोग छोड़ा वही अवसर लागत है।")),
  q(L("Opportunity cost exists because:","अवसर लागत मौजूद है क्योंकि:"),
    [L("money is unlimited","पैसा असीमित है"),L("resources are limited, so choices have trade-offs","संसाधन सीमित हैं, इसलिए चुनाव में अदला-बदली है"),L("banks charge fees","बैंक फ़ीस लेते हैं"),L("prices fall","क़ीमतें गिरती हैं")], 1, L("Limited money means every choice gives something up.","सीमित पैसा मतलब हर चुनाव कुछ छोड़ता है।")),
  q(L("Spending 3 hours scrolling instead of a paid gig has an opportunity cost of:","पेड काम की जगह 3 घंटे स्क्रॉल करने की अवसर लागत है:"),
    [L("nothing","कुछ नहीं"),L("the earnings you gave up","जो कमाई आपने छोड़ी"),L("the phone's price","फ़ोन की क़ीमत"),L("the data used","इस्तेमाल हुआ डेटा")], 1, L("The lost earnings are the opportunity cost of that time.","छोड़ी कमाई उस समय की अवसर लागत है।"))
];
QUIZBANK.lessons["1.4"] = [
  q(L("Delayed gratification means:","विलंबित संतुष्टि का मतलब:"),
    [L("spending now, always","हमेशा अभी खर्चना"),L("waiting for a bigger reward later","बड़े बाद के इनाम का इंतज़ार"),L("never enjoying anything","कभी कुछ न भोगना"),L("borrowing","उधार लेना")], 1, L("It's choosing a larger later reward over a small now reward.","यह छोटे अभी के बजाय बड़े बाद के इनाम का चुनाव है।")),
  q(L("A practical self-control trick is to:","आत्म-नियंत्रण का व्यावहारिक तरीका:"),
    [L("shop when bored","ऊबने पर खरीदारी करें"),L("remove saved cards and use the 24-hour rule","सेव कार्ड हटाएँ और 24-घंटे नियम अपनाएँ"),L("keep cash visible","नकद सामने रखें"),L("follow every ad","हर विज्ञापन माने")], 1, L("Adding friction and a pause curbs impulse spending.","रुकावट और ठहराव आवेगी खर्च घटाते हैं।")),
  q(L("Saving more on the same income mostly shows the power of:","समान आय पर ज़्यादा बचत मुख्यतः किसकी ताक़त दिखाती है:"),
    [L("luck","क़िस्मत"),L("choices and self-control","चुनाव और आत्म-नियंत्रण"),L("higher prices","ऊँची क़ीमतें"),L("a new job","नई नौकरी")], 1, L("Same income, better choices, more saved.","समान आय, बेहतर चुनाव, ज़्यादा बचत।"))
];
QUIZBANK.lessons["1.5"] = [
  q(L("Which goal is SMART?","कौन सा लक्ष्य SMART है?"),
    [L("'save more soon'","'जल्दी ज़्यादा बचाओ'"),L("'save ₹6,000 in 6 months at ₹1,000/month'","'6 महीने में ₹6,000, ₹1,000/महीना'"),L("'be rich'","'अमीर बनो'"),L("'spend less maybe'","'शायद कम खर्च'")], 1, L("It is specific, measurable and time-bound.","यह विशिष्ट, मापने योग्य और समयबद्ध है।")),
  q(L("The 'M' in SMART stands for:","SMART में 'M' का मतलब:"),
    [L("money","मनी"),L("measurable","मापने योग्य"),L("maybe","शायद"),L("monthly","मासिक")], 1, L("Measurable goals let you track progress.","मापने योग्य लक्ष्य प्रगति ट्रैक करने देते हैं।")),
  q(L("Adding a deadline to a goal makes it more:","लक्ष्य में समय-सीमा जोड़ना उसे बनाता है ज़्यादा:"),
    [L("vague","अस्पष्ट"),L("time-bound and motivating","समयबद्ध और प्रेरक"),L("expensive","महँगा"),L("risky","जोखिम भरा")], 1, L("A deadline creates focus.","समय-सीमा एकाग्रता बनाती है।"))
];
QUIZBANK.lessons["1.6"] = [
  q(L("Turning a ₹7,300 yearly target into '₹20 a day' is:","₹7,300 सालाना लक्ष्य को '₹20 रोज़' बनाना है:"),
    [L("inflation","महँगाई"),L("reverse planning","उल्टी योजना"),L("a loan","कर्ज़"),L("a scam","ठगी")], 1, L("Breaking a total into daily steps is reverse planning.","कुल को रोज़ के कदमों में तोड़ना उल्टी योजना है।")),
  q(L("Breaking a big goal into small steps mainly helps by:","बड़े लक्ष्य को छोटे कदमों में तोड़ना मुख्यतः मदद करता है:"),
    [L("making it feel achievable","इसे प्राप्य महसूस कराकर"),L("raising prices","क़ीमतें बढ़ाकर"),L("removing the goal","लक्ष्य हटाकर"),L("adding interest","ब्याज जोड़कर")], 0, L("Small steps make a big goal feel doable.","छोटे कदम बड़े लक्ष्य को संभव महसूस कराते हैं।")),
  q(L("A written plan beats a vague intention because it:","लिखित योजना अस्पष्ट इरादे से बेहतर है क्योंकि वह:"),
    [L("looks nice","अच्छी दिखती है"),L("makes the steps and deadline concrete","कदम और समय-सीमा ठोस बनाती है"),L("costs money","पैसा लेती है"),L("is required by law","क़ानूनन ज़रूरी है")], 1, L("Writing it down makes action concrete.","लिख देना कार्य को ठोस बनाता है।"))
];
QUIZBANK.lessons["1.7"] = [
  q(L("A fixed mindset about money sounds like:","पैसे को लेकर स्थिर-मानसिकता ऐसी लगती है:"),
    [L("'I can learn to budget'","'मैं बजट बनाना सीख सकता हूँ'"),L("'I'm just bad with money, always'","'मैं तो पैसे में हमेशा से ख़राब हूँ'"),L("'practice helps'","'अभ्यास मदद करता है'"),L("'let me try'","'मुझे कोशिश करने दो'")], 1, L("Believing you can't change is a fixed mindset.","यह मानना कि आप बदल नहीं सकते स्थिर-मानसिकता है।")),
  q(L("A growth mindset leads you to:","विकास-मानसिकता आपको ले जाती है:"),
    [L("give up","हार मानने"),L("keep practising money skills","पैसे-कौशल का अभ्यास जारी रखने"),L("avoid learning","सीखने से बचने"),L("blame luck","क़िस्मत को दोष देने")], 1, L("Believing skills grow drives improvement.","कौशल बढ़ने का विश्वास सुधार लाता है।")),
  q(L("Money mistakes are best seen as:","पैसे की गलतियों को सबसे अच्छा माना जाए:"),
    [L("proof you'll never learn","प्रमाण कि आप कभी न सीखेंगे"),L("lessons to adjust and improve","सुधारने और बेहतर होने के सबक़"),L("reasons to quit","छोड़ने के कारण"),L("someone else's fault","किसी और की ग़लती")], 1, L("Treating errors as feedback builds skill.","गलतियों को सीख मानना कौशल बनाता है।"))
];
