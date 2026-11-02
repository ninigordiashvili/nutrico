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

const S = JSON.parse(localStorage.getItem("pnr") || "{}");
S.lang ||= "ka"; S.counts ||= [0,0,0,0]; S.mood ??= null;
const save = () => localStorage.setItem("pnr", JSON.stringify(S));
const t = k => T[S.lang][k];
const $ = s => document.querySelector(s);
const screen = $("#screen"), app = $("#app");
let tab = "home", timerId = null;

const chev = '<svg class="chev" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>';
const colors = ["c-lime","c-sky","c-lilac","c-peach"];

function toast(msg){const e=document.createElement("div");e.className="toast";e.textContent=msg;app.appendChild(e);setTimeout(()=>e.remove(),1800)}
function overlay(html, dark){closeOverlay();const d=document.createElement("div");d.className="flow-wrap"+(dark?" dark":"");d.id="ov";d.innerHTML=html;app.appendChild(d);document.body.classList.add("flow");return d}
function closeOverlay(){clearInterval(timerId);$("#ov")?.remove();document.body.classList.remove("flow")}
function flowTop(step,total,dark){return `<div class="flow-top"><button class="x" onclick="closeOverlay()" aria-label="${t('close')}">${ic("x")}</button><div class="dots">${Array.from({length:total},(_,i)=>`<i class="${i<=step?'on':''}"></i>`).join("")}</div><span style="width:40px"></span></div>`}

/* ---------- onboarding ---------- */
function onboarding(step=0){
  const q=[["ob1","ob1o"],["ob2","ob2o"],["ob3","ob3o"]][step];
  const d=overlay(`${flowTop(step,3)}
    ${step==0?`<h1>${t("ob_title")}</h1><div style="height:10px"></div>`:""}
    <h2>${t(q[0])}</h2>
    <div class="opts">${t(q[1]).map(o=>`<button class="opt"><span class="em">${ic(o[0])}</span>${o[1]}</button>`).join("")}</div>
    <div style="flex:1"></div>
    <button class="btn" id="nx" disabled style="opacity:.35">${step==2?t("start"):t("next")}</button>`);
  d.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{d.querySelectorAll(".opt").forEach(x=>x.classList.remove("on"));b.classList.add("on");const n=$("#nx");n.disabled=false;n.style.opacity=1});
  $("#nx").onclick=()=>{if(step<2)onboarding(step+1);else{S.onboarded=true;save();closeOverlay();render()}};
}

/* ---------- craving flow ---------- */
function craving(step=0,pick=0){
  if(step==0){
    overlay(`${flowTop(0,3)}<h1>${t("c1")}</h1><div class="cards">${t("c1o").map((o,i)=>`<button class="pick ${colors[i]}" data-i="${i}"><span class="em">${ic(o[0])}</span>${o[1]}</button>`).join("")}</div>
    <div style="flex:1"></div><button class="btn ghost" onclick="closeOverlay()">${t("cancel")}</button>`)
      .querySelectorAll(".pick").forEach(b=>b.onclick=()=>craving(1,+b.dataset.i));
  } else if(step==1){
    overlay(`${flowTop(1,3)}<h1>${t("c2")}</h1><div class="cards">${t("c2o").map((o,i)=>`<button class="pick ${colors[i+1]}" data-i="${i}"><span class="em">${ic(o[0])}</span>${o[1]}</button>`).join("")}</div>
    <div style="flex:1"></div><button class="btn ghost" id="bk">${t("back")}</button>`)
      .querySelectorAll(".pick").forEach(b=>b.onclick=()=>craving(2,[pick,+b.dataset.i]));
    $("#bk").onclick=()=>craving(0);
  } else {
    const [root,need]=pick;
    const kind = need==1 ? "words" : ["wave","swap","timer"][root];
    outcome(kind);
  }
}
function outcome(kind){
  const again=`<button class="btn lime" onclick="craving(0)">${t("again")}</button><button class="btn ghost" style="color:#fff;border-color:#fff" onclick="closeOverlay()">${t("done")}</button>`;
  if(kind=="timer"){
    let left=300;
    const d=overlay(`${flowTop(2,3,1)}<div class="center"><h1>${t("o_timer")}</h1><p class="sub" style="color:#dfe8c8">${t("o_timer_p")}</p>
      <div class="ring"><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="44"/><circle class="fg" id="fg" cx="50" cy="50" r="44" stroke-dasharray="276.5" stroke-dashoffset="0"/></svg><div class="t" id="tm">5:00</div></div></div>${again}`,1);
    timerId=setInterval(()=>{left--;if(left<0){clearInterval(timerId);return}
      $("#tm").textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}`;
      $("#fg").style.strokeDashoffset=276.5*(1-left/300)},1000);
  } else if(kind=="wave"){
    overlay(`${flowTop(2,3,1)}<div class="center"><h1>${t("o_wave")}</h1><div class="breath">${t("wave_in")}</div><p class="sub" style="color:#dfe8c8">${t("wave_p")}</p></div>${again}`,1);
  } else if(kind=="swap"){
    overlay(`${flowTop(2,3,1)}<h1>${t("o_swap")}</h1><p class="sub" style="color:#dfe8c8;margin-bottom:18px">${t("o_swap_p")}</p><ul class="swap">${t("swap").map(s=>`<li><span>${ic(s[0])}</span>${s[1]}</li>`).join("")}</ul><div style="flex:1"></div>${again}`,1);
  } else {
    const w=t("words");
    overlay(`${flowTop(2,3,1)}<div class="center"><h1>${t("o_words")}</h1><div class="comfort">${w[Math.floor(Math.random()*w.length)]}</div></div>${again}`,1);
  }
}

/* ---------- check-in sheet ---------- */
function checkin(i){
  const d=overlay(`<div class="flow-top"><button class="x" onclick="closeOverlay()">${ic("x")}</button></div>
    <h1>${t("ck")[i][1]}</h1><p class="sub">${t("q_ck"+i)}</p>
    <div class="opts">${t("q_ck"+i+"o").map(o=>`<button class="opt"><span class="em">${ic(o[0])}</span>${o[1]}</button>`).join("")}</div>
    <div style="flex:1"></div><button class="btn" id="sv" disabled style="opacity:.35">${t("done")}</button>`);
  d.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{d.querySelectorAll(".opt").forEach(x=>x.classList.remove("on"));b.classList.add("on");const n=$("#sv");n.disabled=false;n.style.opacity=1});
  $("#sv").onclick=()=>{S.counts[i]=Math.min(S.counts[i]+1,t("ck")[i][3]);save();closeOverlay();render();toast(t("saved"))};
}

/* ---------- challenge screens ---------- */
function fork(){
  overlay(`<div class="flow-top"><button class="x" onclick="closeOverlay()">${ic("x")}</button></div><h1>${t("fork_t")}</h1><p class="sub">${t("fork_p")}</p>
    <div class="pad"><span>${ic("fork")}${ic("phone")}</span></div><div style="flex:1"></div><button class="btn" id="fd">${t("fork_btn")}</button>`);
  $("#fd").onclick=()=>{closeOverlay();toast(t("fork_done"))};
}
function missed(){
  const d=overlay(`<div class="flow-top"><button class="x" onclick="closeOverlay()">${ic("x")}</button></div><h1>${t("miss_t")}</h1><p class="sub">${t("miss_s")}</p>
    <h2 style="margin-top:22px">${t("miss_q")}</h2>
    <div class="opts" style="margin-top:0">${t("miss").map(o=>`<button class="opt"><span class="em">${ic(o[0])}</span><div>${o[1]}<small>${o[2]}</small></div></button>`).join("")}</div>`);
  d.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{closeOverlay();toast(t("miss_thanks"))});
}

/* ---------- screens ---------- */
const views = {
  home(){
    return `<h1>${t("hi")}</h1><p class="sub">${t("hi_sub")}</p>
    <button class="cta" id="cta"><span class="cta-ic">${ic("zap")}</span><span><b>${t("cta_t")}</b><small>${t("cta_s")}</small></span></button>
    <button class="row" data-go="checkins"><div class="ic c-lime">${ic("mirror")}</div><div class="tx"><b>${t("t1")}</b></div>${chev}</button>
    <button class="row" data-go="learn"><div class="ic c-sky">${ic("fork")}</div><div class="tx"><b>${t("t2")}</b></div>${chev}</button>
    <button class="row" data-go="coach"><div class="ic c-lilac">${ic("mic")}</div><div class="tx"><b>${t("t4")}</b></div>${chev}</button>`;
  },
  checkins(){
    return `<h1>${t("ck_t")}</h1><p class="sub">${t("ck_s")}</p><div class="section">
    ${t("ck").map((c,i)=>`<button class="row" data-ck="${i}"><div class="ic ${colors[i]}">${ic(c[0])}</div><div class="tx"><b>${c[1]}</b>
      <div class="prog"><i style="width:${S.counts[i]/c[3]*100}%"></i></div></div><span class="count">${S.counts[i]}/${c[3]}</span></button>`).join("")}</div>
    <div class="insight"><span class="tag">${t("bp_tag")}</span><p>${t("bp_txt")}</p></div>`;
  },
  learn(){
    return `<h1>${t("ln_t")}</h1><p class="sub">${t("ln_s")}</p><div class="section">
    ${t("lv").map((l,i)=>`<button class="row ${l[3]?'':'lock'}" ${l[3]?'data-act="fork"':''}><div class="ic c-yel">${l[3]?ic(l[0]):ic("lock")}</div><div class="tx"><b>${l[1]}</b></div>${l[3]?`<span class="pill">${t("begin")}</span>`:''}</button>`).join("")}</div>
    <div class="section"><button class="btn ghost" data-act="missed">${ic("spiral")}${t("miss_btn")}</button></div>`;
  },
  coach(){
    return `<span class="premium">${ic("star")}${t("prem")}</span><h1>${t("ch_t")}</h1>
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
  screen.querySelectorAll("[data-ck]").forEach(b=>b.onclick=()=>checkin(+b.dataset.ck));
  screen.querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>({fork,missed})[b.dataset.act]());
  app.classList.toggle("nosos",tab=="home");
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
