# Worth It? quip library

Each `###` heading is a spot in the app. Put jokes under it, one per `- ` bullet.
A `####` heading starts a new subject. Jokes straight under it can always show.
A `##### when days > 3 and total_runs > 20` heading hides its jokes until that is true.
Each line shows once before any line repeats.

Stats for fill-ins like {days} and for conditions: days, runs, hours (latest day),
total_runs, total_hours, per_run, per_day, per_hour, days_left, days_since, streak,
ahead, behind, pass_price, ticket_price. Conditions can also use passes (0 for day-ticket
buyers). Fill-ins can also use {mountain}, {weekday} and {thing}.

## The mountain and skier

### Anticipation

#### Preseason delusions
- You bought the pass in August because August you has never met February ice or a 5:15 AM alarm.
- Every October you swear you will ski thirty days. Every April you know three of the lift operators by posture.
- Entering your pass price here turns a reckless hobby into a compliance filing.
- Your boots are still packed in the garage next to a tennis racket from a phase nobody survived.
- You are about to attach spreadsheet guilt to sliding down a hill on fiberglass planks.
- Type the real number you paid, not the number you told your group chat after tax and parking.

##### when pass_price >= 900
- You dropped {pass_price} on plastic access to cold weather. Enter it slowly like a witness statement.
- {pass_price} buys a lot of courage in September and zero visibility in January.

##### when passes >= 2
- You brought multiple passes to a single-body sport. Optimism looks expensive from here.

#### Gear and closet archaeology
- There is a squished granola bar from 2022 inside that jacket lining and it will outlive us all.
- You own $900 of breathable Gore-Tex specifically engineered to seal in the scent of crushed Saltines.
- One sock is missing its partner, and the surviving sock has already accepted tenure.
- Your helmet foam has compressed slightly from three low-speed falls and forty-two low-clearance hatchback doors.
- Someone in this house keeps waxing skis for a storm that exists exclusively on a regional weather blog.

#### I-70 and the 4 AM lie
- If you leave at 4:45 AM you beat the traffic and arrive in time to sit in a colder parking lot with worse coffee.
- Nothing feels quite like paying resort prices to stare at the bumper of a Subaru on balding all-seasons.
- The mountain opens at nine. The highway closes emotionally at six-fifteen.
- Calling a sick day for wind hold is a tradition older than your deductible.
- You packed two hand warmers, one lip balm, and enough optimism to survive a four-hour tunnel merge.

#### Corporate accounting
- This screen calculates whether your winter was a smart hedge or a charitable donation to a private equity fund.
- Enron hid debt in shell companies. Skiers hide it in "I'll easily hit twenty days this year."
- Put down the pass price and the window rate. We do not judge, we only amortize.
- Day-ticket buyers are welcome too. Watching the clock tick toward regret is free.

##### when passes = 0
- No pass yet, just paying the walk-up ransom like a tourist who refuses to learn a lesson.
- Paying {ticket_price} a visit takes real financial nerve or a complete allergy to planning ahead.

##### when pass_price >= 1000
- At {pass_price}, you have graduated to minor unsecured creditor of a chairlift corporation.

#### Pigeons and small gods
- A pigeon never checks the snow stake. It eats half a fry on asphalt and calls it winter.
- Ancient cartographers drew sea monsters on unexplored oceans. You draw fresh corduroy on the trail map in October.
- Somewhere in Vermont a squirrel is storing acorns with a healthier risk model than this purchase.
- The vending machine behind the lodge sells $7 peanut M&Ms to people who own $1,400 outerwear.
- A Victorian child who saw a lift pass would assume it was a royal pardon for surviving diphtheria.

#### Returning customers
##### when days >= 1
- Back in setup after {days} logged days. Editing the numbers does not refund the quads.
- Changing the math mid-season is how finance departments accidentally end up in documentaries.

##### when days >= 10
- You already skied {days} days and still came back to tinker with the entry form. Just go stretch.

##### when pass_price >= 700
- Staring at {pass_price} again will not make the lift ticket cheaper, only sharper.

##### when passes >= 2
- Updating more than one pass at once turns a winter hobby into a small regional portfolio.

### The uphill

#### Forensic accounting
- Right now you are financing a chairlift company's landscaping budget with zero equity stake.
- Every day you stay home, this graph quietly prepares a subpoena.
- Your pass is depreciating like a boat parked in a driveway three states from water.
- The auditor just highlighted your winter hobby in yellow and sighed through his nose.
- You are paying premium rates for the privilege of riding a cold metal bench uphill in silence.

##### when behind >= 600
- You are {behind} in the hole. That is a real financial crater wearing ski goggles.
- Down {behind}. Even a Cayman Islands accountant could not disguise this as a lifestyle investment.
- {behind} left to earn back. You are basically sponsoring a liftie's summer in Moab.

##### when behind >= 200 and behind < 600
- Still {behind} short of breaking even. Manageable, provided your knees stop filing complaints.
- {behind} behind the window rate. Close enough to taste, far enough to hurt on Tuesday morning.

#### Lodge extortion
- Somewhere a $24 bowl of lukewarm chili is waiting to finish what your pass price started.
- A $9 paper cup of hot chocolate is just warm brown water wearing a resort tax bracket.
- Bring two crushed tortillas of pocket ham or forfeit your retirement to the mid-mountain cafeteria.
- The waffle cabin smells like childhood and charges like an airport lounge during a hurricane.
- Even the complimentary napkin stack looks like it wants a tip on the tablet.

##### when behind >= 400
- Down {behind}, and you have not even bought the $21 stale breakfast sandwich wrapped in foil yet.
- {behind} behind on the pass, plus whatever you surrendered for parking near a mud puddle.

#### Knees and soft cartilage
- Your left knee sounds like somebody opening a family-size bag of Doritos during a funeral.
- Ibuprofen is not a sponsor, though at this rate it deserves a sticker on your helmet.
- The quad burn is temporary. The way you groan standing up from a restaurant booth is permanent.
- Stretch for six minutes or spend Thursday walking downstairs sideways like a suspicious crab.
- Your shins remember every buckle click even after your brain forgets the runs.

##### when days >= 5
- {days} days in and walking down stairs now requires two handrails and a quiet prayer.
- Five-plus days logged and your body is negotiating directly with the Advil bottle.

##### when streak >= 3
- A {streak}-day streak means your legs are mostly soup held together by merino wool.
- {streak} straight days on snow. Tomorrow your stairs are going to win a clean decision.

#### Quad chair hostages
- The guy on the quad chair is about to explain his four-ski quiver to three people who never asked.
- Nothing traps a human soul faster than a slow triple chair with a stranger who "mostly skis Japan now."
- Pretending to check your phone through a double-mitten layer is the only legal defense against small talk at 10,000 feet.
- Somebody always lifts the bar six towers early like gravity owes them a favor.
- The dude filming himself in a selfie stick is somehow going 4 miles an hour across the entire cat track.

##### when days_left >= 5
- Still {days_left} days left to go, which translates to roughly nineteen unsolicited lectures about camber profiles.
- {days_left} more trips until break-even. Pack stronger earbuds for the lift line.

#### Roman history
- Hannibal crossed the Alps with elephants and still probably spent less per turn than you are right now.
- Caesar wept because he had nothing left to conquer. You weep because the gondola stopped at tower four.
- Roman roads crossed the Alps on flat stone and nobody had to pay $165 for the downhill lane.
- Pompeii froze in time instantly. Your pass value freezes every weekend you sleep past seven.
- Nero fiddled while Rome burned. You checked the snow report while your hamstrings tightened.

#### The pass watches you sleep
##### when days_left >= 4
- {days_left} days between you and financial dignity. Your skis are staring at the front door.
- At {days_left} days out, the pass is still winning the staring contest.

##### when days_since >= 7
- {days_since} days since your last lap. The {behind} balance has started leaving voicemails.
- It has been {days_since} days. Even the snow report thinks you moved to Tampa.

##### when passes >= 2
- Holding multiple passes while still {behind} behind is museum-curator energy. Start redeeming them.

##### when behind >= 800
- {behind} underwater. This stopped being a winter sport and became a regional infrastructure bond.

### The summit

#### Pass victory, technically
##### when passes >= 1
- You officially cleared {pass_price}. From here on out every turn is spite dressed as savings.
- Break-even achieved. You may now look the ticket window directly in the eye.
- Zero dollars in the red. Your accountants are crying softly into a tray of parking-lot nachos.
- The pass paid for itself on {weekday}. Everything after today is pure freeloading.
- You beat the spreadsheet. Do not celebrate too hard, the lodge still wants $18 for a grilled cheese.
- Passed the line. Now you get to pretend you were disciplined this whole time.
- The pass is square. You can finally admit you only came back this weekend to clear this screen.

##### when passes >= 1 and days >= 12
- It took {days} days to hit even, which proves persistence beats knee health nine times out of ten.

##### when passes >= 2
- Breaking even across multiple passes takes commitment, bad sleep, and at least one questionable highway commute.

#### Day-ticket autopsy
##### when passes = 0
- A season pass would have paid for itself by now. You chose freedom and paid retail for it.
- You should have bought the pass in September when it was still politely priced.
- Your day tickets just caught up to {pass_price}. The cashier remembers your face fondly.
- Congrats on funding the mountain one full-price barcode at a time.
- The pass crossed the finish line while you were still digging for a credit card at the window.
- At {ahead} over a pass price, your stubbornness has its own line item now.

##### when passes = 0 and ahead >= 150
- You are {ahead} past the cost of a pass. That is an expensive commitment to spontaneity.

##### when passes = 0 and ahead >= 400
- {ahead} over the pass price. At this point the resort should name a clogged parking drain after you.

#### Financial crimes division
##### when passes >= 1
- You turned {pass_price} into break-even math. The SEC sees nothing illegal, only mildly unhinged.
- Debt settled. Next week you begin embezzling free vertical feet from a billion-dollar conglomerate.
- Ledger balanced. Please ignore the $340 spent on lukewarm beer and new glove liners.

##### when passes = 0
- You paid {ahead} more than necessary and still got the exact same lift line. Bold market strategy.
- An audit of your ticket receipts just triggered an automatic wellness check from your bank.
- Buying walk-up tickets past {pass_price} is basically tipping the landlord for raising your rent.

#### Victorian ghosts and witnesses
- A lantern flickers at the crest of the chart. Someone's great-grandfather just whispered "amortized."
- Three ravens on the lift tower paused mid-argument to witness this number flip.
- History books will skip this date completely, yet your ankles will remember it through July.
- The ghost of a 1974 ski-ballet instructor just nodded silently from the trees.
- Somewhere a barn owl watched a spreadsheet turn over and went back to hunting mice.
- One small stone rolled past the boundary rope. Nobody filed a report.

#### Divorce court math
##### when passes >= 1
- "I broke even on the pass" is technically admissible evidence, though the lawyer asked about the boots.
- Custody of the weekend schedule has been awarded entirely to the north-facing bowl.
- The mediator agrees you won the pass argument and refuses to address the gas receipts.

##### when passes = 0
- Opposing counsel has entered your day-ticket receipts into evidence without commentary.
- The judge took off her glasses, read the pass price, and sighed for eleven full seconds.
- Paying {ahead} extra for individual days will not hold up under cross-examination.

#### The mountain barely noticed
- A chairlift tower creaked, dropped one chunk of rime ice, and went right back to ignoring you.
- The grooming cat operator has never heard of your spreadsheet and is living a better life for it.
- Clouds moved east over {mountain}. Nothing on the mountain got cheaper, only colder.

##### when passes >= 1 and days_since = 0
- You broke even today and you still have to drive home behind a Sprinter van with Hawaii plates.

### Gravity

#### Tap reflexes
- Poking a tiny cartoon skier will not fix your carving stance, though it feels productive.
- You tapped the little guy again. He works here too, give him a lunch break.
- That tap registered zero vertical feet and one mild interruption.
- Stop poking the mascot and go hydrate before your calves cramp in the driveway.
- The skier has knees made of pixels and they still ache less than yours.
- Every tap sends a quiet memo to your quads reminding them about moguls.
- Keep pressing him and he is going to ask for a lift ticket reimbursement.
- You are clicking a drawing instead of waxing your edges. Respectable commitment.

#### Pocket bacon and Gore-Tex
- A ziplock bag of cold bacon tucked in a chest pocket outperforms every base lodge by $26.
- Your shell jacket cost more than your first car and smells faintly of damp turkey wrap.
- Ski socks stay fresh for approximately one morning and then develop a passport of their own.
- Pretending to be "working remotely" from a gondola with one bar of LTE is an art form.
- Nothing humbles a grown adult faster than trying to zip a jacket pocket with numb thumbs in front of a fifth-grader.
- The plastic clip on your helmet strap only ever pinches the exact softest millimeter of chin skin.

#### Feral raccoons
- A raccoon behind the base-lodge dumpster eats better than anyone holding a $14 cold pretzel with neon cheese dip.
- Raccoons never pay for parking. They ride the delivery truck and take what is theirs.
- If a raccoon had thumb mobility it would already be skiing steeper lines than most of the chairlift.
- Somewhere a raccoon is wearing a lost single mitten as a winter coat and living debt-free.

#### Space programs and physics
- NASA calculates orbital trajectories to the millimeter. You point downhill and hope the edges bite on boilerplate.
- Gravity is completely free, which explains why the resort charges you {ticket_price} just to return uphill.
- Newton wrote three laws of motion. None of them explain how a yard-sale pole ends up forty yards uphill.
- Light travels at 186,000 miles per second. Your rental skis move like a wet door down a hallway.
- Scientists still cannot explain how lift-line playlists always land on the exact worst song from 2004.

#### Cult initiation
- By now the pass is a weekly pilgrimage you defend to relatives who own lawn chairs.
- Welcome to the inner circle, where "spring corn" sounds like food and everyone owns three goggles.
- The secret handshake is complaining about conditions while still buying next year's pass in April.

##### when passes >= 2
- Holding multiple passes puts you firmly past hobbyist and straight into unlicensed congregation leader.

##### when ahead >= 200
- Ahead by {ahead}. You are now actively evangelizing pass math to coworkers who live on flat ground.

#### Grand larceny
##### when ahead >= 100
- You are {ahead} ahead of retail. Keep lapping until the resort starts printing your face on the breakroom fridge.
- {ahead} in the green. You are legally stealing vertical feet now.

##### when ahead >= 300
- Ahead by {ahead}. Corporate headquarters just moved you to a suspicious folder.
- {ahead} of free skiing. You might have accidentally committed polite embezzlement.

##### when ahead >= 500
- You are {ahead} up on the resort. That is basically robbing the ticket window with a valid barcode.
- {ahead} ahead. If they audit this chairlift you are going to need a ski-in, ski-out lawyer.

##### when ahead >= 1000
- {ahead} past break-even. At this point the resort is paying you to test their upholstery.

#### Unemployed energy
##### when days >= 15
- {days} days logged. Either you work night shifts or your Slack status is a work of pure fiction.
- {days} days on snow. Your landlord and your coworkers are both starting to ask quiet questions.

##### when days >= 20
- {days} days this season. Do you own an apartment or just sleep upright in a converted Econoline with a boot dryer?
- Twenty-plus days logged. The parking lot attendant thinks you are part of the asphalt maintenance crew.

##### when streak >= 4
- A {streak}-day streak. Your legs are warm soup and your laundry hamper is a biohazard.

##### when per_run <= 8
- Down to {per_run} a run. That is cheaper than a bad latte and significantly better for your soul.

### Almost there

#### One day from solvency
##### when passes >= 1
- One single day left and the pass goes neutral. Do not blow it on a flat-light whiteout if you want memories.
- One more trip to {mountain} and this entire purchase becomes defensible at dinner parties.
- You are 24 hours of courage and one questionable alarm away from breaking even.
- Just one day remaining. Even four icy groomers and an early exit closes the ledger.
- One more visit separates smart buyer from cautionary tale.
- Go collect the final day before the mountain switches to charging $40 for mountain-bike mud.

##### when passes >= 1 and behind <= 150
- Only {behind} left. A single honest morning erases the entire deficit.

##### when passes >= 1 and behind >= 200
- {behind} to clear in one day. Technically possible, spiritually aggressive.

#### Still dodging the pass
##### when passes = 0
- One more day ticket and the pass would have beaten you cleanly. Proceed with caution or denial.
- You are one window barcode away from wishing you listened to yourself in October.
- Still ahead of the pass by a whisker. One powder-day impulse ruins the entire alibi.
- Right on the ledge between clever skeptic and guy who overpaid in slow motion.
- One more trip at {ticket_price} and the math flips permanently against you.
- Keep it together. One sunny Saturday wipes out months of smug budgeting.

##### when passes = 0 and behind <= 150
- You are only {behind} shy of wishing you had bought the pass. Stand back from the ticket counter.

##### when passes = 0 and behind >= 400
- You still have {behind} of cushion. Either you started late or you treat winter like a wedding guest.

#### Lift-line anthropology
- Watching six grown adults struggle to shuffle onto a moving carpet never loses its documentary value.
- There is always one guy clicking his poles together like he is about to summon a meteor.
- The singles line is the only true meritocracy left in modern North America.
- Half the maze is adjusting helmets, the other half is quietly regretting breakfast burritos.
- A teenager on 1990s rentals just floated past you while checking a cracked phone screen.

#### Cults and small margins
- Empires have fallen over smaller gaps than one remaining trip.
- The difference between genius and regret is usually one slightly early alarm clock.
- Everyone in the lodge is one bad decision away from buying next season's pass on the way to the bathroom.

##### when passes >= 1
- You did {days} days of penance for the pass. Do not stop on the front porch.

#### The knee negotiation
- Your brain says one more trip. Your right meniscus is drafting a union grievance.
- One day left means one final bargain between your pride and a heating pad.

##### when passes >= 1
- Ice packs are cheap. Remaining {behind} behind on the pass stays on your conscience until November.

##### when passes = 0
- Sit this weekend out and your knees win and your spreadsheet wins. Rare double victory.

#### Medieval peasants
- A fourteenth-century serf would have dragged his turnips uphill for a fraction of what one day costs now.
- Medieval guilds guarded bread recipes with less secrecy than locals guard one mediocre powder stash.
- You are one horse-drawn cart ride away from either breaking even or wintering in debt to the lord of the mountain.
- Somewhere a bard is tuning a lute specifically to roast whoever quits one day short of their pass.

## The numbers

### Momentum

#### Lift-line field notes
- On {weekday}, the average skier spends forty minutes discussing boot flex with a stranger who does not care.
- A solo rider on a six-pack chair is either finding inner peace or avoiding a family group chat.
- Nobody remembers the best turn of their season, only the guy who yelled "on your left" three inches from their hip.
- The liftie watching you fumble your pass through two jackets has filed you under "problem."
- Holding the safety bar down makes you wise. Slamming it down on a taller guy's helmet makes you a fugitive.
- Somewhere near mid-mountain, a seven-year-old in a dinosaur onesie is carving better lines than both of us.
##### when runs = 1
- You logged 1 run. That is basically a vigorous commute from the parking lot to the fireplace.
##### when runs >= 2 and runs <= 3
- {runs} runs logged. Respect the commitment to the parking spot.
- Calling {runs} runs a ski day is like calling a Costco sample toothpick lunch.
- {runs} runs tells me the snow was wind-scoured, your boots pinched, or the waffle cabin won.
##### when runs >= 25
- {runs} runs in one outing crosses out of recreation and into unpaid stress-testing of the detachable quad.
- At {runs} runs, the lift operator owes you a W-2 and a foam finger.
- {runs} runs is lab-rat behavior. Keep pressing the chairlift lever until the pellet drops.
- You logged {runs} runs. Your bindings filed a noise complaint by lunch.

#### Earnings call after a ski day
- Q4 guidance remains strong, assuming nobody checks how much we spent on hand warmers and overpriced pretzels.
- We are pivoting away from groomed corduroy into a high-risk, high-ibuprofen afternoon mogul strategy.
- Shareholder confidence spiked immediately after {total_runs} cumulative runs, despite zero dividends and one purple toenail.
- Management declines to comment on the ski rack we bought instead of a humidifier.
- Our balance sheet shows heavy exposure to lift-served vertical and very little liquidity in the checking account.
- Return on outerwear remains catastrophic. That shell has never seen a blizzard colder than a Costco freezer.
##### when streak >= 3
- {streak} straight days on snow. Either you are self-employed or your inbox is currently on fire.
- Day {streak} in a row. HR has started using the phrase "unexplained absence pattern."
- {streak} consecutive days suggests a bold transition from career professional to seasonal mammal.
##### when total_runs >= 100
- {total_runs} runs on the season. The board recommends a brief meeting with a physical therapist and a financial advisor.
- Crossing {total_runs} total runs moves you out of "weekend hobbyist" and into "local zoning concern."

#### The quiet mutiny of your knees
- Your left meniscus has quietly submitted its two-week notice. It will not be training its replacement.
- At 3:45 PM, ski boots stop being footwear and become an archaic maritime punishment.
- Nothing ages a person faster than dropping a glove under a chairlift and calculating whether the bend is worth it.
- That clicking sound going down the stairs is your cartilage applauding the turn you made on Tuesday.
- Foam rollers are just medieval rolling pins marketed to people who refuse to stretch before lunch.
- Wearing two mismatched wool socks does not improve circulation. It builds character and blisters.
##### when hours >= 7
- {hours} hours on hill means ski patrol had you on their afternoon sweep bingo card.
- After {hours} hours, your quads stopped burning and entered a calm, spiritual numbness.
- {hours} hours logged. Your boot liners are now legally classified as a wetland.
##### when hours <= 2
- Out there for {hours}h. You burned more calories wrestling the boot buckles than skiing.
- A {hours}h session barely outlasted your walk from overflow parking.

#### Bodega cats and stray raccoons
- A bodega cat would never buy a tune-up. It sits on the warm bread case and judges your edge angle.
- Raccoons spend winter breaking into trash cans for free. We spend thousands to stand in a breezy line.
- Every squirrel in the lodge courtyard knows you have a crushed granola bar in your left pocket.
- Pigeons commute further than some skiers walk from overflow parking, and they complain significantly less.
- If a stray dog saw us unclipping gear in a muddy slush lot, it would offer us its blanket.
- Somewhere right now, an opossum is sleeping twelve hours inside a warm wall. Nobody asks its vertical feet.
##### when days_since = 0
- You skied today. The salt crust on your cuff will stay there until April as a warning to your enemies.
- Logged on {weekday}. Tomorrow your hallway will smell like wet merino and mild regret.

#### Small lies to your employer
- Setting Slack to "focus time" while riding a gondola at 10:12 AM is a victimless crime.
- Nobody catches a sinus infection shaped like Smith goggles. Angle the webcam down four inches.
- Saying you have "spotty Wi-Fi at the cabin" works twice a winter. Third time requires a fake cough.
- That {weekday} meeting could have been an email. You made sure your out-of-office felt like one too.
- Checking work email on the lift only ruins two things: your grip on your poles and your will to live.
- Replying "circling back Monday" from a base-area beer garden is the closest modern equivalent to diplomacy.
- Calling {mountain} "just a quick mental health break" works until the lift-ticket tan gives you away on Tuesday.

#### Ancient Rome had better grooming
- Roman aqueducts carried fresh water thirty miles. Your resort cannot keep one mid-mountain bathroom lock working.
- A medieval tax collector would blush at the price of a damp cafeteria pickle.
- Historians will wonder why a society invented satellites, then spent $900 on plastic clamps to slide downhill.
- Somewhere in the woods off the traverse lives a weather ghost who only opens the fog when you leave your low-light lens in the car.
- Never trust a person who drives home with their lift ticket clipped to their jacket in June.
- Most arguments about "who has the better pass" end the same way Roman senates did: exhausted, broke, and vaguely mad.
##### when days_since >= 7 and days_since < 14
- It has been {days_since} days since your last run. Your wax is starting to gossip about you.
- {days_since} days off snow. Your edges are fine, but your resolve is softening into couch upholstery.

### Worth, in things

The app picks the item priced closest to {per_run} and uses it as {thing}.

| Thing | Price |
|---|---|
| a loose shopping cart quarter and a sigh | 0.50 |
| one single-use hand warmer that already gave up | 0.75 |
| a suspiciously warm gumball from a motel lobby | 1.00 |
| a sweaty gas-station taquito | 1.25 |
| one crushed packet of cafeteria ketchup | 1.50 |
| a single loose ibuprofen from a stranger's glove | 1.75 |
| an expired bus transfer and a paperclip | 2.00 |
| a damp vending-machine honey bun | 2.50 |
| a burnt airport coffee you still drink | 3.00 |
| one ski-town avocado | 3.50 |
| half a resort chicken tender | 4.00 |
| a plastic novelty shot glass from a gift shop | 4.50 |
| a room-temperature convenience-store burrito | 5.00 |
| a bottle of mountain water that used to be tap water | 5.50 |
| one slightly bruised banana sold at the lodge | 6.00 |
| a cheap neck gaiter that smells like a wet tent | 6.50 |
| a gas-station sunglasses rack tragedy | 7.00 |
| one sad cafeteria hash brown | 7.50 |
| a watery hot chocolate with three mini marshmallows | 8.00 |
| a single wool sock whose twin vanished in Tahoe | 9.00 |
| a laminated trail map folded into a wet accordion | 10.00 |
| a moderately haunted antique spoon | 11.00 |
| a tepid bowl of lodge chili with one saltine | 12.00 |
| a novelty bumper sticker that voids your resale value | 13.00 |
| a dry turkey wrap guarded by a college freshman | 14.00 |
| a plastic cup of mediocre domestic draft beer | 15.00 |
| a tiny lip balm priced like rare truffles | 16.00 |
| a paperback thriller left inside a rental condo | 17.00 |
| a lodge order of nachos with three jalapeños | 18.00 |
| a damp beanie shaped like an angry badger | 19.00 |
| a slightly cursed thrift-store turtleneck | 20.00 |
| a mid-tier car wash that skips the back bumper | 22.00 |
| a forgotten phone charger at the front desk | 24.00 |
| a parking ticket you plan to ignore until spring | 26.00 |
| a pair of gloves bought in panic at the base shop | 28.00 |
| a single valet tip you resented immediately | 30.00 |
| a generic foam roller that fixes nothing | 32.00 |
| a congealed artisanal flatbread nobody finished | 35.00 |
| a bent ski pole rescued from lost and found | 38.00 |
| a hasty edge tune from a guy named Gordy | 40.00 |
| a late-checkout fee for leaving a wet sock on the lamp | 45.00 |
| a suspiciously cheap massage next to a tire shop | 50.00 |
| a municipal towing-yard conversation | 60.00 |
| a brisk speeding ticket in a one-light town | 75.00 |
| a chiropractic adjustment that makes you see colors | 90.00 |
| a base-lodge jacket repair held together by tape | 100.00 |
| a romantic dinner ruined by wet boot smells | 120.00 |
| an urgent-care copay for bragging on a black diamond | 140.00 |
| a pair of polarized sunglasses you will drop off a lift | 160.00 |
| a divorce lawyer's sigh | 180.00 |
| a boutique motel room above a bowling alley | 200.00 |
| a full windshield chip repair from following a gravel truck | 225.00 |
| a deeply regrettable après-ski bottle service moment | 250.00 |
| a frantic emergency tow out of a plowed ditch | 275.00 |
| an MRI waiting room magazine from 2019 | 300.00 |
| a bespoke ski boot molding appointment with minor crying | 350.00 |

#### Alternative currencies
- Every run currently costs {thing}. Spend wisely.
- You just traded four minutes of windburn for {thing}.
- Right now, each lap goes for {thing}. Economists call this "lifestyle inflation."
- {per_run} a run translates directly into {thing}. Tell your accountant nothing.
- Somewhere a medieval merchant is nodding quietly at {thing} per descent.
- If you explain that each chairlift lap costs {thing}, your bank will gently lock your card.
- Every time you push off the ramp, picture tossing {thing} into a snowdrift.
- The resort prices a day ticket like a yacht. You got each run down to {thing}.
- Paying {thing} per run sounds fake until you remember what lodge fries cost.

#### The cafeteria cartel
- Resort food pricing is a hostage negotiation held while you are wearing mittens.
- A paper tray of limp fries is the only currency accepted above 9,000 feet.
- Asking for a free cup of water at the lodge feels like smuggling contraband across a border.
- Smuggling a foil-wrapped quesadilla from home saves more money than switching phone carriers.
- The cafeteria soup is legally obligated to be either lava or puddle temperature. Never in between.
- Somewhere in the base area, a $19 burger is cooling quietly beside a napkin dispenser that gives out one millimeter of paper at a time.
- Nobody checks nutrition labels in ski boots. Those rules apply strictly at sea level.

#### High-frequency pass trading
- This dashboard is just day-trading with colder fingers and worse bathrooms.
- The SEC does not regulate lift-ticket arbitrage yet. Move fast before they discover powder days.
- We do not lose money on snow. We realize unrealized fun losses at scale.
- Sunk cost fallacy is a real psychological concept, mostly invented by people who stopped skiing in February.
- Treating {per_day} a day like a hedge-fund prospectus is technically harmless.
##### when per_run <= 4
- {per_run} a run. You are practically embezzling vertical from the conglomerate.
- At {per_run} a lap, the resort loses a nickel every time you swipe your pass. Keep going.
- {per_run} per run is basically {thing}. The resort's finance team would like a word.
##### when per_run >= 40
- {per_run} a run. That is Michelin-star pricing for a blue square with two icy patches.
- You are paying {thing} every single time you unload the chair. Try not to drop a pole.
- At {per_run} per lap, a single yard sale should come with a sommelier.
##### when per_run >= 100
- {per_run} per run is private-jet territory. Maybe lap the bunny hill to calm the spreadsheets.
- Each turn costs roughly {thing}. Even the gondola looks nervous holding you.

#### Estate sales and cursed math
- Some objects carry faint bad energy. Usually it is a rental helmet that still smells like February 2017.
- If a haunted grandfather clock chimes every time you ride a slow fixed-grip triple, burn the clock.
- Paying {thing} for a run feels weird. Paying it to a mountain that controls the wind feels medieval.
- A weather ghost controls the grooming report. Notice how "packed powder" only appears on the days you already drove up.
##### when passes >= 1
- An antique dealer once priced a brass spoon by intuition. You priced your hobby by dividing {pass_price} by optimism.
- Never let a landlord find out you spent {pass_price} to sleep in a cold car at a trailhead.

#### Relationship advice from an actuary
- Before sharing a streaming password, check whether they ski in jeans or claim four runs at noon.
- Nothing tests a marriage faster than one spouse wanting "just one more lap" at 3:55 PM.
- Never date someone who insists the best way to learn is starting at the top of the steep bowl.
- A joint bank account works fine until somebody quietly buys touring bindings in August.
- "I will be home right after last chair" is the winter version of "leaving the bar in five minutes."
##### when passes = 0
- Buying day tickets at {ticket_price} a pop means you like keeping your options open and your wallet weeping.
- No pass, just vibes and {thing} every time you slide downhill. Bold financial minimalism.

#### Hourly rates of lesser creatures
- A municipal tow truck earns less controversy per hour than a resort parking attendant.
- A mall Santa in December logs more seated hours than a mid-winter quad rider, and slightly better posture.
- A stray goose defending a culvert charges nothing per hour. We charge ourselves {per_hour}.
- At {per_hour} an hour, you are paying therapist rates to stare at the back of someone's neon shell.
##### when per_hour <= 15
- {per_hour} an hour. That beats a movie ticket and only bruises your shins half as much.
- Down to {per_hour} per hour on snow. You are out-economizing bowling alleys.
##### when per_hour >= 80
- {per_hour} an hour makes this roughly as expensive as arguing with a plumber.
- {per_hour} an hour puts your ski habit in the same billing tier as corporate litigation.
##### when per_run <= 10
- Under ten bucks a lap. You are trading loose change for {thing}, which sounds absurd until you do it twice.

## The season list

### Leaving the bill behind

#### Forensic accounting
- Every row above is a sworn affidavit signed in wet ink and bad coffee.
- If the IRS ever asks about this list, tell them it is a wellness charity for aging patrollers.
- Nobody auditing your finances expects a column labeled "days spent in plastic shoes."
- This ledger will never balance in a courtroom, only in the parking lot around 4:10 PM.
- Paper receipts fade in a week. Digital ski logs linger like faint humiliation and fond memories.
- Shredding this list does not refund the gas, the wax, or the single sock you left in the cabin.
##### when ahead >= 400
- {ahead} ahead of day-ticket prices. That is basically tax-free vertical laundering.
- You extracted {ahead} in bonus skiing from the resort. Stay quiet and do not make eye contact with finance.
##### when behind >= 300
- Still {behind} in the hole. Somewhere a resort CFO just upgraded his kitchen faucet.
##### when passes >= 1 and behind >= 300
- {behind} left to justify. A few more days like these and your knees will break even before the pass does.

#### Footnotes from the bottom of the scroll
- You scrolled past every single logged day just to read this sentence at the bottom. I respect the lack of hobbies.
- Nothing lives below this list except privacy policies and the quiet hum of your phone battery.
- If you made it down here looking for a secret bonus run, keep walking.
- Every long list ends eventually, usually right when you remember you forgot to stretch.
- Scroll back up before you start counting how many Saturdays disappeared into lift lines.
##### when days = 1
- One single day on the books. Very minimalist. Basically a museum exhibit.
- A list of {days} day looks strictly like a pilot episode that never got picked up.
##### when days >= 10
- {days} days deep. Your thumb had to work slightly harder to reach this footer.
- Look at that scroll of {days} outings. Practically a winter memoir nobody asked to publish.
##### when days >= 20
- {days} days logged. At this point, the list has chapters, character arcs, and at least one questionable Thursday.
- {days} entries and climbing. Your boot dryer deserves a pension and a plaque.

#### Soft tissue depreciation
- The resale value of your knees dropped roughly 14 percent between row one and here.
- Every line on this screen quietly subtracts one week from how long you can squat comfortably.
- Cold wind ages skin. Slush moguls age the soul. Both show up nicely in this archive.
- Take a second to unclench your jaw. You have been reliving that flat-light run in your head since you scrolled.
- Foam rolling after the fact is like mopping up during a thunderstorm. Still feels productive.
##### when total_hours >= 40
- {total_hours} total hours on hill. That is an entire work week spent riding sideways in cold air.
- Over {total_hours} hours logged. You have sat on enough chairs to qualify as furniture.

#### Unpaid medieval tithes
- Somewhere a bishop is jealous of how cleanly resorts invented early-bird pricing guilt.
- Medieval chronicles kept shorter records of entire plagues than skiers keep of powder days.
- Historians will classify this table alongside clay tablets complaining about bad grain deliveries.
- If your ancestors crossed an ocean just so you could complain about slush coverage, let them rest.
##### when passes >= 1
- A feudal peasant owed his lord one tenth of the harvest. We owe ours {pass_price} before October.

#### Things the raccoons saw
- Every trip up left one rogue granola wrapper in the door pocket. The local raccoons call this "harvest season."
- Somewhere near the lot exit, three mismatched liner gloves have formed a small union.
- A golden retriever waiting in a Subaru at 4 PM has more patience than anyone on a quad chair.
- The roof box on your car is now basically a permanent piece of architecture and a warning to low garages.
- Even the parking-lot crows judge the way we shuffle sideways in ski boots.
- One forgotten sock under the back seat survives every vacuum cycle out of pure spite.

#### Terms and conditions nobody read
- By reaching the bottom of this list, you forfeit all rights to complain about leg soreness at brunch.
- Weather ghosts reserve the right to close the upper lift precisely when your boots are buckled.
- Never buy summer gear in April, or winter optimism in October. Both end in crowded closets.
- Write down the name of one run you actually liked before they all blur into flat light and cold toes.
- Results may vary depending on wax choice, lift speed, and whether your friends lie about vertical.
##### when passes = 0
- Every row above is a day ticket bought at full retail. That is either reckless courage or deep hatred of commitment.
- Paid ticket by ticket, {days} times over. The resort sends you a silent holiday card every time you swipe.
##### when days >= 5
- {days} days archived. Not a bad stack of alibis for why your errands went undone all winter.

## The logging buttons

### Counting

#### Creative accounting
- The magic carpet counts as a run only if your conscience has already packed it in for the season.
- Logging the catwalk back to Lot C as a full descent is pure offshore bookkeeping.
- Half of those hours happened in a damp baselayer splitting a $17 Caesar salad in a plastic clamshell.
- Round up to the nearest run if you fell hard enough to see two distinct ski runs before getting up.
- Sitting on a stopped quad chair for twenty-two minutes is legally considered vertical time in three mountain towns.
- Nobody checks whether the hike from the shuttle bus counts as cardio, so put whatever helps you sleep.
- Adjusting the hour stepper down to hide a three-hour waffle break is between you and the waffle house.
- If a run ended in the trees pulling pine needles out of your goggle vents, charge yourself double.
- Your calf cramps know the real number, and they are drafting an anonymous tip to this app.
- Calling a forty-yard traverse to the bathroom a lift lap takes the kind of confidence normally reserved for crypto founders.
##### when runs = 0
- Zero runs last time out. At least be honest about whether you are counting the drive up as a lap.
##### when runs >= 20
- After logging {runs} runs last time, your honesty is already hanging by a frayed boot buckle.
##### when total_runs >= 100
- You are sitting on {total_runs} runs already, which is well past the point where anyone audits the bunny-hill tow rope.

#### Under oath
- Tap save like you are submitting a quarterly earnings report to a prosecutor who skis better than you.
- Every decimal on that hour counter is admissible if your group chat ever goes to discovery.
- The app cannot subpoena your lift-pass scan history, though it does judge the silence before you tap save.
- Perjury in a ski log carries no jail time, just a faint buzz of guilt every time someone says "sick vertical."
- Putting down seven hours for a day that ended at 12:40 with a pulled groin is bold testimony.
- Confirm the price accurately, because the IRS only cares about ski boots if you try calling them steel-toed.
##### when hours >= 8
- Eight hours last time out is the kind of claim that earns a wellness check from ski patrol.
##### when passes = 0
- Paying {ticket_price} at the window and then self-reporting the math takes a stomach lined with drywall.

#### Knee orthopedics
- Your left meniscus has requested a seat on the compensation committee before you increment that run counter again.
- Two Advil at breakfast buys you four honest runs and six delusional ones that feel like gravel.
- Add half an hour for the part where you sat on the lodge bench negotiating with your own socks.
- Cartilage does not accept rounded-down run counts as a form of apology.
- Your physical therapist sees that stepper moving upward and quietly upgrades her boat.
- Every time you tap plus on runs, a kneecap somewhere in your zip code tightens up out of spite.
##### when days >= 15
- Fifteen days in, the right knee is just two rubber bands and an old receipt from urgent care.
##### when streak >= 3
- Day {streak} in a row. Stop pretending those thighs can tell the difference between a groomer and a curb.

#### Ski-patrol dispatches
- Dispatch confirms the person claiming fourteen runs spent forty minutes upside down in a snow fence near Lift 3.
- Do not log the toboggan ride as a bonus lap even if it got you down faster than your skis did.
- If patrol had to pull one ski out of a creek, you still get to count the run. Just not with your chin up.
- Base ops logs every yard sale by milepost, so keep the hour count vaguely within the realm of human physics.
- A thirty-minute search for a dropped glove near the mid-station bar qualifies as alpine operations, barely.
##### when hours >= 7
- Seven-plus hours on the mountain makes patrol start memorizing your jacket color for the sweep run.

#### Medieval serfs
- Record your harvest of descents carefully before the lord of the mountain levies a twelve-dollar pretzel tax.
- In 1347, a peasant who fudged his turnip ledger lost a thumb; today you just skew a chart nobody reads.
- The bailiff asks only for honest grain weights and zero claims that the gondola counts as a wagon ride.
- Three bushels of wet corduroy and one bruised hipbone shall be entered into the parish book before dusk.
- A winter without a written tally is merely shivering in the mud for the amusement of the duke.
- Keep the slate truthful, good yeoman, for the millstone knows how long you lingered beside the ale fire.

#### Bad horoscopes
- Mars is entering your calves today, suggesting you will log six runs and immediately regret the fifth.
- Capricorns feel a strange urge to round four and a half hours up to five while staring at a wet mitten.
- Mercury in retrograde brings lift-line liars, faulty boot heaters, and ticket windows charging {ticket_price}.
- Virgos will spend forty seconds debating whether skiing to the rental shop constitutes a full descent.
- Scorpios already know they are adding two phantom runs before pressing save, and the stars respect the nerve.
- A minor planetary wobble invites you to confess the lodge nap before anyone asks about your afternoon splits.

### Tracks in the snow

#### Paper trail
- Filed under questionable self-reporting and stamped for posterity.
- Logged, notarized, and locked in the vault before you can second-guess the run count.
- Your sworn affidavit has been received by the committee on corduroy.
- Entered into the permanent record with zero witnesses willing to dispute it.
- Saved before your knees could submit a formal objection.
- That number is now canon in the group chat whether it happened or not.
##### when runs = 0
- Saved a ski day with zero runs, which is a remarkably expensive parking-lot tour.
##### when runs >= 20
- Twenty-plus runs logged and not a single hamstring asked for comment.
##### when hours >= 8
- Eight hours logged, which legally classifies the chairlift as your primary residence.

#### Witness protection
- Alibi locked in before HR can check your Slack green dot.
- Your goggle tan now has supporting documentation on file.
- Saved cleanly, with all evidence of that mid-station yard sale destroyed.
- That {weekday} sick day now has the math to defend itself in court.
- Logged in full before your quads remember how stairs work tomorrow.
- Official record updated, pending zero questions from the spouse about the gas receipt.
##### when streak >= 3
- Day {streak} saved, and your hallway now smells permanently like wet pine and Advil.

#### The numbers moved
- Season average just slipped to {per_day} a day, and the spreadsheet looks smug.
- Down to {per_run} a run, which feels suspiciously like competence.
- That puts you at {total_runs} runs total, give or take whatever happened in the trees.
- Day {days} is on the board and {mountain} is slightly poorer for hosting you.
- Freshly logged at {per_hour} an hour, well below the going rate for therapy.
##### when total_runs >= 100
- Triple digits at {total_runs} runs, and your ski edges are officially butter knives.
##### when days = 1
- Day one is in the books, so now the math only gets less horrifying.
##### when passes = 0
- Another ticket logged, proving once again you enjoy paying full retail in cold weather.

#### Dogs in boots
- Logged cleanly, like a beagle successfully negotiating four velcro snow booties.
- Saved with the frantic dignity of a golden retriever discovering an icy porch.
- Entered on the sheet, just like a dachshund refusing to explain where the missing sock went.
- Recorded without barking at the mailman, which puts you ahead of most local terriers.
- Your day is saved while a greyhound somewhere stares judgmentally at a dry radiator.
- Logged right on time, like a hound who heard a string-cheese wrapper three rooms away.

#### Haunted furniture
- Saved cleanly, and the antique credenza in the hallway finally stopped humming.
- Your ski day is logged; the dining chair that faces the wall still disagrees.
- Filed away while a Victorian ottoman quietly shifts two inches toward the thermostat.
- Entry accepted by the cedar chest that has disliked your winter jacket since 2019.
- Recorded successfully, though the floor lamp flickered once like a disappointed uncle.

#### Birds with opinions
- Logged and accepted, though two magpies outside the lodge looked deeply unconvinced.
- A Canada goose watched that run count save and immediately chose violence.
- Filed cleanly while a parking-lot pigeon downgraded your carving rating to a C-minus.
- Saved on the ledger; a raven near the dumpsters already knows you skipped the black diamond.
- Entered cleanly, which is more than can be said for the seagull eyeballing your pocket waffle.

## The cost curve

### The long view

#### Shareholder letter
- Management remains cautiously optimistic that winter will hold out long enough to justify Q3 boot spending.
- Please note that all forward-looking ski projections assume zero blown ACLs and cooperative February weather.
- The board has reviewed your lodge-food expenditure and politely declined to include it in this chart.
- Sunk cost is merely an accounting term used by people who never watched their own break-even line crawl uphill.
- Analysts are calling this season a mixed portfolio of fresh snow, wet socks, and inexplicable tunnel traffic.
##### when passes >= 1
- At this burn rate, the pass qualifies as either a savvy hedge or an aggressive cry for outdoor supervision.
##### when behind >= 500
- Still {behind} in the hole, basically financing a very chilly municipal bond.
##### when behind >= 150 and behind < 500
- Down {behind}, roughly the price of forgetting your gloves at home and buying emergency mittens at the base lodge.
##### when ahead >= 300
- Up {ahead} on the season, a return strong enough to make your accountant ask where you parked the illegal chairlift.
##### when passes = 0
- Buying day tickets at {ticket_price} a pop gives you the serene financial posture of an oil baron with damp knees.

#### The ridge math
- That little blue ridge chart is doing a lot of emotional heavy lifting for a rectangle of math.
- Every dot on the screen represents a morning you left before the bakery turned its ovens on.
- {days} days logged, {total_runs} runs counted, and still zero refund from the parking lot for those twenty-minute bus waits.
- You have spent {total_hours} hours outside voluntarily standing in line behind people arguing about pole straps.
- One ticket costs {ticket_price}, which means every calm midweek lap feels faintly like a minor heist.
##### when days >= 15
- Fifteen-plus days deep, this blue screen is basically your winter tax return.
##### when total_runs >= 100
- {total_runs} runs across the season puts your average cost at {per_run} a lap, which beats most roller coasters and all weddings.
##### when passes >= 2
- Holding multiple passes turns this progress bar into a hostage situation you signed up for in May.
##### when passes = 0 and days >= 4
- Four-plus full-price tickets later, the resort manager should at least memorize your coffee order.

#### Conspiracy theories
- The ridge line stays steep because Big Chairlift adjusts the incline whenever you skip a weekend.
- Nobody can prove the base-area thermometer is rigged, yet the lodge always sells more hot chocolate than math allows.
- That mountain moved a quarter inch west last Tuesday solely to make the parking-lot walk longer.
- Notice how every storm rolls in strictly on Wednesday mornings when the badge swipes are loudest.
- The weather app is funded by a cartel of ski-rack manufacturers who hate clear highway forecasts.

#### Victorian estate planning
- Keep the blue ridge framed above the mantel so the guests know we suffered financially in a tasteful climate.
- Your solicitor regrets to inform you that unredeemed storm days cannot be left to a museum.
- The parlor grows cold, Margaret, yet we remain {ticket_price} poorer every time a carriage takes us north.
- My heirs will inherit three mismatched pole baskets and a deeply contested tally of morning runs.
##### when passes >= 1
- Upon my passing, the remaining balance on this season pass shall pass directly to my most limping nephew.

#### Domestic disputes
- This screen is best viewed at low brightness whenever someone in the kitchen asks what happened to the grocery budget.
- Couples therapy rarely covers the emotional distance between "I got a great early-bird rate" and the actual bank alert.
- Leave the phone face down until you have a calm, chart-backed answer for the missing {weekday} afternoon.
- Arguing over break-even math counts as foreplay only inside households that wax skis on the dining table.
- One partner tracks {per_day} a day; the other tracks how many times the wet gloves ruined the hallway rug.

#### Stray infrastructure
- At some point every winter pass behaves like a rural highway tollbooth staffed by a guy who knows your car.
- Municipal planners admire the pure optimism of building a whole financial projection around falling water.
- The ridge chart looks suspiciously like the budget graph for a city bridge nobody wants to shovel.
- Every logged day is another green-light cycle in a parking garage that takes hubris instead of quarters.

### Fading returns

#### Econ 101 parody
- Every extra day pushes the cost per day lower while pushing your laundry pile vertically into a ceiling hazard.
- Textbook economists call this economies of scale; orthopedists call it an aggressively billed spring.
- Marginal utility rises sharply right up until you meet a wet chairlift cushion at nine in the morning.
- Look at that smooth slide toward zero, mirroring the collapse of your free-time bargaining power.
- Demand stays inelastic when the forecast says eight inches and your inbox says "quick sync."
- This curve marks the point where sunk cost stops stinging and starts bragging at dinner parties.
##### when days = 1
- With one day logged, the chart drops straight off a financial dock.
##### when days >= 10
- Ten days in, diminishing returns hit slowly on the spreadsheet and all at once on the basement stairs.
##### when per_day <= 45
- Dropping to {per_day} a day is basically wholesale pricing on cold wind and questionable parking decisions.

#### Ski slopes shaped like graphs
- This graph skis like an intermediate blue run until the flat catwalk where nobody moves without skating.
- Day one is a straight cliff; day fifteen is that awkward base-area glide where your bindings click at two miles an hour.
- If the slope were real snow, ski patrol would rope off the left edge and fine you for looking over it.
- That steep drop on the left matches the pitch of a yard sale outside the lodge patio window.
- Right around the bend, the curve levels out like a sun-baked spring traverse straight into slush.
##### when per_day >= 200
- At {per_day} a day, the left side of this chart qualifies as an unpatrolled cliff band.
##### when days >= 20
- Twenty days along the horizontal axis and the line is flatter than a Midwest tow-rope hill.

#### Sinking ships
- Think of the curve as your average cost gently slipping beneath the waterline while the band plays on.
- Day one takes on water fast, day six gets the bilge pumps humming, and day twelve opens the bar cart.
- Every logged Saturday patches one more plank below the deck so the hull stops whistling.
- That curve bends downward with the steady calm of a tugboat slowly winning a fight against the tide.
##### when passes >= 1
- Maritime law says the pass holder stays aboard until the cost per day drops under the price of a decent anchor.

#### Math nerdery
- An asymptote approaches zero forever without ever actually touching it, much like your patience in the I-70 pass lane.
- Calculus professors point to this curve when asked why humans refuse to stay warm indoors for free.
- You can only reach zero dollars a day by skiing infinitely, which violates several lease agreements.
- The derivative turns polite right after the fifth day, then basically shrugs and scrolls its phone.
##### when passes >= 1
- Dividing {pass_price} by zero was a bad idea in ninth grade and remains an awkward look in November.
##### when passes = 0
- On day tickets, the cost curve is just a stubborn flat line glaring back at your checking account.

#### Unreliable appliances
- The curve closely mirrors the resale value of a mid-tier blender bought during a panicked January resolution.
- Like a haunted dishwasher that only drains on Thursdays, the payoff looks chaotic until you step back.
- Nobody reads the warranty booklet for a microwave, yet here we are squinting at a hyperbolic ski graph.
- After enough cycles, the hum softens into something you can pretend was a sensible household purchase.
- By day twelve the return on investment beats a bread maker and trails a very cheap electric kettle.

#### Pigeon economics
- An urban pigeon spots a dropped pretzel at three yards and runs this cost-per-calorie math in its head.
- Every breadcrumb lowers the average wing-beat expenditure until a hawk shifts the market fundamentals.
- Parking-lot pigeons never buy season passes, yet somehow they still hang out near the base lodge all winter.
- Economists have tried mapping crust arbitrage near the gondola trash cans, only to lose the clipboard to a gull.
- A bird that secures half a lukewarm churro before noon has officially beaten the steep part of the chart.

## The calendar grid

### Filling in

#### Fake GitHub culture
- Your commit graph looks like a developer who only ships production fixes during blizzard warnings.
- Force-pushing three straight days in yellow, orange, and navy still beats answering a Jira ticket on Friday.
- Any recruiter glancing at this heatmap assumes you specialize in cold-weather downtime and sporadic bursts of chaos.
- The squares climb from yellow to orange to deep navy, matching the lifespan of a forgotten microwave burrito.
- One dense cluster of navy boxes means you deployed nothing to work and everything to your quads.
- Every colored tile counts as a pull request filed directly against your remaining energy.
##### when days >= 15
- {days} colored squares on one wall is an open-source cry for help.
##### when streak >= 3
- A {streak}-day streak looks like a maintainer pushing hotfixes straight from the gondola.

#### Corporate HR review
- Show this grid to your manager only if you want a sudden meeting titled "Quick Q1 Alignment."
- Human resources notices the suspicious clustering around Fridays and has begun cross-checking storm radar.
- Those blank weekday rows represent billable hours spent staring at trail cams under a desk lamp.
- A navy square on a Tuesday requires either personal time off or a coughing sound practiced in the mirror.
- Your out-of-office auto-reply deserves co-author credit on half the colored boxes in this matrix.
##### when days_since >= 14
- Two weeks of beige blanks and HR believes you finally moved back to the desk chair.
##### when days <= 3
- A handful of lone squares on the grid suggests someone opened the repo, renamed a file, and went home.

#### Color-coding anxiety
- Yellow means polite laps, orange means leg burn, and navy means somebody forgot where the parking lot was.
- The legend translates roughly from "mild breeze" to "sunburnt forehead" to "full structural knee debt."
- Those navy tiles look menacing, like the deep end of a pool nobody warned you was thirty-eight degrees.
- Orange sits right in that uncomfortable middle zone where you claim to be tired yet immediately load the chair again.
- Yellow squares keep the grid humble, like little sticky notes reminding you the wind chill won that day.
- Read left to right, the palette traces the bruise timeline of catching an edge in February.
##### when runs >= 15 and runs < 20
- {runs} runs flips a tile straight to navy, where ski patrol starts recognizing your jacket.
##### when runs >= 20
- Logging {runs} runs lights the tile navy so dark it nearly absorbs the blank week beside it.
##### when total_runs >= 100
- Passing {total_runs} runs turns the legend into a subtle warning label nobody at the lodge respects.

#### Gap weeks
- The wide blank stretches represent influenza, rent payments, and weekends spent staring dramatically at gray rain.
- Every empty strip between two navy tiles is a quiet monument to someone scheduling a wedding in January.
- Label those missing rows as strategic recovery blocks approved by your couch cushion.
- One blank column suggests a typo. Four in a row looks like a resume gap you blame on consulting.
- Empty space on this chart tastes remarkably like staying dry and paying zero dollars for base-lodge fries.
- Nobody asks what happened during the blank stretch if you stare directly at the single bright square beside it.

#### Architectural floor plans
- Zoom out slightly and this becomes the floor plan for a deeply impractical brutalist studio apartment.
- Every navy box is a structural load-bearing closet filled exclusively with damp boot liners.
- An interior designer would charge six thousand dollars to tile a bathroom backsplash with this palette.
- Those isolated yellow squares sit off in the corner like guest bedrooms nobody remembers turning on the heat for.
- Call it mid-century modern distress with a strong east-facing draft near February.

#### Horrible museum plaques
- Museum note: artist leaves large pale expanses to evoke the unbearable silence of a dry high-pressure ridge.
- Hanging in Wing Four directly beside an unframed receipt for four hours of resort parking.
- Critics remain divided on whether the scattered orange squares represent raw endurance or terrible time management.
- Notice the tension between the frantic navy cluster and the sudden void left by a minor fender bender.
- Audio guide track seven confirms the piece was completed entirely on weekends using bruised thumbs and borrowed wax.

## The empty space

### Stillness

#### Abandoned gear
- Your boot liners have formed a thriving ecosystem in the mudroom and it pays rent in mildew.
- One edge on your right ski has gone orange enough to qualify for a local art grant.
- Your goggles are still fogged from the last run. They kept the memory warm for you.
- The binding springs have forgotten they were ever asked to trust your ACL.
- Your helmet strap still tastes faintly of sunscreen and mild regret.
##### when days_since >= 30
- Thirty-plus days idle. Your skis are technically mid-century wall decor now.
- At {days_since} days, your wax has oxidized into the same compound used on church candles.
##### when days_since >= 60
- After {days_since} days, spiders have filed adverse possession on your pole baskets.

#### Soft indoor life
- You bought a scented candle named "Alpine Cedar" and stopped participating in actual altitudes.
- Your shins have healed so completely they barely flinch at a coffee table.
- You own $400 waterproof gloves and currently use them to carry lukewarm takeout across a driveway.
- The thermostat holds steady at 71 and your spirit has shrunk to match it.
- You described a brisk walk to the mailbox as "pretty raw out there."
##### when days_since >= 21
- Three weeks indoors. You now dress for the couch like a retired yacht broker.
##### when days_since >= 45
- Day {days_since} off snow. A slightly cold salad counts as winter exposure now.

#### Missing persons
- {mountain} filed a wellness check with the lifties. Nobody remembered your jacket color.
- Your car roof rack has been whistling through empty commutes like a grieving whale.
- The parking lot attendant thinks you transferred to a warmer municipality.
- Somewhere on a lower run, a patch of cord has stopped saving you a turn.
##### when days_since >= 30
- {days_since} days missing. The resort removed your milk carton after the second thaw.

#### The neglected pass
##### when passes >= 1
- Your plastic pass sits behind a grocery rewards card and absorbs its quiet shame.
- Every week off snow turns {pass_price} into an unusually expensive bookmark.
- The lanyard hangs off a doorknob like a medal from a war you only read about.
##### when passes >= 1 and behind >= 400
- Still {behind} in the hole while your pass accrues silence in your jacket pocket.
- {behind} unrecovered. Even a neglected gym membership sends a guilt email by now.
##### when passes >= 1 and pass_price >= 900
- You spent {pass_price} to sponsor other people's lift maintenance.
##### when passes = 0
- You skipped the season pass and banked {days_since} uninterrupted days of indoor peace.

#### Victorian mourning
- The boots stand by the radiator like a gentleman's shoes left out for a train that never arrived.
- Alas, the winter grows pale while thou remainest beneath a weighted blanket.
- Somewhere in the attic, a pair of merino socks waits by a frosted window for your return.
- You speak of last month's powder day with the hush usually reserved for a drowned uncle.
##### when days_since >= 60
- Two months have passed since {mountain}. The estate has quietly stopped airing out the shell pants.

#### Dust and pigeons
- A pigeon on the ledge outside has moved more vertical feet today than you have.
- Your closet holds three jackets designed for blizzards and one chair slowly disappearing under sweaters.
- Somewhere, a houseplant is dying of neglect and still pulling ahead of your ski season.
- A bowl of soup cooled on the stove while you stared at a wall. You called it rest.
- The hall radiator ticked four times and nobody answered the door.

#### Still lifes
- Flemish masters spent six years painting a bruised pear on a tablecloth. Your mudroom is free.
- A museum placard next to your ski bag would read "Optimism in Nylon, undated."
- Beige couch, gray sky, unopened hand-warmer packet. A triumph of domestic restraint.
- Even your landlord looks at your skis by the front door with faint disappointment.
- Nothing moves in this apartment except the microwave clock and the slow collapse of your cardio.

### The itch

#### Base-area webcams
- You opened the snow cam at 10:14 AM during a Zoom standup and called it "monitoring risk."
- Zooming in on a grainy pixel to decide if the line at the quad is "chill" is a wellness habit now.
- You refreshed the stake cam four times in nine minutes as if shame speeds up snowfall.
- Memorizing the exact shape of a pine branch under the summit camera is a sign.
- You watched strangers board a lift for six full minutes and nodded like a proud uncle.
##### when days_since >= 21
- After {days_since} days, you know the grooming tractor driver by the way he takes the left bend.
##### when days_since >= 45
- {days_since} days without a run. You are now emotionally attached to a webcam's lens flare.

#### Corporate Slack
- You typed "happy to circle back" while mentally skiing the left side of the trees.
- Your calendar says "Focus Time" and your browser says six open tabs of avalanche forecasts.
- Someone asked about Q2 deliverables and you silently calculated the driving time to {mountain}.
- Typing "sounds good" in Slack feels noticeably worse in socks than in cold air.
- Every deck slide looks vaguely like a cat track if you squint past the pie chart.
##### when days_since >= 30
- Day {days_since}. You have started grading coworkers by how fast they would unload a chairlift.

#### Phantom ski body
- Your shins are aching out of pure muscle memory for a buckle they haven't touched in weeks.
- You shifted your weight hard to the left turning down the cereal aisle.
- Your calves tensed at the sound of a plastic grocery bag tearing like Velcro.
- Every time a revolving door slows down, you reach sideways for a safety bar.
- Your thumb keeps flexing to check a glove pocket that holds nothing but a parking stub.
##### when days_since >= 30
- At {days_since} days idle, your knees have forgotten the sport and are starting to enjoy stairs.

#### Weather forecasts
- You checked three separate elevation models for a Tuesday storm you cannot attend.
- Reading "2 to 4 inches possible" hit harder than any text you received this week.
- You are bargaining with a pressure trough four states away like it owes you money.
- Checking the wind speed at 10,000 feet from a beige office chair is dignified behavior.
##### when behind >= 300
- Still {behind} short of breaking even, and the radar is mocking you in bright green.
##### when days_since >= 60
- {days_since} days since your last turn. You now get goosebumps from a low-pressure map alone.

#### Feral squirrels and other omens
- A squirrel stared through your window holding a walnut like he had better weekend plans.
- Three crows sat on the power line and reviewed your seasonal attendance with total silence.
- A moth has been circling the hallway bulb since Tuesday with more follow-through than you.
- The thermostat clicked on at 7:02 AM and sounded suspiciously like a lift clutch engaging.
- A seagull in a strip-mall parking lot banked cleaner than your last three linked turns.

#### Cross-examination
- Under oath, you could not explain why you drove past four grocery stores looking at clouds.
- The prosecutor presents Exhibit A: a 47-tab browser window titled "just checking base depth."
- Your alibi for missing {mountain} falls apart the second anyone checks your couch cushion dent.
- You keep swearing you'll go next {weekday}. The bailiff has stopped taking notes.
##### when days_since >= 30
- After {days_since} days, the jury is asking why you still wear the parking-pass sticker on the windshield.

### Fresh snow

#### Preseason delusions
- Zero days logged and you already mentally penciled in thirty-two.
- In October you genuinely believed you would stretch every evening.
- Right now your average day is priceless, mostly because you have not had one.
##### when passes >= 1
- You bought a pass like you were suddenly going to become someone who owns a foam roller.
- Buying a pass before checking your winter calendar is a bold creative choice.
##### when passes >= 1 and pass_price >= 1000
- {pass_price} down, zero vertical feet up. High-trust relationship with a plastic card.
- Paying {pass_price} in advance to prove to yourself you still like the outdoors.
##### when passes >= 2
- Multiple passes, zero days. You are running a regional tourism charity.
- You stacked extra passes before confirming your knees still speak to you.

#### Unworn equipment
- Your new gloves still have the little plastic hook connecting them like handcuffs of hope.
- Zero scuffs on the topsheets. A collector would keep you in the original box.
- Your neck gaiter smells like laundry detergent instead of old coffee and regret.
- The boots still squeak loudly enough to alert every elk within a mile.
- Zero bruises on either shin. Enjoy the brief era of normal-looking legs.
##### when passes >= 1 and pass_price >= 800
- {pass_price} spent and your bindings are still living in factory cellophane mentally.

#### Day-ticket roulette
##### when passes = 0
- Zero days, zero pass, total freedom to pay {ticket_price} on a whim and pretend it was spontaneous.
- No pass hanging over you. You can wait until the snow is good or your standards drop.
- Uncommitted and unbilled. Keep your wallet light and your excuses vague.
- Buying day tickets at {ticket_price} works right up until your third sunny Saturday.
- Nothing on the tab yet. Enjoy the one week you still agree with the resort's pricing department.

#### Morning-person fiction
- Somewhere a 5:15 AM alarm is resting peacefully, unaware of the betrayal coming.
- You bought an insulated thermos specifically for dawn drives you have not taken.
- Zero mornings ruined by a frozen windshield scraper yet. A delicate truce.
- Pre-packing the trunk the night before is very cute before January actually starts.
##### when passes >= 2
- Holding multiple passes means several different mountains get to watch you sleep past 9 AM.

#### Fresh notebooks and other lies
- A blank planner, a crisp pass, and an untouched jar of chia seeds walk into a January.
- You have the exact energy of someone who just bought a sourdough starter named Barnaby.
- Right now this app holds the same promise as a hardcover journal stopped on page four.
- Untouched equipment always looks noble right before the laundry piles on top of it.
- Buying a flute at thirty-two felt a lot like this, for about nine days.

#### Renaissance optimism
- Every cathedral started as one guy drawing an ambitious dome on expensive parchment.
- A blank season has the quiet menace of a fresh fresco before the priest changes his mind.
- Municipal officials cut ribbons over empty parking lots with this exact level of confidence.
- An architect handed the client a drawing with zero puddles and zero traffic. Look familiar.
- Medieval monks illuminated whole borders for calendars nobody actually followed.

#### Unsolicited wildlife
- A possum under the porch has already logged more outdoor winter hours than you.
- Two harbor seals are floating in icy water right now without a $900 jacket between them.
- Somewhere a Canadian goose is preparing to ruin a pedestrian's entire commute.
- The spider in your basement corner has a stronger grasp of patience than you do.
- Zero ski days, zero bear encounters. Technically your safety metrics are flawless.

## The leaderboard

### The rivalry

#### Forensic run audits
- If a friend logs 28 runs on a day the lifts closed at 1 PM, request raw telemetry.
- Nobody checks the magic carpet into a run total except people with weak boundaries.
- "Lapping the quad" is doing heroic legal work in somebody's spreadsheet right now.
- Ask any friend how many of their logged runs actually ended at the summit. Watch their eyes.
- Self-reported ski stats carry the same credibility as a fisherman holding his hands apart.
##### when total_runs >= 100
- {total_runs} runs logged. At least two friends are quietly running an audit on your bathroom breaks.
- Triple digits ({total_runs}) invites the kind of scrutiny usually reserved for tax shelters.

#### Petty sabotage
- Offer to drive your rival to {mountain} and leave the heated seat subtly off on their side.
- Pointing a friend toward a "hidden stash" that ends in a flat traverse is basic civic hygiene.
- Move their alarm back nine minutes and claim the cell tower shifted time zones.
- If they're beating your per-run cost, casually invite them to a very slow lunch.
- Never share your good parking spot with someone within two days of your lead.
##### when streak >= 3
- A {streak}-day streak is how you lose carpool privileges and gain enemies.
- {streak} days running. Your friends are hoping your bindings catch a mystery creak.

#### Olympic doping energy
- Demand a sealed urine cup and a lift-ticket stub before honoring any leaderboard crown.
- A friend dropping to $4 a run deserves a Swiss tribunal and a provisional asterisk.
- The podium stays unofficial until someone checks the RFID gates and your lunch receipts.
- Every suspiciously cheap season ends with a tearful press conference in a hotel ballroom.
- We do not ban rivals here. We just silently question their altitude claims.
##### when per_run <= 6
- {per_run} a run is the kind of suspiciously clean number that triggers an international inquiry.
##### when total_runs >= 100
- {total_runs} runs on the board. The anti-doping van is circling your driveway.

#### Empty podium
- Invite a friend so you have someone specific to feel faintly superior to on Mondays.
- A solo leaderboard leaves you undefeated against a room full of houseplants.
- Nothing sharpens winter math like a close friend bragging about a half-day in flat light.
- Bring your ski buddies in. Somebody has to carry the group's bad cost-per-run average.
##### when days = 0
- Zero days logged and already studying the standings like a retired scout.
- You are currently tied for first with every chair in your living room.
##### when passes = 0
- You skipped the pass and entered the rankings on pure day-ticket audacity.

#### Group-chat diplomacy
- "Just chill laps today" translates directly to "I am quietly trying to ruin your knees."
- Leaving a friend's trail-map screenshot on read for four hours is a legitimate strategy.
- Watch out for anyone cropping the timestamp off a summit selfie.
- A rival claiming they skipped lunch to ski through is definitely eating a pocket burrito on the quad.
##### when days >= 10
- {days} days in. Half the group chat has muted you until April.
- At {days} days, your friends stop asking how the snow is and start asking if you still have a job.

#### HOA and courtroom energy
- Treat the top spot like a contested hedge height on a suburban cul-de-sac.
- Your rival's claim to the powder stash has been referred to binding arbitration.
- Issue a cease-and-desist the next time someone counts the catwalk back to the lot as a full run.
- Custody of the good front passenger seat rotates every three logged days, effective immediately.
- Send your friend's leaderboard standing to their accountant with zero context.

#### Competitive animals
- Two seagulls fighting over half a waffle iron show more sportsmanship than this friend group.
- A raccoon washing a single grape in a puddle has fewer trust issues than skiers tracking runs.
- Feral ducks claim territorial dominance over a pond with less passive aggression than a group chat.
- A bowling pigeon would beat half these people on consistency and footwear compliance.
- Somewhere two geese are staring each other down over a patch of wet grass. Same vibe.
