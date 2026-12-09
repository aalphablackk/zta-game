# Event catalog source of truth for ZTA. Format per line:
# Title | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed | [Care: G=gentle swap / C=care note]
# Leading * on title = core launch event. Tone: T threat, O opportunity, S social, M moral, E everyday, C crisis, X milestone.
# Plays: "Label:NN, Label:NN+NN" (NN = mini-game id; + = played in sequence).

MG = {
 1:("Tap Dodge","Motion & Pace"),2:("Rhythm Timing","Timing"),3:("Sweet-Spot Meter","Timing"),
 4:("Sequence Memory","Puzzle & Planning"),5:("Dialogue Duel","Conversation & Choice"),
 6:("Lane Steering","Motion & Pace"),7:("Swipe & Parry","Reaction"),8:("Rush Management","Management"),
 9:("Repair Puzzle","Puzzle & Planning"),10:("Hold & Release","Timing"),11:("Spot & Pick","Puzzle & Planning"),
 12:("Choice Scene","Conversation & Choice"),13:("Read the Room","Conversation & Choice"),
 14:("Quiz Sprint","Puzzle & Planning"),15:("Trade & Haggle","Conversation & Choice"),
 16:("Budget Balancer","Puzzle & Planning"),17:("Steady Trace","Puzzle & Planning"),
 18:("Balance Stack","Puzzle & Planning"),19:("Route Planner","Puzzle & Planning"),
 20:("Mix Lab","Puzzle & Planning"),21:("Clue Board","Puzzle & Planning"),22:("Pace Meter","Motion & Pace"),
 23:("Aim & Shoot","Timing"),24:("Plate Spinner","Management"),25:("Tune Dial","Timing"),26:("Calm Reset","Restore"),
}
TONES = {"T":"Threat","O":"Opportunity","S":"Social","M":"Moral","E":"Everyday","C":"Crisis","X":"Milestone"}

DOMAINS = [
("HM","Home & daily life","Small moments at home that teach resourcefulness. Mostly Everyday tone.","""
*Slept through the alarm | Wake up late before something important | E | Sprint there:01, Call ahead:05 | Energy, Discipline, Allies | Message them and reschedule | Backup alarm and an earlier night before big days
*Kitchen disaster | Cooking at home goes wrong | E | Rescue the dish:03+04 | Cooking, Calm | Order cheap takeaway | Slow down on the steps you rush
Fire in the kitchen | Pan fire when focus is low | C | Contain it:04, Get out and call:12 | Calm, Cooking, Gear | Leave and call emergency services | Lid on, heat off, leave if unsure
Power cut at home | Lights go out in the evening | E | Fix the fuse:09, Make the best of it:12 | Tech, Gear, Calm | Candle plus a call to a friend | Know where the fuse box is
Leaking pipe | Water on the floor | C | Stop the leak:09, Mop and report:08 | Handy, Gear, Money | Call the landlord | Learn the stopcock and report early
Cracked phone before a call | Screen breaks before a key call | E | Quick fix:17, Borrow one:05 | Tech, Money, Allies | Borrow a phone | Back things up; small repairs are learnable
Locked out at night | Keys missing at the door | E | Retrace your steps:11, Call a friend:05 | Attention, Allies | Wait at a cafe for the spare | Leave a spare with someone you trust
Noisy neighbours | Party next door before a big day | S | Knock politely:05, Earplugs and rest:26 | Confidence, Energy, Reputation | Earplugs and an early night | Say what you need, kindly and early
Laundry disaster | Colours bleed before an interview | E | Treat the stain:20 | Handy, Calm | Wear your second-best outfit | Sort first, panic never
Moving day | You move to a new place | E | Pack the van:18, Plan the route:19 | Fitness, Allies, Money | Hire movers | Ask friends early and pack smart
Hosting dinner | Friends or family come over | S | Time the courses:24, Keep it simple:12 | Cooking, Calm | Order in and enjoy the company | Simple done well beats fancy done rushed
*Grocery budget stretch | Money is tight this week | E | Plan the basket:16 | Money, Discipline | Cheap staples and leftovers | Planning saves more than coupons
Suspicious text message | A link says you won a prize | T | Spot the fake:11 | Street smarts, Attention | Delete and report it | Urgent plus too good to be true means pause
Garden in bloom | A hobby plant finally flowers | O | Tend it right:03 | Patience, Hobby skill | Enjoy it and take a photo | Slow effort compounds quietly
Surprise visitor | Someone drops by and the home is messy | E | Tidy sprint:08 | Energy, Allies | Take them out for coffee | A few minutes of prep beats a week of dread
Wi-Fi dies at a deadline | Connection drops with work due | E | Troubleshoot:09, Hotspot plan:19 | Tech, Calm | Work offline and email an update | Communicate early when tools fail
"""),
("CM","Commute, street & transport","Getting from A to B. Threat scenes are capped (see pacing), and every one has a safe option and a non-violent Gentle version.","""
*Trouble on the way home | Late walk home in a rough area | T | Run:01, Talk it out:05, Stand firm:07 | Energy, Street smarts, Confidence, Allies | Hand it over (lose about 40 coins) | Rest first, take a taxi, or walk with a friend | G=Replace with a lost bag or a pickpocket on the main road
*Missed the bus | Late for an interview or a gig | E | Shortcut run:01, Plan another route:19 | Energy, Fitness, Money | Pay for a cab | Leave 10 minutes earlier for important things
*Pickpocket at the market | Crowded market stall area | T | Spot them:11 | Street smarts, Attention | Keep valuables zipped inside | Awareness beats speed | G=Replace with a hawker overcharging you
Packed train, your stop is next | Rush hour on public transport | E | Push through politely:01, Ask for room:05 | Fitness, Confidence | Get off one stop early | Polite words open more doors than elbows
Flat tyre on the way | Bike or car trouble before a gig | E | Change it:09, Call for help:05 | Handy, Gear, Money | Call roadside help | Check tyres before long trips
Lost in a new neighbourhood | Wrong turn in an unfamiliar area | E | Find the route:19, Ask a local:13 | Attention, Confidence | Use a paid map app or taxi | Asking is a skill, not a weakness
Taxi overcharge | A driver quotes a price that feels off | E | Haggle:15 | Street smarts, Confidence | Ask the fare up front next time | Agree the price before you ride
Heavy rain on the commute | Storm before something important | E | Dash:01, Plan shelter stops:19 | Energy, Gear | Wait it out and message ahead | A spare layer is cheap insurance
Last bus is gone | Stranded late at night | E | Plan the route:19, Call a friend:05 | Allies, Money | Share a cab with a friend | Know your options before you need them
Bike courier dash | A rush delivery weaves through traffic | O | Weave through:06 | Driving, Nerve, Gear | Take the slower safe route | Speed only counts if you arrive safely
Road rage | A driver confronts you on the road | T | De-escalate:05, Pull away:06 | Calm, Confidence | Drive on and avoid eye contact | You never have to win this one | G=Replace with a parking dispute
Fare inspector | You are caught without a ticket | E | Explain:05 | Confidence, Reputation | Pay the fine | Small honest mistakes are fixable
Loose dog on the path | A dog charges toward you | T | Stay calm and back away:01, Calm it down:26 | Calm, Fitness | Step behind a gate or car | Slow, calm movement beats sprinting
Feeling followed | Someone seems to follow you at night | T | Reach a busy place:11, Call someone:05 | Street smarts, Allies | Walk into a busy shop and call a friend | Trust your instincts and go where people are | C=Never graded as failure; the safe option always works; no violence is shown
Breakdown on the road | Car stops on a quiet road | C | Diagnose it:09, Call it in:05 | Mechanics, Gear | Call roadside help | Prepare a small car kit
Parking dispute | Someone blocks you in | S | Negotiate:05 | Confidence, Calm | Ask a neighbour or wait | Calm requests work better than demands
Help a stranger with directions | A lost visitor asks for help | O | Give clear directions:13 | Attention, Empathy | Point them to a map | Small kindness builds the community you live in
"""),
("JB","Work & Zero Jobs","Survival work and everyday workplaces. These scenes teach Business and Discipline and keep the player from ever being stuck.","""
*Dinner rush | Food job or stall shift | E | Cook and serve:08+03 | Cooking, Energy, Gear, Discipline | Ask a coworker to cover plating | Prep ahead and keep stations tidy
Delivery rush hour | Many orders at once | E | Plan the route:19, Dash:06 | Driving, Energy, Gear | Decline the last order | Batch nearby drops to save time
Wrong order, angry customer | A mix-up at the counter | S | Calm them:13, Fix it fast:08 | Calm, Cooking, Confidence | Offer a refund | Listen first, fix second
Unfair boss | You are blamed for something you did not do | M | Speak up:05, Document it:12 | Confidence, Reputation | Write it down and talk to HR | Facts stay calm when feelings run hot
Till does not balance | Cash is off at close | E | Find the error:11 | Attention, Business | Report it honestly | Count twice, report fast
Heavy lifting shift | A warehouse or moving job | E | Pace yourself:22, Lift smart:18 | Fitness, Energy | Ask for a trolley or a teammate | Technique beats strength
Night shift fatigue | Long hours with falling focus | E | Stay sharp:22, Power nap:26 | Energy, Discipline | Take your break | Rest is part of performance
Abusive caller | Call-centre customer lashes out | S | De-escalate:13 | Calm, Confidence | Escalate to a supervisor | You are not a punching bag; boundaries are skills
Night patrol | Security guard round | E | Spot the issue:11, Radio it in:05 | Attention, Calm | Call a supervisor | Report, do not chase
Event staff chaos | Doors open and the crowd arrives | E | Juggle the tasks:24, Triage the queue:08 | Energy, Discipline | Ask a lead for help | Prioritise out loud
Found something valuable at work | A cleaner finds an item | M | Hand it in or keep it:12 | Values | Hand it in and note it | Integrity is reputation that compounds
Credit stolen | A coworker presents your idea | S | Speak up:05, Show the record:21 | Confidence, Reputation | Raise it privately | Keep a record of your work
Shift swap request | A coworker asks you to cover | S | Decide:12 | Energy, Relationships | Offer a different day | Say yes only when you can mean it
Trial day | First day at a new job | O | Show your skills:03+08 | Skills, Confidence, Preparation | Ask questions early | Curiosity reads as competence
Tutoring a struggling student | A learner is stuck | O | Explain it:13, Quiz it:14 | Patience, Subject skill | Break it into smaller steps | Teaching is the fastest way to learn
Overtime offer | Extra shift for extra pay | E | Weigh it up:16 | Energy, Money | Decline politely | Money is not worth burnout
Wiring a small job | Handyman job with a fault | E | Trace the fault:09 | Handy, Gear | Call a licensed colleague | Safety first, pride second
Pay dispute | Wages are late or short | C | Make your case:05 | Confidence, Business | File a formal complaint | Keep records and use proper channels
"""),
("MN","Money & housing","Rent, bills, debt, windfalls and big purchases. Financial literacy is taught in plain language, never preached.","""
*Rent due, landlord at the door | Rent is unpaid | C | Negotiate:05 | Reputation, Relationships, Confidence | Pay part and agree a plan | Talk early and bring a plan
Unexpected bill | A repair or fee lands | C | Rebalance:16 | Money, Discipline | Use the emergency fund | Small buffers prevent big stress
Bank loan meeting | You ask for a loan | O | Make your case:05+16 | Business, Reputation | Start with a smaller loan | Know the numbers before you ask
Prize-call scam | A caller says you won money | T | Spot the tricks:11 | Street smarts | Hang up and block | Real prizes never ask for fees
Lucky windfall | Unexpected money arrives | O | Decide:12, Split it:16 | Discipline, Values | Save half first | Decide before the excitement fades
Debt collector call | An overdue account follows up | C | Negotiate a plan:05 | Confidence, Business | Ask for terms in writing | Calm facts beat avoidance | C=No threats or shame; mentor tone stays kind
Buying a car | A seller sets a price | O | Haggle:15, Check it over:11 | Business, Mechanics | Walk away | The best leverage is the willingness to leave
Flatmate misses rent | Shared bills strain | S | Talk it through:13 | Empathy, Confidence | Agree a short written plan | Ask clearly, listen fully
Eviction notice | You must move soon | C | Find a place:19, Negotiate time:05 | Money, Allies | Stay with family or a friend | A setback with a plan is still progress | C=Never a game over; housing ladder always has a free fallback
Insurance claim | You file a claim | E | File it right:04 | Attention, Discipline | Ask the insurer to review | Keep copies of everything
Savings goal reached | You hit a personal target | X | Celebrate and choose:12 | Discipline | Bank it and set a new goal | Progress that is visible feels real
Investment tip | A friend promises easy returns | M | Check the evidence:21 | Business, Attention | Invest only what you can afford to lose | If it sounds easy, check twice
Market crash | Prices fall fast | C | Rebalance:16 | Discipline, Business | Hold and wait | Plans beat panic
Flash sale temptation | A sale pressures you to buy now | E | Breathe and decide:10, Decide:12 | Discipline, Confidence | Sleep on it | Urgency is often marketing
Crowdfunding campaign | You launch a funding page | O | Build the pitch:20, Tell the story:05 | Marketing, Confidence | Start with friends and family | Clear stories beat loud ones
Pawn shop deal | You sell an item for cash | E | Haggle:15 | Business, Confidence | Keep the item | Know the item's value before you walk in
Viewing an apartment | A landlord shows a flat | O | Spot the problems:11, Negotiate:15 | Attention, Business | Ask for a second visit | Look for what the photos hide
Tax time | Forms are due | E | File correctly:04+16 | Business, Discipline | Ask a trusted friend or an accountant | Keep receipts as you go
"""),
("HL","Health & wellbeing","Body and mind. Mental health is treated respectfully and practically; no diagnosis, no shame. Outcomes here use 'how you showed up' language instead of pass/fail.","""
*Burnout warning | Burnout meter is high | C | Reset:26, Plan a rest stop:12 | Discipline, Happiness | Take the day off | Rest is a strategy, not a reward
*Hospital stay | Health reaches 0 | C | Recovery plan:12+16 | Money, Relationships | Accept care and rest | Health is the base of every other goal | C=Never game over; costs are capped and care is always available
Gym injury | You overdid it in training | C | Rehab routine:04 | Fitness, Discipline | See a physio and rest | Progress needs recovery
Food poisoning | A bad meal knocks you out | E | Recover well:26 | Health, Allies | Ask a friend to help | Rest, fluids, ask for help
Flu season | Everyone around you is sick | E | Prepare and decide:12 | Health, Discipline | Stay home when ill | Rest early, stop it spreading
Doctor visit | A check-up or a symptom | E | Explain clearly:05 | Confidence, Preparation | Bring notes | Clear notes get clear answers
Mental-health day | You feel overwhelmed | E | Reset:26, Reach out:12 | Happiness, Relationships | Call a trusted person | Asking for support is strength | C=Mentor line points to real-world support in settings; no diagnosing
Panic before the big thing | Heart racing before a performance | C | Breathe:10 | Confidence, Preparation | Step out and take a short pause | Slow breath, slow mind
Sleepless week | Stress keeps you awake | E | Wind down:26 | Discipline, Happiness | Pause screens and rest | Sleep is a performance skill
Sports injury recovery | Slow return to play | E | Rehab pace:22 | Discipline, Fitness | Do the plan, not the highlight | Patience protects the long game
Allergy flare | A reaction starts | E | Find the trigger:11 | Attention, Health | Move away and take medicine | Notice patterns early
Healthy cooking challenge | A friend dares you to cook well | O | Balance the plate:20 | Cooking, Health | Pick a familiar recipe | Variety, colour, simple prep
Morning run | A steady jog challenge | O | Keep your pace:22 | Fitness, Discipline | Walk-run mix | Consistency beats intensity
Therapy or counselling session | You choose to talk to someone | E | Open up:13 | Happiness, Confidence | Shorten the session | Support is a skill you can build | C=No scoring; reflect and grow only
Bad news at a check-up | A result needs follow-up | C | Ask good questions:13 | Calm, Relationships | Bring a friend | One step at a time | C=Reflective scene; no pass/fail
Someone collapses nearby | A stranger falls ill | C | Call and help:08 | Calm, First aid skill | Call emergency services first | Calling for help is the first act of help
Craving at the party | Temptation in a social setting | S | Hold your ground:10, Decide:12 | Discipline, Confidence | Leave early with a friend | You can say no without a speech | C=Substance themes stay abstract and never instructional
Heat wave | Hot days drain you | E | Pace your day:22 | Health, Energy | Rest in shade | Plan around the weather
Dentist visit | Anxiety about a routine visit | E | Reset:26 | Calm | Bring music | Small fears shrink when faced
"""),
("FM","Family","Family helps early and creates obligations later. Bereavement is a reflective scene with no mini-game and no grading.","""
Parent needs a loan | A parent asks for money | M | Weigh it up:16, Talk it through:13 | Money, Relationships | Offer smaller help and time | Support can take many forms
Graduation clashes with a gig | Two big dates collide | S | Plan it:19, Decide:12 | Relationships, Discipline | Attend and record the gig later | Some moments only happen once
Family dinner argument | Tension at the table | S | Keep the peace:13 | Empathy, Calm | Take a short walk | Seek to understand before you reply
Grandparent's recipe | An elder teaches you a family dish | O | Copy the steps:04 | Cooking, Patience | Write it down together | Traditions are shared skills
Parents worry about your dream | They question your path | S | Explain your plan:05, Listen first:13 | Confidence, Preparation | Invite them to a show | Show progress with evidence
Little sibling needs homework help | A child asks for help | O | Make it clear:14 | Patience, Subject skill | Look it up together | Teaching builds confidence both ways
Family emergency call | A relative needs you now | C | Get there fast:19, Decide:12 | Money, Allies | Send help while you arrange travel | Presence is a priority; plans can flex
Birthday forgotten | You missed a loved one's day | S | Apologise well:13 | Empathy, Relationships | Make a plan to celebrate | A real apology names the harm
Family business offer | A relative offers you a role | O | Negotiate:05 | Business, Relationships | Ask for a trial | Mix love and clear terms
Holiday gathering | The whole family comes together | S | Keep it flowing:24 | Cooking, Calm | Share tasks | Hosting is teamwork
Bereavement | A relative passes away | C | Reflect:12 | Relationships, Happiness | Take time and lean on others | Grief is love with nowhere to go | C=No mini-game, no grading; skip allowed; mentor offers quiet support
New baby arrives | Parenting begins | X | Survive the first night:24 | Energy, Relationships | Ask for help | Support teams make sleep possible
Toddler tantrum | A small child melts down | S | Calm them:13 | Patience, Calm | Take a breather | Name the feeling, then the plan
Teen conflict | An older child pushes back | S | Listen first:13, Set the boundary:05 | Empathy, Confidence | Take a pause | Boundaries and listening can coexist
Lost pet | A pet is missing | C | Search the area:11, Post and ask:19 | Attention, Allies | Ask neighbours | Systematic search beats panic
"""),
("FR","Friends & community","Loyalty, fun and growth with friends and neighbours. These scenes keep life from being all work.","""
Friend's band needs a drummer | A pal asks you to fill in | O | Keep the beat:02 | Rhythm, Confidence | Offer one song only | Say yes to small stretches
Friend in need late at night | A friend calls upset | S | Listen well:13 | Empathy, Energy | Offer to meet tomorrow | Presence beats solutions
Friend borrows money | A pal asks to borrow | M | Decide:12, Set terms:05 | Money, Relationships | Offer a smaller gift | Clear terms protect both
Old friend reunion | You meet someone from your past | S | Reconnect:13 | Empathy, Confidence | Keep it short | Things change; so can you
Surprise party planning | You plan a party for a friend | O | Run it:24 | Planning, Allies | Keep it small | A shared plan makes it fun
Group chat drama | Misreading tone causes a fight | S | Calm it:13 | Empathy, Confidence | Call instead of typing | Voices carry more than text
Peer pressure on a big night | Friends push you to go out before an important day | S | Say no kindly:05, Decide:12 | Discipline, Confidence | Join for one hour | Good friends respect your goals
Neighbourhood clean-up | A community day | O | Tackle tasks:08 | Energy, Allies | Bring snacks | Helping makes you known and liked
Community talent night | A local stage | O | Perform:02+10 | Performance, Confidence | Bring a friend | First stages build later ones
Introduce two friends | You connect two people | O | Match them:12 | Networking, Empathy | Invite both to a casual meal | Being a connector pays back
Friend moves away | A close friend leaves | S | Say goodbye well:13 | Empathy | Plan a call date | Distance changes things, not love
"""),
("RM","Romance","Healthy relationship modelling: boundaries, consent and communication. No coercive mechanics; break-ups are handled with care.","""
*Meet someone | A spark at a place you love | S | Start a chat:13 | Confidence, Empathy | Say hi and leave a number | Interest shows in listening
First date plan | You choose where to go | O | Plan it:19, Choose:12 | Money, Empathy | Pick somewhere comfortable | Plan for them, not to impress
First date conversation | You sit down together | S | Find common ground:05 | Confidence, Empathy | Ask open questions | Curiosity is charming
Date night on a budget | Money is tight | E | Be creative:16 | Money, Empathy | Cook at home | Thoughtful beats expensive
Cooking for a date | You cook dinner | O | Time it:03+08 | Cooking, Calm | Choose a simple menu | Calm hosts make guests relax
Meeting the parents | An important introduction | S | Charm and be honest:05 | Confidence, Empathy | Bring a small gift | Be yourself, prepared
Jealous moment | A misunderstanding stirs jealousy | S | Talk it out:13 | Empathy, Calm | Take a pause first | Name feelings without blame
Argument and make-up | A real disagreement | S | Repair it:13 | Empathy, Confidence | Take a break and come back | Repair beats being right
Anniversary | A milestone to mark | O | Plan a surprise:19 | Planning, Money | A simple heartfelt gesture | Effort shows care
Long-distance strain | Time apart wears on you | S | Stay close:13 | Discipline, Empathy | Schedule regular calls | Consistency builds trust
Asking someone out | You gather courage | S | Breathe:10, Ask:05 | Confidence, Calm | Start as a friend | Courage is acting while nervous
Moving in together | A shared home | X | Merge the homes:18, Share the budget:16 | Relationships, Money | Try a trial month | Discuss money and space early
Partner's dream vs yours | Two goals compete | M | Find a plan:05 | Empathy, Business | Alternate priorities | Support is a two-way road
Break-up | A relationship ends | C | Reflect:12, Talk it out:13 | Relationships, Happiness | Lean on friends and family | Endings can be kind | C=No scoring; mentor and friends appear; no rival-blame framing
Proposal moment | You choose to commit | X | Choose:12 | Relationships | Take your time | Commitment is a choice made daily
Wedding planning | A big shared event | X | Plan the day:16+24 | Planning, Money | Keep it small | Keep the point: the marriage
"""),
("RV","Rivals & mentors","People who push you or guide you. Rivals can become allies; mentors deliver honest, evidence-based encouragement.","""
Rival steals your idea | Someone copies your work | S | Show the proof:21, Confront calmly:05 | Reputation, Confidence | Speak with the mentor first | Keep drafts and dates
Rival's public challenge | A rival calls you out | S | Answer calmly:05 | Confidence, Preparation | Decline kindly | You choose when to compete
Rival needs help | A rival is in trouble | M | Decide:12 | Values, Reputation | Offer a small kindness | Character shows when no one is watching
Mentor's honest critique | A mentor gives blunt feedback | S | Hear it out:13 | Confidence, Humility | Ask for examples | Good feedback is a gift
Mentor masterclass | A mentor teaches you something rare | O | Absorb it:04+14 | Preparation, Skill | Take notes | Learning compounds when you teach it back
Mentor's test | A mentor sets a skill check | O | Skill check:14 | Skill, Confidence | Ask to try again later | Failing a test shows what to practise
Mentor introduces you | A mentor opens a door | O | Make an impression:05 | Preparation, Networking | Thank them in writing | Credibility transfers; honour it
Rival's sabotage | Something goes wrong and looks planned | T | Trace it:21, Fix it:09 | Attention, Tech | Report it calmly | Evidence first, accusation later
Reconcile with a rival | Rivalry cools | S | Find common ground:13 | Empathy, Confidence | Share credit publicly | Rivals can become allies
Mentee asks for help | A newcomer looks up to you | O | Teach clearly:13, Quiz them:14 | Patience, Skill | Point them to resources | Teaching reflects your growth
"""),
("CR","Career (any path)","Scenes any career can use: interviews, pitches, reviews, deadlines, networking. Career packs reuse these and add their own.","""
*Interview | A job or pivot interview | O | Answer well:05 | Skills, Confidence, Preparation | Reschedule if sick | Prepare three stories
Offer negotiation | A job offer arrives | O | Negotiate terms:05+15 | Business, Confidence | Ask for time | Everything is negotiable, politely
Elevator pitch | A chance meeting with a decision maker | O | Pitch:10+05 | Confidence, Preparation | Ask for a card | Lead with the value
Performance review | Your boss reviews your work | S | Respond:13, Present proof:05 | Reputation, Confidence | Ask for a follow-up | Keep a win log
Promotion chance | A higher role opens | O | Make your case:05+14 | Skills, Reputation | Apply next cycle | Ask for feedback either way
Layoff or contract ends | A role disappears | C | Regroup:12+16 | Money, Allies | Use savings and apply widely | A setback is a pivot point | C=Mentor focuses on what carries over; never game over
Networking event | A room full of strangers | O | Work the room:05, Spot the right person:11 | Confidence, Networking | Meet one person only | Ask good questions
Deadline crunch | Many tasks and little time | E | Juggle:24, Triage:08 | Discipline, Energy | Ask for an extension early | Say so early; options narrow later
Team presentation | You present to colleagues | E | Deliver it:10+05 | Confidence, Preparation | Present a shorter version | Practice out loud
Cold outreach | You message a stranger for help | O | Write it well:20 | Networking, Confidence | Send fewer, better notes | Short, specific, warm
Skill assessment | A test of your craft | E | Test:14 | Skill, Preparation | Reschedule | Practice reveals gaps
Client wants a refund | A customer is unhappy | S | Listen and fix:13, Negotiate:05 | Calm, Business | Offer a partial credit | Fix the problem, keep the relationship
Team conflict | Two colleagues clash | S | Mediate:13 | Empathy, Confidence | Ask a manager to help | Focus on the work, not the person
Industry conference | A busy event | O | Plan the day:19, Meet people:05 | Networking, Energy | Pick three sessions | Quality over quantity
Gatekeeper says no | A door closes | S | Reframe it:13, Try another door:12 | Confidence, Networking | Ask for feedback | No is information, not identity
*Imposter moment | You doubt you belong | S | Reset:26, Review the Proof Wall:12 | Confidence, Proof Wall | Talk to your mentor | Facts beat feelings; look at what you did
Award nomination | Recognition is near | X | Accept with grace:10 | Confidence | Thank people first | Gratitude travels
Fresh Start interview | A pivot into a new field | O | Show what carries over:05 | Transferable skills, Confidence | Ask for a taster project | Highlight what carries over
Side project goes public | A hobby gets attention | O | Launch it:20 | Skill, Marketing | Share with friends first | Ship small, learn fast
"""),
("PF","Performance & creative","Stage, studio and studio-like creative work. The Musician pack (first career) is drawn largely from here.","""
*Stage fright | Before a big show | C | Breathe then play:10+02 | Confidence, Rehearsal, Performance | Step aside for a minute | Rehearse and ritual calm nerves
*Open mic night | First live performance | O | Perform:02 | Performance, Songs, Rehearsal | Play one song only | Feedback is data, not a verdict
*Scout in the crowd | Someone from the industry is watching | O | Play your best:02 | Performance, Songs quality, Rehearsal | Play your most familiar song | Luck favours the prepared
*Power cut mid-gig | The sound dies on stage | C | Fix the board:09, Go acoustic:02 | Tech, Gear, Calm | Improvise a short acoustic set | Stay calm and keep the audience with you
Rain ruins the busking session | Weather turns | E | Move under shelter:19, Play through it:02 | Gear, Discipline | Pack up and try tomorrow | Always have a plan B spot
Move-on order | A police officer or manager asks you to leave | E | Explain politely:05 | Confidence, Reputation | Move and return later | Know the local rules
Equipment fails mid-song | An amp or string breaks | E | Swap and tune:25, Quick fix:09 | Tech, Gear | Switch to a vocal-only bit | Carry spares
Songwriting block | Ideas dry up | E | Mix ideas:20 | Songwriting, Calm | Take a walk | Constraints help creativity
Co-write session | You write with another artist | S | Blend ideas:13+20 | Songwriting, Empathy | Co-write one verse | Listening makes better songs
Studio time ticking | Paid hours are running out | E | Record the take:03+25 | Performance, Production, Money | Book another day | Rehearse before you pay
Mixing the demo | Balance the tracks | E | Tune it:25 | Production, Gear | Ask for a friend's ears | Take breaks to keep your ears fresh
Shady producer deal | A producer offers unclear terms | M | Read the clauses:11, Negotiate:05 | Business, Reputation | Ask for a lawyer | Read everything, ask questions
Fan meet-and-greet | A fan shares a story | S | Listen:13 | Empathy, Confidence | Keep it short and warm | Your work matters to people
Soundcheck crisis | Monitors are wrong before doors | E | Fix and tune:09+25 | Tech, Calm | Ask the venue tech | Check sound early
Dance routine blackout | You forget a step mid-routine | E | Recall:04, Improvise:12 | Memory, Calm | Smile and recover | Recovery is part of performance
Audition tape | A recorded audition | O | Record it:02+13 | Performance, Preparation | Record another take | Natural beats perfect
Heckler | A crowd member disrupts your set | S | Reply with humour:05 | Confidence, Wit | Ignore and continue | Stay in command of the room
Joke bombs | A bit gets silence | S | Recover:26, Pivot:12 | Confidence, Calm | Move on to the next bit | Failing live is how you learn timing
Commission negotiation | A client wants a custom piece | O | Agree the scope:05+15 | Business, Confidence | Quote a deposit | Define the scope
Gallery opening | Your first public show | X | Meet guests:05+13 | Confidence, Preparation | Bring a friend | Talk about the work, not just the price
Photo shoot light shift | Light changes in the middle of a shoot | E | Adjust:25 | Photography, Calm | Reschedule | Learn to read light
Costume tear | A wardrobe issue before the show | E | Stitch it:17 | Handy, Calm | Ask for a spare | Pin it and carry on
Festival slot | A big stage appears | X | Perform:02, Manage the set:24 | Performance, Stamina | Play a shorter set | Pacing is a skill
"""),
("BZ","Business & enterprise","Stalls, shops, restaurants and companies. These scenes teach cash flow and people skills.","""
Stall opening day | First day of your stall | O | Set up:18, Serve:08 | Business, Energy | Open for half a day | Small starts teach big lessons
Supplier raises prices | Costs go up | E | Negotiate:15 | Business, Reputation | Find an alternative supplier | Relationships are leverage
Staff member quits | A team member resigns | S | Talk it through:13 | Empathy, Business | Offer a trial schedule change | Exit talks teach culture
Choosing your first hire | You pick between candidates | O | Weigh the evidence:21 | Business, Attention | Start with a trial | Hire for attitude and skill
Customer review blast | A viral review appears | S | Reply with care:05, Learn from it:13 | Reputation, Calm | Thank and fix | Respond with calm and facts
Cash-flow gap | Money is out before money is in | C | Rebalance:16 | Business, Discipline | Delay a payment by agreement | Cash is oxygen
Investor pitch | You pitch a funder | X | Present:10+05 | Business, Confidence, Preparation | Request a smaller amount | Know your numbers
Health inspection | An inspector visits | E | Spot the issues:11, Rush the fixes:08 | Attention, Discipline | Close for a short clean | Clean habits are cheap
Equipment breakdown | A key machine fails | C | Repair it:09 | Mechanics, Gear | Call a repairer | Maintain before it fails
Order surge | A viral boost doubles demand | O | Keep up:24 | Business, Energy | Close orders early | Scale carefully
Competitor opens next door | A rival opens nearby | S | Read the market:21, Differentiate:12 | Business, Confidence | Hold your prices and improve service | Competition clarifies your edge
Expansion decision | A second site is offered | O | Plan and fund:16+19 | Business, Money | Test with a pop-up | Grow when stable, not when excited
Stock count mismatch | Inventory is off | E | Find the leak:11 | Attention, Discipline | Count again | Small leaks sink ships
Setting your price | You set a product price | E | Find the sweet spot:15 | Business, Marketing | Test two prices | Price tells a story
Franchise or licence deal | A bigger partner approaches | O | Negotiate:05 | Business, Reputation | Ask a lawyer | Brand is an asset
Delivery delays | Suppliers are late | E | Re-plan:19 | Business, Calm | Offer a substitute | Communicate early
Legal threat | A dispute turns formal | C | Respond calmly:05, Gather evidence:21 | Business, Calm | Hire a lawyer | Stay calm and keep records
Rush season hiring | Seasonal demand | O | Hire well:08 | Business, Energy | Use fewer hours | Plan the peak early
"""),
("SP","Sports & competition","Training, fixtures and big matches across many sports. Injury and age-curve scenes are included.","""
*Match day | A key fixture | O | Take your chance:23, Support the play:24 | Technique, Stamina, Confidence | Play a simpler role | Trust training and teammates
Penalty or decisive shot | A pressure moment | O | Aim:23+10 | Technique, Confidence | Pass to a teammate | Routine calms nerves
Training camp | Intense training block | E | Pace the week:22 | Fitness, Discipline | Take a recovery day | Plan intensity, then recover
Injury comeback | Return to play after injury | E | Rehab steps:04, Pace it:22 | Health, Discipline | Follow the physio plan | Patience protects careers
Academy trial | Selectors watch you | O | Show your best:22+23 | Technique, Confidence | Ask for another trial | Show consistency
Transfer or team offer | A new club makes an offer | O | Negotiate:05 | Business, Confidence | Ask for a trial period | Compare the full package
Sponsor meeting | A brand wants you | O | Pitch yourself:05 | Reputation, Confidence | Start with a small deal | Fit matters more than money
Final lap | The last seconds of a race | O | Sprint:22+06 | Fitness, Nerve | Hold a steady pace | Save a bit for the end
Sparring session | Controlled practice with a partner | E | Spar:07 | Technique, Stamina | Light drills | Practice is where mistakes are cheap | G=Swap for pad work or a rhythm drill
Playoff pressure | A big crowd and a close score | O | Steady up:10, Make the play:23 | Confidence, Nerve | Ask for a timeout | Breathe, trust, play
Banned shortcut offered | Someone offers a prohibited edge | M | Decide:12 | Values, Reputation | Refuse and report | Shortcuts steal future you
Referee's bad call | A call goes against you | S | Keep your head:13 | Calm, Confidence | Take a breath and play on | Control what you can
Marathon wall | Late race fatigue | E | Manage your pace:22 | Fitness, Discipline | Slow down and finish | Walk-run is still running
Ranked clutch | Last round in an esports match | O | Clutch it:24, Read the plays:04 | Skill, Confidence | Play it safe | Review games, not just win
Scrim review | Team reviews footage | E | Spot the patterns:21 | Attention, Discipline | Keep notes | Reviews make wins repeatable
Team captain vote | Teammates pick a leader | S | Speak well:05 | Reputation, Confidence | Back someone else | Leading is serving
Retirement decision | An athlete weighs a final season | X | Choose:12 | Health, Relationships | Take a transition role | Careers end; you continue
"""),
("ST","Study & professional","Exams, clinics, courts, labs, cockpits and workshops: the scenes of licensed and knowledge careers.","""
*Exam day | A big test | E | Answer fast and right:14 | Study, Confidence, Preparation | Ask for a retake | Revise in short, steady sessions
Cramming night | Little time before an exam | E | Focus sprint:04+14 | Energy, Discipline | Sleep and review in the morning | Sleep helps memory
Group project clash | Team members disagree | S | Mediate:13, Split the work:24 | Empathy, Discipline | Set roles in writing | Clarity prevents conflict
Lab experiment goes wrong | A result is odd | E | Isolate the cause:21, Steady hands:17 | Science skill, Attention | Repeat it carefully | Errors are clues
Thesis or project defence | You defend your work | X | Present and answer:05+14 | Preparation, Confidence | Ask to clarify | Prepare for the toughest question
Scholarship interview | A panel asks about your goals | O | Tell your story:05 | Confidence, Preparation | Bring a mentor's letter | Be specific about your why
Pop quiz | An unexpected test | E | Answer fast:14 | Study, Calm | Show your working | Revisit weak topics
Residency night shift | A long hospital shift | C | Triage:08+22 | Medical skill, Energy | Call a senior | Ask for help early
Case puzzle | A patient or client case is unclear | O | Piece the clues:21 | Attention, Study | Consult a mentor | Look for what does not fit
Surgery simulation | A steady-hands training scenario | E | Trace the path:17 | Steady skill, Calm | Pause and reset | Slow is smooth, smooth is fast
Cross-examination | You question a witness | O | Press the point:05+21 | Law skill, Confidence | Ask for a recess | Ask simple, specific questions
Case file overload | Mountains of documents | E | Sort what matters:21, Triage:08 | Discipline, Attention | Delegate parts | Start with the key facts
Flight check | A pre-flight routine | E | Run the checklist:04+14 | Discipline, Attention | Call the tower | Checklists save lives
Simulator emergency | Training for a crisis | C | Handle it:24, Fix the fault:09 | Calm, Technical skill | Follow the checklist | Practise failures in safe places
Bug before launch | Code breaks at the last minute | C | Trace the bug:09, Find the cause:21 | Tech, Calm | Roll back | Small commits, quick tests
Site inspection | A building site check | E | Spot the hazards:11 | Attention, Study | Stop work | Safety stops work, not the other way around
Safety shortcut spotted | A colleague cuts a corner | M | Decide:12 | Values, Reputation | Report it | Standards protect everyone
Teaching a class | You lead a lesson | O | Keep them engaged:13, Juggle:24 | Patience, Preparation | Use a simpler plan | Questions are the lesson
Grant application | You write a funding bid | O | Build the proposal:20+16 | Science skill, Business | Apply for a smaller grant | Clear aims beat length
Discovery moment | A pattern becomes clear | X | Connect the dots:21 | Study, Attention | Share it with a mentor | Curiosity pays in surprising ways
"""),
("PS","Public service & campaigns","Politics, activism, emergency services and duty careers. Tone is respectful; no partisan content is baked into events.","""
Campaign rally | You speak to a crowd | O | Rally them:10+05 | Confidence, Preparation | Keep it short | Speak to one person at a time
Town hall heckler | A tough question from the floor | S | Answer calmly:05, Read the crowd:13 | Calm, Confidence | Ask to follow up | Calm builds trust
Door-knocking | You meet voters or neighbours | S | Listen:13 | Empathy, Confidence | Leave a note | Listening is the campaign
Budget vote | A trade-off with limited funds | M | Allocate:16 | Business, Values | Delay and consult | Every budget is a value statement
Scandal leak | A story breaks about you or a colleague | C | Respond:05, Gather facts:21 | Reputation, Calm | Pause and prepare | Truth and timing matter
Coalition talks | You negotiate with others | O | Haggle:15, Find common ground:13 | Negotiation, Empathy | Walk away | Understand interests, not just positions
March safety | A big demonstration needs coordination | O | Keep it orderly:08 | Planning, Calm | Reduce the scale | Safety enables voices
Charity fundraiser | A giving event | O | Run the night:24, Count:16 | Planning, Empathy | Keep it small | Impact beats size
Flood response | A disaster hits | C | Route help:19, Triage:08 | Planning, Calm | Follow the plan | Prepare first, respond second
Fire call | A fire crew is dispatched | C | Respond:08+22 | Fitness, Teamwork | Call for backup | Safety first, then speed | G=Keep it to rescue logistics and training
Paramedic call | An ambulance response | C | Assess and act:08, Steady hands:17 | Medical skill, Calm | Call for support | Calm hands save time
Patrol: suspicious activity | You notice something odd | E | Spot it:11, Report it:05 | Attention, Calm | Radio for help | Observe, report, do not chase
Witness interview | You speak with a witness | O | Ask well:13+21 | Empathy, Attention | Ask again later | Good questions come from listening
Diplomatic dinner | A formal event | S | Mind the manners:05+13 | Etiquette, Calm | Keep it light | Respect opens doors
Drill | Military or emergency training | E | Run the course:22 | Fitness, Discipline | Rest and repeat | Repetition builds trust
"""),
("ON","Online & fame","Creators, public figures and anyone with an audience. Healthy-boundaries scenes are as common as growth scenes.","""
*A clip takes off | A short video goes viral | O | Ride the wave:24, Stay low:12 | Marketing, Energy | Reply to the top comments | Plan the follow-up before the wave ends
Online backlash | Criticism spreads | C | Reply well:05, Pause and reflect:26 | Calm, Reputation | Step away for a day | You do not owe the internet an instant reply
Troll comment | A cruel remark appears | S | Handle it:13, Decide:12 | Confidence, Calm | Mute or block | Protect your energy
Sponsorship offer | A brand wants to pay you | O | Haggle:15 | Business, Reputation | Say no to a poor fit | Align with your values
Livestream glitch | Your stream breaks | E | Fix it fast:09 | Tech, Calm | Switch to a backup | Backups are friends
Algorithm change | Reach drops suddenly | E | Read the signals:21 | Marketing, Discipline | Diversify channels | Own your audience
Collab request | A creator asks to team up | O | Agree the plan:05 | Networking, Business | Try one small collab | Match values and goals
Content burnout | Making things feels heavy | C | Reset:26 | Discipline, Happiness | Take a planned break | Rest keeps work good
False rumour | A rumour spreads | C | Trace the source:21, Respond:05 | Reputation, Calm | State the facts once | Do not feed the fire
Fan over-attachment | A fan crosses a boundary | C | Set a boundary:05 | Confidence, Calm | Ask a manager to respond | You can be kind and clear | C=Boundary-setting scene; never frightening; safe option always works
Paparazzi | Cameras in your face | S | Slip past:01, Calm statement:05 | Calm, Reputation | Duck into a cafe | You decide what to share
Autograph line | A long queue of fans | O | Move the line:08 | Energy, Empathy | Shorten the session | Care is a rhythm
Fame vs privacy | You weigh sharing something personal | M | Decide:12 | Values, Confidence | Share less | Private lives are allowed
Podcast interview | A guest slot | O | Tell your story:05 | Confidence, Preparation | Send notes in advance | Stories connect
Awards night | You stand on a big stage | X | Accept and speak:10+05 | Confidence | Keep it short | Thank people first
*Fan message that matters | A fan writes something personal | O | Read and reply:13 | Empathy | Save it to the Proof Wall | Your work reaches real people
"""),
("HU","Side hustles & contests","Racing, fighting, markets, battles and contests. Hustles are always optional, with named risk meters and legal alternatives.","""
*Street race | A wagered race | T | Race:06 | Driving, Car stats, Nerve | Skip the wager and run a track day | Heat and crashes cost more than prizes | G=Swap for a licensed track day with a timed lap
Drift contest | A skill competition | O | Slide the corners:03+06 | Driving, Car stats | Run a practice session | Smooth beats fast
Pink-slip boss race | High-stakes boss race | T | Final race:06 | Driving, Car stats, Nerve | Decline and race for cash | Only risk what you can afford to lose | G=Swap for a time trial with a trophy
Police heat | A patrol notices you after a race | T | Slip away:01, Pull over:05 | Calm, Driving | Pull over and accept the fine | Consequences are real and fair | G=Swap for a parking-lot cone drill
Car tuning | Your engine setup | O | Dial it in:25+03 | Mechanics, Gear | Ask the garage | Balance power and grip
Garage deal | A mechanic offers a part | S | Haggle:15 | Business, Mechanics | Walk away | Know the market price
*Fight round | A sparring or ring bout | T | Fight:07 | Technique, Stamina, Fight IQ, Gear | Throw in the towel and rest | Defence wins fights | G=Swap for a pad-work rhythm drill or a mixed-martial-arts form
Corner advice | Your coach speaks between rounds | S | Listen and adapt:13 | Trust, Technique | Ask for water and a plan | Listen, adjust, return
Rap battle | You face a verbal opponent | T | Flow:02+05 | Wit, Confidence, Rehearsal | Pass and judge | Mix rhythm and ideas | G=Swap for a friendly cypher
Dance battle | You face a dance opponent | O | Match the beat:02 | Performance, Confidence | Perform a short set | Style plus timing
Talent show | You enter a local show | O | Perform:02+10 | Performance, Confidence | Perform a shorter act | First stages are practice
Cook-off | A cooking contest | O | Cook:03+08 | Cooking, Calm | Make a simpler dish | Mise en place saves minutes
Chess match | A strategic game | O | Plan and play:04+21 | Strategy, Calm | Offer a draw | Calm and patterns beat panic
Pitch competition | A business contest | O | Present:10+05 | Business, Confidence | Present a shorter pitch | Clear story, clear ask
Hackathon | A coding contest | O | Build fast:14+09 | Tech, Teamwork | Scope down | Finish a small thing
Sneaker auction flip | A resale auction | O | Haggle:15 | Business, Attention | Skip it | Price before passion
Thrift store find | A hidden gem in a second-hand shop | O | Spot it:11 | Attention, Business | Buy it later | Look closely
Online store surge | Orders spike | O | Pack and ship:24 | Business, Energy | Pause new orders | Ship what you promised
Low-stakes game night | A card or strategy game among friends | S | Read the tells:21 | Attention, Calm | Skip or leave early | Gated, off by default, no real money, capped | C=Gambling-style mechanics gated, capped and optional (D-011)
Car-boot sale | A weekend sale | E | Haggle:15, Spot bargains:11 | Business, Attention | Set a budget | Plan the budget
Fishing tournament | A relaxing contest | O | Cast and wait:10+03 | Patience, Gear | Fish for fun | Calm beats rush
"""),
("WD","World, weather & seasons","The shared world: seasons, weather, economy and citywide events shift opportunities for everyone.","""
Festival season | A city celebration | O | Handle the crowds:24 | Performance, Energy | Join as an attendee | Big stages are made of small steps
Rainy season | Weeks of rain | E | Plan around it:19 | Planning, Gear | Indoor options | Seasons shape plans
Power outage in the city | The grid goes down | C | Keep things running:09, Decide:12 | Tech, Calm | Wait with neighbours | Community is infrastructure
Flood warning | Water levels rise | C | Plan the route:19 | Planning, Allies | Move to higher ground | Prepare early
Recession announced | Economy tightens | C | Rebalance:16 | Business, Discipline | Cut costs and save | Resilience beats speed
Tech boom | New opportunities appear | O | Read the signals:21, Decide:12 | Business, Attention | Try a small bet | Learn before you leap
Exam season | Students are stressed | E | Focus:04 | Discipline, Energy | Stay calm | Routine reduces stress
Holiday rush | Busy shops and gigs | O | Rush:08 | Energy, Business | Work fewer hours | Seasons repeat
New Year resolutions | A fresh start | O | Set goals:16+12 | Discipline, Confidence | Choose one habit | Small changes stick
Local election day | Your area votes | S | Decide:12 | Values | Skip | Participation is a choice | C=Fictional town and fictional parties; no real-world politics
Neighbourhood fire | A building burns nearby | C | Help safely:08, Call for help:12 | Calm, Allies | Call emergency services | Call for help first | G=Show it as a smoke alarm scare
Cultural festival | A local celebration | O | Join the rhythm:02, Learn the dance:04 | Performance, Curiosity | Watch and enjoy | Curiosity makes friends
Big storm | A storm threatens the stall | C | Secure it:18+19 | Planning, Fitness | Close for the day | Prepare for the worst
Transport strike | Transport stops | E | Re-route:19 | Planning, Money | Work from home | Plan alternatives
Outbreak in the city | A health scare spreads | C | Plan and protect:19, Decide:12 | Calm, Health | Stay home and check in | Calm, facts, community | C=Fictional illness; no real pathogen details
"""),
("TR","Travel & adventure","Trips give perks, cultures and stories. Adventure scenes reward preparation and curiosity.","""
Missed flight | You arrive too late | C | Rebook:05, Run to the gate:01 | Energy, Money | Take the next flight | Arrive early for big trips
Passport problem | Documents are missing | C | Check the list:04, Ask for help:05 | Discipline, Calm | Visit the consulate | Keep copies
Lost luggage | Your bag has not arrived | E | Trace it:11, Claim it:05 | Calm, Patience | Buy essentials | Label your bags
Visa interview | You answer border questions | E | Answer honestly:05 | Preparation, Calm | Bring documents | Be clear and brief
Tricky hiking trail | The path gets hard | O | Pace and plan:22+19 | Fitness, Gear | Turn back | Know when to turn back
Treasure hunt | A clue-based adventure | O | Follow the clues:11+19 | Attention, Curiosity | Ask a local | Slow down and notice
Language barrier | You cannot understand the signs | E | Read the room:13, Learn the phrase:04 | Curiosity, Calm | Use a translator | Gestures and patience help
Roadside breakdown abroad | Trouble in a new country | C | Diagnose it:09, Call for help:05 | Mechanics, Calm | Call the rental company | Know the emergency number
Local festival invite | You are invited to join | O | Join in:02 | Curiosity, Confidence | Watch first | Say yes to small adventures
Culture shock | Everything feels different | S | Adapt:13 | Empathy, Curiosity | Take a quiet break | Differences teach
Hostel mix-up | Your booking vanishes | E | Sort it out:05 | Confidence, Calm | Find another place | Screenshots are proof
Mountain summit push | A tough climb | O | Pace the climb:22+17 | Fitness, Gear | Turn back safely | The summit is optional, return is not
"""),
("MR","Moral & community","Values scenes: the choice itself is the play. They shape reputation, relationships and flags without a right or wrong badge.","""
*Found a wallet | Wallet on the pavement | M | Choose:12 | Values (flags) | Hand it to a shop or police | Integrity is a muscle
Witnessing a mistake | You see a colleague err | M | Choose:12 | Values, Reputation | Tell them privately | Kind honesty helps teams
Cheat offered on an exam | A classmate slides you answers | M | Choose:12 | Values, Study | Refuse and study | Honest results are yours
Friend asks you to lie | A friend wants cover | M | Choose:12, Talk it through:05 | Values, Relationships | Offer another help | Support does not mean deceit
Volunteer day | A community project | O | Tackle tasks:08 | Energy, Empathy | Bring a friend | Time given returns in meaning
Charity run | A fundraising race | O | Pace it:22 | Fitness, Empathy | Walk the route | Showing up counts
Community garden plot | You help grow a garden | O | Tend it:03 | Patience, Empathy | Water once a week | Slow work feeds everyone
Mentoring youth | A teen wants guidance | O | Guide them:13, Quiz them:14 | Patience, Skill | Share a book | Guidance beats lectures
Whistleblowing dilemma | You discover wrongdoing | M | Gather evidence:21, Decide:12 | Values, Reputation | Report to the right channel | Evidence, then action | C=Fictional institutions; supportive framing; no vigilante options
Fair pay stand | You push for fairness | M | Make your case:05 | Confidence, Values | Join others | Fairness works best together
Unfair rule | A rule seems unjust | M | Decide:12 | Values, Confidence | Ask why | Ask before you judge
Extra change returned | You receive too much change | M | Choose:12 | Values | Return it | Small honesty adds up
Coaching a youth team | You coach kids | O | Keep it running:24 | Patience, Sports skill | Keep it fun | Fun is the best coaching
Stranger shows kindness | A small gift or help | S | Pay it forward:12 | Empathy | Say thank you | Kindness spreads
"""),
("LG","Life stages & legacy","Milestones from coming of age to legacy and generation hand-offs. Most are celebrations or reflections, never punishments.","""
Coming of age | You become an adult | X | Choose:12 | Values | Take a quiet moment | Adulthood is a series of choices
First apartment | Your own place | X | Budget it:16, Furnish it:18 | Money, Discipline | Keep it simple | Start small, grow stable
First paycheck | Your first real pay | X | Split it:16 | Discipline, Money | Save a slice | Pay yourself first
Tier gate celebration | You pass a tier gate | X | Choose a reward:12 | Confidence | Share the win with someone | Celebrate evidence
Graduation | You finish a programme | X | Give a speech:10 | Confidence, Preparation | Say thank you | Gratitude is memorable
Wedding day | Your big day | X | Run the day:24 | Planning, Relationships | Keep it small | The day is for the people
Midlife review | You reflect on your path | X | Reflect:26, Rebalance:16 | Happiness, Relationships | Take a week to plan | Change is possible at any age
Career pivot crisis | You question your path | C | Decide:12, Explain it:05 | Confidence, Money | Talk to a mentor | Pivots are strength
Retirement speech | You step back | X | Speak:10+13 | Confidence, Relationships | Keep it brief | Say thanks and look ahead
Mentoring a successor | You train your replacement | X | Guide:13, Quiz:14 | Patience, Skill | Share notes | Legacy is what others carry on
Handing over the legacy | You decide what to pass on | X | Choose:12 | Values, Money | Include time as well as money | Give what you wish you had
Generation switch | A new character begins | X | Choose:12 | Legacy | Review the Proof Wall | Start where the last one grew
Reunion: Then vs Now | You review your journey | X | Reflect:12 | Proof Wall | Share a story | Look how far you have come
Hall-of-fame ceremony | You are honoured | X | Speak:10 | Confidence | Share credit | Honour the people who helped
"""),
]
