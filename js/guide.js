// ===== GUIDE.JS — Brawl Guide: Brawler + Game Mode tips =====

let guideLoaded = false;
let guideBrawlers = [];

// Game modes for dropdown
const GUIDE_MODES = [
    'Gem Grab',
    'Brawl Ball',
    'Showdown',
    'Heist',
    'Bounty',
    'Hot Zone',
    'Knockout',
    'Duels'
];

// ===== GUIDE DATA =====
// Structure: brawlerName -> gameMode -> [tips]
const BRAWL_GUIDES = {
    'Shelly': {
        'Gem Grab': [
            'Stay near the middle and control the gem mine with your wide attack.',
            'Save your Super to knock back enemies who try to push.',
            'Play as a semi-tank — collect gems and fall back when you have many.'
        ],
        'Brawl Ball': [
            'Use Super to break walls in front of the goal and open up shot angles.',
            'Great as a defender — knockback from Super stops attackers.',
            'Run with the ball near walls and use Super to clear a path.'
        ],
        'Showdown': [
            'Hide in bushes and surprise enemies with full damage at close range.',
            'Collect power cubes early and avoid open areas.',
            'Save Super until someone gets close — a close-range Super kills most brawlers.'
        ],
        'Heist': [
            'Super does good damage to the safe — save it for pushing.',
            'Defend by standing near the safe and knocking back attackers.',
            'Break walls with Super to give your team an open path.'
        ],
        'Bounty': [
            'Avoid open areas — Shelly is weak at long range.',
            'Stick to bushes and wait for enemies to come close.',
            'Not the best pick for Bounty — switch if possible.'
        ],
        'Hot Zone': [
            'Stand in the zone and use Super to push enemies away.',
            'Great on tight Hot Zone maps with lots of bushes.',
            'Control the zone by threatening with Super at close range.'
        ],
        'Knockout': [
            'Play carefully and look for bushes near the center.',
            'Save Super for the decisive fight — a good Super can win the round.',
            'Avoid being the first to engage — let enemies come to you.'
        ],
        'Duels': [
            'Best against tanks and close-range brawlers — avoid sharpshooters.',
            'Use bushes and walls to your advantage.',
            'Charge Super quickly and finish with a powerful Super hit.'
        ]
    },
    'Colt': {
        'Gem Grab': [
            'Stay behind your tank and shoot down enemies from range.',
            'Break walls with Super to give your team better sight lines.',
            'Aim carefully — Colt\'s DPS is enormous if all shots hit.'
        ],
        'Brawl Ball': [
            'Use Super to destroy walls and open direct shot lines to the goal.',
            'Play as a fast striker — run with the ball and shoot through opponents.',
            'Keep distance from tanks and dodge with your fast movement.'
        ],
        'Showdown': [
            'Keep distance and chip-damage enemies — avoid close combat.',
            'With power cubes Colt becomes extremely dangerous — collect early.',
            'Break walls to remove hiding spots for bush-campers.'
        ],
        'Heist': [
            'Colt\'s DPS on the safe is incredible — focus on shooting it.',
            'Break all walls with Super to open straight lines to the safe.',
            'One of the best Heist brawlers — play aggressively.'
        ],
        'Bounty': [
            'Perfect Bounty brawler — keep distance and pick off kills.',
            'Aim with precision — every miss costs you.',
            'Control sight lines and force enemies to take detours.'
        ],
        'Hot Zone': [
            'Break walls around the zone to remove cover.',
            'Keep distance and shoot enemies trying to take the zone.',
            'Not the best in Hot Zone — better as lane control.'
        ],
        'Knockout': [
            'Strong sight lines and good burst — pick off an enemy early.',
            'Break walls to expose enemies behind cover.',
            'Play behind your team and focus damage.'
        ],
        'Duels': [
            'Keep distance and aim carefully — Colt wins at range.',
            'Break walls early with Super to remove cover.',
            'Strafe while shooting — make yourself harder to hit.'
        ]
    },
    'Bull': {
        'Gem Grab': [
            'Control the middle with your high HP and close-range damage.',
            'Collect gems and fall back — Bull is hard to kill in close combat.',
            'Use Super to escape if you have many gems and low HP.'
        ],
        'Brawl Ball': [
            'Bull is one of the best in Brawl Ball — tank + ball is dangerous.',
            'Use Super to charge past the defense with the ball.',
            'Stand in front of the goal as defender and kill anyone who comes close.'
        ],
        'Showdown': [
            'Bush-camping with Bull is a classic — hide and surprise.',
            'Bull\'s Super can save you from dangerous situations.',
            'Collect power cubes and become an unkillable close-range machine.'
        ],
        'Heist': [
            'Charge with Super straight at the safe — one of the best Heist strategies.',
            'Bull\'s close-range DPS destroys safes quickly.',
            'Protect your own safe by standing near it.'
        ],
        'Bounty': [
            'Not optimal — Bull has trouble reaching enemies in Bounty.',
            'If you must, stay in bushes and wait for overconfident enemies.',
            'Avoid open Bounty maps — switch to another brawler.'
        ],
        'Hot Zone': [
            'Stand in the zone and tank — Bull holds zones well.',
            'Use Super to knock enemies away from the zone.',
            'Best on tight Hot Zone maps with bushes.'
        ],
        'Knockout': [
            'Rush down weak enemies with your high burst damage.',
            'Save Super to close distance quickly.',
            'Avoid getting kited by long-range brawlers.'
        ],
        'Duels': [
            'Dominant against other close-range brawlers.',
            'Use bushes to get close without taking damage.',
            'Bull\'s double shotgun blasts kill most brawlers quickly in close combat.'
        ]
    },
    'Nita': {
        'Gem Grab': [
            'The bear controls the middle — send it forward to tank.',
            'Collect gems while the bear distracts the enemy.',
            'Nita\'s wide attack hits easily in tight Gem Grab maps.'
        ],
        'Brawl Ball': [
            'The bear can block goals and distract defenders.',
            'Shoot wide and charge Super fast — the bear changes the game.',
            'Great as a mid-lane controller with bear support.'
        ],
        'Showdown': [
            'The bear gives you a big advantage in 1v1 situations.',
            'Play aggressively with the bear as your bodyguard.',
            'Heal the bear with Star Power to keep it alive longer.'
        ],
        'Heist': [
            'Send the bear at the safe — it does good damage.',
            'Use the bear as a distraction while you shoot the safe.',
            'Great as a defensive brawler with the bear as a guard.'
        ],
        'Bounty': [
            'The bear can chase enemies and force them out of position.',
            'Nita\'s wide attack makes her decent in Bounty.',
            'Place the bear strategically to control an area.'
        ],
        'Hot Zone': [
            'The bear in the zone forces enemies to deal with it.',
            'Perfect for controlling Hot Zone — bear + attack = area denial.',
            'One of the better brawlers in Hot Zone.'
        ],
        'Knockout': [
            'The bear gives a numerical advantage — essentially 4 vs 3.',
            'Charge Super quickly and get the bear out early.',
            'The bear can force enemies out of cover.'
        ],
        'Duels': [
            'The bear gives you a huge advantage in Duels.',
            'The enemy has to deal with both you and the bear.',
            'Heal the bear while it tanks for maximum dominance.'
        ]
    },
    'Jessie': {
        'Gem Grab': [
            'Place the turret at the gem mine for area denial.',
            'Jessie\'s bouncing shots are perfect in tight Gem Grab maps.',
            'The turret draws aggro and gives your team room to play.'
        ],
        'Brawl Ball': [
            'The turret at the goal makes it hard for enemies to score.',
            'Bouncing shots hit easily when enemies clump together.',
            'Repair the turret by shooting it with your attack.'
        ],
        'Showdown': [
            'The turret gives you an advantage in the final circles.',
            'Place the turret strategically and play around it.',
            'Jessie is stronger late in the match with turret + power cubes.'
        ],
        'Heist': [
            'Place the turret so it shoots the safe.',
            'The turret does constant damage — great for chipping the safe.',
            'Protect your safe with the turret as an extra defender.'
        ],
        'Bounty': [
            'Bouncing shots punish enemies standing close together.',
            'The turret controls an area and forces enemies to move.',
            'Decent in Bounty but not optimal — better options exist.'
        ],
        'Hot Zone': [
            'The turret in the zone forces enemies to focus it instead of you.',
            'One of the best brawlers in Hot Zone with turret control.',
            'Bouncing shots + turret = massive area denial.'
        ],
        'Knockout': [
            'The turret provides extra firepower — like a fourth player.',
            'Place it in cover and let it chip enemies.',
            'Bouncing shots can unexpectedly hit enemies behind cover.'
        ],
        'Duels': [
            'The turret gives you a big advantage in 1v1.',
            'Place the turret and play around it — force the enemy to choose targets.',
            'Repair the turret constantly to keep it alive.'
        ]
    },
    'Brock': {
        'Gem Grab': [
            'Control lanes with long-range shots.',
            'Super destroys walls and opens up the map — timing is key.',
            'Stay behind your team and poke enemies out of position.'
        ],
        'Brawl Ball': [
            'Break walls in front of the goal with Super — open shot lines.',
            'Great as support — keep enemies away from the ball.',
            'Avoid carrying the ball — Brock is better as a shooter.'
        ],
        'Showdown': [
            'Keep distance and chip damage with rockets.',
            'Super destroys walls — remove bush-campers\' hiding spots.',
            'Brock is strong with power cubes thanks to his already high damage.'
        ],
        'Heist': [
            'Rockets do great damage to the safe from range.',
            'Break walls to get direct line of sight on the safe.',
            'Super on the safe does enormous damage.'
        ],
        'Bounty': [
            'One of the best Bounty brawlers — long range + high damage.',
            'Control sight lines and pick off kills from a safe distance.',
            'Aim where the enemy will be, not where they are.'
        ],
        'Hot Zone': [
            'Break walls around the zone to expose enemies.',
            'Super can clear an entire zone of enemies.',
            'Keep distance and shoot enemies trying to take the zone.'
        ],
        'Knockout': [
            'Strong in Knockout — one rocket can make a huge difference.',
            'Break walls early to remove cover.',
            'Play behind your team and focus one enemy at a time.'
        ],
        'Duels': [
            'Dominates on open maps with his range.',
            'Dodge enemy shots and counter with precision.',
            'Super can finish Duels matches quickly.'
        ]
    },
    'El Primo': {
        'Gem Grab': [
            'Tank the middle and collect gems — El Primo has the HP for it.',
            'Super can be used to escape with gems or kill the gem carrier.',
            'Play aggressively in the middle but fall back when you have 7+ gems.'
        ],
        'Brawl Ball': [
            'THE BEST Brawl Ball brawler — Super with ball = guaranteed goal.',
            'Tank the ball, build Super, jump into the goal.',
            'Block enemies\' path and push them away with Super.'
        ],
        'Showdown': [
            'Bush-camp and collect power cubes early.',
            'With cubes El Primo becomes an unkillable machine.',
            'Super can jump onto weak enemies or escape the zone.'
        ],
        'Heist': [
            'Super straight onto the safe does good damage.',
            'Tank in front of the safe and punch it — high DPS in close range.',
            'Less effective without a clear path to the safe.'
        ],
        'Bounty': [
            'Tough in Bounty — too easy to get kited.',
            'Avoid Bounty with El Primo if possible.',
            'If you must, hide in bushes and jump-surprise enemies.'
        ],
        'Hot Zone': [
            'Tank the zone with your high HP.',
            'Super can clear the zone of enemies.',
            'Great on tight Hot Zone maps where enemies can\'t escape.'
        ],
        'Knockout': [
            'Super can isolate and kill an enemy early.',
            'Play aggressively but smart — don\'t die without getting a kill.',
            'Combo: Super in, kill one, then it\'s 3v2.'
        ],
        'Duels': [
            'Dominant against most brawlers in close range.',
            'Close the distance and brawl — El Primo wins in close combat.',
            'Super can surprise-kill enemies trying to keep distance.'
        ]
    },
    'Poco': {
        'Gem Grab': [
            'Poco is KING in Gem Grab — heal your team constantly.',
            'Collect gems in the middle while healing tanks in front of you.',
            'Super heals through walls — save teammates in trouble.'
        ],
        'Brawl Ball': [
            'Heal your tank carrying the ball — you are a team.',
            'Poco\'s wide attack controls large areas.',
            'Super at the right moment can swing an entire fight.'
        ],
        'Showdown': [
            'Poco is weak in solo Showdown — avoid if possible.',
            'In duo Showdown, heal your partner constantly.',
            'Chip damage over time — Poco rarely kills quickly.'
        ],
        'Heist': [
            'Heal your team while they push the safe.',
            'Poco does little damage to the safe — focus on support.',
            'Better in defensive Heist comps.'
        ],
        'Bounty': [
            'Wide attack hits easily — great for poking.',
            'Heal teammates who took damage to prevent kills.',
            'Poco as support in Bounty can be surprisingly good.'
        ],
        'Hot Zone': [
            'Heal the team in the zone — keep everyone alive.',
            'Wide attack controls zones effectively.',
            'Poco + tank in Hot Zone is a very strong combo.'
        ],
        'Knockout': [
            'Heal the team to keep everyone alive throughout the round.',
            'Poco\'s healing can decide close rounds.',
            'Play behind the team and focus on supporting.'
        ],
        'Duels': [
            'Weak in Duels — Poco has low burst damage.',
            'Healing doesn\'t help much in 1v1.',
            'Avoid Duels with Poco if possible.'
        ]
    },
    'Rosa': {
        'Gem Grab': [
            'Perfect Gem Grab tank — control the middle with shield.',
            'Activate Super before entering fights.',
            'Rosa in bushes at the gem mine is extremely hard to deal with.'
        ],
        'Brawl Ball': [
            'Tank the ball with shield active — run through the defense.',
            'Rosa dominates in bushes near the goal.',
            'Shield + close-range damage = Brawl Ball machine.'
        ],
        'Showdown': [
            'Rosa with shield and power cubes is nearly unkillable.',
            'Control bushes and punish anyone who comes close.',
            'Collect cubes early and dominate the final circle.'
        ],
        'Heist': [
            'Tank forward with shield and punch the safe.',
            'Rosa does great close-range DPS on the safe.',
            'Protect your safe with shield active.'
        ],
        'Bounty': [
            'Tough in Bounty — too short range.',
            'Can work on bushy Bounty maps.',
            'Better to switch to another brawler in Bounty.'
        ],
        'Hot Zone': [
            'Rosa tanks the zone incredibly well with shield.',
            'One of the best Hot Zone brawlers.',
            'Activate shield and stand in the zone — enemies can\'t move you.'
        ],
        'Knockout': [
            'Shield gives you a big advantage in first fights.',
            'Rush down enemies with shield active.',
            'Great as an aggro tank in the Knockout team.'
        ],
        'Duels': [
            'Dominant in close range with shield.',
            'Charge Super quickly and activate for every fight.',
            'Hard to kill 1v1 with shield active.'
        ]
    },
    'Spike': {
        'Gem Grab': [
            'Spike\'s splash damage controls the middle perfectly.',
            'Super slows down enemies — perfect for catching the gem carrier.',
            'One of the best Gem Grab brawlers overall.'
        ],
        'Brawl Ball': [
            'Super at the goal prevents enemies from scoring.',
            'Splash damage punishes clustered enemies.',
            'Spike controls Brawl Ball matches with his Super.'
        ],
        'Showdown': [
            'Incredibly strong in Showdown — high damage and great control.',
            'Super catches enemies and makes them easy targets.',
            'Aim slightly to the side of enemies to hit with splinters.'
        ],
        'Heist': [
            'Splash damage on the safe + Super does enormous damage.',
            'Super on the safe slows enemies trying to defend.',
            'Spike does consistently good damage in Heist.'
        ],
        'Bounty': [
            'Great poke damage with splinter shots.',
            'Super catches enemies in open areas.',
            'Spike works well in Bounty on most maps.'
        ],
        'Hot Zone': [
            'Super in the zone = total control.',
            'Splash damage makes it hard for enemies to stand in the zone.',
            'One of the absolute best in Hot Zone.'
        ],
        'Knockout': [
            'High burst potential with well-placed shots.',
            'Super can catch enemies and give your team free kills.',
            'Play mid-range and control with splash.'
        ],
        'Duels': [
            'Very strong in Duels — high damage + slow Super.',
            'Aim splinter shots to maximize damage.',
            'Super in Duels is almost a guaranteed kill.'
        ]
    },
    'Crow': {
        'Gem Grab': [
            'Poison everyone — prevent enemies from healing.',
            'Crow is an annoyance — chip damage and force enemies to fall back.',
            'Super can finish weak enemies or escape with gems.'
        ],
        'Brawl Ball': [
            'Poison the ball carrier — they can\'t heal and become an easy target.',
            'Super can jump over defenders and score.',
            'Crow controls the tempo in Brawl Ball with his poison.'
        ],
        'Showdown': [
            'Crow\'s best game mode — chip damage and poke the entire match.',
            'Escape with Super if you get into trouble.',
            'Poison everyone and wait until they are weak.'
        ],
        'Heist': [
            'Not optimal in Heist — too little DPS on the safe.',
            'Better as a defender — poison attackers.',
            'Switch to a better Heist brawler if possible.'
        ],
        'Bounty': [
            'Excellent in Bounty — constant chip damage earns stars.',
            'Poison everyone and collect kills on weak enemies.',
            'Super to finish or escape — perfect Bounty kit.'
        ],
        'Hot Zone': [
            'Poison enemies in the zone — they have to fall back to heal.',
            'Crow controls zones indirectly through poison pressure.',
            'Not the best but decent with the right team.'
        ],
        'Knockout': [
            'Chip damage weakens enemies for the team to finish.',
            'Super to finish the last enemy.',
            'Great as a support damage dealer in Knockout.'
        ],
        'Duels': [
            'Dominant in Duels — constant poison prevents healing.',
            'Keep distance and chip, finish with Super.',
            'Crow is one of the best Duels brawlers.'
        ]
    },
    'Leon': {
        'Gem Grab': [
            'Use invisibility to sneak in and kill the gem carrier.',
            'Leon works as an assassin — pick off kills and fall back.',
            'Close the distance with Super before attacking.'
        ],
        'Brawl Ball': [
            'Invisible with ball = surprise goal.',
            'Leon can sneak past the entire defense.',
            'High burst damage kills defenders quickly.'
        ],
        'Showdown': [
            'Leon\'s best game mode — sneak up on weak enemies.',
            'Invisibility gives you total choice of engagements.',
            'Avoid revealing yourself until you are in kill range.'
        ],
        'Heist': [
            'Sneak in invisible and surprise at the safe.',
            'High close-range DPS — great against the safe.',
            'Better as a surprise pusher than a constant damage dealer.'
        ],
        'Bounty': [
            'Sneak in and pick off kills — perfect Bounty assassin.',
            'Leon\'s ranged damage is decent for poking too.',
            'Super in, kill, run out.'
        ],
        'Hot Zone': [
            'Not optimal in Hot Zone — Leon wants to assassinate, not hold zones.',
            'Can work as a flanker who kills enemies outside the zone.',
            'Better options exist for Hot Zone.'
        ],
        'Knockout': [
            'Invisibility gives you a free first kill.',
            'Leon in Knockout is extremely dangerous — sneak and kill.',
            'Play patient until Super is charged, then strike.'
        ],
        'Duels': [
            'Invisibility gives you an advantage in every fight.',
            'Close the distance invisibly and burst down the enemy.',
            'One of the strongest Duels brawlers.'
        ]
    },
    'Mortis': {
        'Gem Grab': [
            'Dash and pick up gems from dead enemies.',
            'Mortis hunts throwers and weak brawlers — avoid tanks.',
            'Save Super for healing — it keeps you alive.'
        ],
        'Brawl Ball': [
            'Mortis + ball = trick dribbling through the entire team.',
            'Dash past defenders and score.',
            'One of the most entertaining Brawl Ball brawlers.'
        ],
        'Showdown': [
            'Hunt weak brawlers and throwers.',
            'Avoid tanks like Bull and El Primo.',
            'Mortis requires skill — dash smart, not wastefully.'
        ],
        'Heist': [
            'Not good in Heist — avoid.',
            'Mortis does too little DPS on the safe.',
            'Switch to another brawler for Heist.'
        ],
        'Bounty': [
            'Great as an assassin — dash in, kill, dash out.',
            'Hunt snipers like Piper and Brock.',
            'Super for healing after a kill.'
        ],
        'Hot Zone': [
            'Not optimal — Mortis doesn\'t want to stand still in zones.',
            'Can flank and kill enemies controlling the zone.',
            'Better options exist.'
        ],
        'Knockout': [
            'Risky but rewarding — dash in and get an early kill.',
            'Mortis requires perfect timing in Knockout.',
            'Save Super for healing after engagements.'
        ],
        'Duels': [
            'Strong against squishies, weak against tanks.',
            'Dash and dodge shots — outplay the enemy.',
            'Healing Super makes Mortis hard to kill in Duels.'
        ]
    },
    'Piper': {
        'Gem Grab': [
            'Control lanes with long range.',
            'Piper dominates open Gem Grab maps.',
            'Super to escape if enemies close the distance.'
        ],
        'Brawl Ball': [
            'Not optimal — Piper doesn\'t like close combat.',
            'Can work on open Brawl Ball maps.',
            'Break walls with teammates and pick off kills from range.'
        ],
        'Showdown': [
            'Keep distance and snipe — Piper does enormous damage at range.',
            'Super to escape if someone closes the distance.',
            'Strong on open Showdown maps.'
        ],
        'Heist': [
            'Not good in Heist — too little DPS on the safe.',
            'Can control lanes but contributes little to the objective.',
            'Switch to a better Heist brawler.'
        ],
        'Bounty': [
            'THE BEST Bounty brawler — long range + high damage.',
            'Control the mid line and pick off kills.',
            'Super saves you from assassins.'
        ],
        'Hot Zone': [
            'Control zones from range — shoot those who try to take them.',
            'Not the best in Hot Zone but works.',
            'Better on open Hot Zone maps.'
        ],
        'Knockout': [
            'Excellent in Knockout — a good snipe can win the round.',
            'Pick off the most dangerous enemy first.',
            'Play behind your team and snipe.'
        ],
        'Duels': [
            'Strong in Duels if you keep distance.',
            'Super to escape if the enemy closes in.',
            'Practice predicting enemy movements.'
        ]
    },
    'Frank': {
        'Gem Grab': [
            'Tank the middle — Frank\'s HP and stun are perfect.',
            'Super stuns entire teams — game-changing in group fights.',
            'Be patient — Frank\'s attack has a delay.'
        ],
        'Brawl Ball': [
            'Frank\'s Super stuns + knocks — perfect for stopping attackers.',
            'Tank the ball through and let the team follow.',
            'Stun the entire defense and score.'
        ],
        'Showdown': [
            'Frank is better in team modes but can work in Showdown.',
            'His stun is strong against individual enemies.',
            'Avoid getting kited by ranged brawlers.'
        ],
        'Heist': [
            'Frank\'s attack does area damage — decent against the safe.',
            'Stun attackers trying to reach your safe.',
            'Great as a defensive Heist tank.'
        ],
        'Bounty': [
            'Not optimal — Frank is too slow for Bounty.',
            'Super can stun groups but Frank often dies on the way.',
            'Better options exist.'
        ],
        'Hot Zone': [
            'Stand in the zone and tank — stun enemies who challenge you.',
            'Frank holds zones well with his HP.',
            'Super clears the zone of all enemies.'
        ],
        'Knockout': [
            'Stun can turn the entire round.',
            'Play carefully and wait for the right stun opportunity.',
            'Frank\'s high HP makes him hard to kill quickly.'
        ],
        'Duels': [
            'Strong against other tanks in Duels.',
            'Stun + attack combo does enormous burst.',
            'Avoid fast brawlers who can kite you.'
        ]
    },
    'Dynamike': {
        'Gem Grab': [
            'Throw dynamite at chokepoints and the gem mine.',
            'Super does massive damage to groups.',
            'Stay behind walls and throw over them.'
        ],
        'Brawl Ball': [
            'Area denial in front of the goal — dynamite prevents pushes.',
            'Super can clear the entire defense.',
            'Avoid close combat — Dynamike dies quickly.'
        ],
        'Showdown': [
            'Dynamike\'s Super can instant-kill most brawlers.',
            'Dyna-Jump Star Power gives extremely fun mobility.',
            'Play defensively and throw dynamite from a safe distance.'
        ],
        'Heist': [
            'Super does enormous damage to the safe!',
            'Dynamike is one of the best Heist brawlers.',
            'Throw dynamite constantly at the safe from range.'
        ],
        'Bounty': [
            'Great in Bounty with area denial and poke.',
            'Throw dynamite in sight lines to control.',
            'Super can kill sniper groups.'
        ],
        'Hot Zone': [
            'Area denial in the zone — dynamite makes it hard to stand still.',
            'Super clears the entire zone instantly.',
            'Great in Hot Zone with proper positioning.'
        ],
        'Knockout': [
            'Dynamite at chokepoints forces enemies to move.',
            'Super can kill enemies behind cover.',
            'Play back and bombard.'
        ],
        'Duels': [
            'Tough in Duels — the enemy can dodge dynamite.',
            'Requires good prediction to hit.',
            'Super is your best chance to win.'
        ]
    },
    'Bo': {
        'Gem Grab': [
            'Bo\'s mines control the gem mine perfectly.',
            'Place mines at chokepoints to catch enemies.',
            'Totem gadget (Super Totem) charges the team\'s Supers.'
        ],
        'Brawl Ball': [
            'Mines in front of the goal prevent enemies from scoring.',
            'Bo\'s wide shots control the mid lane.',
            'Snare a Bear Star Power stuns enemies at mines.'
        ],
        'Showdown': [
            'Place mines in bushes — enemies walk into traps.',
            'Bo\'s attack is decent at medium range.',
            'Mines control areas and force enemies to be careful.'
        ],
        'Heist': [
            'Mines at the safe do damage and provide control.',
            'Great as a defensive brawler — mines protect.',
            'Decent but not optimal for Heist.'
        ],
        'Bounty': [
            'Mines in sight lines make Bounty maps dangerous.',
            'Bo\'s poke damage is good in Bounty.',
            'Control mid with attack + mines.'
        ],
        'Hot Zone': [
            'Mines in the zone make it dangerous to stand there.',
            'Great area denial with mines + attack.',
            'A good Bo player dominates Hot Zone.'
        ],
        'Knockout': [
            'Mines force enemies out of cover.',
            'Snare a Bear stun + team follow-up = guaranteed kill.',
            'Great as a control brawler in Knockout.'
        ],
        'Duels': [
            'Mines give you an advantage in Duels.',
            'Place mines and force the enemy to go around them.',
            'Decent in Duels with good mine placements.'
        ]
    },
    'Tick': {
        'Gem Grab': [
            'Tick\'s mines control the gem mine from a safe distance.',
            'Best area denial brawler in Gem Grab.',
            'Super (the head) chases the gem carrier — perfect timing can win the match.'
        ],
        'Brawl Ball': [
            'Mines in front of the goal make it impossible to push.',
            'Tick controls Brawl Ball but gets few direct kills.',
            'Super can stop ball carriers.'
        ],
        'Showdown': [
            'Tick is the weakest in Showdown — avoid.',
            'Lowest HP in the game makes Showdown dangerous.',
            'If you must, keep extreme distance.'
        ],
        'Heist': [
            'Mines do damage to the safe but slowly.',
            'Better as a defender — mines protect the safe.',
            'Not optimal for Heist.'
        ],
        'Bounty': [
            'Great area denial in Bounty — mines control the map.',
            'Super chases enemies with stars.',
            'Play extremely defensively.'
        ],
        'Hot Zone': [
            'Mines in the zone make it impossible to stand there.',
            'One of the best Hot Zone brawlers.',
            'Control zones without being near them.'
        ],
        'Knockout': [
            'Mines force enemies out of cover.',
            'Super can finish low-HP enemies.',
            'Play far back and bombard.'
        ],
        'Duels': [
            'Tough in Duels — the enemy can rush you.',
            'Tick has trouble surviving in 1v1.',
            'Avoid Duels with Tick.'
        ]
    },
    'Emz': {
        'Gem Grab': [
            'Emz controls the middle with her medium-range spray.',
            'Super slows and damages — perfect for defending gems.',
            'Keep enemies at sweet spot distance for max damage.'
        ],
        'Brawl Ball': [
            'Super stops enemies from pushing with the ball.',
            'Emz controls large areas with her attack.',
            'Great defensive brawler in Brawl Ball.'
        ],
        'Showdown': [
            'Emz is decent in Showdown — good control.',
            'Super catches aggressive enemies.',
            'Keep distance and spray damage.'
        ],
        'Heist': [
            'Decent DPS on the safe with constant spray.',
            'Super slows down attackers.',
            'Works but not optimal in Heist.'
        ],
        'Bounty': [
            'Great zone control in Bounty with spray.',
            'Super prevents enemies from pushing.',
            'Emz is solid in Bounty on the right maps.'
        ],
        'Hot Zone': [
            'ONE OF THE BEST in Hot Zone — spray + Super = total control.',
            'Emz dominates zones with her area damage.',
            'Super in the zone forces all enemies to fall back.'
        ],
        'Knockout': [
            'Control mid with spray and force enemies out of position.',
            'Super at the right moment can catch the entire team.',
            'Great as a control brawler.'
        ],
        'Duels': [
            'Decent in Duels — keep sweet spot distance.',
            'Super gives you an advantage in close engagements.',
            'Works against most brawlers.'
        ]
    },
    'Stu': {
        'Gem Grab': [
            'Dash around and pick up gems — Stu is extremely mobile.',
            'Super charges from a single hit — dash constantly!',
            'The fire trail does extra damage behind you.'
        ],
        'Brawl Ball': [
            'Dash through the defense with the ball.',
            'Stu is one of the most agile Brawl Ball brawlers.',
            'Dodge everything with constant dashes.'
        ],
        'Showdown': [
            'Stu can kite almost any brawler with his dashes.',
            'Aggressive playstyle — poke, dash, poke, dash.',
            'High skill cap but extremely rewarding.'
        ],
        'Heist': [
            'Dash in, shoot the safe, dash out.',
            'Stu does great burst damage with fast attacks.',
            'Fire trail at the safe does extra damage.'
        ],
        'Bounty': [
            'Poke and dash — hard to hit in Bounty.',
            'Stu can pick off kills and escape immediately.',
            'Very good in Bounty with the right playstyle.'
        ],
        'Hot Zone': [
            'Dash in and out of zones — control the tempo.',
            'Fire trail in the zone does area damage.',
            'Great in Hot Zone but requires skill.'
        ],
        'Knockout': [
            'Dash and dodge — Stu is hard to kill.',
            'Pick off kills with quick burst and dash out.',
            'One of the best Knockout brawlers in the right hands.'
        ],
        'Duels': [
            'Stu dominates Duels with his mobility.',
            'Constant dashes make you nearly impossible to hit.',
            'Poke, dash, poke — the enemy can\'t respond.'
        ]
    },
    'Surge': {
        'Gem Grab': [
            'Prioritize charging Super — every upgrade makes Surge stronger.',
            'Stage 3 Surge with teleport dominates Gem Grab.',
            'Avoid dying — you lose all upgrades!'
        ],
        'Brawl Ball': [
            'Upgraded Surge with teleport can make wild plays.',
            'Build up levels early and become a monster.',
            'Surge\'s burst damage increases with each stage.'
        ],
        'Showdown': [
            'Collect power cubes AND charge upgrades — double scaling.',
            'Surge with max upgrades + cubes is unstoppable.',
            'Avoid early fights — build up first.'
        ],
        'Heist': [
            'Teleport to the safe at stage 3.',
            'Surge\'s DPS increases per stage — great in Heist.',
            'Build stages quickly for maximum safe damage.'
        ],
        'Bounty': [
            'Decent in Bounty — upgrades increase your range and damage.',
            'At stage 3 Surge can jump in and pick off kills.',
            'Play carefully early, aggressively late.'
        ],
        'Hot Zone': [
            'Upgraded Surge controls zones well.',
            'Teleport in and out of the zone.',
            'Great in Hot Zone if you can upgrade quickly.'
        ],
        'Knockout': [
            'Every round starts at stage 1 again — keep that in mind.',
            'Build Super quickly each round.',
            'Surge is risky in Knockout due to reset.'
        ],
        'Duels': [
            'Build stages during the match — Surge scales.',
            'Strong in Duels if you survive the early stages.',
            'Stage 3 Surge wins most 1v1s.'
        ]
    },
    'Edgar': {
        'Gem Grab': [
            'Jump onto the gem carrier with Super — kill and take gems.',
            'Edgar charges Super automatically — jump in at the right moment.',
            'Play as an assassin — kill and run.'
        ],
        'Brawl Ball': [
            'Jump onto the ball carrier and kill.',
            'Edgar is fast — run with the ball after a kill.',
            'Avoid jumping into the entire team — pick your battles.'
        ],
        'Showdown': [
            'Edgar\'s best game mode — wait for Super and jump.',
            'Heals from dealing damage — fight aggressively in close range.',
            'Avoid sharpshooters who kill you before you land.'
        ],
        'Heist': [
            'Jump onto the safe and do burst damage.',
            'Edgar\'s lifesteal helps him survive at the safe.',
            'Risky but can work as a surprise pusher.'
        ],
        'Bounty': [
            'Jump in, kill, escape — classic Bounty assassin.',
            'Jump timing is everything — don\'t jump into groups.',
            'Great against isolated snipers.'
        ],
        'Hot Zone': [
            'Not optimal — Edgar wants to assassinate, not hold zones.',
            'Can flank and kill enemies outside the zone.',
            'Better options exist for Hot Zone.'
        ],
        'Knockout': [
            'Super jump in and get an early kill.',
            'Edgar in Knockout is about making it 3v2.',
            'Risky but rewarding with the right timing.'
        ],
        'Duels': [
            'Strong in Duels — lifesteal + burst = hard to beat.',
            'Jump in and fight — Edgar wins most close-range battles.',
            'Avoid brawlers with knockback (Shelly, Gale).'
        ]
    },
    'Belle': {
        'Gem Grab': [
            'Mark the gem carrier with Super — your whole team does extra damage.',
            'Belle\'s bouncing shots punish grouped enemies.',
            'Play as a control sniper.'
        ],
        'Brawl Ball': [
            'Mark the ball carrier — they take extra damage and die faster.',
            'Great as lane control in Brawl Ball.',
            'Bouncing shots can surprise enemies behind the ball carrier.'
        ],
        'Showdown': [
            'Belle with mark + poke = enemies can\'t heal safely.',
            'Great in Showdown — control distance and mark priority targets.',
            'Bouncing shots can hit campers in bushes.'
        ],
        'Heist': [
            'Mark the safe — oh wait, mark attackers instead.',
            'Great as a defender — mark the most dangerous attacker.',
            'Decent in Heist but not optimal.'
        ],
        'Bounty': [
            'ONE OF THE BEST in Bounty — mark + long range = total dominance.',
            'Mark the one with the most stars and pick them off.',
            'Bouncing shots can chain kills.'
        ],
        'Hot Zone': [
            'Great as lane control in Hot Zone.',
            'Mark whoever is standing in the zone the longest.',
            'Bouncing shots are effective in tight zones.'
        ],
        'Knockout': [
            'Mark the most dangerous enemy early.',
            'Belle in Knockout is top tier — mark + team focus = fast kills.',
            'Play safe and control with range.'
        ],
        'Duels': [
            'Mark in Duels gives you a constant advantage.',
            'Belle is strong in Duels on open maps.',
            'Keep distance and poke with mark bonus.'
        ]
    },
    'Sandy': {
        'Gem Grab': [
            'Sandstorm at the gem mine makes your team invisible — insane value.',
            'Sandy is one of the best Gem Grab brawlers.',
            'Wide attack controls lanes easily.'
        ],
        'Brawl Ball': [
            'Sandstorm at the goal = invisible attackers.',
            'Wide attack controls the midfield.',
            'Great as a support tank in Brawl Ball.'
        ],
        'Showdown': [
            'Sandstorm helps you hide in open areas.',
            'Decent in Showdown but better in team modes.',
            'Wide attack makes it easy to hit.'
        ],
        'Heist': [
            'Sandstorm at the safe hides your team while they deal damage.',
            'Decent support in Heist.',
            'Wide attack does consistent damage.'
        ],
        'Bounty': [
            'Sandstorm in Bounty gives your team invisibility mid-fight.',
            'Great as support — wide attack + sandstorm.',
            'Strong in Bounty with the right team.'
        ],
        'Hot Zone': [
            'Sandstorm in the zone = invisible team controlling the zone.',
            'One of the best in Hot Zone.',
            'Wide attack + sandstorm = total area control.'
        ],
        'Knockout': [
            'Sandstorm at the right moment can win the round.',
            'Wide attack makes Sandy easy to play in Knockout.',
            'Great as support/control.'
        ],
        'Duels': [
            'Decent in Duels — sandstorm helps you dodge.',
            'Wide attack is hard to miss.',
            'Works against most brawlers.'
        ]
    },
    'Amber': {
        'Gem Grab': [
            'Spray fire in the middle — enemies can\'t stand near.',
            'Super (fire pool) blocks the gem mine.',
            'Amber controls lanes with continuous fire.'
        ],
        'Brawl Ball': [
            'Fire spray in front of the goal stops all pushes.',
            'Super at the goal provides area denial.',
            'Amber controls the Brawl Ball tempo.'
        ],
        'Showdown': [
            'Amber does consistent damage — great in Showdown.',
            'Fire pool controls areas and forces enemies to move.',
            'Long range with spray — keep distance.'
        ],
        'Heist': [
            'Continuous fire on the safe = lots of damage over time.',
            'Fire pool at the safe does extra damage.',
            'One of the best Heist brawlers.'
        ],
        'Bounty': [
            'Great poke with long fire spray.',
            'Fire pool controls sight lines.',
            'Decent in Bounty but requires good ammo management.'
        ],
        'Hot Zone': [
            'Fire pool in the zone = total area denial.',
            'Amber dominates Hot Zone with spray + fire pool.',
            'One of the best Hot Zone brawlers.'
        ],
        'Knockout': [
            'Control areas with fire — force enemies out of cover.',
            'Fire pool at chokepoints is dangerous.',
            'Great as a control brawler in Knockout.'
        ],
        'Duels': [
            'Amber does consistent damage in Duels.',
            'Fire pool blocks enemies\' escape routes.',
            'Strong in Duels with good distance control.'
        ]
    },
    'Gale': {
        'Gem Grab': [
            'Blow enemies away from the gem mine with Super.',
            'Gale controls the middle with knockback.',
            'Spring Ejector gadget provides unexpected mobility.'
        ],
        'Brawl Ball': [
            'Super blows away the ball carrier — best defensive Super in Brawl Ball.',
            'Protect the goal by blowing enemies backwards.',
            'Gale is top-tier defensive in Brawl Ball.'
        ],
        'Showdown': [
            'Knockback keeps aggressive enemies away.',
            'Decent in Showdown but better in team modes.',
            'Super can push enemies into the poison.'
        ],
        'Heist': [
            'Blow attackers away from your safe.',
            'Gale is one of the best defensive Heist brawlers.',
            'Super stops pushes completely.'
        ],
        'Bounty': [
            'Knockback prevents assassins from closing the distance.',
            'Decent in Bounty but not optimal offensively.',
            'Great as defensive support.'
        ],
        'Hot Zone': [
            'Blow enemies out of the zone with Super — easy control.',
            'Gale dominates Hot Zone with knockback.',
            'Twister gadget in the zone prevents enemies from entering.'
        ],
        'Knockout': [
            'Super can blow enemies out of cover.',
            'Great defensive brawler — keep the team safe.',
            'Knockback at the right moment = round win.'
        ],
        'Duels': [
            'Knockback keeps enemies away while you chip.',
            'Decent in Duels — control distance.',
            'Super near walls can instantly knock out enemies.'
        ]
    },
    'Colette': {
        'Gem Grab': [
            'Colette does percentage-based damage — good against all HP levels.',
            'Super deals damage going AND coming back — position yourself right.',
            'Great all-round Gem Grab brawler.'
        ],
        'Brawl Ball': [
            'Super through the ball carrier does enormous burst.',
            'Colette works well against tanks in Brawl Ball.',
            'Percentage-based damage means she is effective against everyone.'
        ],
        'Showdown': [
            'Great against tanks — percentage damage takes them down fast.',
            'Super can kill most brawlers with the right combo.',
            'Decent in Showdown.'
        ],
        'Heist': [
            'Colette\'s percentage damage destroys the safe.',
            'Super against the safe does enormous damage.',
            'One of the best Heist brawlers.'
        ],
        'Bounty': [
            'Decent in Bounty — consistent damage output.',
            'Super can snipe kills.',
            'Great all-round.'
        ],
        'Hot Zone': [
            'Great in Hot Zone — consistent damage against all enemies.',
            'Super through the zone does area damage.',
            'Solid pick in Hot Zone.'
        ],
        'Knockout': [
            'Super is dangerous in Knockout — burst through enemies.',
            'Percentage damage works well against all team comps.',
            'Great versatile pick in Knockout.'
        ],
        'Duels': [
            'Strong in Duels — percentage damage = good against everyone.',
            'Super gives you extra burst to finish.',
            'Combo: attack + attack + Super kills most brawlers.'
        ]
    },
    'Byron': {
        'Gem Grab': [
            'Byron heals teammates AND damages enemies with the same attack!',
            'Best healer in Gem Grab — keep your team alive.',
            'Shots deal damage/healing over time — stack them.'
        ],
        'Brawl Ball': [
            'Heal your tank while they push with the ball.',
            'Byron is extremely valuable as support in Brawl Ball.',
            'Super heals the team and damages enemies in an area.'
        ],
        'Showdown': [
            'Great in duo — heal your partner.',
            'Solo Byron is weaker — avoid if possible.',
            'Poke damage is decent but burst is lacking.'
        ],
        'Heist': [
            'Heal the team while they damage the safe.',
            'Byron does little direct damage to the safe.',
            'Best as support in Heist.'
        ],
        'Bounty': [
            'Poke + heal = Bounty machine.',
            'Heal the team and kill enemies at the same time.',
            'Strong in Bounty as support.'
        ],
        'Hot Zone': [
            'Heal the team in the zone — they can stay longer.',
            'Great support in Hot Zone.',
            'Super in the zone heals everyone and damages enemies.'
        ],
        'Knockout': [
            'Healing in Knockout = your team has more HP after every fight.',
            'Byron can decide Knockout rounds with healing.',
            'Play behind the team and support.'
        ],
        'Duels': [
            'Healing makes Byron hard to kill in Duels.',
            'Poke and heal yourself — it\'s an endurance game.',
            'Decent in Duels thanks to self-sustain.'
        ]
    },
    'Rico': {
        'Gem Grab': [
            'Bouncing shots dominate tight Gem Grab maps.',
            'Rico controls lanes by shooting around corners.',
            'Best on maps with lots of walls.'
        ],
        'Brawl Ball': [
            'Bounces in corridors around the goal — extremely effective.',
            'Super bounces and does massive damage in tight spaces.',
            'Rico is top tier on tight Brawl Ball maps.'
        ],
        'Showdown': [
            'Great on maps with walls — bounces make it hard to hide.',
            'Rico can control areas by shooting around corners.',
            'Practice angles — a master of bounces is deadly.'
        ],
        'Heist': [
            'Bounces can hit the safe around walls.',
            'Great on Heist maps with corridors.',
            'Super bouncing off the safe = big damage.'
        ],
        'Bounty': [
            'Bounces make it hard for enemies to hide.',
            'Decent in Bounty on maps with walls.',
            'Control lanes with angled shots.'
        ],
        'Hot Zone': [
            'Bounces in the zone make it dangerous to stand there.',
            'Rico is great on tight Hot Zone maps.',
            'Super clears the zone with bouncing shots.'
        ],
        'Knockout': [
            'Bouncing around corners surprises enemies.',
            'Great on Knockout maps with walls.',
            'Control chokepoints with angled shots.'
        ],
        'Duels': [
            'Extremely strong on tight Duels maps.',
            'Bounces make it nearly impossible to avoid damage.',
            'Practice angles to maximize hits.'
        ]
    },
    'Bibi': {
        'Gem Grab': [
            'Knockback swing controls the middle.',
            'Bibi is fast and tanky — great gem carrier.',
            'Home run bar gives knockback — wait for it.'
        ],
        'Brawl Ball': [
            'ONE OF THE BEST in Brawl Ball — speed + knockback.',
            'Run with the ball and knock defenders away.',
            'Bubble Super controls large areas.'
        ],
        'Showdown': [
            'Bibi is fast — kite enemies and hit when they\'re close.',
            'Knockback helps you control distance.',
            'Decent in Showdown with the right playstyle.'
        ],
        'Heist': [
            'Bibi does great close-range DPS on the safe.',
            'Run in with speed and hit the safe.',
            'Decent in Heist as an aggro pusher.'
        ],
        'Bounty': [
            'Not optimal in Bounty — short range.',
            'Can work as an aggro assassin.',
            'Better options exist.'
        ],
        'Hot Zone': [
            'Great in Hot Zone — speed + knockback controls zones.',
            'Knock enemies away from the zone.',
            'Bibi tanks well in the zone.'
        ],
        'Knockout': [
            'Speed makes her hard to hit.',
            'Knockback at the right moment = kill setup.',
            'Decent in Knockout.'
        ],
        'Duels': [
            'Strong in Duels against close-range brawlers.',
            'Speed + knockback = hard to kill.',
            'Home run bar timing is the key.'
        ]
    },
    'Pam': {
        'Gem Grab': [
            'Pam is one of the best Gem Grab brawlers — HP + healing turret.',
            'Place the heal station at the gem mine.',
            'Tanky enough to carry gems herself.'
        ],
        'Brawl Ball': [
            'Heal station at the goal heals the entire team.',
            'Pam tanks well as a ball carrier.',
            'Wide attack controls the midfield.'
        ],
        'Showdown': [
            'Pam with heal station is extremely hard to kill.',
            'High HP + healing = endurance advantage.',
            'Decent in Showdown.'
        ],
        'Heist': [
            'Wide attack does good damage to the safe.',
            'Heal station at the safe heals the team.',
            'Great as a support tank in Heist.'
        ],
        'Bounty': [
            'Heal station keeps the team alive.',
            'Wide attack is decent in Bounty.',
            'Great support in Bounty.'
        ],
        'Hot Zone': [
            'Heal station in the zone = the team can stay without dying.',
            'Pam dominates Hot Zone with healing.',
            'One of the best Hot Zone brawlers.'
        ],
        'Knockout': [
            'Healing helps the team survive every round.',
            'Pam as support in Knockout is strong.',
            'High HP makes her hard to focus.'
        ],
        'Duels': [
            'Heal station gives you a massive advantage in Duels.',
            'Pam outlasts most brawlers.',
            'Wide attack hits easily in 1v1.'
        ]
    }
};

// ===== FALLBACK TIPS =====
// Generic tips per game mode (shown when brawler has no specific tips)
const FALLBACK_MODE_TIPS = {
    'Gem Grab': [
        'Collect gems but don\'t take unnecessary risks — dying with gems costs your team.',
        'Control the center of the map — that\'s where gems spawn.',
        'Fall back when your team has 10 gems and run down the timer.',
        'Focus on maintaining control, not chasing kills.'
    ],
    'Brawl Ball': [
        'Pass the ball to teammates if you\'re under pressure.',
        'Break walls to open up shot lines toward the goal.',
        'A good defender is just as important as a good attacker.',
        'Use your Super at the right moment to clear a path to the goal.'
    ],
    'Showdown': [
        'Collect power cubes early — they make a huge difference.',
        'Avoid unnecessary fights — let others battle it out and pick off the survivors.',
        'The poison gas forces you inward — be ready to fight.',
        'Bushes are your best friend — use them to catch enemies off guard.'
    ],
    'Heist': [
        'Focus on the safe — kills are secondary.',
        'A coordinated push with your whole team does the most damage.',
        'Defend your own safe — balance offense and defense.',
        'Break walls to get a direct line of sight on the enemy safe.'
    ],
    'Bounty': [
        'Don\'t die with a lot of stars — play it safe when you\'re in the lead.',
        'Focus on the enemy carrying the most stars.',
        'Control the center of the map for the best positioning.',
        'Teamwork and focus-fire are the keys to winning Bounty.'
    ],
    'Hot Zone': [
        'Stand in the zone — that\'s the whole point.',
        'Control the zone through area denial and positioning.',
        'A brawler in the zone is worth more than a kill outside of it.',
        'Rotate between zones if there are multiple.'
    ],
    'Knockout': [
        'Don\'t be the first to die — every player counts.',
        'Having a numbers advantage (3v2) usually wins the round.',
        'Stick with your team — don\'t go in alone.',
        'Every round is a fresh start — don\'t give up after a loss.'
    ],
    'Duels': [
        'Pick your brawlers based on what your opponent is playing.',
        'Save your best brawler for last if possible.',
        'Learn matchups — who beats who in a 1v1?',
        'Control spacing based on your brawler\'s strengths.'
    ]
};

// Fallback tips per brawler class
const FALLBACK_CLASS_TIPS = {
    'Tank': [
        'As a tank, stay on the front line and protect your team.',
        'Use bushes and walls to get close to enemies.',
        'Tanks dominate close range — avoid open areas.'
    ],
    'Damage Dealer': [
        'Keep the right distance — too close or too far reduces your effectiveness.',
        'Focus your damage on one enemy at a time.',
        'Play behind your tank and deal damage safely.'
    ],
    'Assassin': [
        'Wait for the right moment to strike — don\'t go in too early.',
        'Assassins kill weak enemies quickly — choose your targets.',
        'Escape after a kill — don\'t stay and fight the entire team.'
    ],
    'Marksman': [
        'Keep your distance — your strength is long range.',
        'Positioning is everything — stand where you can shoot safely.',
        'Aim where the enemy will move, not where they are.'
    ],
    'Artillery': [
        'Throw/shoot behind walls — you don\'t need direct line of sight.',
        'Area denial is your strength — control areas with your shots.',
        'Keep moving at all times — never stand still as an artillerist.'
    ],
    'Controller': [
        'Control areas and chokepoints with your abilities.',
        'Your role is to make it hard for enemies to move freely.',
        'Support your team by creating space and control.'
    ],
    'Support': [
        'Keep your team alive — healing/buffs are your most important job.',
        'Stay near the team — a lone support is a dead support.',
        'Prioritize healing whoever is contributing the most to the team.'
    ]
};


// ===== GUIDE LOGIC =====

async function loadGuide() {
    if (guideLoaded) return;

    const brawlerSelect = document.getElementById('guide-brawler-select');
    if (!brawlerSelect) return;

    try {
        const data = await apiFetch(`${BRAWLIFY_BASE}/brawlers`);
        guideBrawlers = data.list || data;

        // Populate brawler dropdown
        brawlerSelect.innerHTML = '<option value="">-- Select brawler --</option>';
        guideBrawlers
            .sort((a, b) => a.name.localeCompare(b.name))
            .forEach(b => {
                const opt = document.createElement('option');
                opt.value = b.name;
                opt.textContent = b.name;
                brawlerSelect.appendChild(opt);
            });

        guideLoaded = true;
    } catch (err) {
        console.error('Failed to load brawlers for guide:', err);
        brawlerSelect.innerHTML = '<option value="">Could not load brawlers</option>';
    }
}

function showGuide() {
    const brawlerName = document.getElementById('guide-brawler-select').value;
    const modeName = document.getElementById('guide-mode-select').value;
    const resultDiv = document.getElementById('guide-result');

    if (!brawlerName || !modeName) {
        resultDiv.innerHTML = '<p class="guide-hint">Select both a brawler and a game mode!</p>';
        resultDiv.classList.remove('hidden');
        return;
    }

    // Find brawler data for image
    const brawler = guideBrawlers.find(b => b.name === brawlerName);
    const brawlerImg = brawler ? (brawler.imageUrl || brawler.imageUrl2 || '') : '';
    const brawlerClass = brawler ? getBrawlerClassForGuide(brawler) : '';

    // Get tips
    const specificTips = BRAWL_GUIDES[brawlerName]?.[modeName] || null;
    const modeFallback = FALLBACK_MODE_TIPS[modeName] || [];
    const classFallback = FALLBACK_CLASS_TIPS[brawlerClass] || [];

    let html = `
        <div class="guide-header">
            ${brawlerImg ? `<img src="${brawlerImg}" alt="${brawlerName}" class="guide-brawler-img">` : ''}
            <div class="guide-header-info">
                <h3>${brawlerName}</h3>
                <span class="guide-mode-badge">${modeName}</span>
                ${brawlerClass ? `<span class="guide-class-badge">${brawlerClass}</span>` : ''}
            </div>
        </div>
    `;

    if (specificTips) {
        html += `
            <div class="guide-tips-section">
                <h4>Tips for ${brawlerName} in ${modeName}</h4>
                <ul class="guide-tips-list">
                    ${specificTips.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
            </div>
        `;
    } else {
        html += `
            <div class="guide-tips-section guide-fallback">
                <h4>General tips for ${modeName}</h4>
                <p class="guide-fallback-note">We don't have specific tips for ${brawlerName} in ${modeName} yet, but here are some general tips!</p>
                <ul class="guide-tips-list">
                    ${modeFallback.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
            </div>
        `;
    }

    // Always show general game mode tips if specific tips exist
    if (specificTips && modeFallback.length > 0) {
        html += `
            <div class="guide-tips-section guide-extra">
                <h4>General ${modeName} tips</h4>
                <ul class="guide-tips-list">
                    ${modeFallback.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
            </div>
        `;
    }

    // Class tips
    if (classFallback.length > 0) {
        html += `
            <div class="guide-tips-section guide-extra">
                <h4>Tips for the ${brawlerClass} class</h4>
                <ul class="guide-tips-list">
                    ${classFallback.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
            </div>
        `;
    }

    resultDiv.innerHTML = html;
    resultDiv.classList.remove('hidden');
}

// Get brawler class (same logic as brawlers.js)
function getBrawlerClassForGuide(brawler) {
    const apiClass = brawler.class?.name;
    if (apiClass && apiClass !== 'Unknown') return apiClass;
    // Manual mapping (duplicated from brawlers.js to avoid dependency)
    const classMap = {
        'Najia': 'Assassin', 'Clancy': 'Damage Dealer', 'Berry': 'Support',
        'Shade': 'Assassin', 'Moe': 'Artillery', 'Draco': 'Tank',
        'Kenji': 'Assassin', 'Juju': 'Controller', 'Meeple': 'Damage Dealer',
        'Ollie': 'Controller', 'Lily': 'Assassin', 'Chuck': 'Damage Dealer',
        'Charlie': 'Controller', 'Melodie': 'Assassin', 'Angelo': 'Marksman',
        'Larry & Lawrie': 'Damage Dealer',
    };
    return classMap[brawler.name] || 'Damage Dealer';
}
