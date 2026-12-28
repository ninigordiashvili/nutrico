/* Nutrico — visual prototype. No backend; state lives in localStorage. */
/* line icons (24px grid, stroke = currentColor) */
const ICONS={"smile": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 14c1 1.5 2.5 2 4 2s3-.5 4-2M9 9.5v.01M15 9.5v.01\"/>", "meh": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8.5 15.5h7M9 9.5v.01M15 9.5v.01\"/>", "sad": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 16c1-1.5 2.5-2 4-2s3 .5 4 2M9 9.5v.01M15 9.5v.01\"/>", "moon": "<path d=\"M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z\"/>", "wind": "<path d=\"M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7\"/>", "flame": "<path d=\"M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z\"/>", "ban": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M6 6l12 12\"/>", "help": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5M12 17v.01\"/>", "sprout": "<path d=\"M12 21v-9M12 12C12 8 9 6 4 6c0 4 3 6 8 6M12 14c0-3 2-5 7-5 0 3-2 5-7 5z\"/>", "leaf": "<path d=\"M5 20c0-9 5-15 15-15 0 10-6 15-15 15zM5 20c3-5 6-8 10-10\"/>", "tree": "<path d=\"M12 21v-6M12 3l6 8h-3l4 6H5l4-6H6z\"/>", "stop": "<path d=\"M8 3h8l5 5v8l-5 5H8l-5-5V8zM12 8v5M12 16v.01\"/>", "wave": "<path d=\"M3 10c2-3 4-3 6 0s4 3 6 0 4-3 6 0M3 16c2-3 4-3 6 0s4 3 6 0 4-3 6 0\"/>", "cookie": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9 9v.01M14 8v.01M15 13v.01M10 15v.01\"/>", "spiral": "<path d=\"M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5M12 8v4l2.5 2\"/>", "dashed": "<circle cx=\"12\" cy=\"12\" r=\"9\" stroke-dasharray=\"3 3.2\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", "zap": "<path d=\"M13 2L4 14h7l-1 8 9-12h-7z\"/>", "heart": "<path d=\"M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z\"/>", "cube": "<rect x=\"5\" y=\"5\" width=\"14\" height=\"14\" rx=\"3\"/><path d=\"M9 9h3\"/>", "drop": "<path d=\"M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z\"/>", "music": "<path d=\"M9 18V6l10-2v12\"/><circle cx=\"7\" cy=\"18\" r=\"2\"/><circle cx=\"17\" cy=\"16\" r=\"2\"/>", "citrus": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 4v16M4 12h16\"/>", "mirror": "<ellipse cx=\"12\" cy=\"10\" rx=\"6\" ry=\"7\"/><path d=\"M12 17v4M8 21h8\"/>", "map": "<path d=\"M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14\"/>", "mask": "<path d=\"M4 5h16v6a8 8 0 0 1-16 0zM8.5 14.5c1.5 1.5 5.5 1.5 7 0M9 9.5v.01M15 9.5v.01\"/>", "mic": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v3\"/>", "fork": "<path d=\"M7 3v7a2 2 0 0 0 4 0V3M9 3v18M16 3c-2 2-3 5-3 8h3v10\"/>", "phone": "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2.5\"/><path d=\"M11 18h2\"/>", "headphones": "<path d=\"M4 15v-3a8 8 0 0 1 16 0v3\"/><rect x=\"3\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/><rect x=\"17\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/>", "lock": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/>", "sofa": "<path d=\"M5 10V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM6 17v2M18 17v2\"/>", "laptop": "<rect x=\"4\" y=\"5\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M2 20h20\"/>", "pot": "<path d=\"M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h2M20 10h2M9 3v3M15 3v3\"/>", "car": "<path d=\"M4 17v-4l2-5h12l2 5v4zM4 13h16\"/><circle cx=\"8\" cy=\"17\" r=\"1.5\"/><circle cx=\"16\" cy=\"17\" r=\"1.5\"/>", "plate": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/>", "empty": "<circle cx=\"12\" cy=\"12\" r=\"9\"/>", "half": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3a9 9 0 0 1 0 18z\" fill=\"currentColor\"/>", "full": "<circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"currentColor\"/>", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2\"/>", "cloudsun": "<path d=\"M7 19a4 4 0 0 1 0-8 5 5 0 0 1 9.5 1.5A3.5 3.5 0 0 1 16 19zM9 4v2M4 7l1.5 1.5M14 7l-1.5 1.5\"/>", "rain": "<path d=\"M7 14a4 4 0 0 1 0-8 5 5 0 0 1 9.5 1.5A3.5 3.5 0 0 1 16 14zM8 17l-1 3M12 17l-1 3M16 17l-1 3\"/>", "storm": "<path d=\"M7 14a4 4 0 0 1 0-8 5 5 0 0 1 9.5 1.5A3.5 3.5 0 0 1 16 14zM12 14l-2 4h4l-2 4\"/>", "hourglass": "<path d=\"M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9\"/>", "brain": "<path d=\"M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 5 2V4a3 3 0 0 0-2 0zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-5 2V4a3 3 0 0 1 2 0z\"/>", "star": "<path d=\"M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z\" fill=\"currentColor\"/>", "x": "<path d=\"M6 6l12 12M18 6L6 18\"/>"};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||""}</svg>`;

const T = {
  en: {
    cta_t:"I want to eat something",cta_s:"Tap here and I'll help",tab_home:"Home", tab_checkins:"Check-ins", tab_learn:"Learn", tab_coach:"Coach",
    // onboarding
    ob_title:"Let's get to know you", ob_sub:"3 quick questions. No wrong answers.",
    ob1:"How would you describe your relationship with food?",
    ob1o:[["wind","Emotional eating"],["flame","Stress eating"],["ban","Strict restriction"],["help","Not sure yet"]],
    ob2:"How much do you know about mindful eating?",
    ob2o:[["sprout","Beginner"],["leaf","Some knowledge"],["tree","Advanced"]],
    ob3:"What do you want most?",
    ob3o:[["stop","Stop binge cycles"],["wave","Feel real fullness"],["cookie","Less mindless snacking"]],
    next:"Next", start:"Let's start", back:"Back", done:"Done", close:"Close",
    // home
    hi:"Hello", hi_sub:"What do you need today?",
    moods:[["smile","Calm"],["meh","Stressed"],["moon","Tired"],["sad","Low"]],
    hero_t:"Eat with attention,", hero_hl:"not guilt", hero_p:"Small steps. No calorie counting.",
    home_tools:"Your tools",
    t1:"Check-ins", t1s:"Notice, don't judge",
    t2:"Challenges", t2s:"One small habit at a time",
    t3:"Pattern break", t3s:"Missed a habit? No guilt",
    t4:"Talk to Coach", t4s:"Voice support",
    sos_hint:"Craving right now? Tap the red button.",
    blueprint:"Your Blueprint", bp_tag:"Example insight",
    bp_txt:"Example: your snack trips often happen at <em>4 PM</em> and come from <em>stress</em>, not hunger.",
    days:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    // craving
    c1:"What is driving this craving?",
    c1o:[["spiral","My mind is racing / stressed"],["dashed","I feel lonely / empty"],["clock","I'm just bored / want a reward"]],
    c2:"What do you need right now?",
    c2o:[["zap","A quick, active distraction"],["heart","Gentle words of comfort"]],
    o_timer:"5-Minute Pause", o_timer_p:"Wait just 5 minutes. Then decide. The urge often passes.",
    o_wave:"Breathe with the wave", wave_in:"Breathe in", wave_p:"Follow the circle. Slowly in… slowly out.",
    o_swap:"The Sensory Swap", o_swap_p:"Give your senses something else to do:",
    swap:[["cube","Hold an ice cube for 30 seconds"],["drop","Splash cold water on your wrists"],["music","Put on one favourite song"],["citrus","Smell a lemon or fresh herbs"]],
    o_words:"Words for you",
    words:["It makes sense that you feel this way.","A craving is a wave. It rises, and it passes.","You are not failing. You are noticing. That is the work."],
    again:"Try another way", cancel:"Cancel", min:"min",
    // checkins
    ck_t:"Check-ins", ck_s:"Notice. Don't judge.",
    ck:[
      ["mirror","My Eating Mirror","Where am I and what am I doing with food?",15],
      ["map","My Hunger Map","What energy is driving me to the kitchen?",30],
      ["wave","My Fullness Map","How does my body feel right now?",15],
      ["mask","The Emotion Controller","How stressed or bored am I?",30]],
    day:"Day", of:"of", checkin_btn:"Check in now", saved:"Saved",
    q_ck0:"Where are you right now?", q_ck0o:[["sofa","On the couch"],["laptop","At my desk"],["pot","In the kitchen"],["car","On the go"]],
    q_ck1:"What is pulling you?", q_ck1o:[["flame","Stress"],["clock","Boredom"],["sad","Loneliness"],["plate","Real hunger"]],
    q_ck2:"How does your body feel?", q_ck2o:[["empty","Empty"],["half","Comfortable"],["smile","Satisfied"],["full","Too full"]],
    q_ck3:"How strong is the storm?", q_ck3o:[["sun","Calm"],["cloudsun","A little"],["rain","Quite a lot"],["storm","Very strong"]],
    // learn
    ln_t:"Small steps", ln_s:"One small habit at a time.",
    lv:[
      ["fork","Level 1: Fork-Down","7 days · Rest your fork while chewing",true],
      ["phone","Level 2: Screen-Free Feast","10 days · Eat without your phone",false],
      ["headphones","Level 3: Audio Guided Meals","Ongoing · 3-minute calm voice",false]],
    locked:"Complete the previous level", begin:"Begin",
    fork_t:"Fork-Down", fork_p:"Place your phone next to your fork. Keep the fork on the table until you finish chewing.", fork_btn:"I'm done eating",
    fork_done:"Well done. One more day of mindful eating",
    miss_t:"Missed a habit?", miss_s:"No guilt here! Let's just find out why.",
    miss_btn:"Habit missed",
    miss_q:"What was the main obstacle?",
    miss:[["hourglass","Time crunch","I grabbed the fastest thing"],["brain","Mental friction","No groceries or cooking energy"],["heart","Comfort seeking","Bad day, I chose comfort food"],["spiral","Pure autopilot","I forgot until now"]],
    miss_thanks:"Thanks for noticing. That's how patterns become clear.",
    // coach
    ch_t:"Your Coach", ch_s:"Talk it out. Calm, kind, any time.", prem:"Premium",
    ch_u:"I ate a whole bag of chips because my boss yelled at me. I feel like I ruined everything.",
    ch_c:"I hear you. It makes sense you reached for comfort after a stressful day. One evening doesn't erase your progress. Let's take a deep breath together. What's one small thing we can do to make this evening gentler?",
    mic_tap:"Tap to talk", mic_live:"Listening…", mic_demo:"Demo preview. Voice coach is a Premium feature.",
  },
  ka: {
    cta_t:"მინდა რამე შევჭამო",cta_s:"დააჭირე, დაგეხმარები",tab_home:"მთავარი", tab_checkins:"შემოწმება", tab_learn:"სწავლა", tab_coach:"მწვრთნელი",
    ob_title:"გავიცნოთ ერთმანეთი", ob_sub:"3 მარტივი კითხვა. სწორი და არასწორი პასუხი არ არსებობს.",
    ob1:"როგორია შენი ურთიერთობა საკვებთან?",
    ob1o:[["wind","ემოციური ჭამა"],["flame","სტრესული ჭამა"],["ban","მკაცრი შეზღუდვები"],["help","ჯერ არ ვიცი"]],
    ob2:"რამდენად იცნობ გააზრებულ კვებას?",
    ob2o:[["sprout","დამწყები"],["leaf","ცოტა ვიცი"],["tree","გამოცდილი"]],
    ob3:"რა გინდა ყველაზე მეტად?",
    ob3o:[["stop","გადავლახო ძლიერი გადაჭამა"],["wave","ნამდვილი სიმაძღრე ვიგრძნო"],["cookie","ნაკლები უაზრო შექცევა"]],
    next:"შემდეგი", start:"დავიწყოთ", back:"უკან", done:"მზადაა", close:"დახურვა",
    hi:"გამარჯობა", hi_sub:"რა გჭირდება დღეს?",
    moods:[["smile","მშვიდად"],["meh","დაძაბულად"],["moon","დაღლილად"],["sad","ცუდად"]],
    hero_t:"ჭამე ყურადღებით,", hero_hl:"დანაშაულის გარეშე", hero_p:"პატარა ნაბიჯები. კალორიების დათვლის გარეშე.",
    home_tools:"შენი ინსტრუმენტები",
    t1:"შემოწმებები", t1s:"დააკვირდი, ნუ განსჯი",
    t2:"გამოწვევები", t2s:"თითო პატარა ჩვევა",
    t3:"ჩვევის წაგება", t3s:"გამოგრჩა? არაუშავს",
    t4:"მწვრთნელთან საუბარი", t4s:"ხმოვანი მხარდაჭერა",
    sos_hint:"ახლა გინდა რამე შეჭამო? დააჭირე წითელ ღილაკს.",
    blueprint:"შენი სურათი", bp_tag:"მაგალითი",
    bp_txt:"სამზარეულოში ყველაზე ხშირად <em>16:00 საათზე</em> შედიხარ, და ამის მიზეზი <em>სტრესია</em>, არა შიმშილი.",
    days:["ორშ","სამ","ოთხ","ხუთ","პარ","შაბ","კვი"],
    c1:"რა იწვევს ამ სურვილს?",
    c1o:[["spiral","გონება მიჭედავს / ვღელავ"],["dashed","მარტო ვარ / სიცარიელეა"],["clock","მომბეზრდა / ჯილდო მინდა"]],
    c2:"რა გჭირდება ახლა?",
    c2o:[["zap","სწრაფად გადავიტანო ყურადღება"],["heart","რბილი, დამამშვიდებელი სიტყვები"]],
    o_timer:"5 წუთიანი პაუზა", o_timer_p:"დაელოდე მხოლოდ 5 წუთი, მერე გადაწყვიტე. სურვილი ხშირად თავისით გადის.",
    o_wave:"ისუნთქე ტალღასთან ერთად", wave_in:"ჩაისუნთქე", wave_p:"მიჰყევი წრეს. ნელა ჩაისუნთქე… ნელა ამოისუნთქე.",
    o_swap:"გრძნობების გაცვლა", o_swap_p:"მიეცი შენს გრძნობებს სხვა საქმე:",
    swap:[["cube","ყინულის ნატეხი დაიჭირე 30 წამით"],["drop","ცივი წყალი შეისხი მაჯებზე"],["music","ჩართე ერთი საყვარელი სიმღერა"],["citrus","დაყნოსე ლიმონი ან მწვანილი"]],
    o_words:"სიტყვები შენთვის",
    words:["გასაგებია, რომ ასე გრძნობ.","სურვილი ტალღასავითაა: მოდის და გადის.","შენ არ ჩავარდნილხარ. შენ ამჩნევ. ეს არის მთავარი."],
    again:"სხვა გზა", cancel:"გაუქმება", min:"წთ",
    ck_t:"შემოწმებები", ck_s:"დააკვირდი, ნუ განსჯი.",
    ck:[
      ["mirror","ჩემი ჭამის სარკე","სად ვარ და რას ვაკეთებ საკვებთან?",15],
      ["map","შიმშილის რუკა","რა მიბიძგებს სამზარეულოსკენ?",30],
      ["wave","სიმაძღრის რუკა","როგორ გრძნობს თავს ჩემი სხეული?",15],
      ["mask","ემოციების კონტროლი","რამდენად ვარ დაძაბული ან მობეზრებული?",30]],
    day:"დღე", of:"/", checkin_btn:"შევამოწმო ახლა", saved:"შენახულია",
    q_ck0:"სად ხარ ახლა?", q_ck0o:[["sofa","დივანზე"],["laptop","სამუშაო მაგიდასთან"],["pot","სამზარეულოში"],["car","გზაში"]],
    q_ck1:"რა გიზიდავს?", q_ck1o:[["flame","სტრესი"],["clock","მოწყენილობა"],["sad","მარტოობა"],["plate","ნამდვილი შიმშილი"]],
    q_ck2:"როგორ გრძნობს თავს სხეული?", q_ck2o:[["empty","მშიერი"],["half","კომფორტულად"],["smile","დაკმაყოფილებული"],["full","ზედმეტად მაძღარი"]],
    q_ck3:"რამდენად ძლიერია შფოთვა?", q_ck3o:[["sun","მშვიდად ვარ"],["cloudsun","ოდნავ"],["rain","საკმაოდ"],["storm","ძალიან"]],
    ln_t:"პატარა ნაბიჯები", ln_s:"თითო პატარა ჩვევა.",
    lv:[
      ["fork","დონე 1: ჩანგალი მაგიდაზე","7 დღე · ღეჭვისას ჩანგალი დადე",true],
      ["phone","დონე 2: ჭამა ეკრანის გარეშე","10 დღე · ჭამე ტელეფონის გარეშე",false],
      ["headphones","დონე 3: ხმოვანი სადილი","გრძელდება · 3 წუთიანი მშვიდი ხმა",false]],
    locked:"ჯერ წინა დონე დაასრულე", begin:"დაწყება",
    fork_t:"ჩანგალი მაგიდაზე", fork_p:"ტელეფონი ჩანგლის გვერდით დადე. ჩანგალი მაგიდაზე იყოს, სანამ ღეჭვას არ დაასრულებ.", fork_btn:"ვისადილე",
    fork_done:"კარგია! კიდევ ერთი დღე გააზრებული ჭამით",
    miss_t:"ჩვევა გამოგრჩა?", miss_s:"არაუშავს! უბრალოდ გავიგოთ, რატომ.",
    miss_btn:"გამომრჩა",
    miss_q:"რა დაგიშალა ხელი?",
    miss:[["hourglass","დრო არ მქონდა","ყველაზე სწრაფი რამ ავიღე"],["brain","არ მეხალისებოდა","პროდუქტი არ მქონდა ან დავიღალე"],["heart","ნუგეში მინდოდა","ცუდი დღე იყო, კომფორტი ავირჩიე"],["spiral","ავტოპილოტზე ვიყავი","ახლა გამახსენდა"]],
    miss_thanks:"გმადლობ, რომ შენიშნე. ასე ჩნდება სურათი.",
    ch_t:"შენი მწვრთნელი", ch_s:"ისაუბრე. მშვიდად და კეთილად, ნებისმიერ დროს.", prem:"პრემიუმი",
    ch_u:"ჩიფსის მთელი პაკეტი შევჭამე, რადგან ხელმძღვანელმა დამიყვირა. ვგრძნობ, რომ ყველაფერი გავაფუჭე.",
    ch_c:"მესმის შენი. გასაგებია, რომ სტრესული დღის შემდეგ ნუგეში ეძებე. ერთი საღამო შენს პროგრესს არ აქრობს. ერთად ჩავისუნთქოთ ღრმად. რა პატარა რამ შეგვიძლია ახლა, რომ საღამო უფრო რბილი გავხადოთ?",
    mic_tap:"დააჭირე და ისაუბრე", mic_live:"გისმენ…", mic_demo:"დემო ვერსია. ხმოვანი მწვრთნელი პრემიუმ ფუნქციაა.",
  }
};

let S;
try { S=JSON.parse(localStorage.getItem("pnr")||"{}")||{}; } catch { S={}; }
S.lang = S.lang==="en"?"en":"ka"; S.counts ||= [0,0,0,0]; S.mood ??= null;
S.entries=Array.isArray(S.entries)?S.entries:[];
S.hiddenPatterns=Array.isArray(S.hiddenPatterns)?S.hiddenPatterns:[];
S.profile=Array.isArray(S.profile)?S.profile:[];
S.challengeDays ||= [[],[],[]]; S.missed ||= [];
const save = () => { try { localStorage.setItem("pnr", JSON.stringify(S)); return true; } catch { return false; } };
const persist = save;
const t = k => T[S.lang][k];
const $ = s => document.querySelector(s);
const screen = $("#screen"), app = $("#app");
let tab = "home", timerId = null;

const chev = '<svg class="chev" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>';
const colors = ["c-lime","c-sky","c-lilac","c-peach"];

function toast(msg){const e=document.createElement("div");e.className="toast";e.textContent=msg;app.appendChild(e);setTimeout(()=>e.remove(),1800)}
function overlay(html, dark){closeOverlay();const d=document.createElement("div");d.className="flow-wrap"+(dark?" dark":"");d.id="ov";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label",S.lang==="ka"?"\u10e8\u10d4\u10db\u10dd\u10ec\u10db\u10d4\u10d1\u10d0":"Check-in");d.innerHTML=html;app.appendChild(d);for(const el of [screen,$("#topbar"),$("#tabs")])el.inert=true;document.body.classList.add("flow");return d}
function closeOverlay(){clearInterval(timerId);timerId=null;$("#ov")?.remove();for(const el of [screen,$("#topbar"),$("#tabs")])el.inert=false;document.body.classList.remove("flow")}
function flowTop(step,total,dark){return `<div class="flow-top"><button class="x" onclick="closeOverlay()" aria-label="${t('close')}">${ic("x")}</button><div class="dots">${Array.from({length:total},(_,i)=>`<i class="${i<=step?'on':''}"></i>`).join("")}</div><span style="width:40px"></span></div>`}

/* ---------- onboarding ---------- */
function onboarding(step=0,profile=[...S.profile]){
  const q=[["ob1","ob1o"],["ob2","ob2o"],["ob3","ob3o"]][step];
  const d=overlay(`${flowTop(step,3)}
    ${step==0?`<h1>${t("ob_title")}</h1><p class="sub">${t("ob_sub")}</p>`:""}
    <h2>${t(q[0])}</h2>
    <div class="opts">${t(q[1]).map((o,i)=>`<button class="opt ${profile[step]===i?"on":""}" data-ob="${i}" aria-pressed="${profile[step]===i}"><span class="em">${ic(o[0])}</span>${o[1]}</button>`).join("")}</div>
    <div style="flex:1"></div>
    ${step?`<button class="btn ghost" id="ob-back">${t("back")}</button>`:""}
    <button class="btn" id="nx" ${Number.isInteger(profile[step])?"":"disabled"}>${step==2?t("start"):t("next")}</button>`);
  d.querySelectorAll("[data-ob]").forEach(b=>b.onclick=()=>{profile[step]=+b.dataset.ob;d.querySelectorAll("[data-ob]").forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",String(x===b))});d.querySelector("#nx").disabled=false});
  d.querySelector("#ob-back")?.addEventListener("click",()=>onboarding(step-1,profile));
  d.querySelector("#nx").onclick=()=>{if(step<2)onboarding(step+1,profile);else{S.profile=profile;S.onboarded=true;save();closeOverlay();render()}};
}

/* ---------- revised flows ---------- */
/* Nutrico interactive prototype. Sensitive check-in data remains on this device. */
const lex = (en,ka)=>S.lang==="ka"?ka:en;
const loc = v=>v?.[S.lang];
const escapeHTML = v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const optionLabel = (q,ids=[])=>ids.map(i=>loc(q.options)[i]).filter(Boolean).join(", ");
const themeById = id=>THEMES.find(t=>t.id===id);
const timeLabel = d=>new Intl.DateTimeFormat(S.lang==="ka"?"ka-GE":"en",{hour:"2-digit",minute:"2-digit",day:"numeric",month:"short"}).format(new Date(d));
const localDay = d=>{const x=new Date(d);return x.getFullYear()+"-"+(x.getMonth()+1)+"-"+x.getDate()};
const period = d=>{const h=new Date(d).getHours();return h<6||h>=22?3:h<12?0:h<17?1:2};
const periodLabel = p=>loc(L(["morning","afternoon","evening","late at night"],["დილით","ნაშუადღევს","საღამოს","გვიან ღამით"]))[p];
const careText=()=>lex("If these feelings are heavy or persistent, consider talking with someone you trust or a qualified professional.","თუ ეს გრძნობები მძიმე ან მუდმივია, შეგიძლია ესაუბრო სანდო ადამიანს ან კვალიფიციურ სპეციალისტს.");
const chooseLabel=()=>lex("Choose one or more","აირჩიე ერთი ან რამდენიმე");
function optionButtons(q,selected=[]){
  return loc(q.options).map((o,i)=>`<button class="opt answer ${selected.includes(i)?"on":""}" aria-pressed="${selected.includes(i)}" data-answer="${i}"><span class="choice-mark">${q.multi?"✓":"●"}</span><span>${escapeHTML(o)}</span></button>`).join("");
}
function wireAnswers(d,q,selected,next){
  const buttons=[...d.querySelectorAll("[data-answer]")];
  const n=d.querySelector("#nx");
  const refresh=()=>{for(const b of buttons){const on=selected.includes(+b.dataset.answer);b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on))}n.disabled=!selected.length};
  buttons.forEach(b=>b.onclick=()=>{const i=+b.dataset.answer;if(q.multi){const label=q.options.en[i]||"";const uncertain=/^(Not sure|I.m not sure|Nothing specific|Nothing in particular|None of these|Nothing I can tell)$/i.test(label);if(selected.includes(i))selected.splice(selected.indexOf(i),1);else if(uncertain)selected.splice(0,selected.length,i);else{for(let j=selected.length-1;j>=0;j--)if(/^(Not sure|I.m not sure|Nothing specific|Nothing in particular|None of these|Nothing I can tell)$/i.test(q.options.en[selected[j]]))selected.splice(j,1);selected.push(i)}}else selected.splice(0,selected.length,i);refresh()});
  n.onclick=()=>{if(selected.length)next()};refresh();
}
function actionFooter(back, nextText=t("next")){
  return `<div class="flow-actions"><button class="btn ghost" id="bk">${t("back")}</button><button class="btn" id="nx" disabled>${nextText}</button></div>`;
}
function checkin(id, step=0, draft={answers:[[],[],[],[]],note:""}){
  const c=themeById(id); if(!c)return;
  if(step===4){
    const d=overlay(`${flowTop(4,5)}<span class="eyebrow">${escapeHTML(loc(c.name))}</span><h1>${lex("Anything else?","კიდევ რამე?")}</h1><p class="sub">${escapeHTML(loc(c.note))}</p><label class="note-label" for="checkin-note">${lex("Optional note","არასავალდებულო ჩანაწერი")}</label><textarea id="checkin-note" rows="4" maxlength="500" placeholder="${lex("One line, or skip if you like","თუ გინდა, ერთი წინადადება")}">${escapeHTML(draft.note)}</textarea>
      <div class="flow-actions"><button class="btn ghost" id="bk">${t("back")}</button><button class="btn" id="nx">${lex("Reflection","რეფლექსია")}</button></div><button class="text-button" id="skip">${lex("Skip note","ჩანაწერის გამოტოვება")}</button>`);
    const capture=()=>draft.note=d.querySelector("#checkin-note").value.trim();
    d.querySelector("#bk").onclick=()=>{capture();checkin(id,3,draft)};
    d.querySelector("#nx").onclick=()=>{capture();reflection(id,draft)};
    d.querySelector("#skip").onclick=()=>{draft.note="";reflection(id,draft)};return;
  }
  const q=c.questions[step], d=overlay(`${flowTop(step,5)}<span class="eyebrow">${escapeHTML(loc(c.name))} · ${step+1}/4</span>${step===0?`<p class="intro">${escapeHTML(loc(c.opening))}</p>`:""}<h1>${escapeHTML(loc(q.text))}</h1>${q.multi?`<p class="sub">${chooseLabel()}</p>`:""}
    <div class="opts">${optionButtons(q,draft.answers[step])}</div>${actionFooter(step)}`);
  wireAnswers(d,q,draft.answers[step],()=>checkin(id,step+1,draft));
  d.querySelector("#bk").onclick=()=>step?checkin(id,step-1,draft):closeOverlay();
}
function answerReflection(id,a) {
 const lines={
 sleep:L("Sleep: "+a[0]+". Right now: "+a[1]+". Effect on eating: "+a[3]+".","ძილი: "+a[0]+". ახლა თავს გრძნობ: "+a[1]+". გავლენა კვებაზე: "+a[3]+"."),
 energy:L("Your energy: "+a[0]+". It tends to dip: "+a[1]+". You reach for: "+a[3]+".","ენერგია: "+a[0]+". ენერგიის კლება: "+a[1]+". ასეთ დროს მიმართავ: "+a[3]+"."),
 body:L("You noticed "+a[0]+" in: "+a[1]+". Noticing it feels: "+a[2]+".","სხეულში შენიშნე: "+a[0]+". ადგილი: "+a[1]+". შეგრძნება: "+a[2]+"."),
 emotions:L("You noticed feeling: "+a[0]+". In your body: "+a[2]+". Connection to food: "+a[3]+".","შენი ემოცია: "+a[0]+". სხეულში: "+a[2]+". კავშირი კვებასთან: "+a[3]+"."),
 stress:L("You noticed stress about: "+a[0]+". When: "+a[1]+". How it showed up: "+a[2]+".","სტრესის მიზეზი: "+a[0]+". დრო: "+a[1]+". გამოხატულება: "+a[2]+"."),
 thoughts:L("You noticed the thought: “"+a[0]+"”, at this strength: "+a[1]+".","შენიშნე ფიქრი: „"+a[0]+"“. სიძლიერე: "+a[1]+"."),
 cravings:L("You were craving: "+a[0]+". It showed up: "+a[1]+". What was around it: "+a[2]+".","სურვილი: "+a[0]+". როდის გაჩნდა: "+a[1]+". შესაძლო კავშირი: "+a[2]+"."),
 image:L("Today you feel: "+a[0]+". Your thoughts about your body: "+a[2]+".","დღეს თავს გრძნობ: "+a[0]+". ფიქრები სხეულზე: "+a[2]+"."),
 social:L("Situation: "+a[0]+". You felt: "+a[2]+". Your response: "+a[3]+".","სიტუაცია: "+a[0]+". შეგრძნება: "+a[2]+". რეაგირება: "+a[3]+"."),
 habits:L("Eating moment: "+a[0]+". Where and with whom: "+a[1]+". Pace: "+a[2]+".","კვების მომენტი: "+a[0]+". სად და ვისთან: "+a[1]+". ტემპი: "+a[2]+"."),
 satisfaction:L("The meal felt: "+a[0]+". What contributed: "+a[1]+". Your body now: "+a[2]+".","კმაყოფილება: "+a[0]+". ხელშემწყობი ფაქტორი: "+a[1]+". სხეულის შეგრძნება: "+a[2]+".")
 };
 return loc(lines[id]);
}

function reflection(id,draft){
  const c=themeById(id), answer=draft.answers.map((ids,i)=>optionLabel(c.questions[i],ids));
  // Mirror answers explicitly, without causal or diagnostic conclusions.
  const summary = c.questions.map((q,i)=>`<div class="answer-summary"><span>${escapeHTML(loc(q.text))}</span><b>${escapeHTML(answer[i])}</b></div>`).join("");
  const specificTip=typeof c.tip==="function"?c.tip(draft.answers):c.tip;
  const care=c.care?.when(draft.answers)?(c.care.text?loc(c.care.text):careText()):"";
  const matches=patterns().filter(p=>p.ids.includes(id));
  const d=overlay(`${flowTop(4,5)}<span class="eyebrow">${escapeHTML(loc(c.name))}</span><h1>${lex("What you noticed","რა შენიშნე")}</h1><div class="reflection-card"><p class="personal-reflection">${escapeHTML(answerReflection(id,answer))}</p><p>${escapeHTML(loc(c.reflection))}</p>${summary}${draft.note?`<div class="answer-summary"><span>${lex("Your note","შენი ჩანაწერი")}</span><b>${escapeHTML(draft.note)}</b></div>`:""}</div><div class="gentle-tip"><strong>${lex("Gentle tip","მცირე რჩევა")}</strong><p>${escapeHTML(loc(specificTip))}</p></div>${care?`<p class="care-line">${escapeHTML(care)}</p>`:""}${matches.length?`<button class="text-button" id="see-pattern">${lex("See pattern","იხილე კავშირი")}</button>`:""}
    <button class="btn" id="save-checkin">${lex("Save","შენახვა")}</button><button class="btn ghost" id="other-theme">${lex("Explore another theme","სხვა თემის არჩევა")}</button><button class="text-button" id="edit-checkin">${t("back")}</button>`);
  let committed=false;
  const commit=()=>{if(committed)return;committed=true;S.entries.unshift({id:globalThis.crypto?.randomUUID?.()||Date.now()+"-"+Math.random(),theme:id,date:new Date().toISOString(),answers:draft.answers.map(a=>[...a]),note:draft.note});persist();};
  const show=target=>{commit();closeOverlay();go(target);toast(t("saved"))};
  d.querySelector("#save-checkin").onclick=()=>show("history");
  d.querySelector("#other-theme").onclick=()=>show("checkins");
  d.querySelector("#see-pattern")?.addEventListener("click",()=>show("history"));
  d.querySelector("#edit-checkin").onclick=()=>checkin(id,4,draft);
}
/* Patterns are counts of real matching observations only. Cross-theme matching is
   co-occurrence on distinct days, not a causal interpretation. */
function patterns(){
  const candidates=[];
  const entries=S.entries.filter(e=>themeById(e.theme)&&Number.isFinite(Date.parse(e.date)));
  const emit=(key,ids,rows,en,ka)=>{if(rows.length>=3&&!S.hiddenPatterns.includes(key))candidates.push({key,ids,count:rows.length,latest:Math.max(...rows.map(e=>Date.parse(e.date))),text:L(en,ka)})};
  for(const c of THEMES){
    const rows=entries.filter(e=>e.theme===c.id);
    const slots=[0,1,2,3];
    for(const p of slots){const matching=rows.filter(e=>period(e.date)===p);emit(c.id+":time:"+p,[c.id],matching,
      `${c.name.en}: ${matching.length} check-ins in the ${L(["morning","afternoon","evening","late-night hours"],[]).en[p]}.`,
      `${c.name.ka}: ${matching.length} ჩანაწერი ${L([],["დილით","ნაშუადღევს","საღამოს","გვიან ღამით"]).ka[p]}.`)}
    // Sensitive thoughts/emotions are never ranked by harshness, strength or valence.
    const safeQuestions=c.id==="thoughts"?[2]:c.id==="emotions"?[2]:c.id==="image"?[1]:c.id==="stress"?[1,2]:c.id==="body"?[1]:[0,1,2];
    for(const qi of safeQuestions){
      const q=c.questions[qi];
      q.options.en.forEach((label,i)=>{
        if(/not sure|don't know|nothing|none of|can't tell|not really|hardly/i.test(label))return;
        const matching=rows.filter(e=>e.answers?.[qi]?.includes(i));
        emit(c.id+":answer:"+qi+":"+i,[c.id],matching,`${c.name.en}: “${label}” appeared in ${matching.length} entries.`,`${c.name.ka}: „${q.options.ka[i]}“ ${matching.length} ჩანაწერში გამოჩნდა.`);
      });
    }
  }
  for(let i=0;i<THEMES.length;i++)for(let j=i+1;j<THEMES.length;j++){
    const a=THEMES[i],b=THEMES[j],aa=entries.filter(e=>e.theme===a.id),bb=entries.filter(e=>e.theme===b.id),daysB=new Set(bb.map(e=>localDay(e.date)));
    const distinct=new Map();for(const e of aa)if(daysB.has(localDay(e.date))&&!distinct.has(localDay(e.date)))distinct.set(localDay(e.date),e);
    const matches=[...distinct.values()];
    emit(a.id+"+"+b.id,[a.id,b.id],matches,`${a.name.en} and ${b.name.en} were checked in on the same day ${matches.length} times.`,`${a.name.ka} და ${b.name.ka} ერთსა და იმავე დღეს ${matches.length}-ჯერ აღინიშნა.`);
  }
  return candidates.sort((a,b)=>b.count-a.count||b.latest-a.latest);
}
function showHistory(){
  const week=S.entries.filter(e=>Date.parse(e.date)>=Date.now()-7*864e5);
  const found=patterns().slice(0,3);
  const strong=S.entries.filter(e=>(e.theme==="emotions"||e.theme==="thoughts")&&e.answers?.[1]?.includes(4)).length;
  return `<div class="subhead"><button class="text-button" data-go="checkins">‹ ${t("back")}</button></div><h1>${lex("History","ისტორია")}</h1><p class="sub">${lex("Your observations, without judgment.","შენი დაკვირვებები, განსჯის გარეშე.")}</p>
  <div class="week-summary"><span>${lex("Last 7 days","ბოლო 7 დღე")}</span><strong>${week.length}</strong><span>${lex("check-ins saved","შენახული ჩანაწერი")}</span></div>
  <section class="section"><h2>${lex("Patterns","კავშირები")}</h2>${found.length?found.map(p=>`<div class="pattern-card"><p>${escapeHTML(loc(p.text))}</p><button class="text-button" data-hide="${escapeHTML(p.key)}">${lex("Hide this pattern","კავშირის დამალვა")}</button></div>`).join(""):`<div class="card"><p class="sub">${lex("Keep checking in. Patterns appear after a few entries.","გააგრძელე დაკვირვება. კავშირები რამდენიმე ჩანაწერის შემდეგ გამოჩნდება.")}</p></div>`}${strong>=3?`<p class="care-line">${careText()}</p>`:""}</section>
  <section class="section"><h2>${lex("Your entries","შენი ჩანაწერები")}</h2>${S.entries.length?S.entries.map(e=>{const c=themeById(e.theme);if(!c)return "";return `<details class="history-entry"><summary><span class="ic c-lime">${ic(c.icon)}</span><span><b>${escapeHTML(loc(c.name))}</b><small>${escapeHTML(timeLabel(e.date))}</small></span><span class="history-arrow">⌄</span></summary><div class="entry-detail">${c.questions.map((q,i)=>`<div class="answer-summary"><span>${escapeHTML(loc(q.text))}</span><b>${escapeHTML(optionLabel(q,e.answers[i]))}</b></div>`).join("")}${e.note?`<p class="note-display">${escapeHTML(e.note)}</p>`:""}</div></details>`}).join(""):`<p class="sub">${lex("No entries yet.","ჯერ ჩანაწერი არ არის.")}</p>`}</section><p class="privacy-note">${lex("Saved only in this browser on this device.","ინახება მხოლოდ ამ მოწყობილობის ბრაუზერში.")}</p>`;
}
/* Emergency — choose root, then one of three tailored paths. */
function craving(step=0,root=0){
  if(step===0){
    const d=overlay(`${flowTop(0,3)}<span class="eyebrow">${lex("A moment for yourself","ერთი წუთი საკუთარი თავისთვის")}</span><h1>${t("c1")}</h1><div class="cards">${EMERGENCY.map((e,i)=>`<button class="pick ${colors[i%colors.length]}" data-root="${i}"><span class="em">${ic(e.icon)}</span>${escapeHTML(loc(e.name))}</button>`).join("")}</div><button class="btn ghost" onclick="closeOverlay()">${t("cancel")}</button>`);
    d.querySelectorAll("[data-root]").forEach(b=>b.onclick=()=>craving(1,+b.dataset.root));return;
  }
  const e=EMERGENCY[root];
  const d=overlay(`${flowTop(1,3)}<h1>${escapeHTML(loc(e.top))}</h1><p class="sub">${lex("What do you need right now?","რა გჭირდება ახლა?")}</p><div class="cards"><button class="pick c-lime" id="quick"><span class="em">${ic("wave")}</span>${lex("Calm me quickly","სწრაფად დამამშვიდე")}</button><button class="pick c-sky" id="understand"><span class="em">${ic("brain")}</span>${root===2?lex("Look at it together","ერთად დავაკვირდეთ"):lex("Help me understand","გაგებაში დამეხმარე")}</button><button class="pick c-lilac" id="stay"><span class="em">${ic("heart")}</span>${lex("Stay with me","დარჩი ჩემთან")}</button></div><button class="btn ghost" id="bk">${t("back")}</button>`);
  d.querySelector("#quick").onclick=()=>quickHelp(root);d.querySelector("#understand").onclick=()=>understand(root);d.querySelector("#stay").onclick=()=>stayWith(root);d.querySelector("#bk").onclick=()=>craving();
}
function emergencyEnd(root){
  return `<div class="flow-actions"><button class="btn lime" onclick="craving(1,${root})">${lex("Choose another way","სხვა გზის არჩევა")}</button><button class="btn ghost light" onclick="closeOverlay()">${t("done")}</button></div><p class="gentle-reminder">${lex("You can stop at any time. If you need food, it is okay to eat.","შეგიძლია ნებისმიერ დროს შეწყვიტო. თუ საკვები გჭირდება, ჭამა ნორმალურია.")}</p>`;
}
function quickHelp(root){
  const e=EMERGENCY[root];
  if(e.action==="timer")return countdown(root,true);
  const d=overlay(`${flowTop(2,3)}<h1>${escapeHTML(loc(e.top))}</h1><p class="sub light-sub">${escapeHTML(loc(e.quick))}</p><div class="center breath-center"><div class="breath" id="phase">${t("wave_in")}</div><p id="breath-note">${lex("In slowly · out slowly","ნელა ჩაისუნთქე · ნელა ამოისუნთქე")}</p></div>${e.action==="wave-count"?`<button class="btn lime" id="continue-quick">${lex("Ready for the countdown","მზად ვარ უკუთვლისთვის")}</button>`:e.action==="wave-kind"?`<button class="btn lime" id="continue-quick">${lex("A kind sentence","კეთილი სიტყვები")}</button>`:""}${emergencyEnd(root)}`,true);
  let inhale=true;timerId=setInterval(()=>{inhale=!inhale;const phase=d.querySelector("#phase");if(phase)phase.textContent=inhale?t("wave_in"):lex("Breathe out","ამოისუნთქე")},4000);
  d.querySelector("#continue-quick")?.addEventListener("click",()=>e.action==="wave-count"?countdown(root,false):stayWith(root));
}
function countdown(root,toTimer){
  const e=EMERGENCY[root];let left=5;
  const d=overlay(`${flowTop(2,3)}<h1>${escapeHTML(loc(e.top))}</h1><p class="sub light-sub">${escapeHTML(loc(e.quick))}</p><div class="center"><div class="countdown" id="countdown">5</div><p>${lex("One moment at a time","თითო მომენტი ერთ ჯერზე")}</p></div>${emergencyEnd(root)}`,true);
  timerId=setInterval(()=>{left--;if(left<=0){clearInterval(timerId);toTimer?pauseTimer(root):stayWith(root);return}d.querySelector("#countdown").textContent=left},1000);
}
function pauseTimer(root){
  let remaining=600,deadline=Date.now()+remaining*1000;
  const d=overlay(`${flowTop(2,3)}<h1>${lex("A ten-minute pause","ათწუთიანი პაუზა")}</h1><p class="sub light-sub">${lex("Only if you want to. You can end the pause whenever you like.","მხოლოდ თუ გინდა. პაუზის დასრულება ნებისმიერ დროს შეგიძლია.")}</p><div class="center"><div class="ring"><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="44"/><circle class="fg" id="fg" cx="50" cy="50" r="44" stroke-dasharray="276.46" stroke-dashoffset="0"/></svg><div class="t" id="tm">10:00</div></div><p id="timer-msg"></p></div>${emergencyEnd(root)}`,true);
  timerId=setInterval(()=>{remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));d.querySelector("#tm").textContent=Math.floor(remaining/60)+":"+String(remaining%60).padStart(2,"0");d.querySelector("#fg").style.strokeDashoffset=276.46*(1-remaining/600);if(!remaining){clearInterval(timerId);d.querySelector("#timer-msg").textContent=lex("The pause is finished. Check in with what you need.","პაუზა დასრულდა. მოუსმინე, რა გჭირდება.")}},250);
}
function understand(root,step=0,answers=[[],[],[]]){
  const e=EMERGENCY[root];if(step===e.questions.length){
    const d=overlay(`${flowTop(2,3)}<h1>${lex("You noticed something","რაღაც შენიშნე")}</h1><p class="sub">${escapeHTML(loc(e.top))}</p><div class="reflection-card">${e.questions.map((q,i)=>`<div class="answer-summary"><span>${escapeHTML(loc(q.text))}</span><b>${escapeHTML(optionLabel(q,answers[i]))}</b></div>`).join("")}</div><div class="gentle-tip"><p>${lex("You don't have to change what you do next. Noticing is enough. You can eat if you're hungry.","შემდეგი ნაბიჯის შეცვლა არ გჭირდება. შემჩნევაც საკმარისია. თუ გშია, შეგიძლია ჭამო.")}</p></div><button class="btn" onclick="closeOverlay()">${t("done")}</button><button class="btn ghost" onclick="craving(1,${root})">${t("again")}</button>`);return;
  }
  const q=e.questions[step],d=overlay(`${flowTop(step,3)}<span class="eyebrow">${escapeHTML(loc(e.name))} · ${step+1}/3</span><h1>${escapeHTML(loc(q.text))}</h1><div class="opts">${optionButtons(q,answers[step])}</div>${actionFooter(step)}`);
  wireAnswers(d,q,answers[step],()=>understand(root,step+1,answers));d.querySelector("#bk").onclick=()=>step?understand(root,step-1,answers):craving(1,root);
}
function stayWith(root,index=0){
  const e=EMERGENCY[root],words=loc(e.stay);
  const d=overlay(`${flowTop(2,3)}<div class="center"><h1>${lex("Stay with me","დარჩი ჩემთან")}</h1><div class="comfort">${escapeHTML(words[index%words.length])}</div></div><button class="btn lime" id="next-word">${lex("Another kind sentence","კიდევ ერთი კეთილი სიტყვა")}</button>${emergencyEnd(root)}`,true);
  d.querySelector("#next-word").onclick=()=>stayWith(root,index+1);
}

/* ---------- challenge screens ---------- */
function challengeDone(level) {
  const day=localDay(new Date());
  if(!S.challengeDays[level].includes(day))S.challengeDays[level].push(day);
  save(); closeOverlay(); render(); toast(t("fork_done"));
}
function fork(){
  overlay(`<div class="flow-top"><button class="x" onclick="closeOverlay()">${ic("x")}</button></div><h1>${t("fork_t")}</h1><p class="sub">${t("fork_p")}</p>
    <div class="pad"><span>${ic("fork")}${ic("phone")}</span></div><div style="flex:1"></div><button class="btn" id="fd">${t("fork_btn")}</button>`);
  $("#fd").onclick=()=>challengeDone(0);
}
function feast(){
  let seconds=300;
  const d=overlay(`${flowTop(0,1)}<h1>${lex("Screen-Free Feast","კვება ეკრანის გარეშე")}</h1><p class="sub">${lex("Start a mindful meal. Put your phone aside if you feel comfortable. This browser preview does not lock your device.","დაიწყე გააზრებული კვება. თუ კომფორტულად გრძნობ თავს, გადადე ტელეფონი. ბრაუზერის დემო მოწყობილობას არ ბლოკავს.")}</p><div class="center"><div class="countdown" id="feast-time">5:00</div></div><button class="btn" id="fd">${lex("Finish meal","კვების დასრულება")}</button>`);
  const end=Date.now()+seconds*1000;timerId=setInterval(()=>{seconds=Math.max(0,Math.ceil((end-Date.now())/1000));d.querySelector("#feast-time").textContent=Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0");if(!seconds)clearInterval(timerId)},250);
  d.querySelector("#fd").onclick=()=>challengeDone(1);
}
function guided(){
  const lines=loc(L(["Take a moment to notice your food.","Notice its texture and taste, at your own pace.","Put your utensils down between bites if comfortable.","Take a gentle breath. There is no rush."],["ერთი წუთით დააკვირდი საკვებს.","შეამჩნიე ტექსტურა და გემო შენს ტემპში.","თუ კომფორტულია, ლუკმებს შორის დანა-ჩანგალი დადე.","ნელა ჩაისუნთქე. არ იჩქარო."]));
  let i=0;
  const d=overlay(`${flowTop(0,1)}<h1>${lex("Guided meal","გააზრებული კვება")}</h1><div class="center"><div class="comfort" id="guided-text">${lines[0]}</div></div><button class="btn ghost" id="gd-next">${t("next")}</button><button class="btn" id="fd">${lex("Finish meal","კვების დასრულება")}</button><p class="sub">${lex("Text preview of the guided audio. No live voice service is connected.","ხმოვანი გზამკვლევის ტექსტური დემო. რეალური ხმოვანი სერვისი არ არის დაკავშირებული.")}</p>`);
  d.querySelector("#gd-next").onclick=()=>d.querySelector("#guided-text").textContent=lines[++i%lines.length];d.querySelector("#fd").onclick=()=>challengeDone(2);
}
function missed(){
  const d=overlay(`<div class="flow-top"><button class="x" onclick="closeOverlay()">${ic("x")}</button></div><h1>${t("miss_t")}</h1><p class="sub">${t("miss_s")}</p>
    <h2 style="margin-top:22px">${t("miss_q")}</h2>
    <div class="opts" style="margin-top:0">${t("miss").map((o,i)=>`<button class="opt" data-obstacle="${i}"><span class="em">${ic(o[0])}</span><div>${o[1]}<small>${o[2]}</small></div></button>`).join("")}</div>`);
  d.querySelectorAll("[data-obstacle]").forEach(b=>b.onclick=()=>{S.missed.unshift({date:new Date().toISOString(),obstacle:+b.dataset.obstacle});save();closeOverlay();render();toast(t("miss_thanks"))});
}

/* ---------- screens ---------- */
const views = {
  home(){
    return `<h1>${t("hi")}</h1><p class="sub">${t("hi_sub")}</p>
    <button class="cta" id="cta"><span class="cta-ic">${ic("zap")}</span><span><b>${t("cta_t")}</b><small>${t("cta_s")}</small></span></button>
    <button class="row" data-go="checkins"><div class="ic c-lime">${ic("mirror")}</div><div class="tx"><b>${t("t1")}</b></div>${chev}</button>
    <button class="row" data-go="learn"><div class="ic c-sky">${ic("fork")}</div><div class="tx"><b>${t("t2")}</b></div>${chev}</button>
    <button class="row" data-go="history"><div class="ic c-peach">${ic("clock")}</div><div class="tx"><b>${lex("History and patterns","ისტორია და კავშირები")}</b></div>${chev}</button>
    <button class="row" data-go="coach"><div class="ic c-lilac">${ic("mic")}</div><div class="tx"><b>${t("t4")}</b></div>${chev}</button>`;
  },
  checkins(){
    return `<div class="page-heading"><div><h1>${t("ck_t")}</h1><p class="sub">${t("ck_s")}</p></div><button class="history-pill" data-go="history">${ic("clock")}${lex("History","ისტორია")}</button></div>${CHECKIN_GROUPS.map((g,i)=>`<section class="section"><h2 class="group-heading">${escapeHTML(loc(g.name))}</h2>${g.themes.map(c=>`<button class="row" data-ck="${c.id}"><div class="ic ${colors[i]}">${ic(c.icon)}</div><div class="tx"><b>${escapeHTML(loc(c.name))}</b><small>${S.entries.filter(e=>e.theme===c.id).length} ${lex("entries","ჩანაწერი")}</small></div>${chev}</button>`).join("")}</section>`).join("")}<p class="privacy-note">${lex("Check in whenever you notice something. No scores or calorie counting.","ჩანაწერი გააკეთე, როცა რაიმეს შენიშნავ. ქულებისა და კალორიების დათვლის გარეშე.")}</p>`;
  },
  history:showHistory,
  learn(){
    const active=[true,S.challengeDays[0].length>=7,S.challengeDays[1].length>=10];
    return `<h1>${t("ln_t")}</h1><p class="sub">${t("ln_s")}</p><div class="section">
    ${t("lv").map((l,i)=>`<button class="row ${active[i]?'':'lock'}" ${active[i]?'data-act="'+["fork","feast","guided"][i]+'"':'disabled'}><div class="ic c-yel">${active[i]?ic(l[0]):ic("lock")}</div><div class="tx"><b>${l[1]}</b><small>${l[2]}</small>${i<2?`<div class="prog"><i style="width:${Math.min(100,S.challengeDays[i].length/[7,10][i]*100)}%"></i></div><small>${Math.min(S.challengeDays[i].length,[7,10][i])}/${[7,10][i]} ${lex("days","დღე")}</small>`:""}</div>${active[i]?`<span class="pill">${t("begin")}</span>`:""}</button>`).join("")}</div>
    <div class="section"><button class="btn ghost" data-act="missed">${ic("spiral")}${t("miss_btn")}</button><p class="sub">${S.missed.length} ${lex("observations saved","დაკვირვება შენახულია")}</p></div>`;
  },
  coach(){
    return `<span class="premium">${ic("star")}${t("prem")} · ${lex("Demo","დემო")}</span><h1>${t("ch_t")}</h1><p class="sub">${lex("Example only; not connected to a live coach or therapist.","მხოლოდ მაგალითი; რეალური მწვრთნელი ან თერაპევტი არ არის დაკავშირებული.")}</p>
    <div class="chat" id="chat"><div class="bub c">${t("ch_c")}</div></div>
    <button class="mic" id="mic" aria-label="${t("mic_tap")}">${ic("mic")}</button><p class="mic-l" id="micl">${t("mic_tap")}</p>`;
  }
};

function render(){
  document.documentElement.lang=S.lang;
  document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===S.lang));
  document.querySelectorAll("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));
  document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab));
  screen.innerHTML=views[tab]();
  screen.scrollTop=0;
  screen.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
  screen.querySelectorAll("[data-ck]").forEach(b=>b.onclick=()=>checkin(b.dataset.ck));
  screen.querySelectorAll("[data-hide]").forEach(b=>b.onclick=()=>{if(!S.hiddenPatterns.includes(b.dataset.hide))S.hiddenPatterns.push(b.dataset.hide);save();render()});
  screen.querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>({fork,feast,guided,missed})[b.dataset.act]());
  app.classList.remove("nosos");
  $("#sos").setAttribute("aria-label",lex("Craving help","დახმარება ჭამის სურვილისას"));
  $("#cta")?.addEventListener("click",()=>craving(0));
  const mic=$("#mic");
  if(mic)mic.onclick=()=>{mic.classList.add("live");$("#micl").textContent=t("mic_live");setTimeout(()=>{mic.classList.remove("live");$("#micl").textContent=t("mic_tap");toast(t("mic_demo"))},2200)};
}
function go(x){tab=x;render()}

document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>go(b.dataset.tab));
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{S.lang=b.dataset.lang;save();closeOverlay();render()});
$("#sos").onclick=()=>craving(0);
render();
const jump=new URLSearchParams(location.search).get("s"); // preview shortcut: ?s=home|checkins|learn|coach|craving|onboarding
if(jump&&jump!="onboarding"){S.onboarded=true;if(views[jump])go(jump);else if(jump=="craving")craving(0)}
if(!S.onboarded||jump=="onboarding")onboarding(0);
