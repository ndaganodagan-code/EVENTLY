/* Evently seed data.
   verify: "verified" = details read from a public listing or article (26 Nov 2026, updated weekly)
           "partial"  = some details (time, venue, price) missing or from a short teaser
           "demo"     = invented sample content for testing; not a real event
   Times are local Africa/Kampala (UTC+3). Admins can edit, remove or replace any of this from the Admin page. */
window.EVENTLY_CHECKED = "2026-12-31";

window.EVENTLY_CATEGORIES = [
  {id:"concerts", name:"Concerts", blurb:"Live shows, headliners and album nights"},
  {id:"nightlife", name:"Nightlife", blurb:"Bar nights, lounges, raves and parties"},
  {id:"festivals", name:"Festivals", blurb:"Day-long and multi-day experiences"},
  {id:"comedy", name:"Comedy", blurb:"Stand-up, roasts and comedy nights"},
  {id:"culture", name:"Cultural events", blurb:"Art, theatre, heritage and fashion"},
  {id:"sports", name:"Sports", blurb:"Matches, runs and watch parties"},
  {id:"family", name:"Family events", blurb:"Fun days and kid-friendly outings"},
  {id:"business", name:"Business events", blurb:"Galas, awards and networking"},
  {id:"food", name:"Food and brunch", blurb:"Brunches, dinners and tastings"},
  {id:"free", name:"Free events", blurb:"Free entry, as listed by the organizer", virtual:true}
];

window.EVENTLY_VENUES = {
  "Lugogo Hockey Grounds":{area:"Lugogo",lat:0.3283,lng:32.6047},
  "Cricket Oval Lugogo":{area:"Lugogo",lat:0.3292,lng:32.6026},
  "Millennium Grounds, Lugogo":{area:"Lugogo",lat:0.3276,lng:32.6058},
  "UMA Show Ground, Lugogo":{area:"Lugogo",lat:0.3300,lng:32.6080},
  "Lugogo Legenda Rugby Club":{area:"Lugogo",lat:0.3270,lng:32.6035},
  "Zoe Grounds, Lugogo":{area:"Lugogo",lat:0.3262,lng:32.6068},
  "Kingdom Kampala":{area:"Nakasero",lat:0.3165,lng:32.5838},
  "Noor's Restaurant, Kingdom Kampala":{area:"Nakasero",lat:0.3165,lng:32.5838},
  "Kampala Serena Hotel":{area:"Nakasero",lat:0.3148,lng:32.5810},
  "Sheraton Kampala Hotel":{area:"Nakasero",lat:0.3175,lng:32.5853},
  "Kampala Marriott Hotel":{area:"Nakasero",lat:0.3205,lng:32.5868},
  "ONOMO Hotel Kampala":{area:"Kampala",lat:0.3190,lng:32.5900},
  "Fairway Hotel":{area:"Kololo",lat:0.3262,lng:32.5880},
  "Mezo Noir, Kololo":{area:"Kololo",lat:0.3335,lng:32.5932},
  "Aura Lounge, Kololo":{area:"Kololo",lat:null,lng:null},
  "Marlin Bistro":{area:"Kampala",lat:null,lng:null},
  "Ishaazi Restaurant & Cafe":{area:"Kampala",lat:null,lng:null},
  "Best Western Plus The Athena Hotel":{area:"Kampala",lat:null,lng:null},
  "The Villa Kampala":{area:"Kampala",lat:null,lng:null},
  "Tales Bar & Lounge, Bukoto":{area:"Bukoto",lat:0.3522,lng:32.5958},
  "Black Panther Lounge, Bukoto-Kisaasi":{area:"Bukoto",lat:0.3560,lng:32.6005},
  "Nuli-Nuli Eatery, Bukoto-Kisasi Road":{area:"Bukoto",lat:0.3575,lng:32.6020},
  "Kabira Country Club":{area:"Bukoto",lat:0.3498,lng:32.5990},
  "El Nivel Bar, Kiwatule":{area:"Kiwatule",lat:0.3712,lng:32.6285},
  "Isabella, Ntinda":{area:"Ntinda",lat:0.3540,lng:32.6140},
  "Dstrkt 24, Kira Road":{area:"Kamwokya",lat:0.3450,lng:32.5925},
  "Motiv UG, Bugolobi":{area:"Bugolobi",lat:0.3185,lng:32.6205},
  "Thrones Bar & Lounge, Luthuli Ring":{area:"Bugolobi",lat:0.3192,lng:32.6178},
  "Zouk Lounge, Spring Road, Bugolobi":{area:"Bugolobi",lat:0.3170,lng:32.6190},
  "Bandali Rise":{area:"Bugolobi",lat:0.3205,lng:32.6255},
  "Protea Hotel by Marriott Kampala Skyz":{area:"Naguru",lat:0.3385,lng:32.6110},
  "Guvnor Uganda":{area:"Industrial Area",lat:0.3150,lng:32.6025},
  "Mestil Hotel & Residences":{area:"Nsambya",lat:0.3008,lng:32.5905},
  "Le Château Brasserie Belge":{area:"Kabalagala",lat:0.2955,lng:32.5965},
  "Xenson Art Space":{area:"Kampala",lat:null,lng:null},
  "The Alchemist Kitchen and Bar, Bugolobi":{area:"Bugolobi",lat:0.3205,lng:32.6255},
  "Amadeus Gardens, Kyanja":{area:"Kyanja",lat:0.3920,lng:32.5980},
  "Code Base, Najjera":{area:"Najjera",lat:0.3780,lng:32.6250},
  "Lacasa Gardens, Mukono":{area:"Mukono",lat:0.3533,lng:32.7553},
  "Bat Valley Theatre":{area:"Kampala Central",lat:0.3165,lng:32.5765},
  "Theatre la Bonita":{area:"Kampala CBD",lat:0.3128,lng:32.5772},
  "Supremacy Lounge, Nakulabye":{area:"Nakulabye",lat:0.3262,lng:32.5622},
  "Vegas Chillout, Kawempe":{area:"Kawempe",lat:0.3800,lng:32.5600},
  "Sip Lounge":{area:"Kampala",lat:null,lng:null},
  "Pearl Liquors Hub & Lounge":{area:"Kampala",lat:null,lng:null},
  "Hotel Noesis":{area:"Kampala",lat:null,lng:null},
  "Le Botti":{area:"Kampala",lat:null,lng:null},
  "Das Berliner Hotel, Bulenga":{area:"Bulenga, Wakiso",lat:0.3060,lng:32.4920},
  "Kalagala Falls":{area:"Kalagala, near Jinja",lat:0.5900,lng:33.0600},
  "Shooters Bar & Grill, Mbarara":{area:"Mbarara",lat:-0.6070,lng:30.6540},
  "Kisoro":{area:"Kisoro",lat:-1.2850,lng:29.6850},
  "Elgon Museum":{area:"Not stated",lat:null,lng:null},
  "Patwoni Country Club, Bweyale":{area:"Bweyale",lat:2.0700,lng:32.1500},
  "Lunkulu Island":{area:"Lake Victoria",lat:null,lng:null},
  "Venue to be announced, Kampala":{area:"Kampala",lat:null,lng:null},
  "Kololo Independence Grounds":{area:"Kololo",lat:null,lng:null},
  "Front Page Hotel, Namasuba":{area:"Namasuba",lat:null,lng:null},
  "Uganda National Theatre":{area:"Kampala Central",lat:null,lng:null},
  "MAD Club, Kira Road":{area:"Kira Road",lat:null,lng:null},
  "Millennium Grounds, Lugogo":{area:"Lugogo",lat:null,lng:null},
  "Warehouse Lounge, Centenary Park":{area:"Centenary Park",lat:null,lng:null},
  "Krug, Bandali Rise, Bugolobi":{area:"Bugolobi",lat:null,lng:null},
  "Kardamom & Koffee, Kololo":{area:"Kololo",lat:null,lng:null},
  "Blu Cloud, Ggaba Road":{area:"Bunga",lat:null,lng:null},
  "Nomad Kampala, Bunga":{area:"Bunga",lat:null,lng:null},
  "Banana Bar, Bugolobi":{area:"Bugolobi",lat:null,lng:null},
  "Rustic Expeditions, Muyenga":{area:"Muyenga",lat:null,lng:null},
  "Le Jouri Lounge, Jinja":{area:"Jinja",lat:null,lng:null},
  "Paradise Island Resort, Munyonyo":{area:"Munyonyo",lat:null,lng:null},
  "Entebbe Forest Lodge, Garuga":{area:"Entebbe",lat:null,lng:null},
  "Le Rêve Bar, Fort Portal":{area:"Fort Portal",lat:null,lng:null},
  "Piato Restaurant, Nakasero":{area:"Nakasero",lat:null,lng:null},
  "Four Points by Sheraton Kampala":{area:"Kololo",lat:null,lng:null},
  "Hotel Africana":{area:"Kololo",lat:null,lng:null},
  "Speke Resort Munyonyo":{area:"Munyonyo",lat:null,lng:null},
  "Caroudjan Bistro Bar, Kisementi":{area:"Kisementi",lat:null,lng:null},
  "Soroti Market":{area:"Soroti",lat:null,lng:null},
  "Soroti Museum":{area:"Soroti",lat:null,lng:null},
  "Kavumba Recreation Center, Wakiso":{area:"Wakiso",lat:null,lng:null},
  "Nyungu Creatives' Village, Kabale":{area:"Kabale",lat:null,lng:null},
  "Paridi Stadium, Adjumani":{area:"Adjumani",lat:null,lng:null},
  "Royal Suites Bugolobi":{area:"Bugolobi",lat:null,lng:null},
  "Silo 15, Bandali Rise":{area:"Bugolobi",lat:null,lng:null},
  "Molecule Lounge & Restaurant, Kololo":{area:"Kololo",lat:null,lng:null},
  "Fourteen Twenty, Bugolobi":{area:"Bugolobi",lat:null,lng:null},
  "Stonehaven Restaurant & Winery":{area:"Kololo",lat:null,lng:null},
  "Aldea Restaurant, Kabojja":{area:"Kabojja",lat:null,lng:null},
  "Papaz Spot, Makindye":{area:"Makindye",lat:null,lng:null},
  "La Cabana, Wampewo Avenue":{area:"Kololo",lat:null,lng:null},
  "Silver Springs Hotel, Bugolobi":{area:"Bugolobi",lat:null,lng:null},
  "Nyaika Hotel, Fort Portal":{area:"Fort Portal",lat:null,lng:null},
  "Emin Pasha Hotel, Nakasero":{area:"Nakasero",lat:null,lng:null},
  "Sheraton Gardens, Kampala":{area:"Nakasero",lat:null,lng:null},
  "Centenary Park, Kampala":{area:"Kampala Central",lat:null,lng:null},
  "Lake Victoria islands":{area:"Lake Victoria",lat:null,lng:null},
  "Aurous, Kololo":{area:"Kololo",lat:null,lng:null},
  "Baoli Kampala, Arena Mall":{area:"Nsambya",lat:null,lng:null},
  "The Rugby Chill, Bweyogerere":{area:"Bweyogerere",lat:null,lng:null},
  "Safari Maze, Centenary Park":{area:"Kampala Central",lat:null,lng:null},
  "Izumi Restaurant & Lounge, Kololo":{area:"Kololo",lat:null,lng:null},
  "Zone 7, Mbuya":{area:"Mbuya",lat:null,lng:null},
  "Cantine Divino, Kololo":{area:"Kololo",lat:null,lng:null},
  "The Wild Ones, Tank Hill Road":{area:"Muyenga",lat:0.29878,lng:32.60878},
  "Mediterraneo Restaurant, Kololo":{area:"Kololo",lat:null,lng:null},
  "Bubbles O'Learys, Kololo":{area:"Kololo",lat:0.33163,lng:32.58698},
  "Lubiri Palace Grounds, Mengo":{area:"Mengo",lat:null,lng:null},
  "Phaneroo Grounds, Naguru":{area:"Naguru",lat:null,lng:null},
  "The Mist Hotel, Entebbe":{area:"Entebbe",lat:null,lng:null},
  "K Hotels, Entebbe":{area:"Entebbe",lat:null,lng:null},
  "Emiboozi Restobar, Entebbe":{area:"Entebbe",lat:null,lng:null},
  "Protea Hotel by Marriott Entebbe":{area:"Entebbe",lat:null,lng:null},
  "Kawempe Worship Centre":{area:"Kawempe",lat:null,lng:null},
  "e-Club, Agnes Close":{area:"Kampala",lat:null,lng:null},
  "Kara Space, Kololo":{area:"Kololo",lat:null,lng:null},
  "MAK Sports Arena, Jinja":{area:"Jinja",lat:null,lng:null},
  "Mt Zion Hotel, William Street":{area:"Kampala Central",lat:null,lng:null},
  "Castor Lounge, Sonde":{area:"Sonde",lat:null,lng:null},
  "Nelly Resort Hotel, Lira":{area:"Lira",lat:null,lng:null},
  "Sharing Youth Center, Nsambya":{area:"Nsambya",lat:null,lng:null},
  "University Inn, Mbarara":{area:"Mbarara",lat:null,lng:null},
  "The Mansion Hotel, Jackson Crescent":{area:"Kampala",lat:null,lng:null},
  "The Hangout Lounge, Kisasi":{area:"Kisasi",lat:null,lng:null},
  "East Red, Acacia Avenue":{area:"Kololo",lat:null,lng:null},
  "Snap Lounge, Mbale":{area:"Mbale",lat:null,lng:null},
  "Evently Demo Hall, Ntinda":{area:"Ntinda",lat:0.3555,lng:32.6160},
  "Evently Demo Rooftop, Kololo":{area:"Kololo",lat:0.3345,lng:32.5905},
  "Evently Demo Gardens, Muyenga":{area:"Muyenga",lat:0.2960,lng:32.6150}
};

(function(){
  const EV = "evento.ug", AE = "allevents.ug", AI = "allevents.in";
  const e = [];
  const add = o => e.push(o);

  /* ---------- Headline concerts and festivals ---------- */
  add({slug:"braka-land-east-africa-2026",tickets:{"url": "https://www.brakaland.ug/", "site": "brakaland.ug"},title:"B'raka Land East Africa 2026",cat:"concerts",tags:["afrobeats","music","joshua baraka"],artists:["Joshua Baraka"],
    start:"2026-11-28T18:00",venue:"Lugogo Hockey Grounds",city:"Kampala",price:{from:75000},organizer:"Not stated on listing",
    desc:"Joshua Baraka's B'raka Land comes to Lugogo Hockey Grounds. The listing shows tickets from UGX 75,000 with three other price points.",
    sources:[{name:EV,url:"https://evento.ug/event/79332702/braka-land-ea-2026/"},{name:AE,url:"https://www.allevents.ug/events/joshua-baraka-braka-land-east-africa-2026"}],
    booking:"https://evento.ug/event/79332702/braka-land-ea-2026/",verify:"verified",featured:true,base:940});
  add({slug:"blankets-and-wine-kampala-december-2026",tickets:{"url": "https://www.blanketsandwine.com/event/blankets-wine-kampala", "site": "blanketsandwine.com"},title:"Blankets & Wine Kampala: December 2026",cat:"festivals",tags:["afrobeats","amapiano","picnic","music","bnxn"],artists:["BNXN","King Saha","Aziz Azion","Kyle Simbwa","Tojo","Sean Offixial","Tai Dai","DJ Etania","Selector Jay","Fem Deejay","DJ Ssese","DJ Dash"],
    start:"2026-12-13T12:00",end:"2026-12-14T00:00",venue:"Millennium Grounds, Lugogo",city:"Kampala",price:{from:100000,note:"Early bird UGX 100,000. Chama House access UGX 250,000."},organizer:"Blankets & Wine",
    desc:"A 12-hour picnic-style music and lifestyle festival closing the year, headlined by Nigerian Afro-fusion star BNXN. Expect Afrobeats, Amapiano and local club music from King Saha, Aziz Azion, Kyle Simbwa, Tojo and more, with DJs Etania, Selector Jay, Fem Deejay, DJ Ssese and DJ Dash.",
    sources:[{name:AE,url:"https://www.allevents.ug/nigerian-afro-fusion-star-bnxn-set-to-headline-the-kamala-edition-of-blankets-wine-kampala-2026"},{name:"blanketsandwine.com",url:"https://www.blanketsandwine.com/event/blankets-wine-kampala"}],
    booking:"https://www.blanketsandwine.com/event/blankets-wine-kampala",verify:"verified",featured:true,base:1210});
  add({slug:"pare-pare-rave-2026-uncle-waffles",tickets:{"url": "https://book.tkt.ug/pare-pare-rave", "site": "tkt.ug"},title:"Coca-Cola Pare Pare Rave ft. Uncle Waffles",cat:"nightlife",tags:["amapiano","rave","party","dj","18+"],artists:["Uncle Waffles"],
    start:"2026-12-18T14:00",venue:"Millennium Grounds, Lugogo",city:"Kampala",price:{from:70000,note:"Coca-Cola General Happiness UGX 70,000 (offer ends 10 Dec). VIP UGX 200,000; Couple VIP UGX 300,000 for 2; squad of 4 UGX 500,000; tables from UGX 3,000,000. Fees added at checkout. 18+ only."},organizer:"Pare Pare Rave",
    desc:"Uncle Waffles, the Swazi-born amapiano DJ, headlines the first Coca-Cola Pare Pare Rave at Millennium Grounds, Lugogo. Doors open at 2 PM. General Happiness tickets enter at the UMA Showgrounds gate, VIP at the Lugogo Mall gate. Over 18s only. Inquiries on 0779 535 225 or 0708 535 225.",
    sources:[{name:"tkt.ug (official tickets)",url:"https://book.tkt.ug/pare-pare-rave"},{name:"rave.ug",url:"https://rave.ug/"}],booking:"https://book.tkt.ug/pare-pare-rave",verify:"verified",featured:true,base:1080});
  add({slug:"unlimited-jose-chameleone-live-2026",title:"Unlimited Reloaded: Tribute to Dr Jose Chameleone",cat:"concerts",tags:["music","legend","afropop","tribute"],artists:["Jose Chameleone"],
    start:"2026-12-04T17:00",venue:"Cricket Oval Lugogo",city:"Kampala",price:{free:true,note:"The family's committee turned the concert into a free public tribute. Check with the organizers about tickets already bought."},organizer:"Chameleone burial organising committee",
    desc:"Jose Chameleone died before his Unlimited Reloaded: The Final Chapter concert, planned to mark 25 years in music. The show now goes ahead at the Cricket Oval as a tribute. Public viewing of his body is at 5 PM and the tribute concert follows from 6 PM, with fellow musicians performing the programme he had prepared. The day starts with a requiem Mass at Rubaga Cathedral at 2 PM. Burial is on 8 December in Ssingo-Mityana.",
    sources:[{name:"The Star (Kenya)",url:"https://www.the-star.co.ke/news/2026-12-03-jose-chameleone-to-be-buried-on-december-8"},{name:"NTV Kenya",url:"https://ntvkenya.co.ke/news/museveni-grants-jose-chameleone-official-burial-pledges-school-fees-for-children/"},{name:"Matooke Republic",url:"https://www.matookerepublic.com/events-2/20261202/jose-chameleones-management-confirms-concert-will-proceed-despite-singers-death/"},{name:EV,url:"https://evento.ug/event/57917106/unlimited-dr-jose-chameleone-live-concert-2026/"}],booking:"https://evento.ug/event/57917106/unlimited-dr-jose-chameleone-live-concert-2026/",verify:"verified",featured:true,base:860});
  add({slug:"konshens-live-in-kampala-2026",tickets:{"url": "https://www.tagticketing.com/", "site": "tagticketing.com", "note": "Search for Konshens on the site."},title:"Konshens Live in Kampala",cat:"concerts",tags:["dancehall","music","reggae"],artists:["Konshens"],
    start:"2026-12-11T18:00",venue:"Cricket Oval Lugogo",city:"Kampala",price:{from:30000,note:"Phase 2 prices: Citizen Pass UGX 30,000, Diplomat Pass UGX 100,000. Earlier listings show 20,000 and 80,000."},organizer:"Talent Africa",
    desc:"Jamaican dancehall star Konshens headlines Vibe Republic at the Cricket Oval, Lugogo.",
    sources:[{name:EV,url:"https://evento.ug/event/81862247/konshens-live-kampala-2026/"},{name:"Pulse Uganda",url:"https://www.pulse.ug/story/konshens-kampala-concert-2026-tickets-2026110215275835805"}],booking:"https://evento.ug/event/81862247/konshens-live-kampala-2026/",verify:"verified",base:780});
  add({slug:"nina-roz-live-in-concert",title:"Nina Roz Live in Concert",cat:"concerts",tags:["music","afropop"],artists:["Nina Roz"],
    start:"2027-01-30T16:00",venue:"Lugogo Hockey Grounds",city:"Kampala",price:{from:30000,note:"Ordinary UGX 30,000; VIP 50,000; table of 8 UGX 3,000,000; VVIP table of 10 UGX 5,000,000."},organizer:"Sounds of a Dream",tickets:{"url":"https://momoticketing.com/events/nina-roz-live-in-concert","site":"MoMo Ticketing"},
    desc:"Nina Roz headlines her own concert at Lugogo Hockey Grounds, moved from 11 December. MoMo Ticketing shows 30 January 2027, with doors at 2 PM, but Quicket sells it for 5 February at 2 PM. Check with the organizers before you buy or travel.",
    sources:[{name:EV,url:"https://evento.ug/event/7709595/nina-roz-live-concert/"}],booking:"https://momoticketing.com/events/nina-roz-live-in-concert",verify:"partial",base:520});
  add({slug:"mariam-ndagire-live-in-concert-2026",title:"Mariam Ndagire Live in Concert",cat:"concerts",tags:["music","kadongo kamu","legend"],artists:["Mariam Ndagire"],
    start:"2027-01-08T18:00",timeTBC:true,venue:"Kingdom Kampala",city:"Kampala",price:{from:200000,note:"Price from the earlier listing. The organizers will confirm how existing tickets carry over."},organizer:"Not stated on listing",
    desc:"Mariam Ndagire's Opus of Love concert at Kingdom Kampala, moved from 11 December to 8 January 2027.",
    sources:[{name:"SoftPower News",url:"https://softpower.ug/mariam-ndagire-announces-new-dates-for-her-opus-of-love-concert/"},{name:EV,url:"https://evento.ug/event/11158460/mariam-ndagire-live-concert-2026/"}],booking:"https://evento.ug/event/11158460/mariam-ndagire-live-concert-2026/",verify:"verified",base:360});
  add({slug:"rachel-magoola-60-still-shining",tickets:{"url": "https://www.quicket.co.ug/", "site": "Quicket", "note": "Search the event name on Quicket. Also on MTN MoMo by dialling *165*20#."},title:"Rachel Magoola @ 60: Still Shining",cat:"concerts",tags:["music","afrigo","legend"],artists:["Rachel Magoola","Afrigo Band"],
    start:"2026-11-27T15:00",venue:"Kingdom Kampala",city:"Kampala",price:{from:100000,note:"Bronze UGX 100,000, Silver 200,000, Gold table of 4 UGX 2,000,000, Platinum table of 8 UGX 4,000,000."},organizer:"The Afrigo Band",
    desc:"Rachel Magoola celebrates 60 with a concert at Kingdom Kampala. Note: evento.ug lists a 3:00 PM start while allevents.in lists 11:00 AM. Confirm with the organizer.",
    sources:[{name:EV,url:"https://evento.ug/event/35261360/rachel-magoola-60-still-shining/"},{name:AI,url:"https://allevents.in/kampala/rachelmagoola-60-still-shining/200031004911215"}],booking:"https://evento.ug/event/35261360/rachel-magoola-60-still-shining/",verify:"verified",featured:true,base:640});
  add({slug:"tugende-mu-kikadde-2026",title:"Tugende Mu Kikadde 2026",cat:"concerts",tags:["music","kadongo kamu","oldies"],
    start:"2026-12-05T18:00",venue:"Kampala Serena Hotel",city:"Kampala",price:{from:200000},organizer:"Not stated on listing",
    desc:"An evening of classic Ugandan music at Kampala Serena Hotel.",
    sources:[{name:EV,url:"https://evento.ug/event/29383619/tugende-mu-kikadde-2026/"}],booking:"https://evento.ug/event/29383619/tugende-mu-kikadde-2026/",verify:"verified",base:410});
  add({slug:"frencha-nezza-the-journey-concert",title:"Frencha Nezza Live: The Journey Concert",cat:"concerts",tags:["music"],artists:["Frencha Nezza"],
    start:"2026-12-04T18:00",venue:"Elgon Museum",city:"Not stated",price:{from:20000},organizer:"Not stated on listing",
    desc:"Frencha Nezza performs The Journey concert at Elgon Museum. The listing does not name the town.",
    sources:[{name:EV,url:"https://evento.ug/event/39297185/frencha-nezza-live-journey-concert/"}],booking:"https://evento.ug/event/39297185/frencha-nezza-live-journey-concert/",verify:"partial",base:140});
  add({slug:"blu3-up-close-christmas-together",tickets:{"url": "https://www.quicket.co.ug/", "site": "Quicket", "note": "Search the event name on Quicket."},title:"BLU3: Up Close & Personal, Christmas Together",cat:"concerts",tags:["music","rnb","christmas"],artists:["BLU*3"],
    start:"2026-12-17T17:00",venue:"Protea Hotel by Marriott Kampala Skyz",city:"Kampala",price:{from:120000},organizer:"Not stated on listing",
    desc:"An intimate Christmas show with BLU*3 at Protea Hotel Kampala Skyz.",
    sources:[{name:EV,url:"https://evento.ug/event/21095710/blu3-up-close-personal-christmas-together/"}],booking:"https://evento.ug/event/21095710/blu3-up-close-personal-christmas-together/",verify:"verified",base:470});
  add({slug:"odeal-live-lugogo-2026",title:"Odeal Live in Kampala",cat:"concerts",tags:["afrobeats","music"],artists:["Odeal"],
    start:"2026-12-18T19:00",timeTBC:true,venue:"Lugogo Hockey Grounds",city:"Kampala",price:{note:"Price not stated."},organizer:"Not stated",
    desc:"British-Nigerian singer Odeal is billed for the National Hockey Stadium, Lugogo. Seen only as a short teaser, so check the official announcement for time and tickets.",
    sources:[{name:AE,url:"https://www.allevents.ug/events"}],verify:"partial",base:520});
  add({slug:"big-doug-kampala-2026",tickets:{"url": "https://www.quicket.co.ug/", "site": "Quicket", "note": "Search the event name on Quicket."},title:"Big Doug Live",cat:"concerts",tags:["pop","music"],artists:["Big Doug"],
    start:"2026-12-12T15:30",venue:"Nuli-Nuli Eatery, Bukoto-Kisasi Road",city:"Kampala",price:{note:"Price not stated. Tickets sold via Quicket."},organizer:"Not stated",
    desc:"Big Doug performs at Nuli-Nuli Eatery on Bukoto-Kisasi Road.",
    sources:[{name:"shazam.com",url:"https://www.shazam.com/en-gb/event/369d8df9-717a-42de-83ca-2b20cd0e4b06"}],verify:"verified",base:120});
  add({slug:"abrahafrik-d-youngstar-christmas-2026",title:"Abrahafrik D Youngstar Live",cat:"concerts",tags:["music","christmas"],artists:["Abrahafrik D Youngstar"],
    start:"2026-12-25T19:00",venue:"Das Berliner Hotel, Bulenga",city:"Wakiso",price:{note:"Price not stated."},organizer:"Not stated",
    desc:"A Christmas night concert at Das Berliner Hotel, Bulenga.",
    sources:[{name:"shazam.com",url:"https://www.shazam.com/en-us/event/3ec0fe55-a3f3-4c06-b479-31f22e0b54c0"}],verify:"verified",base:90});
  add({slug:"cherubim-chamber-chorale-kenneth-mugabi",title:"The Cherubim Chamber Chorale with Kenneth Mugabi",cat:"concerts",tags:["choir","acoustic","music"],artists:["Kenneth Mugabi","The Cherubim Chamber Chorale"],
    start:"2026-12-05T18:00",timeTBC:true,venue:"Sheraton Kampala Hotel",city:"Kampala",price:{note:"Price not stated."},organizer:"Not stated",
    desc:"A choral evening at Sheraton Kampala featuring Kenneth Mugabi. Seen only in a Bandsintown listing title, so time and price are unconfirmed.",
    sources:[{name:"bandsintown.com",url:"https://www.bandsintown.com/e/108752625-kenneth-mugabi-at-sheraton-kampala-hotel"}],verify:"partial",base:210});
  add({slug:"slick-stuart-roja-live-mbarara",title:"Slick Stuart & Roja Live in Mbarara",cat:"nightlife",tags:["dj","party"],artists:["DJ Slick Stuart","DJ Roja"],
    start:"2026-12-05T18:00",venue:"Shooters Bar & Grill, Mbarara",city:"Mbarara",price:{free:true},organizer:"Not stated on listing",
    desc:"DJs Slick Stuart and Roja take over Shooters Bar & Grill in Mbarara.",
    sources:[{name:EV,url:"https://evento.ug/event/8230626/slick-stuart-and-roja-live-mbarara/"}],verify:"verified",base:260});
  add({slug:"champion-bwoy-tour-bweyale",title:"Champion Bwoy Tour Live in Bweyale",cat:"concerts",tags:["music","tour"],
    start:"2026-12-13T11:00",venue:"Patwoni Country Club, Bweyale",city:"Bweyale",price:{note:"Price not stated."},organizer:"Not stated",
    desc:"The Champion Bwoy Tour stops at Patwoni Country Club in Bweyale.",
    sources:[{name:AI,url:"https://allevents.in/kampala/champion-bwoy-tour-live-in-bweyale/200031019743755"}],verify:"partial",base:70});
  add({slug:"world-aids-day-concert-lugogo-2026",title:"World AIDS Day Concert",cat:"concerts",tags:["music","community","free"],
    start:"2026-11-27T17:00",end:"2026-11-27T20:00",venue:"Zoe Grounds, Lugogo",city:"Kampala",price:{free:true},organizer:"AHF Uganda Cares with the Ministry of Health, Uganda AIDS Commission and partners",
    desc:"A free World AIDS Day concert with music, comedy and contests, organised by AHF Uganda Cares and partners.",
    sources:[{name:AI,url:"https://allevents.in/kampala/lugogo-world-aids-day-concert-millennium-park/200030996291020"}],verify:"verified",base:300});

  /* ---------- Nightlife and bar nights ---------- */
  add({slug:"king-saha-live-tales-lounge",title:"King Saha Live at Tales Lounge",cat:"nightlife",tags:["music","bar night"],artists:["King Saha"],
    start:"2026-11-26T18:00",venue:"Tales Bar & Lounge, Bukoto",city:"Kampala",price:{free:true},organizer:"Tales Lounge",
    desc:"King Saha performs live at Tales Lounge in Bukoto.",sources:[{name:EV,url:"https://evento.ug/event/60497170/king-saha-live-tales-lounge/"}],verify:"verified",base:510});
  add({slug:"rhythm-and-soul-thursdays-spice-diana",title:"Rhythm & Soul Thursdays ft. Spice Diana",cat:"nightlife",tags:["bar night","music","rnb"],artists:["Spice Diana"],
    start:"2026-11-26T18:00",venue:"Black Panther Lounge, Bukoto-Kisaasi",city:"Kampala",price:{free:true,note:"Free entry as listed."},organizer:"Black Panther Lounge",
    desc:"The Thursday night series at Black Panther Lounge, this week featuring Spice Diana.",
    sources:[{name:EV,url:"https://evento.ug/event/23703248/rhythm-soul-thursdays/"},{name:AE,url:"https://www.allevents.ug/events/rhythm-soul-thursdays-featuring-spice-diana"}],verify:"verified",base:430});
  add({slug:"supa-star-hours-thrones",title:"Supa Star Hours",cat:"nightlife",tags:["bar night","party"],
    start:"2026-11-26T20:00",timeTBC:true,venue:"Thrones Bar & Lounge, Luthuli Ring",city:"Kampala",price:{free:true,note:"Free entry as listed."},organizer:"Thrones Kampala",
    desc:"Thursday night at Thrones Bar & Lounge on Luthuli Ring.",sources:[{name:AE,url:"https://www.allevents.ug/events/supa-star-hours"}],verify:"partial",base:190});
  add({slug:"el-nivel-rock-night",title:"el Nivel Rock Night",cat:"nightlife",tags:["rock","bar night","live band"],
    start:"2026-11-26T18:00",venue:"El Nivel Bar, Kiwatule",city:"Kampala",price:{free:true},organizer:"El Nivel Bar",
    desc:"A rock night at El Nivel Bar in Kiwatule.",sources:[{name:EV,url:"https://evento.ug/event/216043835/el-nivel-rock-night/"}],verify:"verified",base:150});
  add({slug:"le-botti-ladies-night",title:"Le Botti Ladies Night",cat:"nightlife",tags:["bar night","ladies night"],
    start:"2026-11-26T18:00",venue:"Le Botti",city:"Kampala",price:{free:true},organizer:"Le Botti",
    desc:"Thursday ladies night at Le Botti.",sources:[{name:EV,url:"https://evento.ug/event/11594661/le-botti-ladies-night/"}],verify:"verified",base:170});
  add({slug:"villa-good-vibes-friday",title:"The Villa Good Vibes Friday",cat:"nightlife",tags:["bar night","party","dj"],
    start:"2026-11-27T18:00",venue:"The Villa Kampala",city:"Kampala",price:{free:true},organizer:"The Villa Kampala",
    desc:"Friday night vibes at The Villa Kampala.",sources:[{name:EV,url:"https://evento.ug/event/68393336/villa-good-vibes-friday/"}],verify:"verified",base:330});
  add({slug:"timeless-xperience-7th-edition",title:"Timeless Xperience: 7th Edition",cat:"nightlife",tags:["party","throwback"],
    start:"2026-11-27T20:00",timeTBC:true,venue:"Zouk Lounge, Spring Road, Bugolobi",city:"Kampala",price:{free:true,note:"Free entry as listed."},organizer:"Zouk Lounge & Restaurant",
    desc:"The seventh edition of Timeless Xperience at Zouk Lounge, Plot 67A Spring Road, Bugolobi.",sources:[{name:AE,url:"https://www.allevents.ug/events/timeless-xperience-7th-edition"}],verify:"partial",base:280});
  add({slug:"bien-alusa-continua-album-watch-party",title:"Bien: Alusa Continua Album Watch Party",cat:"nightlife",tags:["afropop","album","party"],artists:["Bien"],
    start:"2026-11-27T18:00",venue:"Motiv UG, Bugolobi",city:"Kampala",price:{free:true},organizer:"Not stated on listing",
    desc:"Kenyan star Bien hosts a watch party for his album Alusa Continua at Motiv.",sources:[{name:EV,url:"https://evento.ug/event/81720483/bien-alusa-continua-album-watch-party/"}],verify:"verified",featured:true,base:590});
  add({slug:"love-fest-2nd-edition",title:"Love Fest: 2nd Edition",cat:"nightlife",tags:["party","music"],
    start:"2026-11-27T18:00",venue:"Sip Lounge",city:"Kampala",price:{from:20000},organizer:"Not stated on listing",
    desc:"The second edition of Love Fest at Sip Lounge.",sources:[{name:EV,url:"https://evento.ug/event/89409971/love-fest-2nd-edition/"}],verify:"verified",base:160});
  add({slug:"kidwyne-made-in-vegas",title:"Kidwyne: Made in Vegas",cat:"nightlife",tags:["party","music"],artists:["Kidwyne"],
    start:"2026-11-27T18:00",venue:"Vegas Chillout, Kawempe",city:"Kampala",price:{from:20000},organizer:"Not stated on listing",
    desc:"Kidwyne's Made in Vegas night at Vegas Chillout, Kawempe.",sources:[{name:EV,url:"https://evento.ug/event/41397251/kidwyne-made-vegas/"}],verify:"verified",base:150});
  add({slug:"hot-buttered-soul-rnb",title:"Hot Buttered Soul: RnB Night",cat:"nightlife",tags:["rnb","bar night"],
    start:"2026-11-27T21:00",venue:"Marlin Bistro",city:"Kampala",price:{from:50000},organizer:"Not stated on listing",
    desc:"An RnB night at Marlin Bistro.",sources:[{name:EV,url:"https://evento.ug/event/77945680/hot-buttered-soul-rnb/"}],verify:"verified",base:200});
  add({slug:"afrolatin-fridays-noors",title:"AfroLatin Fridays",cat:"nightlife",tags:["dance","salsa","bachata","kizomba"],
    start:"2026-12-04T18:00",venue:"Noor's Restaurant, Kingdom Kampala",city:"Kampala",price:{from:10000,note:"Entry 10k, including a soft drink."},organizer:"Step With Monica",
    desc:"A Friday social dance night with bachata, kizomba, konpa and salsa. Gates open at 6 PM, with beginner and improver classes from 6:30 to 8:30 PM led by Mona and Samuel Ibanda, then social dancing. It runs every Friday until 25 December.",sources:[{name:AI,url:"https://allevents.in/kampala/afrolatinfridays/200031069655842"}],verify:"verified",base:140});
  add({slug:"madoxx-sematimba-night-with-the-legend",title:"Madoxx Sematimba: A Night With The Legend",cat:"nightlife",tags:["music","legend","bar night"],artists:["Madoxx Sematimba"],
    start:"2026-11-28T18:00",venue:"Pearl Liquors Hub & Lounge",city:"Kampala",price:{free:true},organizer:"Not stated on listing",
    desc:"Madoxx Sematimba live at Pearl Liquors Hub & Lounge.",sources:[{name:EV,url:"https://evento.ug/event/99977620/madoxx-sematimba-night-legend/"}],verify:"verified",base:240});
  add({slug:"melanin-soul-rnb-blackroots",tickets:{"url": "https://www.quicket.co.ug/", "site": "Quicket", "note": "Search the event name on Quicket."},title:"Melanin Soul and RnB ft. Blackroots Academy of Soul",cat:"concerts",tags:["rnb","soul","live band"],
    start:"2026-11-28T18:00",venue:"Hotel Noesis",city:"Kampala",price:{from:30000},organizer:"Blackroots Academy of Soul",
    desc:"A soul and RnB evening with Blackroots Academy of Soul at Hotel Noesis.",sources:[{name:EV,url:"https://evento.ug/event/84741366/melanin-soul-and-rnb-feat-blackroots-academy-of-soul/"}],verify:"verified",base:120});
  add({slug:"great-maro-concert",title:"The Great Maro Concert",cat:"nightlife",tags:["music","bar night"],artists:["Maro"],
    start:"2027-02-12T18:00",timeTBC:true,venue:"UMA Show Ground, Lugogo",city:"Kampala",price:{from:20000,note:"From UGX 20,000. Tickets bought for the December date should be kept."},organizer:"Ronald Maro",tickets:{"url":"https://www.pinnket.com/events/0C3747FA-3D37-47E0-9043-1FA99B6460FF/","site":"PinnKET"},
    desc:"R&B singer Ronald Maro's Great Maro Concert, moved from December after the death of Jose Chameleone. PinnKET now sells tickets for 12 February 2027 at UMA, Lugogo.",sources:[{name:"PinnKET",url:"https://www.pinnket.com/events/0C3747FA-3D37-47E0-9043-1FA99B6460FF/"},{name:"New Vision",url:"https://www.newvision.co.ug/category/entertainment/maro-postpones-concert-to-mourn-chameleone-NV_245235_122026"},{name:"Sqoop",url:"https://www.sqoop.co.ug/202612/news/maro-postpones-concert-following-chameleones-death.html"},{name:EV,url:"https://evento.ug/event/16261174/great-maro-concert/"}],verify:"verified",base:180});
  add({slug:"fancy-at-7-nyama-edition",title:"Fancy @7: Nyama Edition",cat:"nightlife",tags:["party","anniversary","nyama choma"],
    start:"2026-12-04T19:00",timeTBC:true,venue:"Fancy Lounge, Kisasi-Kyanja Road",city:"Kampala",price:{note:"Price not stated."},organizer:"Fancy Lounge",
    desc:"Fancy Lounge marks its 7th anniversary with a nyama edition party on Kisasi-Kyanja Road.",sources:[{name:AI,url:"https://allevents.in/kampala/fancy-7-nyama-edition/200031033797518"}],verify:"partial",base:110});
  add({slug:"4th-floor-intimate-experience",tickets:{"url": "https://www.quicket.co.ug/", "site": "Quicket", "note": "Search the event name on Quicket, or scan the QR code on the poster."},title:"The 4th Floor Intimate Experience",cat:"nightlife",tags:["lounge","music"],
    start:"2026-12-05T18:00",venue:"Tales Bar & Lounge, Bukoto",city:"Kampala",price:{from:50000,note:"evento.ug shows Free, allevents.ug shows from UGX 50,000. Confirm with the venue."},organizer:"Tales Lounge",
    desc:"An intimate night on the 4th floor at Tales, Bukoto.",sources:[{name:EV,url:"https://evento.ug/event/44238896/4th-floor-intimate-experience/"},{name:AE,url:"https://www.allevents.ug/events/the-4th-floor-intimate-experience"}],verify:"verified",base:210});
  add({slug:"boozy-brunch-thrones",title:"Boozy Brunch at Thrones",cat:"food",tags:["brunch","party"],
    start:"2026-12-06T18:00",venue:"Thrones Bar & Lounge, Luthuli Ring",city:"Kampala",price:{free:true},organizer:"Thrones Kampala",
    desc:"A brunch party at Thrones Kampala.",sources:[{name:EV,url:"https://evento.ug/event/44098009/boozy-brunch/"}],verify:"verified",base:220});
  add({slug:"bandali-day-one-street-one-night",title:"Bandali Day: One Street, One City, One Night",cat:"festivals",tags:["street party","music"],
    start:"2026-12-06T12:00",venue:"Bandali Rise",city:"Kampala",price:{from:50000,note:"General pass UGX 50,000; BD Squad (4 people) UGX 120,000. Tickets stay valid for the new date."},organizer:"Humble Management Ltd",artists:["Fik Fameica","Sheebah","Ray G","Etania","Viana Indi","Linus Sydney"],status:"postponed",statusNote:"Postponed. Police halted the 6 December street party. Keep your tickets: the organizers say they stay valid for the new date, which has not been announced yet.",
    desc:"A one-street party on Bandali Rise, Bugolobi, from midday into the night, with Fik Fameica, Sheebah, Ray G, Etania, Viana Indi, Linus Sydney and several DJs and MCs.",sources:[{name:"Sqoop",url:"https://www.sqoop.co.ug/202612/news/events/bandali-day-hits-a-police-roadblock.html"},{name:EV,url:"https://evento.ug/event/5336054/bandali-day-one-street-one-city-one-night/"},{name:AE,url:"https://www.allevents.ug/events/bandali-day-one-street-one-city-one-night"}],verify:"verified",featured:true,base:690});
  add({slug:"afro-netion-wave-edition",title:"Afro Netion: Wave Edition",cat:"nightlife",tags:["afrobeats","party"],
    start:"2026-12-19T18:00",venue:"Motiv UG, Bugolobi",city:"Kampala",price:{from:30000},organizer:"Not stated on listing",
    desc:"The Wave Edition of Afro Netion at Motiv.",sources:[{name:EV,url:"https://evento.ug/event/15610546/afro-netion-wave-edition/"}],verify:"verified",base:260});
  add({slug:"ballers-party-guvnor",title:"Ballers Party",cat:"nightlife",tags:["club","party"],
    start:"2026-12-17T21:00",venue:"Guvnor Uganda",city:"Kampala",price:{free:true},organizer:"Guvnor Uganda",
    desc:"A Ballers Party night at Guvnor.",sources:[{name:EV,url:"https://evento.ug/event/99391676/ballers-party/"}],verify:"verified",base:300});
  add({slug:"old-school-rnb-and-friends",title:"Old School RnB & Friends",cat:"concerts",tags:["rnb","throwback"],
    start:"2026-12-20T12:00",venue:"Mestil Hotel & Residences",city:"Kampala",price:{free:true},organizer:"Not stated on listing",
    desc:"An afternoon of old school RnB at Mestil Hotel.",sources:[{name:EV,url:"https://evento.ug/event/56083065/old-school-rnb-friends/"}],verify:"verified",base:200});
  /* ---------- Added 30 Nov 2026 (weekly scan) ---------- */
  add({slug:"strictly-soul-kampala-finale-2026",added:"2026-11-30",tickets:{"url":"https://strictlysoulkampala.hustlesasa.shop/products/6ae90bbbf8f0e61929cf0be3","site":"hustlesasa.shop"},title:"Strictly Soul Kampala: The Finale",cat:"nightlife",tags:["rnb","soul","music"],
    start:"2026-12-03T15:00",end:"2026-12-04T03:00",venue:"Mestil Hotel & Residences",city:"Kampala",price:{from:80000,note:"Tickets UGX 80,000. Table bookings on 078 116 5741."},organizer:"Strictly Soul Kampala",
    desc:"Strictly Soul Kampala closes its year with an R&B night of classics and newer favourites at Mestil Hotel, from 3 PM till late.",sources:[{name:AE,url:"https://www.allevents.ug/events/strictly-soul-kampala-finale-returns-this-december"}],verify:"verified",base:260});
  add({slug:"old-school-soiree-vol-38",added:"2026-11-30",title:"Old School Soirée, Volume 38",cat:"nightlife",tags:["old school","party","music"],
    start:"2026-12-05T13:00",end:"2026-12-06T00:00",venue:"The Alchemist Kitchen and Bar, Bugolobi",city:"Kampala",price:{note:"Price not stated. Reservations on 0777 194 006."},organizer:"Camelot Concepts and Ssese Nation",
    desc:"The 38th Old School Soirée, an afternoon-into-night vintage-style party with food, drinks and music at The Alchemist, 31A Bandali Rise. One part of the listing also mentions 7 December, so confirm the date before you go.",sources:[{name:AE,url:"https://www.allevents.ug/events/old-school-soire-volume-38"}],verify:"partial",base:200});
  add({slug:"roast-and-rhyme-10",added:"2026-11-30",tickets:{"url":"https://egotickets.com/events/10-years-of-roast-and-rhyme","site":"egotickets.com","note":"Also on the FlexiPay app or by dialling *291#."},title:"Roast and Rhyme @ 10",cat:"festivals",tags:["music","nyama","picnic","swangz"],
    start:"2026-12-06T11:00",end:"2026-12-07T00:00",venue:"Lugogo Hockey Grounds",city:"Kampala",price:{from:70000,note:"Early bird UGX 70,000, standard 100,000, VVIP 200,000."},organizer:"Swangz Avenue",
    desc:"Swangz Avenue's Roast and Rhyme turns 10 with an open-air day of live music, grilled meat and picnic-style fun at Lugogo Hockey Grounds. Gates open at 11 AM.",sources:[{name:AE,url:"https://www.allevents.ug/events/roast-and-rhyme-10"}],verify:"verified",base:520});
  add({slug:"gwokya-bbiri-stage-play",added:"2026-11-30",title:"Gwokya Bbiri: Stage Play",cat:"culture",tags:["theatre","play"],
    start:"2026-12-11T18:00",venue:"Bat Valley Theatre",city:"Kampala",price:{from:20000,note:"Listed as 20k, 40k and 500k."},organizer:"Theatre Focus Uganda",
    desc:"Theatre Focus Uganda stages Gwokya Bbiri at Bat Valley Theatre, from 6 PM.",sources:[{name:AI,url:"https://allevents.in/kampala/gwooky-bbiri-stage-play/200031167826854"}],verify:"partial",base:150});
  add({slug:"millennials-picnic-2026",added:"2026-11-30",tickets:{"url":"https://www.allaccess.ug/events/the-millennials-picnic-1212","site":"allaccess.ug"},title:"The Millennials Picnic",cat:"festivals",tags:["picnic","old school","dj","white and denim"],
    start:"2026-12-12T12:00",end:"2026-12-12T23:00",venue:"Amadeus Gardens, Kyanja",city:"Kampala",price:{from:60000},organizer:"All Events Kampala",artists:["Iryn Namubiru"],
    desc:"The second Millennials Picnic, a White & Denim afternoon with old-school DJ sets, a live performance by Iryn Namubiru, games, food and drinks at Amadeus Gardens on Ring Road, Kyanja. The DJs will play a 20-minute tribute to Jose Chameleone.",sources:[{name:AE,url:"https://www.allevents.ug/events/the-millennials-picnic"},{name:AE,url:"https://www.allevents.ug/millennials-picnic-to-honour-jose-chameleone-with-dj-tribute"}],verify:"verified",base:300});
  add({slug:"luseke-nyam-nyam-juliana-code-base",added:"2026-11-30",title:"Luseke Nyam Nyam with Juliana",cat:"nightlife",tags:["music","party","heineken"],artists:["Juliana"],
    start:"2026-12-12T18:00",venue:"Code Base, Najjera",city:"Kampala",price:{note:"Tables from UGX 2,000,000. Reservations on +256 758 881 542."},organizer:"Heineken",
    desc:"Heineken's Luseke Nyam Nyam party comes to Code Base, Najjera, with Juliana performing, from 6 PM till late.",sources:[{name:AE,url:"https://www.allevents.ug/events/luseke-nyam-nyam-with-juliana-hits-code-base-on-12-december"}],verify:"verified",base:240});
  add({slug:"kadanke-dance-fest-4",added:"2026-11-30",title:"Kadanke Dance Fest: 4th Edition",cat:"festivals",tags:["music","dance","mukono"],
    start:"2026-12-12T10:00",venue:"Lacasa Gardens, Mukono",city:"Mukono",price:{note:"Price not stated."},organizer:"Wiz Kenzo Promotions",
    desc:"The fourth Kadanke Dance Fest brings local artists to Lacasa Gardens in Mukono from 10 AM.",sources:[{name:AI,url:"https://allevents.in/kampala/kadankedancefest-4edition/200030983578916"}],verify:"partial",base:130});
  add({slug:"flava-meats-vibez-2026",added:"2026-11-30",tickets:{"url":"https://www.quicket.co.ug/events/400286-flava-meats-vibes/","site":"quicket.co.ug"},title:"Flava. Meats. Vibez",cat:"food",tags:["nyama","grill","food festival"],
    start:"2026-12-13T11:00",end:"2026-12-13T20:00",venue:"Lugogo Legenda Rugby Club",city:"Kampala",price:{from:170000,note:"Single ticket UGX 260,000. Group rates from 170,000 per person. Children 10 and under free."},organizer:"Not stated on listing",
    desc:"A full-day, all-you-can-eat grilling festival with pitmasters and chefs from Uganda, Kenya, Tanzania and Rwanda at the Legends rugby grounds.",sources:[{name:AE,url:"https://www.allevents.ug/events/flava-meats-vibez"}],verify:"verified",base:220});
  add({slug:"giving-season-market-wend-africa",added:"2026-11-30",title:"The Giving Season Market",cat:"culture",tags:["market","crafts","christmas shopping"],
    start:"2026-12-13T11:00",end:"2026-12-13T18:00",venue:"Sheraton Kampala Hotel",city:"Kampala",price:{free:true,note:"Free entry."},organizer:"Wend Africa",
    desc:"A White Christmas market at the Sheraton with Ugandan artisan and sustainable vendors, live Christmas music, a carol competition, creative workshops and kids' activities. Wend Africa, a nonprofit supporting women through work and education, sells its handcrafted products. You can also bring donations for Miamore Foundation, Ewaca Kids and Mulago Hill Health Foundation.",sources:[{name:AI,url:"https://allevents.in/kampala/the-giving-season-market/200031043363541"}],verify:"verified",base:110});
  add({slug:"jaguza-hiphop-xenson",tickets:{"url":"https://karitickets.com/","site":"karitickets.com","note":"Search for Jaguza Hip Hop on the site."},title:"Jaguza Hip Hop Festival",cat:"concerts",tags:["hip-hop","music","festival"],
    start:"2026-12-12T15:00",venue:"Xenson Art Space",city:"Kampala",price:{from:30000,note:"Listed as \"only 30k\" via Karitickets."},organizer:"Not stated",
    desc:"A hip-hop festival at Xenson Art Space, Kamwokya, from 3 PM. Entry 30k, with tickets online at Karitickets.",sources:[{name:AI,url:"https://allevents.in/kampala/parties"}],verify:"partial",base:170});

  /* ---------- Recurring bar nights (from 2026 press coverage) ---------- */
  add({slug:"useless-mondays-mezo-noir",title:"Useless Mondays",cat:"nightlife",tags:["bar night","dj","weekly","theme night"],artists:["DJ Dash"],
    recurring:{dow:1,time:"20:00",hours:5},timeTBC:true,venue:"Mezo Noir, Kololo",city:"Kampala",price:{note:"Price not stated."},organizer:"Mezo Noir with Don Julio",
    desc:"A weekly Monday theme night hosted by DJ Dash at Mezo Noir, Kololo. It marked its first anniversary in June 2026. Confirm this week's edition with the venue before you go.",
    sources:[{name:"Nile Post via allAfrica",url:"https://allafrica.com/stories/202606100678.html"}],verify:"partial",base:380});
  add({slug:"4-pitchers-midweek-madness",title:"4 Pitchers Midweek Madness",cat:"comedy",tags:["comedy","bar night","weekly","free"],
    recurring:{dow:2,time:"19:00",hours:5},venue:"Dstrkt 24, Kira Road",city:"Kampala",price:{free:true,note:"Free entry."},organizer:"District Management, 4 Pitchers and Stress Clinic",
    desc:"A weekly Tuesday night of comedy and music at Dstrkt 24 on Kira Road, next to Georgina Eye Clinic, from 7 PM. Launched in June 2026. Confirm this week's lineup with the venue.",
    sources:[{name:"Matooke Republic",url:"https://www.matookerepublic.com/entertainment/events/20260530/kampala-gets-a-new-weekly-comedy-and-entertainment-hotspot/"}],verify:"partial",base:330});
  add({slug:"tusker-malt-band-night-isabella",title:"Tusker Malt Band Night",cat:"nightlife",tags:["live band","bar night","weekly"],
    recurring:{dow:5,time:"20:00",hours:4},timeTBC:true,venue:"Isabella, Ntinda",city:"Kampala",price:{note:"Price not stated."},organizer:"Tusker Malt and The Singleton",
    desc:"Weekly live band nights, with Friday nights at Isabella in Ntinda given as an example. Bands named include Abeeka Band, Janzi Band and Vanessa and the Band. Confirm the week's band with the venue.",
    sources:[{name:"Nile Post",url:"https://nilepost.co.ug/entertainment/325447/tusker-malt-singleton-take-band-nights-nationwide"}],verify:"partial",base:210});

  /* ---------- Comedy, culture, sport, food, business, family ---------- */
  add({slug:"comedy-night-dr-hilary-okello",title:"Comedy Night with Dr. Hilary Okello",cat:"comedy",tags:["stand-up"],artists:["Hilary Okello"],
    start:"2026-11-26T18:00",venue:"ONOMO Hotel Kampala",city:"Kampala",price:{from:150000},organizer:"Not stated on listing",
    desc:"Comedian Dr. Hilary Okello at ONOMO Hotel Kampala.",sources:[{name:EV,url:"https://evento.ug/event/46914862/comedy-night-dr-hilary-okello/"}],verify:"verified",base:260});
  add({slug:"organised-chaos-november-2026",title:"Organised Chaos: November",cat:"comedy",tags:["stand-up","open mic"],
    start:"2026-11-27T18:00",venue:"Ishaazi Restaurant & Cafe",city:"Kampala",price:{free:true},organizer:"Not stated on listing",
    desc:"The November edition of Organised Chaos comedy at Ishaazi Restaurant & Cafe.",sources:[{name:EV,url:"https://evento.ug/event/73198251/organised-chaos-november-2026/"}],verify:"verified",base:150});
  add({slug:"jack-daniels-off-the-record-karole-kasita",title:"Jack Daniel's Off The Record ft. Karole Kasita",cat:"nightlife",tags:["music","party"],artists:["Karole Kasita"],
    start:"2026-11-28T18:00",venue:"Thrones Bar & Lounge, Luthuli Ring",city:"Kampala",price:{free:true},organizer:"Not stated on listing",
    desc:"Karole Kasita headlines Off The Record at Thrones Kampala.",sources:[{name:EV,url:"https://evento.ug/event/62253918/jack-daniel-s-record-ft-karole-kasita/"}],verify:"verified",base:450});
  add({slug:"friends-of-mardrat-and-chiko-2026",title:"Friends of Mardrat & Chiko",cat:"comedy",tags:["comedy"],artists:["Mardrat","Chiko"],
    start:"2026-12-19T18:00",venue:"The Villa Kampala",city:"Kampala",price:{free:true},organizer:"Not stated on listing",
    desc:"Comedians Mardrat and Chiko and friends at The Villa Kampala.",sources:[{name:EV,url:"https://evento.ug/event/32006704/friends-of-mardrat-chiko-2026/"}],verify:"verified",base:280});
  add({slug:"gubumbujja-live-stage-play",title:"Gubumbujja: Live Stage Play",cat:"culture",tags:["theatre","play"],
    start:"2026-11-27T19:00",timeTBC:true,venue:"Theatre la Bonita",city:"Kampala",price:{note:"Price not stated."},organizer:"Aromatic Entertainment",
    desc:"A live stage play by Aromatic Entertainment at Theatre la Bonita.",sources:[{name:AI,url:"https://allevents.in/kampala/parties"}],verify:"partial",base:130});
  add({slug:"karakta-africa-2026-rebirth",title:"KARAKTA Africa 2026: Rebirth",cat:"culture",tags:["art","exhibition"],
    start:"2026-11-27T18:00",venue:"Xenson Art Space",city:"Kampala",price:{free:true},organizer:"Not stated on listing",
    desc:"KARAKTA Africa's 2026 edition, Rebirth, at Xenson Art Space.",sources:[{name:EV,url:"https://evento.ug/event/56686671/karakta-africa-2026-rebirth/"}],verify:"verified",base:160});
  add({slug:"onomo-arts-experience-vol-6",title:"Onomo Arts Experience Vol. 6",cat:"culture",tags:["art","networking"],
    start:"2026-11-28T12:00",venue:"ONOMO Hotel Kampala",city:"Kampala",price:{free:true},organizer:"ONOMO Hotel Kampala",
    desc:"The sixth Onomo Arts Experience, a daytime arts gathering at ONOMO Hotel.",sources:[{name:EV,url:"https://evento.ug/event/48989561/onomo-arts-experience-vol-6/"}],verify:"verified",base:120});
  add({slug:"alur-cultural-festival-12th-edition",title:"Alur Cultural Festival: 12th Edition",cat:"culture",tags:["heritage","festival","culture"],
    start:"2026-12-06T10:00",timeTBC:true,venue:"UMA Show Ground, Lugogo",city:"Kampala",price:{note:"Price not stated."},organizer:"Not stated",
    desc:"The 12th Alur Cultural Festival celebrating Alur heritage at UMA Show Ground, Lugogo.",sources:[{name:AI,url:"https://allevents.in/kampala/parties"}],verify:"partial",base:240});
  add({slug:"rugby-uganda-cup-finals-2026",title:"Rugby Uganda Cup Finals 2026",cat:"sports",tags:["rugby"],
    start:"2026-11-28T16:00",venue:"Lugogo Legenda Rugby Club",city:"Kampala",price:{from:20000},organizer:"Not stated on listing",
    desc:"The Uganda Cup rugby finals at Legends Rugby Grounds, Lugogo.",sources:[{name:EV,url:"https://evento.ug/event/34798987/rugby-uganda-cup-finals-2026/"}],verify:"verified",base:330});
  add({slug:"batwa-run-2026",title:"Batwa Run 2026",cat:"sports",tags:["run","fitness","charity"],
    start:"2026-11-29T07:00",end:"2026-11-29T12:00",venue:"Kisoro",city:"Kisoro",price:{from:30000},organizer:"Not stated on listing",
    desc:"The 2026 Batwa Run in Kisoro.",sources:[{name:EV,url:"https://evento.ug/event/44410674/batwa-run-2026/"}],verify:"verified",base:170});
  add({slug:"rolex-festival-2026",ticketsNote:"Tickets on the MTN MoMo app or by dialling *165*20#.",title:"Rolex Festival 2026",cat:"food",tags:["food","festival","family"],
    start:"2026-11-29T10:00",end:"2026-11-29T20:00",venue:"Cricket Oval Lugogo",city:"Kampala",price:{from:20000},organizer:"Not stated on listing",
    desc:"A day celebrating the Ugandan rolex, the chapati and egg roll, at the Cricket Oval, Lugogo.",
    sources:[{name:EV,url:"https://evento.ug/event/43144116/rolex-festival-2026/"},{name:AE,url:"https://www.allevents.ug/events/rolex-festival"}],verify:"verified",featured:true,base:720});
  add({slug:"old-school-rnb-brunch-mezo-noir",tickets:{"url": "https://www.osrnbrunch.com/", "site": "osrnbrunch.com"},title:"More Than A Brunch: Old School R&B",cat:"food",tags:["brunch","rnb"],
    start:"2026-11-29T12:00",timeTBC:true,venue:"Mezo Noir, Kololo",city:"Kampala",price:{from:65000},organizer:"Not stated on listing",
    desc:"A UK-based old school R&B brunch at Mezo Noir, Somero Road. evento.ug lists 6 PM, which may be the default time. Confirm with the venue.",
    sources:[{name:EV,url:"https://evento.ug/event/52698608/more-than-brunch-kampala/"},{name:AE,url:"https://www.allevents.ug/events/uk-based-old-school-rb-brunch"}],verify:"verified",base:260});
  add({slug:"30-years-le-chateau-brunch",title:"30 Years of Le Château Brunch",cat:"food",tags:["brunch"],
    start:"2026-11-29T12:00",venue:"Le Château Brasserie Belge",city:"Kampala",price:{from:400000},organizer:"Le Château",
    desc:"Le Château marks 30 years with an anniversary brunch.",sources:[{name:EV,url:"https://evento.ug/event/94348434/30-years-of-la-chateau-brunch/"}],verify:"verified",base:90});
  add({slug:"wine-tasting-journey-through-the-vines-4",title:"Wine Tasting: A Journey Through The Vines",cat:"food",tags:["wine","tasting"],
    start:"2026-11-27T18:00",venue:"Best Western Plus The Athena Hotel",city:"Kampala",price:{from:180000},organizer:"Not stated on listing",
    desc:"The fourth edition of A Journey Through The Vines wine tasting.",sources:[{name:EV,url:"https://evento.ug/event/30313224/wine-tasting-journey-through-vines-4th-edition/"}],verify:"verified",base:110});
  add({slug:"woodshed-thanksgiving-dinner",title:"The Woodshed Thanksgiving Dinner",cat:"food",tags:["dinner","thanksgiving"],
    start:"2026-11-26T18:30",venue:"Kampala Marriott Hotel",city:"Kampala",price:{from:150000},organizer:"Kampala Marriott Hotel",
    desc:"Thanksgiving dinner at The Woodshed, Kampala Marriott.",sources:[{name:EV,url:"https://evento.ug/event/74114153/woodshed-thanksgiving-dinner/"}],verify:"verified",base:100});
  add({slug:"mezo-big-brunch-tropical",title:"Mezo Big Brunch: Tropical Theme",cat:"food",tags:["brunch","christmas"],
    start:"2026-12-13T12:00",timeTBC:true,venue:"Mezo Noir, Kololo",city:"Kampala",price:{free:true,note:"Listed as free entry."},organizer:"Mezo Noir",
    desc:"A tropical-themed big brunch at Mezo Noir.",sources:[{name:EV,url:"https://evento.ug/event/74094235/mezo-big-brunch-tropical-theme/"}],verify:"verified",base:200});
  add({slug:"christmas-eve-dinner-sheraton",title:"Christmas Eve Dinner at Sheraton",cat:"food",tags:["christmas","dinner"],
    start:"2026-12-24T19:00",venue:"Sheraton Kampala Hotel",city:"Kampala",price:{from:175000},organizer:"Sheraton Kampala",
    desc:"Christmas Eve dinner at Sheraton Kampala.",sources:[{name:EV,url:"https://evento.ug/event/70593150/christmas-eve-dinner/"}],verify:"verified",base:90});
  add({slug:"grand-christmas-lunch-kabira",title:"Grand Christmas Day Lunch Buffet",cat:"family",tags:["christmas","lunch","family"],
    start:"2026-12-25T12:00",venue:"Kabira Country Club",city:"Kampala",price:{from:145000},organizer:"Kabira Country Club",
    desc:"A Christmas Day lunch buffet at Kabira Country Club.",sources:[{name:EV,url:"https://evento.ug/event/64419781/grand-christmas-day-lunch-buffet/"}],verify:"verified",base:80});
  add({slug:"new-years-eve-gala-mestil",title:"New Year's Eve Gala & Countdown",cat:"nightlife",tags:["new year","gala","party"],
    start:"2026-12-31T18:00",end:"2027-01-01T00:00",venue:"Mestil Hotel & Residences",city:"Kampala",price:{from:300000,note:"UGX 300,000 per adult; UGX 150,000 per child (5 to 11)."},organizer:"Mestil Hotel",
    artists:["Juliana Kanyomozi","Selector Jay"],desc:"Ring in 2027 with Juliana Kanyomozi and Selector Jay: a gala dinner at Amber Restaurant and fireworks at the Sanaar pool terrace.",sources:[{name:EV,url:"https://evento.ug/event/34434919/new-year-s-eve-gala-countdown/"}],verify:"verified",base:310});
  add({slug:"future-imaginations-festival",title:"Future Imaginations Festival",cat:"festivals",tags:["new year","island","festival"],
    start:"2026-12-31T18:00",end:"2027-01-02T23:59",venue:"Lunkulu Island",city:"Lake Victoria",price:{free:true,note:"Listed as free. Check how to get to the island."},organizer:"Not stated on listing",
    desc:"A three-day New Year's festival at the Bayimba Centre on Lunkulu Island in Lake Victoria, 31 December to 2 January.",sources:[{name:EV,url:"https://evento.ug/event/77247870/future-imaginations-festival/"}],verify:"verified",base:350});
  add({slug:"annual-tourism-gala-2026",title:"Annual Tourism Gala 2026",cat:"business",tags:["tourism","gala","networking"],
    start:"2026-11-27T09:00",venue:"Mestil Hotel & Residences",city:"Kampala",price:{free:true},organizer:"Not stated on listing",
    desc:"The 2026 tourism industry gala at Mestil Hotel.",sources:[{name:EV,url:"https://evento.ug/event/505970/annual-tourism-gala-2026/"}],verify:"verified",base:110});
  add({slug:"sustainability-awards-east-africa-2026",title:"The Sustainability Awards East Africa",cat:"business",tags:["awards","networking"],
    start:"2026-11-27T18:00",venue:"Kampala Serena Hotel",city:"Kampala",price:{free:true},organizer:"Not stated on listing",
    desc:"Awards celebrating sustainability across East Africa, at Kampala Serena Hotel.",sources:[{name:EV,url:"https://evento.ug/event/89204900/sustainability-awards-east-africa-2026/"}],verify:"verified",base:100});
  add({slug:"diaspora-family-fun-day-2026",title:"Diaspora Family Fun Day 2026",cat:"family",tags:["family","kids","outdoor"],
    start:"2026-12-26T10:00",timeTBC:true,venue:"Al Qassimi Crocodile Farm, Mpigi",city:"Mpigi",price:{note:"Price not stated."},organizer:"Not stated",
    desc:"A family fun day at Al Qassimi Gate One Crocodile Farm, Ssenyondo, Bunjako, Mpigi.",sources:[{name:AI,url:"https://allevents.in/kampala/family-fun-day/200031033798121"}],verify:"partial",base:90});

  /* ---------- Added 5 Dec 2026 ---------- */
  add({slug:"tbr-trap-boiler-room-pop-up-rave-vol-3",added:"2026-12-05",tickets:{"url":"https://www.quicket.co.ug/","site":"Quicket","note":"Search for TBR Pop-Up Rave on Quicket."},title:"TBR Trap Boiler Room Pop-Up Rave Vol. 3",cat:"nightlife",tags:["trap","hip-hop","rave","pop-up","dj"],
    start:"2026-12-13T17:00",end:"2026-12-14T04:00",venue:"Warehouse Lounge, Centenary Park",city:"Kampala",price:{from:30000,note:"Early bird UGX 30,000 on Quicket."},organizer:"TBR (Trap Boiler Room) x Trappers Assembly",
    desc:"The third TBR pop-up rave, moved to a new date. A pop-up runs from 5 to 9 PM, then the trap rave goes from 9 PM to 4 AM at Warehouse Lounge, Centenary Park.",
    sources:[{name:"TBR (Instagram)",url:"https://www.instagram.com/trap_boiler_room_kla/"}],verify:"verified",base:320});
  add({slug:"buss-a-whine-soundclash-2026",added:"2026-12-05",tickets:{"url":"https://book.tkt.ug/buss-a-whine","site":"tkt.ug"},title:"Buss A Whine: SoundClash 2026",cat:"nightlife",tags:["dancehall","caribbean","soundclash","18+"],artists:["Selector Jay","Hanz MC","Slick Stuart","DJ Roja","Troy MC","City Girl","Viana Indi","Magic Touch","Trizzy Vybz","Morgan MC","Topboy MC","Dread Lazer","Saint Trevor","Kwesta.inc","DJ Sabir"],
    start:"2026-12-16T17:00",venue:"Krug, Bandali Rise, Bugolobi",city:"Kampala",price:{from:50000,note:"Early bird UGX 50,000; squad of 3 UGX 120,000; at the door UGX 100,000; tables of 4, 6 and 8 at UGX 1M, 1.5M and 2.5M. 18+ with photo ID."},organizer:"Buss A Whine",
    desc:"Strictly dancehall: the SoundClash edition of Buss A Whine at Krug on Bandali Rise, hosted by Kash Pro and Josh MC, with selectors and MCs including Selector Jay, Slick Stuart & DJ Roja, Viana Indi and Dread Lazer. Gates open at 5 PM and it runs sundown to sunrise.",
    sources:[{name:"bussawhine.ug",url:"https://www.bussawhine.ug/"},{name:"Buss A Whine (Instagram)",url:"https://www.instagram.com/buss_awhine/"}],booking:"https://book.tkt.ug/buss-a-whine",verify:"verified",base:300});

  /* ---------- Added 4 Dec 2026 ---------- */
  add({slug:"mad-club-opening-focalistic",added:"2026-12-04",title:"The MAD Opening: Focalistic",cat:"nightlife",tags:["amapiano","club","opening night","south africa"],artists:["Focalistic"],
    start:"2026-12-11T23:00",venue:"MAD Club, Kira Road",city:"Kampala",price:{free:true,note:"Free entry. Table reservations on +256 732 999 999."},organizer:"MAD Club and District Management",
    desc:"South African amapiano star Focalistic, President ya Straata, performs at the opening of MAD Club on Kira Road, next to DSTRKT24, from 11 PM. It's the first of three back-to-back opening nights, 11 to 13 December.",
    sources:[{name:"MAD Club (Instagram)",url:"https://www.instagram.com/madclub_kla/"}],verify:"verified",featured:true,base:720});
  add({slug:"mad-club-opening-joshua-baraka-etania",added:"2026-12-04",title:"The MAD Opening: Joshua Baraka & Etania",cat:"nightlife",tags:["afropop","club","opening night"],artists:["Joshua Baraka","Etania"],
    start:"2026-12-13T23:00",venue:"MAD Club, Kira Road",city:"Kampala",price:{free:true,note:"Free entry. Table reservations on +256 732 999 999."},organizer:"MAD Club and District Management",
    desc:"Joshua Baraka and Etania close MAD Club's three opening nights on Kira Road, next to DSTRKT24, from 11 PM.",
    sources:[{name:"MAD Club (Instagram)",url:"https://www.instagram.com/madclub_kla/"}],verify:"verified",featured:true,base:700});

  /* ---------- Added 3 Dec 2026 (deeper scan) ---------- */
  add({slug:"maleek-berry-bantu-vibes-kampala-2027",added:"2026-12-03",tickets:{"url":"https://book.tkt.ug/maleek-berry-in-kla","site":"tkt.ug"},title:"Bantu Vibes presents Maleek Berry",cat:"concerts",tags:["afrobeats","rnb","music","valentine"],artists:["Maleek Berry"],
    start:"2027-02-13T18:00",timeTBC:true,venue:"Venue to be announced, Kampala",city:"Kampala",price:{note:"Prices not yet listed."},organizer:"Bantu Vibes",
    desc:"British-Nigerian singer and producer Maleek Berry headlines Bantu Vibes in Kampala on Valentine's weekend. The venue and start time are still to be announced. Backed by Berrys Room, Elevate, Loft, Party Wright Events UG and SprintUG.",
    sources:[{name:"vibe.ug",url:"https://vibe.ug/"},{name:"maleekberry.com",url:"https://maleekberry.com/tour/"},{name:AE,url:"https://www.allevents.ug/maleek-berry-to-headline-bantu-vibes-in-kampala-on-13-february"}],booking:"https://book.tkt.ug/maleek-berry-in-kla",verify:"partial",featured:true,base:700});
  add({slug:"spinny-and-friends-festival-2026",added:"2026-12-03",tickets:{"url":"https://www.quicket.co.ug/events/400308-spinny-friends-festival/","site":"Quicket"},title:"Spinny & Friends Festival",cat:"festivals",tags:["dj","amapiano","afro house","festival","18+"],artists:["DJ Spinny","Daliwonga","DJ Akio"],
    start:"2026-12-19T14:00",end:"2026-12-19T23:59",venue:"Kololo Independence Grounds",city:"Kampala",price:{from:100000,note:"Tickets from UGX 100,000 and 150,000; tables also on sale. No under 18s."},organizer:"DJ Spinny",
    desc:"DJ Spinny's full-day outdoor festival moves to Kololo Airstrip after strong demand, with Daliwonga, Akio and DJs from across the region. Over 18s only.",
    sources:[{name:"spinnyandfriends.com",url:"https://www.spinnyandfriends.com/"},{name:"Quicket",url:"https://www.quicket.co.ug/events/400308-spinny-friends-festival/"},{name:"Nile Post",url:"https://nilepost.co.ug/news/375692/spinny-friends-festival-moves-to-kololo-airstrip-as-demand-drives-bigger-2026-edition"}],booking:"https://www.quicket.co.ug/events/400308-spinny-friends-festival/",verify:"verified",featured:true,base:820});
  add({slug:"chris-evans-emboozi-zomukwano",added:"2026-12-03",title:"Chris Evans: Emboozi Z'Omukwano",cat:"concerts",tags:["music","kadongo kamu","live band"],artists:["Chris Evans Kaweesi"],
    start:"2026-12-18T18:00",timeTBC:true,venue:"Front Page Hotel, Namasuba",city:"Kampala",price:{note:"Price not stated."},organizer:"Chris Evans Kaweesi",
    desc:"Chris Evans Kaweesi's Emboozi Z'Omukwano concert, moved from 4 December to 18 December at Front Page Hotel, Namasuba, in honour of Jose Chameleone.",
    sources:[{name:"New Vision",url:"https://www.newvision.co.ug/category/entertainment/chris-evans-postpones-concert-in-chameleones-NV_245244_122026"},{name:"Sqoop",url:"https://www.sqoop.co.ug/202612/news/chris-evans-postpones-concert-to-honour-chameleone.html"}],verify:"partial",base:220});
  add({slug:"sonic-soiree-bebe-cool-unplugged",added:"2026-12-03",title:"Sonic Soirée: Bebe Cool Unplugged",cat:"concerts",tags:["music","unplugged","club"],artists:["Bebe Cool"],
    start:"2026-12-11T21:00",end:"2026-12-12T06:00",venue:"Guvnor Uganda",city:"Kampala",price:{from:30000,note:"Entry UGX 30,000; table of 5 UGX 450,000."},organizer:"Guvnor Uganda",
    desc:"Bebe Cool plays an unplugged set at Guvnor, Industrial Area. Bookings on 0772 183 867.",
    sources:[{name:EV,url:"https://evento.ug/event/95519091/sonic-soiree-bebe-cool-unplugged/"}],booking:"https://evento.ug/event/95519091/sonic-soiree-bebe-cool-unplugged/",verify:"verified",base:380});
  add({slug:"african-theme-night-mestil",added:"2026-12-03",title:"African Theme Night with Bingo Band",cat:"food",tags:["dinner","live band","african"],artists:["Bingo Band"],
    start:"2026-12-04T18:00",end:"2026-12-05T00:00",venue:"Mestil Hotel & Residences",city:"Kampala",price:{from:120000,note:"UGX 120,000 per person."},organizer:"Mestil Hotel & Residences",
    desc:"An African-themed food and drink night at Mestil Hotel, Nsambya, with Bingo Band. Reservations on 0313 243 000.",
    sources:[{name:EV,url:"https://evento.ug/event/79771989/african-theme-night/"}],booking:"https://evento.ug/event/79771989/african-theme-night/",verify:"verified",base:140});
  add({slug:"market-by-motiv-3rd-edition",added:"2026-12-03",title:"Market by Motiv: 3rd Edition",cat:"business",tags:["market","shopping","networking"],
    start:"2026-12-05T12:00",end:"2026-12-05T22:00",venue:"Motiv UG, Bugolobi",city:"Kampala",price:{free:true},organizer:"Omwoleso by Motiv",
    desc:"The third Market by Motiv, an Omwoleso market and networking day at Motiv on Old Port Bell Road. Free entry.",
    sources:[{name:EV,url:"https://evento.ug/event/42676346/market-motiv-3rd-edition/"}],verify:"verified",base:160});
  add({slug:"garden-pop-out-kigali-takeover",added:"2026-12-03",title:"The Garden Pop Out: Kigali Takeover",cat:"nightlife",tags:["day party","dj","lounge"],
    start:"2026-12-13T12:00",end:"2026-12-14T00:00",venue:"Tales Bar & Lounge, Bukoto",city:"Kampala",price:{free:true},organizer:"The Garden Pop Out",
    desc:"Edition 05 and season finale of The Garden Pop Out, a Kigali takeover at Tales, Bukoto. Free entry; RSVP on 0700 564 679.",
    sources:[{name:AE,url:"https://www.allevents.ug/events/the-garden-pop-out-kigali-takeover"}],verify:"verified",base:150});
  add({slug:"flower-show-native-plants-national-theatre",added:"2026-12-03",title:"Flower Show: Uganda's Native Plants",cat:"culture",tags:["flowers","exhibition","nature","family"],
    start:"2026-12-04T09:00",end:"2026-12-06T18:00",venue:"Uganda National Theatre",city:"Kampala",price:{from:10000,note:"Adults UGX 10,000. Free for children under 12."},organizer:"United Tropical Planters' Association (UTPA)",
    desc:"A three-day flower show celebrating Uganda's rich native plant diversity at the National Theatre, 4 to 6 December. Closing time is not stated.",
    sources:[{name:EV,url:"https://evento.ug/event/62328605/flower-show-celebrating-uganda-s-rich-native-plant-diversity/"}],verify:"verified",base:80});
  add({slug:"royal-night-national-theatre",added:"2026-12-03",title:"The Royal Night Live",cat:"concerts",tags:["music","live"],artists:["King David Royal"],
    start:"2026-12-16T17:00",end:"2026-12-16T23:00",venue:"Uganda National Theatre",city:"Kampala",price:{note:"Price not stated."},organizer:"Not stated on listing",
    desc:"King David Royal performs The Royal Night Live at the National Theatre, Kampala. The listing gives no price, so check with the organizer.",
    sources:[{name:AI,url:"https://allevents.in/kampala/the-royal-night/200030983580324"}],verify:"partial",base:70});
  add({slug:"excessive-fashion-for-amputees",added:"2026-12-03",title:"Excessive Fashion for Amputees",cat:"culture",tags:["fashion","inclusion","runway"],
    start:"2026-12-12T18:00",end:"2026-12-12T21:00",venue:"Kampala Marriott Hotel",city:"Kampala",price:{from:200000,note:"Ordinary UGX 200,000, VIP 400,000, table UGX 5,000,000."},organizer:"Joe Malaika",
    desc:"A fashion show featuring amputee models at the Kampala Marriott Hotel, with Kampala Lord Mayor Eng. Ronald Balimwezo Nsubuga billed as guest. RSVP on 0757 681 982.",
    sources:[{name:AI,url:"https://allevents.in/kampala/excessive-fashion-for-amputees/200031131517946"}],verify:"partial",base:90});
  add({slug:"countdown-nye-kampala-marriott",added:"2026-12-03",tickets:{"url":"https://www.quicket.co.ug/events/410763-the-countdown-new-years-eve-party/","site":"Quicket"},title:"The Countdown: New Year's Eve Party",cat:"nightlife",tags:["new year","party","countdown"],
    start:"2026-12-31T19:00",end:"2027-01-01T05:00",venue:"Kampala Marriott Hotel",city:"Kampala",price:{from:150000,note:"Early bird UGX 120,000 while it lasts; regular 150,000; VIP Gold table of 5 UGX 2,000,000; VVIP Platinum table of 5 UGX 3,000,000."},organizer:"Kampala Marriott Hotel and Malembe Lifestyle",
    desc:"A New Year's Eve countdown party in the Kampala Grand Ballroom at the Marriott, Nsambya.",
    sources:[{name:"evento.ug",url:"https://evento.ug/event/38732200/kampala-marriott-new-years-eve-party-countdown/"},{name:"Quicket",url:"https://www.quicket.co.ug/events/uganda/central-region/kampala/"}],verify:"verified",base:240});
  add({slug:"bien-live-in-kampala-2027",added:"2026-12-03",title:"Bien Live in Kampala",cat:"concerts",tags:["afropop","music","kenya"],artists:["Bien"],
    start:"2027-05-22T18:00",timeTBC:true,venue:"Venue to be announced, Kampala",city:"Kampala",price:{note:"Prices not yet announced."},organizer:"Talent Africa Group",
    desc:"Kenyan singer Bien (of Sauti Sol) returns to Kampala as a headliner. He announced the date as a guest at Joshua Baraka's B'raka Land.",
    sources:[{name:"Sqoop",url:"https://www.sqoop.co.ug/202612/four-one-one/bien-turns-barakas-concert-into-kampala-concert-announcement.html"}],verify:"partial",base:260});
  add({slug:"the-pest-motion-aura-lounge",added:"2026-12-06",tickets:{"url":"https://qkt.io/ThePestMotionDec","site":"Quicket"},title:"Smirnoff presents The Pest Motion",cat:"nightlife",tags:["party","lounge","18+"],
    start:"2026-12-11T20:00",timeTBC:true,venue:"Aura Lounge, Kololo",city:"Kampala",price:{note:"Prices on Quicket. 18+ only."},organizer:"Smirnoff",
    desc:"Smirnoff presents The Pest Motion at Aura Lounge, Kololo, on Friday 11 December. Tickets are on Quicket. Over 18s only.",
    sources:[{name:"Quicket",url:"https://qkt.io/ThePestMotionDec"},{name:"Instagram (@pest_mc_1)",url:"https://www.instagram.com/pest_mc_1/"}],booking:"https://qkt.io/ThePestMotionDec",verify:"partial",base:300});

  /* ---------- Festive season scan, 23 Dec 2026 ---------- */
  add({slug:"delirio-wednesday-nandy-sheebah",added:"2026-12-23",title:"Delirio Wednesday ft. Nandy & Sheebah",cat:"nightlife",tags:["party","club","18+"],artists:["Nandy","Sheebah"],
    start:"2026-12-23T18:00",end:"2026-12-24T06:00",venue:"Guvnor Uganda",city:"Kampala",price:{"free":true,"note":"Listed as free entry. Adults only."},organizer:"Guvnor Uganda",
    desc:"Nandy joins Sheebah for the 911 album playlist at Guvnor, with Jeje Star, Etania, Selector Jay, Shakib Cham and Edwizzy Selekta on the music.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/598291276/delirio-wednesday-ft-sheebah/"}],booking:"https://evento.ug/event/598291276/delirio-wednesday-ft-sheebah/",verify:"verified",base:520});
  add({slug:"comedy-store-awards-2026",added:"2026-12-23",title:"The Comedy Store Awards 2026",cat:"comedy",tags:["stand-up","awards","music"],artists:["Iryn Namubiru","Pallaso","Weasel","Pastor Wilson Bugembe","MC Mariachi","Dr Hilary Okello","Madrat & Chiko","Maulana & Reign"],
    start:"2026-12-23T18:00",end:"2026-12-24T00:00",venue:"UMA Show Ground, Lugogo",city:"Kampala",price:{"from":30000,"note":"Ticket UGX 30,000; VIP UGX 60,000; table of 4 UGX 500,000."},organizer:"Comedy Store UG",
    desc:"Alex Muhangi's Comedy Store hands out its 2026 awards with a night of stand-up and music from Iryn Namubiru, Pallaso, Weasel, Pastor Wilson Bugembe and a long list of comedians. Hosted by Kalela and Bree.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/752839230/comedy-store-awards-2026/"}],booking:"https://evento.ug/event/752839230/comedy-store-awards-2026/",verify:"verified",featured:true,base:700});
  add({slug:"strictly-nyigos-mbarara",added:"2026-12-23",title:"Strictly Nyigos: Mbarara Edition",cat:"nightlife",tags:["dancehall","party"],
    start:"2026-12-23T18:00",end:"2026-12-24T00:00",venue:"Shooters Bar & Grill, Mbarara",city:"Mbarara",price:{"from":30000,"note":"Early bird UGX 30,000; squad of 4 UGX 100,000. Tickets on Quicket."},organizer:"Shooters Bar & Grill",
    desc:"The heavy-dancehall party comes to Mbarara. The poster's rules: no cameras, no amapiano.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/783478555/strictly-nyigoz-mbarara-edition/"}],booking:"https://evento.ug/event/783478555/strictly-nyigoz-mbarara-edition/",verify:"verified",base:260});
  add({slug:"george-the-poet-soul-and-stanzas",added:"2026-12-23",tickets:{"url":"https://www.quicket.co.ug/events/406161-soul-stanzas-presents-george-the-poet","site":"Quicket"},title:"Soul & Stanzas presents George the Poet",cat:"culture",tags:["poetry","spoken word","music"],artists:["George the Poet"],
    start:"2026-12-23T18:30",end:"2026-12-23T23:00",venue:"Kardamom & Koffee, Kololo",city:"Kampala",price:{"note":"One listing shows UGX 80,000 to 100,000. Check Quicket for current prices."},organizer:"Soul & Stanzas",
    desc:"Award-winning spoken word artist George the Poet headlines the first Soul & Stanzas, joined by Ugandan poets and musicians. Doors open at 6:30 PM and the show starts at 8 PM.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/406161-soul-stanzas-presents-george-the-poet"}],booking:"https://www.quicket.co.ug/events/406161-soul-stanzas-presents-george-the-poet",verify:"partial",base:380});
  add({slug:"winnie-nwagi-christmas-eve-tales",added:"2026-12-23",title:"Christmas Eve Live Band ft. Winnie Nwagi",cat:"concerts",tags:["christmas","live band","music"],artists:["Winnie Nwagi","Fauti Band"],
    start:"2026-12-24T18:00",end:"2026-12-25T00:00",venue:"Tales Bar & Lounge, Bukoto",city:"Kampala",price:{"free":true,"note":"Free entry as listed."},organizer:"Tales Bar & Lounge",
    desc:"Winnie Nwagi performs live with Fauti Band at Tales on Christmas Eve. Gero Humble Lion, DJ Phil and Villl DJ handle the music.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/56397316/christmas-eve-live-band-ft-winnie-nwagi/"}],booking:"https://evento.ug/event/56397316/christmas-eve-live-band-ft-winnie-nwagi/",verify:"verified",base:430});
  add({slug:"blu-cloud-christmas-eve",added:"2026-12-23",title:"Blu Cloud Christmas Eve ft. DJ Malaika",cat:"nightlife",tags:["christmas","party","dj","18+"],artists:["DJ Malaika","Slick Stuart","DVJ Mercy Pro","City Girl","Fem DJ"],
    start:"2026-12-24T18:00",end:"2026-12-25T00:00",venue:"Blu Cloud, Ggaba Road",city:"Kampala",price:{"free":true,"note":"Free entry as listed. Adults only."},organizer:"Blu Cloud",
    desc:"Kenyan guest DJ Malaika plays Christmas Eve at Blu Cloud, next to Shell Bunga, with DVJ Mercy Pro, Slick Stuart, City Girl, Edwizzy and Fem DJ.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/217446287/blu-cloud-christmas-eve/"}],booking:"https://evento.ug/event/217446287/blu-cloud-christmas-eve/",verify:"verified",base:240});
  add({slug:"christmas-kiromo-le-jouri-jinja",added:"2026-12-23",title:"Christmas Kiromo: Kadanke Dance Party",cat:"nightlife",tags:["christmas","party","dj","18+"],artists:["DJ Mike Dee","DJ Rayner"],
    start:"2026-12-24T18:00",end:"2026-12-25T00:00",venue:"Le Jouri Lounge, Jinja",city:"Jinja",price:{"free":true,"note":"Free entry as listed. Adults only."},organizer:"Le Jouri Lounge",
    desc:"New skul versus old skul: DJ Mike Dee takes on DJ Rayner at Le Jouri, along Bell Avenue in Jinja.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/349674197/christmas-kiromo-kadanke-dance-party/"}],booking:"https://evento.ug/event/349674197/christmas-kiromo-kadanke-dance-party/",verify:"verified",base:180});
  add({slug:"nomad-xmas-eve-chelsea-sloan",added:"2026-12-23",title:"Nomad Xmas Eve ft. Chelsea Sloan",cat:"nightlife",tags:["christmas","party"],artists:["Chelsea Sloan"],
    start:"2026-12-24T18:00",venue:"Nomad Kampala, Bunga",city:"Kampala",price:{"free":true,"note":"Free entry as listed."},organizer:"African Simba Events",
    desc:"South Africa's Chelsea Sloan headlines Christmas Eve at Nomad, opposite Shell Bunga, hosted by African Simba. One listing gives the start as 4:30 PM, another as 6 PM.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/100957150/nomad-christmas-eve/"},{"name":"allevents.ug","url":"https://www.allevents.ug/events/christmas-eve-kampala-style-chelsea-sloan-joins-nomad-for-a-night-to-remember"}],booking:"https://evento.ug/event/100957150/nomad-christmas-eve/",verify:"partial",base:260});
  add({slug:"velvet-and-vinyl-christmas-eve",added:"2026-12-23",title:"Velvet & Vinyl: Christmas Eve Edition",cat:"nightlife",tags:["christmas","soul","rnb","18+"],artists:["Selecta Jeff","DJ Bryan","DJ Kasbaby"],
    start:"2026-12-24T15:00",venue:"Zouk Lounge, Spring Road, Bugolobi",city:"Kampala",price:{"free":true,"note":"Free entry. 18+."},organizer:"Zouk and Night Economy Events",
    desc:"Soul, RnB and classics for Christmas Eve at Zouk in Bugolobi, with Selecta Jeff, DJ Bryan, DJ Kasbaby, DJ Anslem and Mact DJ.",
    sources:[{"name":"allevents.ug","url":"https://www.allevents.ug/events/velvet-vinyl-christmas-eve-edition"}],booking:"https://www.allevents.ug/events/velvet-vinyl-christmas-eve-edition",verify:"verified",base:170});
  add({slug:"christmas-unwrapped-paradise-island",added:"2026-12-23",title:"Christmas Unwrapped at Paradise Island Resort",cat:"family",tags:["christmas","family","bonfire"],
    start:"2026-12-24T12:00",end:"2026-12-27T00:00",venue:"Paradise Island Resort, Munyonyo",city:"Kampala",price:{"from":300000,"note":"Christmas Day: adults UGX 350,000, under 14s UGX 180,000. Boxing Day: adults UGX 300,000, under 14s UGX 150,000."},organizer:"Paradise Island Resort",
    desc:"Three days on the island: Christmas Eve dinner and bonfire, Christmas lunch with Santa and fire dancers, and a Boxing Day brunch. Kids movie nights throughout. The resort is at the Speke Resort Munyonyo marina.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/691465521/christmas-unwrapped/"}],booking:"https://evento.ug/event/691465521/christmas-unwrapped/",verify:"verified",base:150});
  add({slug:"christmas-eve-dinner-mestil",added:"2026-12-23",title:"Christmas Eve Dinner at Mestil",cat:"food",tags:["christmas","dinner"],artists:["Royalty Deejays"],
    start:"2026-12-24T18:00",end:"2026-12-24T23:00",venue:"Mestil Hotel & Residences",city:"Kampala",price:{"from":150000,"note":"UGX 150,000 per adult; UGX 75,000 per child (5 to 11)."},organizer:"Mestil Hotel & Residences",
    desc:"Festive dinner with glühwein and eggnog at Amber Restaurant & Terrace, with music by Royalty Deejays.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/486933554/christmas-eve-dinner/"}],booking:"https://evento.ug/event/486933554/christmas-eve-dinner/",verify:"verified",base:80});
  add({slug:"christmas-eve-buffet-kabira",added:"2026-12-23",title:"Christmas Eve Dinner Buffet at Kabira",cat:"food",tags:["christmas","dinner","live band"],
    start:"2026-12-24T18:00",venue:"Kabira Country Club",city:"Kampala",price:{"from":90000,"note":"Adults UGX 90,000; under 12s UGX 55,000."},organizer:"Kabira Country Club",
    desc:"A Christmas Eve buffet with a live band and live cooking counters at Kabira Country Club, from 6 PM till late.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/477801117/christmas-eve-dinner-buffet/"}],booking:"https://evento.ug/event/477801117/christmas-eve-dinner-buffet/",verify:"verified",base:80});
  add({slug:"christmas-eve-carols-entebbe-forest-lodge",added:"2026-12-23",title:"Christmas Eve Carols at Entebbe Forest Lodge",cat:"family",tags:["christmas","carols","family","dinner"],artists:["Black Cord Band"],
    start:"2026-12-24T18:00",end:"2026-12-25T00:00",venue:"Entebbe Forest Lodge, Garuga",city:"Entebbe",price:{"from":350000,"note":"Poster prices: USD 80 per person, USD 50 for ages 5 to 11, USD 35 under 5. Evento lists from UGX 350,000."},organizer:"Entebbe Forest Lodge",
    desc:"Carols, acoustic music, dinner and a bonfire, with Black Cord Band.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/130835633/christmas-eve-evening-of-carols-music-celebration/"}],booking:"https://evento.ug/event/130835633/christmas-eve-evening-of-carols-music-celebration/",verify:"verified",base:110});
  add({slug:"strings-and-beats-2nd-edition-ray-g",added:"2026-12-23",tickets:{"url":"https://www.pinnket.com/events/D683268F-6BC0-4826-97CB-0C11770AC31A/","site":"PinnKET"},title:"Strings & Beats 2nd Edition ft. Ray G",cat:"concerts",tags:["live band","music"],artists:["Ray G","The Sweet Jam Band"],
    start:"2026-12-24T18:00",timeTBC:true,venue:"Le Rêve Bar, Fort Portal",city:"Fort Portal",price:{"from":20000,"note":"Ordinary UGX 20,000; tables: Silver 250,000, Gold 500,000, Platinum 1,000,000."},organizer:"The Sweet Jam Band",
    desc:"The Sweet Jam Band brings Ray G to Le Rêve in Fort Portal for the second Strings & Beats.",
    sources:[{"name":"PinnKET","url":"https://www.pinnket.com/events/D683268F-6BC0-4826-97CB-0C11770AC31A/"}],booking:"https://www.pinnket.com/events/D683268F-6BC0-4826-97CB-0C11770AC31A/",verify:"partial",base:260});
  add({slug:"piato-christmas-live-jazz",added:"2026-12-23",title:"Christmas Day Live Jazz at Piato",cat:"food",tags:["christmas","jazz","live band","family"],
    start:"2026-12-25T12:00",end:"2026-12-26T00:00",venue:"Piato Restaurant, Nakasero",city:"Kampala",price:{"from":130000,"note":"Christmas buffet: adults UGX 130,000, kids UGX 60,000 (poster prices)."},organizer:"Piato Restaurant",
    desc:"Live jazz with a Christmas buffet, face painting and a Santa mascot for the kids, on Lumumba Avenue.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/595417052/piato-christmas-day-live-band-performance/"}],booking:"https://evento.ug/event/595417052/piato-christmas-day-live-band-performance/",verify:"verified",base:120});
  add({slug:"villa-christmas-day-slick-stuart",added:"2026-12-23",title:"The Villa Christmas Day: Slick Stuart & D'Maestroz Band",cat:"nightlife",tags:["christmas","party","live band"],artists:["Slick Stuart","Kenneth Mugabi","D'Maestroz Band"],
    start:"2026-12-25T18:00",end:"2026-12-26T06:00",venue:"The Villa Kampala",city:"Kampala",price:{"free":true,"note":"Free entry as listed."},organizer:"The Villa",
    desc:"Good Vibes Friday lands on Christmas Day, with Slick Stuart and D'Maestroz Band, Kenneth Mugabi and DJs Young Mone, Scratch Lazor and Mas.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/934598778/villa-christmas-day/"}],booking:"https://evento.ug/event/934598778/villa-christmas-day/",verify:"verified",base:330});
  add({slug:"afrigo-band-christmas-guvnor",added:"2026-12-23",title:"Friday Night Live ft. Afrigo Band",cat:"concerts",tags:["christmas","live band","legend","18+"],artists:["Afrigo Band"],
    start:"2026-12-25T21:00",end:"2026-12-26T06:00",venue:"Guvnor Uganda",city:"Kampala",price:{"from":50000,"note":"Entry UGX 50,000. Adults only."},organizer:"Guvnor Uganda",
    desc:"Afrigo Band plays Christmas night at Guvnor: great songs, great memories.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/40531952/christmas-day-friday-night-live/"}],booking:"https://evento.ug/event/40531952/christmas-day-friday-night-live/",verify:"verified",featured:true,base:480});
  add({slug:"brunch-with-santa-four-points",added:"2026-12-23",title:"Brunch With Santa",cat:"family",tags:["christmas","brunch","family","kids"],
    start:"2026-12-25T12:00",end:"2026-12-25T16:00",venue:"Four Points by Sheraton Kampala",city:"Kampala",price:{"from":110000,"note":"UGX 110,000 per person, 50% off for kids. Includes a welcome drink."},organizer:"Four Points by Sheraton Kampala",
    desc:"Christmas brunch buffet at the Marketplace restaurant with a live band, a kids counter and a visit from Santa.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/125570328/brunch-santa/"}],booking:"https://evento.ug/event/125570328/brunch-santa/",verify:"verified",base:110});
  add({slug:"christmas-lunch-hotel-africana",added:"2026-12-23",title:"Christmas Lunch at Hotel Africana",cat:"family",tags:["christmas","lunch","family","kids"],
    start:"2026-12-25T12:00",end:"2026-12-25T16:00",venue:"Hotel Africana",city:"Kampala",price:{"from":150000,"note":"Adults UGX 150,000; ages 4 to 10 UGX 80,000. Swimming included."},organizer:"Hotel Africana",
    desc:"A Christmas lunch buffet with plenty of kids' activities. Swimming is included.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/12858482/christmas-lunch/"}],booking:"https://evento.ug/event/12858482/christmas-lunch/",verify:"verified",base:90});
  add({slug:"fairway-christmas-brunch",added:"2026-12-23",title:"Fairway Christmas Brunch ft. Fauti Band",cat:"family",tags:["christmas","brunch","family","live band"],artists:["Fauti Band"],
    start:"2026-12-25T12:30",end:"2026-12-25T16:30",venue:"Fairway Hotel",city:"Kampala",price:{"from":165000,"note":"Adults UGX 165,000; kids UGX 85,000. The early bird offer ended on 10 December."},organizer:"Fairway Hotel",
    desc:"Christmas brunch at Coco Social House with Fauti Band, a bouncing castle, face painting and swimming.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/2315488/fairway-christmas-brunch/"}],booking:"https://evento.ug/event/2315488/fairway-christmas-brunch/",verify:"verified",base:100});
  add({slug:"christmas-at-speke-resort",added:"2026-12-23",title:"Christmas at Speke Resort Munyonyo",cat:"family",tags:["christmas","lunch","family","kids"],
    start:"2026-12-25T12:00",end:"2026-12-25T18:00",venue:"Speke Resort Munyonyo",city:"Kampala",price:{"from":200000,"note":"Lake Terrace lunch or Sunset dinner: adults UGX 200,000, under 14s 90,000. Pool Pavilion: adults 250,000, under 14s 135,000."},organizer:"Speke Resort Munyonyo",
    desc:"Christmas lunch buffets with a live band, evening dinner with a DJ, a petting zoo, a kids' carnival and a movie night.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/46747091/christmas-speke-resort/"}],booking:"https://evento.ug/event/46747091/christmas-speke-resort/",verify:"verified",base:140});
  add({slug:"christmas-day-dinner-mestil",added:"2026-12-23",title:"Christmas Day Dinner at Mestil",cat:"food",tags:["christmas","dinner"],artists:["Royalty Deejays"],
    start:"2026-12-25T18:00",end:"2026-12-25T22:00",venue:"Mestil Hotel & Residences",city:"Kampala",price:{"from":150000,"note":"UGX 150,000 per adult; UGX 75,000 per child (5 to 11)."},organizer:"Mestil Hotel & Residences",
    desc:"A festive dinner buffet at Amber Restaurant & Terrace with music by Royalty Deejays.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/998823993/christmas-day-dinner/"}],booking:"https://evento.ug/event/998823993/christmas-day-dinner/",verify:"verified",base:70});
  add({slug:"we-are-wan-xmas-groove",added:"2026-12-23",tickets:{"url":"https://www.quicket.co.ug/events/408435-we-are-wan-xmas-groove","site":"Quicket"},title:"We Are Wan Xmas Groove",cat:"nightlife",tags:["christmas","rave","dj","18+"],
    start:"2026-12-25T19:00",end:"2026-12-26T04:00",venue:"Caroudjan Bistro Bar, Kisementi",city:"Kampala",price:{"from":20000,"note":"Early bird UGX 20,000 online, UGX 30,000 at the door. Strictly 18+."},organizer:"We Are Wan",
    desc:"A Christmas night DJ party in Kisementi on the Quality Stacks sound system. Expect heavy strobe lights and loud sound.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/408435-we-are-wan-xmas-groove"}],booking:"https://www.quicket.co.ug/events/408435-we-are-wan-xmas-groove",verify:"partial",base:170});
  add({slug:"suncity-festival-soroti-winnie-nwagi",added:"2026-12-23",title:"SunCity Festival ft. Winnie Nwagi",cat:"festivals",tags:["christmas","music","festival"],artists:["Winnie Nwagi"],
    start:"2026-12-25T11:00",venue:"Soroti Market",city:"Soroti",price:{"note":"Price not stated."},organizer:"Sun City Amusement Park & Hotel",
    desc:"Winnie Nwagi performs live in Soroti on Christmas Day.",
    sources:[{"name":"allevents.in","url":"https://allevents.in/kampala/suncity-festival-25th-december/200031160013538"}],booking:"https://allevents.in/kampala/suncity-festival-25th-december/200031160013538",verify:"partial",base:220});
  add({slug:"soroti-brunchill-rnb-edition",added:"2026-12-23",tickets:{"url":"https://events.ticketyo.com/tickets/soroti-brunchill/","site":"TicketYo"},title:"Soroti Brunchill: R&B Edition",cat:"nightlife",tags:["brunch","rnb","party","boxing day","18+"],artists:["Eyo Mackus","DJ Anselm","DJ Paul","Ojay (Mr Versatile)","DJ IK's"],
    start:"2026-12-26T13:00",end:"2026-12-26T23:59",venue:"Soroti Museum",city:"Soroti",price:{"note":"Gold table of 5 UGX 400,000, with a Singleton bottle and mixers. Single entry price not stated. 18+."},organizer:"Bro Code",
    desc:"Boxing Day R&B brunch at Soroti Museum with Eyo Mackus, DJ Anselm, DJ Paul, Ojay and DJ IK's, hosted by Kash Mane MC, MC Roggers and Em Chris. Dress code: beige and white. Bookings on 0705 757 364 or 0703 446 116.",
    sources:[{"name":"TicketYo","url":"https://events.ticketyo.com/tickets/soroti-brunchill/"}],booking:"https://events.ticketyo.com/tickets/soroti-brunchill/",verify:"verified",base:280});
  add({slug:"gospel-boxing-day-groove",added:"2026-12-23",tickets:{"url":"https://www.pinnket.com/events/41B5EF37-895E-4185-B0F9-863BEEA26E39/","site":"PinnKET"},title:"Gospel Boxing Day Groove",cat:"family",tags:["gospel","boxing day","family","kids"],artists:["Damasco Segmento","Coopy Bly","John Marie","Pr. Ivan Mudumba","Twina Herbert","Jean Peace","Lena Price"],
    start:"2026-12-26T08:00",end:"2026-12-26T22:00",venue:"Lugogo Hockey Grounds",city:"Kampala",price:{"from":10000,"note":"Kids UGX 10,000; adults 15,000; VIP 150,000; VVIP 300,000 (promotion prices on the poster)."},organizer:"Joyful Praise Entertainment",
    desc:"A gospel family day at Lugogo with live artists, a praise dance competition, treasure hunt, sack races and tug of war.",
    sources:[{"name":"PinnKET","url":"https://www.pinnket.com/events/41B5EF37-895E-4185-B0F9-863BEEA26E39/"}],booking:"https://www.pinnket.com/events/41B5EF37-895E-4185-B0F9-863BEEA26E39/",verify:"verified",base:300});
  add({slug:"kavumba-boxing-day",added:"2026-12-23",tickets:{"url":"https://events.ticketyo.com/tickets/kavumba-boxing-day/","site":"TicketYo"},title:"Kavumba Boxing Day",cat:"festivals",tags:["boxing day","music","family"],artists:["King Saha","Rema Namakula","Spice Diana","Fik Fameica","Alien Skin","B2C Soldiers"],
    start:"2026-12-26T08:30",end:"2026-12-27T08:30",venue:"Kavumba Recreation Center, Wakiso",city:"Wakiso",price:{"from":15000,"note":"Ordinary UGX 15,000; VIP 30,000; kids 7,000; table 500,000."},organizer:"Kavumba Recreation Center",
    desc:"A big Boxing Day family show in Wakiso with King Saha, Rema, Spice Diana, Fik Fameica, Alien Skin and B2C, plus comedy, swimming, children's games and a zoo.",
    sources:[{"name":"TicketYo","url":"https://events.ticketyo.com/tickets/kavumba-boxing-day/"}],booking:"https://events.ticketyo.com/tickets/kavumba-boxing-day/",verify:"verified",featured:true,base:560});
  add({slug:"tutahe-festival-2026-kabale",added:"2026-12-23",title:"Tutahe Festival 2026",cat:"culture",tags:["festival","art","music","tourism"],
    start:"2026-12-26T14:00",end:"2026-12-27T00:00",venue:"Nyungu Creatives' Village, Kabale",city:"Kabale",price:{"from":20000,"note":"Entry UGX 20,000."},organizer:"BE Events & Management Co",
    desc:"A celebration of music, art and tourism in the misty hills of Kigezi, at Nyungu Creatives' Village.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/5450615/tutahe-festival-2026/"}],booking:"https://evento.ug/event/5450615/tutahe-festival-2026/",verify:"verified",base:230});
  add({slug:"afro-nile-festival-2026",added:"2026-12-23",tickets:{"url":"https://www.pinnket.com/events/D34A7240-DCFB-4AAB-9F7A-A2407B9814D4/","site":"PinnKET"},title:"Afro Nile Festival 2026",cat:"festivals",tags:["music","culture","festival"],
    start:"2026-12-26T12:00",timeTBC:true,venue:"Paridi Stadium, Adjumani",city:"Adjumani",price:{"from":20000,"note":"From UGX 20,000 in advance, UGX 25,000 at the gate. Booking fee added."},organizer:"B14 Travel and Events",
    desc:"A West Nile festival of culture, creativity and youth at Paridi Stadium in Adjumani.",
    sources:[{"name":"PinnKET","url":"https://www.pinnket.com/events/D34A7240-DCFB-4AAB-9F7A-A2407B9814D4/"}],booking:"https://www.pinnket.com/events/D34A7240-DCFB-4AAB-9F7A-A2407B9814D4/",verify:"partial",base:240});
  add({slug:"melanin-soul-rnb-alchemist-boxing-day",added:"2026-12-23",title:"Melanin Soul & RnB at The Alchemist",cat:"concerts",tags:["rnb","soul","live band","boxing day"],artists:["Blackroots Academy of Soul"],
    start:"2026-12-26T17:00",end:"2026-12-27T00:00",venue:"The Alchemist Kitchen and Bar, Bugolobi",city:"Kampala",price:{"free":true,"note":"Free entry as listed."},organizer:"The Alchemist Kampala",
    desc:"Blackroots Academy of Soul brings soul and RnB to The Alchemist on Boxing Day.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/54931388/melanin-soul-rnb/"}],booking:"https://evento.ug/event/54931388/melanin-soul-rnb/",verify:"verified",base:220});
  add({slug:"villa-boxing-day-lydia-jazmine",added:"2026-12-23",title:"The Villa Boxing Day ft. Lydia Jazmine",cat:"nightlife",tags:["boxing day","party","live band"],artists:["Lydia Jazmine","Facile Band"],
    start:"2026-12-26T18:00",end:"2026-12-27T06:00",venue:"The Villa Kampala",city:"Kampala",price:{"free":true,"note":"Free entry as listed. Adults only."},organizer:"The Villa",
    desc:"Lifestyle Saturday's Boxing Day special: Lydia Jazmine performs live with Facile Band, plus DJs Max Stunner, Jerry, Mato and Sky 256.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/803692893/villa-lifestyle-saturday-boxing-day-ft-lydia-jazmine/"}],booking:"https://evento.ug/event/803692893/villa-lifestyle-saturday-boxing-day-ft-lydia-jazmine/",verify:"verified",base:350});
  add({slug:"abeeka-band-boxing-day-jinja",added:"2026-12-23",title:"Boxing Day Live ft. Abeeka Band",cat:"concerts",tags:["boxing day","live band","18+"],artists:["Abeeka Band"],
    start:"2026-12-26T18:00",end:"2026-12-27T00:00",venue:"Le Jouri Lounge, Jinja",city:"Jinja",price:{"free":true,"note":"Free entry as listed."},organizer:"Le Jouri Lounge",
    desc:"Abeeka Band plays live at Le Jouri in Jinja on Boxing Day.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/192589684/boxing-day-live/"}],booking:"https://evento.ug/event/192589684/boxing-day-live/",verify:"verified",base:210});
  add({slug:"boxing-day-bubbly-brunch-speke",added:"2026-12-23",title:"Boxing Day Bubbly Brunch at Speke Resort",cat:"food",tags:["boxing day","brunch","family","live band"],
    start:"2026-12-26T12:00",end:"2026-12-26T16:00",venue:"Speke Resort Munyonyo",city:"Kampala",price:{"from":200000,"note":"Adults UGX 200,000; under 14s UGX 90,000."},organizer:"Speke Resort Munyonyo",
    desc:"Bubbly brunch at Sunset Restaurant with a live band, a kids' carnival, the petting zoo and a movie night.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/883827216/boxing-day-bubbly-brunch/"}],booking:"https://evento.ug/event/883827216/boxing-day-bubbly-brunch/",verify:"verified",base:110});
  add({slug:"boxing-day-brunch-mestil",added:"2026-12-23",title:"Boxing Day Brunch at Mestil",cat:"food",tags:["boxing day","brunch"],artists:["Royalty Deejays"],
    start:"2026-12-26T12:00",end:"2026-12-26T16:00",venue:"Mestil Hotel & Residences",city:"Kampala",price:{"from":150000,"note":"UGX 150,000 per adult; UGX 75,000 per child (5 to 11)."},organizer:"Mestil Hotel & Residences",
    desc:"Boxing Day brunch at Amber Restaurant & Terrace with Royalty Deejays.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/684868210/boxing-day-brunch/"}],booking:"https://evento.ug/event/684868210/boxing-day-brunch/",verify:"verified",base:70});
  add({slug:"boxing-day-sheraton",added:"2026-12-23",title:"Boxing Day Lunch & Dinner at Sheraton",cat:"food",tags:["boxing day","lunch","dinner"],artists:["Amani Exquisite Band"],
    start:"2026-12-26T12:00",end:"2026-12-26T23:00",venue:"Sheraton Kampala Hotel",city:"Kampala",price:{"from":160000,"note":"Lunch (12 to 5 PM) UGX 160,000; dinner (7 to 11 PM) UGX 190,000. Half price for ages 4 to 12."},organizer:"Sheraton Kampala",
    desc:"Boxing Day feasts at Paradise Restaurant with music by Amani Exquisite Band.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/21257376/boxing-day-dinner/"}],booking:"https://evento.ug/event/21257376/boxing-day-dinner/",verify:"verified",base:80});
  add({slug:"royal-boxing-day-bugolobi",added:"2026-12-23",title:"Royal Boxing Day",cat:"food",tags:["boxing day","local food"],
    start:"2026-12-26T18:00",end:"2026-12-27T00:00",venue:"Royal Suites Bugolobi",city:"Kampala",price:{"from":70000,"note":"UGX 70,000 per person."},organizer:"Royal Suites",
    desc:"A taste of Uganda: local flavours and street-food favourites at Royal Suites Bugolobi.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/88420837/royal-boxing-day/"}],booking:"https://evento.ug/event/88420837/royal-boxing-day/",verify:"verified",base:70});
  add({slug:"grdn-daycation-silo-15",added:"2026-12-23",tickets:{"url":"https://mookh.com/silodaycationdecemberedition/","site":"Mookh"},title:"GRDN Daycation Xperience",cat:"nightlife",tags:["day party","party"],
    start:"2026-12-27T12:00",venue:"Silo 15, Bandali Rise",city:"Kampala",price:{"from":100000,"note":"Cover UGX 100,000; table of 8 UGX 1,000,000."},organizer:"Silo 15 and Bandali Manor",
    desc:"The December daycation party at Silo 15 in Bugolobi, from midday. Tickets are on Mookh.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/331911828/grdn-daycation/"}],booking:"https://mookh.com/silodaycationdecemberedition/",verify:"verified",base:290});
  add({slug:"chameleone-tribute-jinja-le-jouri",added:"2026-12-23",title:"Dr Jose Chameleone Tribute: Celebrating the Life of a Legend",cat:"concerts",tags:["tribute","music","legend","18+"],artists:["Pallaso","Weasel","DJ Shiru"],
    start:"2026-12-27T18:00",end:"2026-12-28T06:00",venue:"Le Jouri Lounge, Jinja",city:"Jinja",price:{"free":true,"note":"Free entry as listed. Adults only."},organizer:"Le Jouri Lounge",
    desc:"Pallaso, Weasel and DJ Shiru celebrate the life and music of Jose Chameleone, live in Jinja.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/193566574/dr-jose-chameleone-tribute-celebrating-life-of-legend/"}],booking:"https://evento.ug/event/193566574/dr-jose-chameleone-tribute-celebrating-life-of-legend/",verify:"verified",base:450});
  add({slug:"womens-social-kampala-edition",added:"2026-12-23",tickets:{"url":"https://www.eventbrite.co.uk/e/the-women-social-tickets-2003686327744","site":"Eventbrite"},title:"The Women's Social: Kampala Edition",cat:"food",tags:["brunch","women","networking"],
    start:"2026-12-28T15:00",end:"2026-12-28T19:00",venue:"Molecule Lounge & Restaurant, Kololo",city:"Kampala",price:{"from":250000,"note":"UGX 250,000 or £45, including food and cocktails."},organizer:"Raising Me & Mine",
    desc:"A four-hour ladies' brunch connecting women in Uganda and the diaspora. Come alone or with friends.",
    sources:[{"name":"allevents.ug","url":"https://www.allevents.ug/events/the-womens-social-kampala-editionpresented-by-raising-me-mine"}],booking:"https://www.eventbrite.co.uk/e/the-women-social-tickets-2003686327744",verify:"verified",base:130});
  add({slug:"detty-december-compozers-1420",added:"2026-12-23",title:"Detty December Kampala ft. The Compozers",cat:"nightlife",tags:["afrobeats","amapiano","party","live band","21+"],artists:["The Compozers"],
    start:"2026-12-29T12:00",end:"2026-12-30T05:00",venue:"Fourteen Twenty, Bugolobi",city:"Kampala",price:{"note":"Price not stated on the listing. Strictly 21+ with ID."},organizer:"256LinkUp and DLT",
    desc:"The Compozers headline a 17-hour party of Afrobeats, amapiano, Ugandan hits, hip-hop, R&B and bashment. Listings disagree on the start: midday or 3 PM.",
    sources:[{"name":"allevents.ug","url":"https://www.allevents.ug/events/detty-december-ft-the-compozers-at-1420"},{"name":"Oazis","url":"https://oazis.app/en/event/256linkup-x-dlt-presents-detty-december-kampala-kampala"}],booking:"https://www.allevents.ug/events/detty-december-ft-the-compozers-at-1420",verify:"partial",featured:true,base:540});
  add({slug:"midnight-east-silo-15",added:"2026-12-23",title:"Midnight East: Four Cities, One Midnight",cat:"nightlife",tags:["new year","party","countdown"],
    start:"2026-12-31T18:00",end:"2027-01-01T06:00",venue:"Silo 15, Bandali Rise",city:"Kampala",price:{"note":"Listings disagree: free entry on some, UGX 100,000 on another. Check with Silo 15."},organizer:"Swangz Avenue",
    desc:"Kampala, Kigali, Nairobi and Dar es Salaam count down to 2027 together. The Kampala party is at Silo 15, Bugolobi.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/81994934/midnight-east/"},{"name":"allevents.ug","url":"https://www.allevents.ug/events/cross-into-2027-at-silo-15-with-midnight-east"},{"name":"Oazis","url":"https://oazis.app/en/whats-on/kampala"}],booking:"https://evento.ug/event/81994934/midnight-east/",verify:"partial",featured:true,base:560});
  add({slug:"villa-new-year-elijah-kitaka",added:"2026-12-23",title:"The Villa New Year Celebration ft. Elijah Kitaka",cat:"nightlife",tags:["new year","party","live music"],artists:["Elijah Kitaka","Double Black","Thomas Todd","Slick Stuart"],
    start:"2026-12-31T18:00",end:"2027-01-01T06:00",venue:"The Villa Kampala",city:"Kampala",price:{"free":true,"note":"Free entry as listed."},organizer:"The Villa",
    desc:"Elijah Kitaka performs live alongside Double Black and Thomas Todd, with Slick Stuart, Maker Breaker and DJ Max Stunner taking the night into 2027.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/297566808/villa-new-year-celebration/"}],booking:"https://evento.ug/event/297566808/villa-new-year-celebration/",verify:"verified",base:400});
  add({slug:"50-years-of-greatness-mesach-semakula",added:"2026-12-23",title:"50 Years of Greatness: New Year Fireworks",cat:"concerts",tags:["new year","fireworks","music","legend"],artists:["Mesach Semakula","Eddy Yawe","Spice Diana"],
    start:"2026-12-31T18:00",end:"2027-01-01T06:00",venue:"Papaz Spot, Makindye",city:"Kampala",price:{"from":20000,"note":"Standard UGX 20,000; VIP UGX 50,000."},organizer:"Mesach Semakula",
    desc:"Sir Mesach Semakula, Eddy Yawe and Spice Diana perform at Papaz Spot, Makindye, with fireworks at midnight.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/38613533/50-years-of-greatness-new-years-fireworks/"}],booking:"https://evento.ug/event/38613533/50-years-of-greatness-new-years-fireworks/",verify:"verified",base:430});
  add({slug:"the-countdown-black-panther",added:"2026-12-23",title:"The Countdown: New Year's Eve at Black Panther",cat:"nightlife",tags:["new year","party","countdown"],
    start:"2026-12-31T15:00",end:"2027-01-01T06:00",venue:"Black Panther Lounge, Bukoto-Kisaasi",city:"Kampala",price:{"free":true,"note":"Free entry as listed."},organizer:"Black Panther Kampala",
    desc:"The last party of 2026 at Black Panther, from 3 PM till late.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/310255495/new-year-s-eve-countdown/"}],booking:"https://evento.ug/event/310255495/new-year-s-eve-countdown/",verify:"verified",base:230});
  add({slug:"new-years-eve-rooftop-aldea",added:"2026-12-23",title:"New Year's Eve at The Rooftop",cat:"nightlife",tags:["new year","fireworks","rooftop"],artists:["DJ Sean"],
    start:"2026-12-31T19:00",end:"2027-01-01T06:00",venue:"Aldea Restaurant, Kabojja",city:"Kampala",price:{"free":true,"note":"Free entry as listed."},organizer:"Aldea Kampala",
    desc:"Fireworks from the rooftop at Aldea on Windsor Crescent, with DJ Sean.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/264952841/new-year-s-eve-rooftop/"}],booking:"https://evento.ug/event/264952841/new-year-s-eve-rooftop/",verify:"verified",base:180});
  add({slug:"nye-grand-bonanza-la-cabana",added:"2026-12-23",title:"New Year's Eve Grand Bonanza at La Cabana",cat:"food",tags:["new year","dinner","live band","family"],
    start:"2026-12-31T18:00",end:"2027-01-01T00:00",venue:"La Cabana, Wampewo Avenue",city:"Kampala",price:{"from":120000,"note":"Adults UGX 120,000; kids 10 and under UGX 70,000. Taxes included."},organizer:"La Cabana Bar & Restaurant",
    desc:"Brazilian churrasco, a live band and cake cutting to close out 2026.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/919014598/new-year-s-eve-grand-bonanza/"}],booking:"https://evento.ug/event/919014598/new-year-s-eve-grand-bonanza/",verify:"verified",base:130});
  add({slug:"champagne-deluxe-nye-le-chateau",added:"2026-12-23",title:"NYE Celebrations: The Champagne Deluxe",cat:"food",tags:["new year","fireworks","bottomless"],
    start:"2026-12-31T19:00",end:"2027-01-01T06:00",venue:"Le Château Brasserie Belge",city:"Kampala",price:{"from":400000,"note":"UGX 400,000 per person. Couples' staycation with brunch UGX 1,500,000."},organizer:"Le Château Brasserie Belge",
    desc:"Bottomless cocktails, champagne and sparkling wine with fine food, guest DJs and fireworks at Le Château.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/890656312/nye-celebrations-champagne-deluxe/"}],booking:"https://evento.ug/event/890656312/nye-celebrations-champagne-deluxe/",verify:"verified",base:170});
  add({slug:"stonehaven-bottomless-brunch-nye",added:"2026-12-23",title:"Stonehaven Bottomless Brunch",cat:"food",tags:["new year","brunch","bottomless"],artists:["Melyvn DJ"],
    start:"2026-12-31T12:00",end:"2026-12-31T18:00",venue:"Stonehaven Restaurant & Winery",city:"Kampala",price:{"from":250000,"note":"UGX 250,000 per person."},organizer:"Stonehaven Restaurant & Winery",
    desc:"A daytime New Year's Eve brunch on Malcolm X Avenue, with music by Melyvn DJ.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/40544642/stonehaven-bottomless-brunch/"}],booking:"https://evento.ug/event/40544642/stonehaven-bottomless-brunch/",verify:"verified",base:110});
  add({slug:"nye-bbq-countdown-athena",added:"2026-12-23",title:"New Year's Eve BBQ Dinner & Countdown Party",cat:"food",tags:["new year","bbq","fireworks"],
    start:"2026-12-31T20:00",end:"2027-01-01T06:00",venue:"Best Western Plus The Athena Hotel",city:"Kampala",price:{"from":120000,"note":"UGX 120,000 per person."},organizer:"The Athena Hotel",
    desc:"Poolside BBQ dinner with a live DJ and fireworks at the Athena Hotel.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/7847255/new-year-s-eve-bbq-dinner-countdown-party/"}],booking:"https://evento.ug/event/7847255/new-year-s-eve-bbq-dinner-countdown-party/",verify:"verified",base:110});
  add({slug:"nye-mongolian-night-kabira",added:"2026-12-23",title:"New Year's Eve Mongolian Night",cat:"food",tags:["new year","dinner","fireworks"],
    start:"2026-12-31T18:30",venue:"Kabira Country Club",city:"Kampala",price:{"from":95000,"note":"Adults UGX 95,000; under 12s UGX 60,000."},organizer:"Kabira Country Club",
    desc:"Mongolian live grill, pasta and dessert counters, a DJ and fireworks at Kabira Country Club.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/776663326/new-year-s-eve-mongolian-night/"}],booking:"https://evento.ug/event/776663326/new-year-s-eve-mongolian-night/",verify:"verified",base:110});
  add({slug:"new-years-bbq-silver-springs",added:"2026-12-23",title:"New Year's BBQ Experience",cat:"food",tags:["new year","bbq","live band"],
    start:"2026-12-31T18:00",end:"2027-01-01T06:00",venue:"Silver Springs Hotel, Bugolobi",city:"Kampala",price:{"free":true,"note":"Free entry. BBQ is UGX 60,000 per person."},organizer:"Silver Springs Hotel",
    desc:"A live band, a DJ and a New Year's barbecue on Port Bell Road, Bugolobi.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/32678607/new-year-s-bbq-experience/"}],booking:"https://evento.ug/event/32678607/new-year-s-bbq-experience/",verify:"verified",base:110});
  add({slug:"fireworks-fiesta-nyaika-fort-portal",added:"2026-12-23",title:"Fireworks Fiesta",cat:"family",tags:["new year","fireworks","family","live band"],artists:["Sweet Jam Band"],
    start:"2026-12-31T18:00",end:"2027-01-01T06:00",venue:"Nyaika Hotel, Fort Portal",city:"Fort Portal",price:{"free":true,"note":"Free entry as listed."},organizer:"Nyaika Hotel",
    desc:"Fireworks, a kids' play park, a DJ and Sweet Jam Band to welcome 2027 in Fort Portal.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/13292639/fireworks-fiesta/"}],booking:"https://evento.ug/event/13292639/fireworks-fiesta/",verify:"verified",base:190});
  add({slug:"new-years-brunch-mestil",added:"2026-12-23",title:"New Year's Brunch at Mestil",cat:"food",tags:["new year","brunch","family","live band"],artists:["Bingo Band","Royalty Deejays"],
    start:"2027-01-01T12:00",end:"2027-01-01T16:00",venue:"Mestil Hotel & Residences",city:"Kampala",price:{"from":150000,"note":"UGX 150,000 per adult; UGX 75,000 per child (5 to 11)."},organizer:"Mestil Hotel & Residences",
    desc:"Start 2027 with a gourmet brunch, bubbly and Bingo Band, with poolside garden activities for kids.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/847172997/new-year-s-brunch/"}],booking:"https://evento.ug/event/847172997/new-year-s-brunch/",verify:"verified",base:80});
  add({slug:"watumbe-block-party-peanuts",added:"2026-12-23",tickets:{"url":"https://www.quicket.co.ug/events/407623-watumbe-block-party-with-peanuts","site":"Quicket"},title:"Watumbe Block Party with Peanuts",cat:"nightlife",tags:["street party","party"],
    start:"2027-01-08T11:00",end:"2027-01-08T23:00",venue:"Krug, Bandali Rise, Bugolobi",city:"Kampala",price:{"from":30000,"note":"UGX 30,000, 200,000 and 2,000,000 on Quicket."},organizer:"Not stated on listing",
    desc:"A block party at Krug, Bandali Rise, Bugolobi, from 11 AM.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/407623-watumbe-block-party-with-peanuts"}],booking:"https://www.quicket.co.ug/events/407623-watumbe-block-party-with-peanuts",verify:"partial",base:150});
  add({slug:"kids-camping-adventure-lake-victoria",added:"2026-12-23",title:"Kids Camping Adventure",cat:"family",tags:["kids","camping","outdoor"],
    start:"2027-01-15T10:00",end:"2027-01-17T12:00",venue:"Lake Victoria islands",city:"Entebbe",price:{"from":50000,"note":"UGX 50,000 reserves a slot. Ask the organizer for the full fee."},organizer:"Pause Conservations",
    desc:"A weekend island camp for children aged 6 to 15: storytelling, swimming classes, ziplining, a nature walk and a campfire. Register on 0775 073 228.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/937734799/kids-camping-adventure/"}],booking:"https://evento.ug/event/937734799/kids-camping-adventure/",verify:"partial",base:120});
  add({slug:"after-10-stars-of-spice-diana",added:"2026-12-23",title:"After 10 Stars of Spice Diana",cat:"concerts",tags:["music","afropop","anniversary"],artists:["Spice Diana","King Saha"],
    start:"2027-01-16T18:00",end:"2027-01-17T00:00",venue:"Kampala Marriott Hotel",city:"Kampala",price:{"from":150000,"note":"Entry UGX 150,000."},organizer:"Spice Diana",
    desc:"Spice Diana's After 10 Stars concert at the Kampala Marriott Hotel in Nsambya, with King Saha also on the bill.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/33635926/after-10-stars-of-spice-diana/"}],booking:"https://evento.ug/event/33635926/after-10-stars-of-spice-diana/",verify:"verified",featured:true,base:640});
  add({slug:"omulangira-ndawusi-35-years",added:"2026-12-23",tickets:{"url":"https://www.pinnket.com/events/5613FEA9-6540-48F8-B42B-BE130F9A9B4E/","site":"PinnKET"},title:"Omulangira Ndawusi: 35 Years of the Radio Giant",cat:"concerts",tags:["music","comedy","radio","anniversary"],artists:["Omulangira Ndawusi"],
    start:"2027-01-22T16:00",end:"2027-01-22T23:59",venue:"Sheraton Gardens, Kampala",city:"Kampala",price:{"from":150000,"note":"Silver UGX 150,000; tables UGX 3,000,000 and 5,000,000."},organizer:"Ssekeba Events",
    desc:"Ugandan artistes, comedians and MCs celebrate Omulangira Ndawusi's 35 years on radio.",
    sources:[{"name":"PinnKET","url":"https://www.pinnket.com/events/5613FEA9-6540-48F8-B42B-BE130F9A9B4E/"}],booking:"https://www.pinnket.com/events/5613FEA9-6540-48F8-B42B-BE130F9A9B4E/",verify:"verified",base:320});
  add({slug:"unplugged-conversations-irene-ntale",added:"2026-12-23",tickets:{"url":"https://www.pinnket.com/events/9863A69F-2657-43F3-812C-2583CEB7A9EA/","site":"PinnKET"},title:"Unplugged Conversations: An Evening With Irene Ntale",cat:"concerts",tags:["acoustic","music","live"],artists:["Irene Ntale"],
    start:"2027-01-25T19:00",venue:"Emin Pasha Hotel, Nakasero",city:"Kampala",price:{"from":120000,"note":"UGX 120,000 per guest, including a barbecue."},organizer:"Musical Mind Podcast",
    desc:"Acoustic music meets real conversation: an intimate evening with Irene Ntale at the Emin Pasha.",
    sources:[{"name":"PinnKET","url":"https://www.pinnket.com/events/9863A69F-2657-43F3-812C-2583CEB7A9EA/"}],booking:"https://www.pinnket.com/events/9863A69F-2657-43F3-812C-2583CEB7A9EA/",verify:"verified",base:390});
  add({slug:"quonnect-market-day-back-to-school",added:"2026-12-23",title:"Quonnect Market Day: Back to School Edition",cat:"family",tags:["market","shopping","music","food"],
    start:"2027-01-29T10:00",end:"2027-01-30T22:00",venue:"Centenary Park, Kampala",city:"Kampala",price:{"free":true,"note":"Free entry."},organizer:"Quonnect",
    desc:"Two days of shopping, music, karaoke, gaming, food and DJs at Centenary Park, near Hotel Africana.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/64472664/quonnect-market-day-back-school-edition/"}],booking:"https://evento.ug/event/64472664/quonnect-market-day-back-school-edition/",verify:"verified",base:210});

  /* ---------- New Year scan, 31 Dec 2026 ---------- */
  add({slug:"midnight-symphony-aurous",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/413061-the-midnight-symphony/","site":"Quicket"},title:"The Midnight Symphony",cat:"nightlife",tags:["new year","orchestra","dinner","fireworks"],artists:["The Bar Symphony"],
    start:"2026-12-31T16:00",end:"2027-01-01T06:00",venue:"Aurous, Kololo",city:"Kampala",price:{"from":250000,"note":"UGX 250,000 per person. Table packages from UGX 1,400,000 on Quicket."},organizer:"Aurous",
    desc:"A New Year's Eve dinner with The Bar Symphony playing live, guest DJs, a welcome cocktail and midnight fireworks. From 4 PM till late. Tables: 0777 353347 or 0709 647130.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/413061-the-midnight-symphony/"},{"name":"evento.ug","url":"https://evento.ug/event/917867549/midnight-symphony/"},{"name":"allevents.ug","url":"https://www.allevents.ug/events/the-midnight-symphony-a-new-years-eve-experience"}],booking:"https://www.quicket.co.ug/events/413061-the-midnight-symphony/",verify:"verified",featured:true,base:420});
  add({slug:"midnight-in-the-skyz-vinka",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/411259-midnight-in-the-skyz-vinka-live/","site":"Quicket"},title:"Midnight in the Skyz: Vinka Live",cat:"concerts",tags:["new year","live music","fireworks","rooftop"],artists:["Vinka","D# Maestroz Band"],
    start:"2026-12-31T19:00",end:"2027-01-01T04:00",venue:"Protea Hotel by Marriott Kampala Skyz",city:"Kampala",price:{"from":100000,"note":"Entry from UGX 100,000; dinner buffet UGX 150,000."},organizer:"Protea Hotel by Marriott Kampala Skyz",
    desc:"Vinka headlines New Year's Eve at Skyz Hotel, Naguru, with the D# Maestroz Band, DJs and fireworks.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/411259-midnight-in-the-skyz-vinka-live/"},{"name":"Daily Express","url":"https://dailyexpress.co.ug/2026/12/31/from-speke-to-paradise-see-top-ten-places-to-welcome-new-year-across-uganda/"},{"name":"allevents.ug","url":"https://www.allevents.ug/events/midnight-in-the-skyz-vinka-live"}],booking:"https://www.quicket.co.ug/events/411259-midnight-in-the-skyz-vinka-live/",verify:"verified",featured:true,base:520});
  add({slug:"speke-resort-nye-sheebah",added:"2026-12-31",title:"New Year's Eve at Speke Resort ft. Sheebah",cat:"concerts",tags:["new year","fireworks","live music","family"],artists:["Sheebah"],
    start:"2026-12-31T18:00",timeTBC:true,venue:"Speke Resort Munyonyo",city:"Kampala",price:{"from":20000,"note":"Lake Grill with Sheebah UGX 20,000. Pool Pavilion dinner UGX 250,000 adults, 135,000 under 12s. Lake Terrace dinner UGX 200,000 adults, 90,000 under 12s."},organizer:"Speke Resort Munyonyo",
    desc:"Sheebah performs at the Lake Grill, with dinner buffets, a live band, DJs and fireworks over Lake Victoria. Reservations: 0752 711714.",
    sources:[{"name":"Daily Express","url":"https://dailyexpress.co.ug/2026/12/31/speke-resort-lines-up-sheebah-mega-fireworks-for-new-years-eve/"},{"name":"Watchdog Uganda","url":"https://www.watchdoguganda.com/news/20261230/203404/10-best-places-to-experience-new-years-crossover-in-uganda.html"}],booking:"https://dailyexpress.co.ug/2026/12/31/speke-resort-lines-up-sheebah-mega-fireworks-for-new-years-eve/",verify:"partial",featured:true,base:600});
  add({slug:"enkuuka-2026-lubiri",added:"2026-12-31",title:"Enkuuka y'Omwaka 2026",cat:"festivals",tags:["new year","buganda","music","culture","fireworks"],
    start:"2026-12-31T08:00",end:"2027-01-01T01:00",venue:"Lubiri Palace Grounds, Mengo",city:"Kampala",price:{"from":10000,"note":"UGX 10,000 at the gate. Tickets bought before midday on 31 December cost UGX 5,000, according to MTN Uganda."},organizer:"CBS FM and Buganda Kingdom",
    desc:"Buganda's end-of-year festival in the Lubiri: music, comedy, traditional wrestling and exhibitions, up to the midnight countdown. Gates open at 8 AM. Police say no political attire.",
    sources:[{"name":"Nile Post","url":"https://nilepost.co.ug/news/397149/police-ban-political-attire-warn-musicians-against-gangs-at-enkuuka"},{"name":"UG Standard","url":"https://www.ugstandard.com/enkuuka-2026-police-warn-musicians-associated-with-criminal-gangs-against-disrupting-celebrations/"},{"name":"CBS FM","url":"https://www.cbsfm.ug/events/8"}],booking:"https://nilepost.co.ug/news/397149/police-ban-political-attire-warn-musicians-against-gangs-at-enkuuka",verify:"verified",featured:true,base:680});
  add({slug:"phaneroo-night-of-prayer-2026",added:"2026-12-31",title:"Phaneroo Night of Prayer 2026",cat:"culture",tags:["new year","church","worship","gospel"],artists:["Apostle Grace Lubega","Phaneroo Choir"],
    start:"2026-12-31T17:00",end:"2027-01-01T06:00",venue:"Phaneroo Grounds, Naguru",city:"Kampala",price:{"note":"No entry fee is mentioned in the announcement."},organizer:"Phaneroo Ministries International",
    desc:"The 12th Night of Prayer crosses into 2027 with Apostle Grace Lubega, the Phaneroo Choir and gospel artists. Gates open at 5 PM. The end time is not stated.",
    sources:[{"name":"SoftPower News","url":"https://softpower.ug/phaneroo-invites-believers-to-welcome-2027-with-night-of-prayer/"},{"name":"Nile Post","url":"https://nilepost.co.ug/news/393477/phaneroo-prepares-for-12th-annual-night-of-prayer-on-december-31"}],booking:"https://softpower.ug/phaneroo-invites-believers-to-welcome-2027-with-night-of-prayer/",verify:"partial",base:360});
  add({slug:"el-nivel-end-of-year-laika",added:"2026-12-31",title:"El Nivel End of Year Party ft. Laika",cat:"nightlife",tags:["new year","live music","fireworks","18+"],artists:["Laika"],
    start:"2026-12-31T16:00",end:"2027-01-01T06:00",venue:"El Nivel Bar, Kiwatule",city:"Kampala",price:{"free":true,"note":"Free entry as listed. Tables by reservation."},organizer:"El Nivel Bar",
    desc:"Laika performs live, hosted by Mary Sweetn and King Babz, with fireworks at midnight and a long line of DJs. Tables: 0767 401195 or 0742 214016. Over 18s only.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/995147860/el-nivel-end-of-year-party/"}],booking:"https://evento.ug/event/995147860/el-nivel-end-of-year-party/",verify:"verified",base:260});
  add({slug:"1159-club-baoli-nye",added:"2026-12-31",title:"11:59 Club: New Year's Eve at Baoli",cat:"nightlife",tags:["new year","rooftop","party","djs"],artists:["DJ Bryan","DJ Matson","DJ Anselm","Crysto The DJ","DJ Hady"],
    start:"2026-12-31T18:00",end:"2027-01-01T06:00",timeTBC:true,venue:"Baoli Kampala, Arena Mall",city:"Kampala",price:{"free":true,"note":"Free entry as listed. Call to reserve a table."},organizer:"Baoli Kampala",
    desc:"New Year's Eve on the Arena Mall rooftop in Nsambya with five DJs. Reservations: 0760 338299.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/20671558/11-59-pm-club/"},{"name":"allevents.ug","url":"https://www.allevents.ug/events/1159-club-baoli"}],booking:"https://evento.ug/event/20671558/11-59-pm-club/",verify:"partial",base:280});
  add({slug:"new-years-eve-at-krug-kapeke",added:"2026-12-31",title:"New Year's Eve at Krug ft. Kapeke",cat:"nightlife",tags:["new year","live music","party"],artists:["Kapeke"],
    start:"2026-12-31T18:00",end:"2027-01-01T06:00",timeTBC:true,venue:"Krug, Bandali Rise, Bugolobi",city:"Kampala",price:{"free":true,"note":"Free entry as listed. Call to reserve a table."},organizer:"Krug",
    desc:"Kapeke performs at Krug, Plot 1 Bandali Rise. Reservations: 0700 175356.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/250365171/new-year-s-eve-krug/"}],booking:"https://evento.ug/event/250365171/new-year-s-eve-krug/",verify:"partial",base:290});
  add({slug:"rugby-chill-nye-vampino",added:"2026-12-31",title:"New Year's Eve Celebration ft. Vampino",cat:"nightlife",tags:["new year","fireworks","dancehall"],artists:["Vampino","DJ Roja","DJ Bugy","DJ Brayo","DJ Malcom"],
    start:"2026-12-31T18:00",end:"2027-01-01T06:00",timeTBC:true,venue:"The Rugby Chill, Bweyogerere",city:"Kampala",price:{"free":true,"note":"Free entry as listed."},organizer:"The Rugby Chill",
    desc:"Vampino and a team of DJs see out 2026 at Kings Park Arena, Bweyogerere, with a fireworks display.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/289924318/new-years-eve-celebration/"}],booking:"https://evento.ug/event/289924318/new-years-eve-celebration/",verify:"partial",base:230});
  add({slug:"street-rave-nye-tales-bukoto",added:"2026-12-31",title:"Street Rave: New Year's Eve Countdown Party",cat:"nightlife",tags:["new year","street party","live band","djs"],artists:["Fauti Band","Fem DJ","Magic Touch"],
    start:"2026-12-31T18:00",end:"2027-01-01T06:00",venue:"Tales Bar & Lounge, Bukoto",city:"Kampala",price:{"free":true,"note":"Free entry as listed. Call to reserve a table."},organizer:"Tales Bar & Lounge",
    desc:"Fauti Band plays live up to midnight in the upper parking at Tales, then the DJs take over. From 6 PM. Reservations: 0700 564679.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/322781109/new-year-s-eve-countdown-party/"}],booking:"https://evento.ug/event/322781109/new-year-s-eve-countdown-party/",verify:"verified",base:250});
  add({slug:"new-year-rave-safari-maze",added:"2026-12-31",title:"New Year Rave with Recho Rey",cat:"nightlife",tags:["new year","rave","fireworks"],artists:["Recho Rey","Selekta Raba","Slim DJ","DJ Jones"],
    start:"2026-12-31T18:00",end:"2027-01-01T06:00",venue:"Safari Maze, Centenary Park",city:"Kampala",price:{"from":10000,"note":"Entry UGX 10,000."},organizer:"Safari Maze",
    desc:"Recho Rey headlines a New Year rave at Centenary Park, with fireworks. From 6 PM. RSVP: 0774 908729.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/732620700/new-year-rave-safari-maze/"}],booking:"https://evento.ug/event/732620700/new-year-rave-safari-maze/",verify:"verified",base:270});
  add({slug:"fairway-new-years-eve-fiesta",added:"2026-12-31",title:"Fairway New Year's Eve Fiesta",cat:"food",tags:["new year","bbq","live band","fireworks","family"],
    start:"2026-12-31T19:00",end:"2027-01-01T06:00",venue:"Fairway Hotel",city:"Kampala",price:{"from":145000,"note":"BBQ buffet: adults UGX 145,000, children UGX 75,000.","tickets":[{"name":"Adult","price":145000},{"name":"Child","price":75000}]},organizer:"Fairway Hotel",
    desc:"A BBQ buffet with a welcome drink, live band, kids play area and midnight fireworks. Book on 0754 004195 or 0765 833358.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/330640156/fairway-new-year-s-fiesta/"}],booking:"https://evento.ug/event/330640156/fairway-new-year-s-fiesta/",verify:"verified",base:190});
  add({slug:"day-365-new-year-carnival-guvnor",added:"2026-12-31",tickets:{"url":"https://sinc.events/new-years-4026","site":"SincTickets"},title:"Day 365: New Year Carnival at Guvnor",cat:"nightlife",tags:["new year","carnival","amapiano","dancehall","old school"],artists:["DJ Alza","Dreadlock Dizziz","Fik Music"],
    start:"2026-12-31T21:00",end:"2027-01-01T06:00",venue:"Guvnor Uganda",city:"Kampala",price:{"from":50000,"note":"UGX 50,000 on SincTickets. Another listing says free entry, so check with Guvnor."},organizer:"Guvnor Uganda",
    desc:"New Year's Eve across Guvnor: afrobeats and dancehall in the main club, a street party with amapiano and EDM, and an old school and RnB floor for the over 40s. Bookings: 0772 183867.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/529031058/day-365-new-year-carnival/"},{"name":"Oazis","url":"https://oazis.app/en/event/new-year-s-yard"}],booking:"https://evento.ug/event/529031058/day-365-new-year-carnival/",verify:"partial",base:380});
  add({slug:"soul-rnb-fireworks-edition-zone-7",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/412733-100-live-classic-soul-rnb-the-soul-rnb-fireworks-edition/","site":"Quicket"},title:"The Soul-RnB & Fireworks Edition",cat:"concerts",tags:["new year","soul","rnb","live music","fireworks"],artists:["BlackRoots Academy of Soul","BlackRoots Unlimited"],
    start:"2026-12-31T17:00",end:"2027-01-01T06:00",venue:"Zone 7, Mbuya",city:"Kampala",price:{"from":50000,"note":"Theatre-style seats UGX 50,000; children UGX 10,000; table for 4 with dinner UGX 350,000.","tickets":[{"name":"Theatre-style seat","price":50000},{"name":"Child","price":10000}],"tables":[{"name":"Table with dinner","price":350000,"seats":4}]},organizer:"BlackRoots Academy of Soul",
    desc:"A fully live night of classic soul and RnB at Zone 7, Mbuya. Gates open at 5 PM and the show starts at 9 PM. Tables: 0775 825306.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/412733-100-live-classic-soul-rnb-the-soul-rnb-fireworks-edition/"},{"name":"allevents.ug","url":"https://www.allevents.ug/events/soul-rnb-fireworks-edition"}],booking:"https://www.quicket.co.ug/events/412733-100-live-classic-soul-rnb-the-soul-rnb-fireworks-edition/",verify:"verified",base:310});
  add({slug:"one-night-in-dubai-izumi",added:"2026-12-31",title:"One Night in Dubai at Club Izumi",cat:"nightlife",tags:["new year","party","fireworks","tables"],
    start:"2026-12-31T16:00",end:"2027-01-01T01:30",venue:"Izumi Restaurant & Lounge, Kololo",city:"Kampala",price:{"from":1500000,"note":"Sold as table packages for 6 people. Single tickets are not listed.","tables":[{"name":"Dubai Frame (patio)","price":1500000,"seats":6},{"name":"Dubai Creek (patio)","price":2000000,"seats":6},{"name":"DXB International (patio)","price":2500000,"seats":6},{"name":"Burj Khalifa (VIP)","price":3000000,"seats":6},{"name":"Atlantis The Royal (VIP)","price":4000000,"seats":6},{"name":"Burj Al Arab (VIP)","price":5000000,"seats":6}]},organizer:"Izumi",
    desc:"A Dubai-themed New Year's Eve in Upper Kololo. Every table comes with wristbands, a food platter and bottles. Bookings: 0756 244911.",
    sources:[{"name":"allevents.ug","url":"https://www.allevents.ug/events/one-night-in-dubai-club-izumi"}],booking:"https://www.allevents.ug/events/one-night-in-dubai-club-izumi",verify:"verified",base:200});
  add({slug:"cantine-divino-nye",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/411226-cantine-divino-nye/","site":"Quicket"},title:"New Year's Eve at Cantine Divino",cat:"food",tags:["new year","wine","dinner"],
    start:"2026-12-31T18:00",end:"2027-01-01T02:00",venue:"Cantine Divino, Kololo",city:"Kampala",price:{"from":350000,"note":"UGX 350,000 per person; packages up to UGX 3,400,000 on Quicket."},organizer:"Cantine Divino",
    desc:"Vinyls & Whiskey: prime steaks, fine whiskey and a live vinyl DJ at Cantine Divino on Mabua Road, from 6 PM till late.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/411226-cantine-divino-nye/"}],booking:"https://www.quicket.co.ug/events/411226-cantine-divino-nye/",verify:"verified",base:130});
  add({slug:"ugk-x-dtk-nye",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/408853-ugk-x-dtk-nye-2026/","site":"Quicket"},title:"UGK x DTK New Year's Eve",cat:"nightlife",tags:["new year","electronic","rave","rooftop"],artists:["A3","Since 88","Max Tassan","Richard Odoi","Turkish Diaper","Maganda Shakul","The Dark Empress"],
    start:"2026-12-31T21:00",end:"2027-01-01T06:00",venue:"The Wild Ones, Tank Hill Road",city:"Kampala",price:{"from":15000,"note":"From UGX 15,000 on Quicket."},organizer:"Underground Kampala and Disco Tronic Kampala",
    desc:"Two electronic music collectives share a rooftop stage in Muyenga, with views of the midnight fireworks. Doors 9 PM to 6 AM.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/408853-ugk-x-dtk-nye-2026/"},{"name":"allevents.in","url":"https://allevents.in/kampala/ugk-x-dtk-nye-2026/200031361688606"}],booking:"https://www.quicket.co.ug/events/408853-ugk-x-dtk-nye-2026/",verify:"verified",base:210});
  add({slug:"1420-nye-party",added:"2026-12-31",tickets:{"url":"https://sinc.events/1420-nye-p-4031","site":"SincTickets"},title:"1420 New Year's Eve Party",cat:"nightlife",tags:["new year","party","djs","fireworks"],artists:["DJ Alza"],
    start:"2026-12-31T18:00",timeTBC:true,venue:"Fourteen Twenty, Bugolobi",city:"Kampala",price:{"from":500000,"note":"Sold as tables. The amount you pay can be spent inside.","tables":[{"name":"Table for 4","price":500000,"seats":4},{"name":"Table for 6","price":700000,"seats":6},{"name":"Table for 8","price":900000,"seats":8}]},organizer:"Fourteen Twenty",
    desc:"DJ Alza headlines New Year's Eve at Fourteen Twenty, Luthuli Rise, with fireworks. Reservations: 0763 347776 or 0755 548942.",
    sources:[{"name":"Oazis","url":"https://oazis.app/en/event/1420-nye-party-2026"}],booking:"https://oazis.app/en/event/1420-nye-party-2026",verify:"partial",base:240});
  add({slug:"alla-vita-nye-mediterraneo",added:"2026-12-31",tickets:{"url":"https://sinc.events/alla-vita-3815","site":"SincTickets"},title:"Alla Vita: New Year's Eve at Mediterraneo",cat:"nightlife",tags:["new year","rooftop","party"],artists:["DJ Dash","City Girl","Scratch Laizor","Wav Bro"],
    start:"2026-12-31T14:00",venue:"Mediterraneo Restaurant, Kololo",city:"Kampala",price:{"from":100000,"note":"From UGX 100,000."},organizer:"Mediterraneo Restaurant",
    desc:"A Mediterranean-style toast to 2027 in the rooftop lounge on Windsor Crescent, from 2 PM till late. More info: 0771 215679.",
    sources:[{"name":"Oazis","url":"https://oazis.app/en/event/alla-vita-nye-party"}],booking:"https://oazis.app/en/event/alla-vita-nye-party",verify:"verified",base:180});
  add({slug:"bubbles-olearys-nye-opening",added:"2026-12-31",title:"New Year's Eve & Opening at Bubbles O'Learys",cat:"nightlife",tags:["new year","pub","djs"],artists:["DJ BoB","DJ Lemon","DJ Titus"],
    start:"2026-12-31T19:00",venue:"Bubbles O'Learys, Kololo",city:"Kampala",price:{"from":10000,"note":"10k at the gate, including a free beer before midnight."},organizer:"Bubbles O'Learys",
    desc:"The Irish pub on Acacia Avenue opens its doors on New Year's Eve with three DJs.",
    sources:[{"name":"allevents.in","url":"https://allevents.in/kampala/new-years-eve-and-opening/200031374265315"}],booking:"https://allevents.in/kampala/new-years-eve-and-opening/200031374265315",verify:"verified",base:200});
  add({slug:"sheraton-new-years-ball",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/412055-new-years-ball/","site":"Quicket"},title:"New Year's Ball at the Sheraton",cat:"food",tags:["new year","ball","dinner","dancing"],
    start:"2026-12-31T18:00",end:"2027-01-01T01:00",venue:"Sheraton Kampala Hotel",city:"Kampala",price:{"from":240000,"note":"Tickets from UGX 240,000 to 790,000 on Quicket."},organizer:"Sheraton Kampala Hotel",
    desc:"Dance the night away and welcome 2027 at the Sheraton's New Year's Ball.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/412055-new-years-ball/"}],booking:"https://www.quicket.co.ug/events/412055-new-years-ball/",verify:"verified",base:260});
  add({slug:"paradise-island-new-years-retreat",added:"2026-12-31",title:"Perfect New Year's Retreat",cat:"food",tags:["new year","island","dinner","fireworks","family"],
    start:"2026-12-31T18:00",timeTBC:true,venue:"Paradise Island Resort, Munyonyo",city:"Kampala",price:{"from":350000,"note":"Adults UGX 350,000; under 14s UGX 180,000.","tickets":[{"name":"Adult","price":350000},{"name":"Child under 14","price":180000}]},organizer:"Paradise Island Resort",
    desc:"A Caribbean-themed dinner with a DJ, fireworks and a children's movie night, 20 minutes by boat from Munyonyo Marina.",
    sources:[{"name":"Daily Express","url":"https://dailyexpress.co.ug/2026/12/31/from-speke-to-paradise-see-top-ten-places-to-welcome-new-year-across-uganda/"}],booking:"https://dailyexpress.co.ug/2026/12/31/from-speke-to-paradise-see-top-ten-places-to-welcome-new-year-across-uganda/",verify:"partial",base:150});
  add({slug:"midnight-in-the-mist-entebbe",added:"2026-12-31",title:"Midnight in the Mist",cat:"food",tags:["new year","dinner","live band","fireworks","family"],
    start:"2026-12-31T18:00",timeTBC:true,venue:"The Mist Hotel, Entebbe",city:"Entebbe",price:{"from":120000,"note":"Adults UGX 120,000; under 10s UGX 50,000.","tickets":[{"name":"Adult","price":120000},{"name":"Child under 10","price":50000}]},organizer:"The Mist Hotel",
    desc:"New Year's Eve dinner in Entebbe with a live band, fireworks and children's activities.",
    sources:[{"name":"Daily Express","url":"https://dailyexpress.co.ug/2026/12/31/from-speke-to-paradise-see-top-ten-places-to-welcome-new-year-across-uganda/"}],booking:"https://dailyexpress.co.ug/2026/12/31/from-speke-to-paradise-see-top-ten-places-to-welcome-new-year-across-uganda/",verify:"partial",base:140});
  add({slug:"k-hotels-entebbe-nye",added:"2026-12-31",title:"New Year's Eve at K Hotels Entebbe",cat:"food",tags:["new year","buffet","live band","fireworks"],
    start:"2026-12-31T18:00",timeTBC:true,venue:"K Hotels, Entebbe",city:"Entebbe",price:{"from":99999,"note":"About UGX 99,999 for adults and 49,999 for children."},organizer:"K Hotels",
    desc:"A buffet of more than 80 dishes with live carving, a live band, fireworks and views of Lake Victoria.",
    sources:[{"name":"Daily Express","url":"https://dailyexpress.co.ug/2026/12/31/from-speke-to-paradise-see-top-ten-places-to-welcome-new-year-across-uganda/"}],booking:"https://dailyexpress.co.ug/2026/12/31/from-speke-to-paradise-see-top-ten-places-to-welcome-new-year-across-uganda/",verify:"partial",base:150});
  add({slug:"emiboozi-entebbe-nye",added:"2026-12-31",title:"New Year's Eve at Emiboozi",cat:"nightlife",tags:["new year","djs","garden"],artists:["DJ Shakeel","DJ Ranks"],
    start:"2026-12-31T19:00",venue:"Emiboozi Restobar, Entebbe",city:"Entebbe",price:{"free":true,"note":"Free entry."},organizer:"Emiboozi Restobar",
    desc:"DJ Shakeel and DJ Ranks play from 7 PM till late at Plot 17, Hill Road, Entebbe.",
    sources:[{"name":"Emiboozi","url":"https://emiboozibyk.com/blog/new-years-eve-in-entebbe"}],booking:"https://emiboozibyk.com/blog/new-years-eve-in-entebbe",verify:"verified",base:110});
  add({slug:"daisy-ebonies-theatre-la-bonita",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/412829-daisy/","site":"Quicket"},title:"Daisy: The Ebonies at 50",cat:"culture",tags:["theatre","stage play","festive"],artists:["The Ebonies"],
    start:"2026-12-25T19:30",end:"2027-01-01T23:00",venue:"Theatre la Bonita",city:"Kampala",price:{"from":40000,"note":"UGX 40,000, 50,000 or 100,000."},organizer:"The Ebonies",
    desc:"A stage play marking 50 years of The Ebonies, with shows on Christmas Day, Boxing Day and New Year's Day at 7:30 PM.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/412829-daisy/"}],booking:"https://www.quicket.co.ug/events/412829-daisy/",verify:"partial",base:220});
  add({slug:"tudde-kumulamwa-exhibition-entebbe",added:"2026-12-31",title:"Tudde Kumulamwa: Group Art Exhibition",cat:"culture",tags:["art","exhibition","painting"],artists:["Mugerwa Samuel","Lutaaya Micheal","Ssekidde Martin"],
    start:"2026-12-19T10:00",end:"2027-01-10T19:00",venue:"Protea Hotel by Marriott Entebbe",city:"Entebbe",price:{"free":true,"note":"Free entry."},organizer:"Bafrika Creationz",
    desc:"Three painters return to the original purpose of their gift. Open daily from 10 AM to 7 PM until 10 January.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/194367519/tudde-kumulamwa-back-original-purpose/"}],booking:"https://evento.ug/event/194367519/tudde-kumulamwa-back-original-purpose/",verify:"verified",base:120});
  add({slug:"taste-of-uganda-brunch-la-cabana",added:"2026-12-31",title:"Taste of Uganda: New Year's Day Brunch",cat:"food",tags:["new year","brunch","ugandan food","family"],
    start:"2027-01-01T11:30",end:"2027-01-01T16:30",venue:"La Cabana, Wampewo Avenue",city:"Kampala",price:{"from":140000,"note":"Adults UGX 140,000; children 10 and below UGX 70,000. Taxes included.","tickets":[{"name":"Adult","price":140000},{"name":"Child, 10 and below","price":70000}]},organizer:"La Cabana Bar & Restaurant",
    desc:"Ugandan dishes from across the country on New Year's Day, with a welcome drink and a cookie bar for children. Reservations: 0702 711152.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/408397121/taste-of-uganda-brunch/"}],booking:"https://evento.ug/event/408397121/taste-of-uganda-brunch/",verify:"verified",base:190});
  add({slug:"sheraton-new-years-day",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/412058-new-years-day/","site":"Quicket"},title:"New Year's Day Brunch at the Sheraton",cat:"food",tags:["new year","brunch","dinner"],
    start:"2027-01-01T12:00",end:"2027-01-01T18:00",venue:"Sheraton Kampala Hotel",city:"Kampala",price:{"from":165000,"note":"Brunch UGX 195,000; dinner UGX 165,000."},organizer:"Sheraton Kampala Hotel",
    desc:"Recharge on the first day of 2027 with New Year's Day brunch and dinner at the Sheraton.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/412058-new-years-day/"}],booking:"https://www.quicket.co.ug/events/412058-new-years-day/",verify:"verified",base:160});
  add({slug:"oldies-night-special-edition-guvnor",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/413346-oldies-night/","site":"Quicket"},title:"Oldies Night: Special Edition",cat:"nightlife",tags:["old school","soul","rnb","live band"],artists:["BlackRoots Academy of Soul"],
    start:"2027-01-01T19:00",end:"2027-01-02T06:00",venue:"Guvnor Uganda",city:"Kampala",price:{"from":30000,"note":"Entry UGX 30,000."},organizer:"Guvnor Uganda",
    desc:"BlackRoots Academy of Soul perform soul and RnB classics on New Year's Day, backed by Guvnor's oldies DJs. From 7 PM.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/428683851/oldies-night-special-edition/"},{"name":"Quicket","url":"https://www.quicket.co.ug/events/413346-oldies-night/"},{"name":"allevents.ug","url":"https://www.allevents.ug/events/guvnor-oldies-night-special-edition"}],booking:"https://evento.ug/event/428683851/oldies-night-special-edition/",verify:"verified",base:270});
  add({slug:"old-school-soiree-vol-39",added:"2026-12-31",title:"Old School Soirée Vol. 39",cat:"nightlife",tags:["old school","day party","18+"],
    start:"2027-01-02T13:00",end:"2027-01-03T06:00",venue:"The Alchemist Kitchen and Bar, Bugolobi",city:"Kampala",price:{"free":true,"note":"Free entry."},organizer:"Camelot Concepts",
    desc:"Old school music at The Alchemist from 1 PM till late. Reservations: 0776 819690. Over 18s only.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/864043247/old-school-soiree-vol-39/"},{"name":"allevents.ug","url":"https://www.allevents.ug/events/old-school-soire-vol-39"}],booking:"https://evento.ug/event/864043247/old-school-soiree-vol-39/",verify:"verified",base:240});
  add({slug:"malfy-day-club-january-2027",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/412200-malfy-day-club-jan-2027/","site":"Quicket"},title:"Malfy Day Club: January Edition",cat:"nightlife",tags:["day party","pool","tables"],
    start:"2027-01-03T11:00",end:"2027-01-03T23:00",venue:"Fourteen Twenty, Bugolobi",city:"Kampala",price:{"from":700000,"note":"Tables on Quicket: UGX 700,000 (4 seats), 900,000 (6) and 1,300,000 (8).","tables":[{"name":"4 seater table","price":700000},{"name":"6 seater table","price":900000},{"name":"8 seater table","price":1300000}]},organizer:"Fourteen Twenty",
    desc:"The first Malfy Day Club of 2027 at Fourteen Twenty, Luthuli Rise, from 11 AM. Table reservations are not held beyond 4 PM. Over 18s only.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/412200-malfy-day-club-jan-2027/"}],booking:"https://www.quicket.co.ug/events/412200-malfy-day-club-jan-2027/",verify:"verified",base:180});
  add({slug:"boozy-brunch-thrones-january",added:"2026-12-31",title:"Boozy Brunch at Thrones ft. Deej Max",cat:"food",tags:["brunch","party","djs"],artists:["Deej Max"],
    start:"2027-01-03T18:00",end:"2027-01-04T00:00",timeTBC:true,venue:"Thrones Bar & Lounge, Luthuli Ring",city:"Kampala",price:{"free":true,"note":"Free entry as listed."},organizer:"Thrones Kampala",
    desc:"Deej Max, representing Mbarara City, plays the first Boozy Brunch of the year. Reservations: 0763 895491.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/381907343/boozy-brunch/"}],booking:"https://evento.ug/event/381907343/boozy-brunch/",verify:"partial",base:200});
  add({slug:"a-night-with-king-saha-le-jouri",added:"2026-12-31",title:"A Night With King Saha",cat:"concerts",tags:["live music","jinja"],artists:["King Saha"],
    start:"2027-01-03T18:00",end:"2027-01-04T00:00",timeTBC:true,venue:"Le Jouri Lounge, Jinja",city:"Jinja",price:{"free":true,"note":"Free entry as listed. Call to confirm."},organizer:"Le Jouri Lounge",
    desc:"King Saha performs at Le Jouri, Bell Avenue, Jinja. RSVP: 0393 102614.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/922786713/night-king-saha/"},{"name":"allevents.ug","url":"https://www.allevents.ug/events/a-night-with-king-saha-at-le-jouri"}],booking:"https://evento.ug/event/922786713/night-king-saha/",verify:"partial",base:310});
  add({slug:"shutdown-sunday-elijah-kitaka",added:"2026-12-31",title:"Shutdown Sunday ft. Elijah Kitaka",cat:"nightlife",tags:["live music","club"],artists:["Elijah Kitaka"],
    start:"2027-01-03T23:59",end:"2027-01-04T07:00",venue:"MAD Club, Kira Road",city:"Kampala",price:{"free":true,"note":"Free entry as listed. Call to reserve a table."},organizer:"MAD Club",
    desc:"Elijah Kitaka performs live at MAD Club, next to Dstrkt 24. The poster says 11:59 PM till 7 AM. Reservations: 0732 999999.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/360410482/shutdown-sunday-ft-elijah-kitaka/"},{"name":"allevents.ug","url":"https://www.allevents.ug/events/shutdown-sunday-at-mad-club-ft-elijah-kitaka"}],booking:"https://evento.ug/event/360410482/shutdown-sunday-ft-elijah-kitaka/",verify:"verified",base:300});
  add({slug:"girls-in-the-city-dj-tunez",added:"2026-12-31",title:"Girls in the City ft. DJ Tunez",cat:"nightlife",tags:["afrobeats","djs","party"],artists:["DJ Tunez"],
    start:"2027-01-05T18:00",end:"2027-01-06T06:00",timeTBC:true,venue:"Mezo Noir, Kololo",city:"Kampala",price:{"free":true,"note":"Free entry as listed. Call to confirm."},organizer:"Mezo Noir",
    desc:"Nigerian star DJ Tunez is the guest DJ at Mezo Noir. Reservations: 0393 247416 or 0795 751312.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/280552034/girls-city/"}],booking:"https://evento.ug/event/280552034/girls-city/",verify:"partial",featured:true,base:400});
  add({slug:"odoo-business-show-kampala-2027",added:"2026-12-31",title:"Odoo Business Show Kampala",cat:"business",tags:["business","technology","networking","free"],
    start:"2027-01-07T18:00",end:"2027-01-07T21:00",venue:"Hotel Africana",city:"Kampala",price:{"free":true,"note":"Free, but you must register."},organizer:"Odoo",
    desc:"A live demo and conference on running a business with Odoo, followed by networking with food and drinks.",
    sources:[{"name":"allevents.in","url":"https://allevents.in/kampala/odoo-business-show-kampala/200031201887345"},{"name":"allevents.ug","url":"https://www.allevents.ug/events/odoo-business-show-kampala"}],booking:"https://allevents.in/kampala/odoo-business-show-kampala/200031201887345",verify:"verified",base:130});
  add({slug:"shema-awakening-3rd-edition",added:"2026-12-31",title:"Shema Awakening, 3rd Edition",cat:"culture",tags:["worship","church","conference"],artists:["Bishop Robert Kasozi","Apostle Abed Bwanika"],
    start:"2027-01-08T16:00",end:"2027-01-10T20:00",venue:"Kawempe Worship Centre",city:"Kampala",price:{"free":true,"note":"Free entry."},organizer:"The Well and Kawempe Worship Centre",
    desc:"Three days of worship under the theme Divine Establishment. Starts Friday 4 PM, Saturday 9 AM and Sunday 8 AM. Inquiries: 0787 050205.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/5691337/shema-awakening-3rd-edition/"}],booking:"https://evento.ug/event/5691337/shema-awakening-3rd-edition/",verify:"verified",base:140});
  add({slug:"all-black-friday-dope-caesar",added:"2026-12-31",title:"All Black Friday ft. Dope Caesar",cat:"nightlife",tags:["club","djs","party"],artists:["Dope Caesar"],
    start:"2027-01-08T23:59",end:"2027-01-09T06:00",venue:"MAD Club, Kira Road",city:"Kampala",price:{"free":true,"note":"Free entry as listed. Call to reserve a table."},organizer:"MAD Club",
    desc:"Dope Caesar plays MAD Club, next to Dstrkt 24. The poster gives 11:59 PM. Tables: 0732 999999.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/935911163/all-black-friday-ft-dope-caeser/"},{"name":"allevents.ug","url":"https://www.allevents.ug/events/all-black-friday-ft-dope-caesar"}],booking:"https://evento.ug/event/935911163/all-black-friday-ft-dope-caeser/",verify:"verified",base:340});
  add({slug:"shorts-na-lessu-kabza-de-small",added:"2026-12-31",tickets:{"url":"https://hustle.events/events/shorts-na-lessu","site":"Hustle"},title:"Shorts Na Lessu ft. Kabza De Small",cat:"concerts",tags:["amapiano","djs","party"],artists:["Kabza De Small"],
    start:"2027-01-09T12:00",end:"2027-01-10T00:00",venue:"Mestil Hotel & Residences",city:"Kampala",price:{"from":100000,"note":"Phase 2 prices: regular UGX 100,000; Golden Circle 150,000; VVIP for 5 people 2,000,000.","tickets":[{"name":"Regular","price":100000},{"name":"Golden Circle","price":150000}],"tables":[{"name":"VVIP","price":2000000,"seats":5}]},organizer:"ShoNaLe",
    desc:"South African amapiano star Kabza De Small headlines an party in the Mestil gardens. Oazis lists a 12 PM start and allevents.ug says 7 PM, so check your ticket.",
    sources:[{"name":"Hustle","url":"https://hustle.events/events/shorts-na-lessu"},{"name":"Oazis","url":"https://oazis.app/en/event/shorts-na-lessu"},{"name":"allevents.ug","url":"https://www.allevents.ug/events/shorts-na-lessu-featuring-kabaza-de-small"}],booking:"https://hustle.events/events/shorts-na-lessu",verify:"verified",featured:true,base:560});
  add({slug:"cheers-to-friendship-eclub",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/408840-cheers-to-frendship/","site":"Quicket"},title:"Cheers to Friendship, 2nd Edition",cat:"nightlife",tags:["live band","networking","friends"],artists:["Afrigo Band"],
    start:"2027-01-09T16:00",end:"2027-01-10T03:00",venue:"e-Club, Agnes Close",city:"Kampala",price:{"from":50000,"note":"From UGX 50,000 on Quicket."},organizer:"e-Club",
    desc:"Afrigo Band live at e-Club, 19a Agnes Close, Kyambogo, for an evening of networking and reconnecting. Gates open at 4 PM; the band is on at 7 PM.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/408840-cheers-to-frendship/"}],booking:"https://www.quicket.co.ug/events/408840-cheers-to-frendship/",verify:"verified",base:120});
  add({slug:"back-to-9-poetry-show",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/413006-back-to-9-poetry-show/","site":"Quicket"},title:"Back to 9 Poetry Show",cat:"culture",tags:["poetry","spoken word","music","youth"],
    start:"2027-01-16T11:00",end:"2027-01-16T20:00",venue:"Kara Space, Kololo",city:"Kampala",price:{"from":15000,"note":"Tickets at UGX 15,000, 40,000 and 150,000 on Quicket."},organizer:"Clarions Youth Hub",
    desc:"Singing and spoken word from Clarions, who also open their youth hub to the public.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/413006-back-to-9-poetry-show/"}],booking:"https://www.quicket.co.ug/events/413006-back-to-9-poetry-show/",verify:"verified",base:110});
  add({slug:"all-jerseys-reunion-party-jinja",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/412433-all-jerseys-reunion-party/","site":"Quicket"},title:"All Jerseys Reunion Party",cat:"family",tags:["party","djs","jinja"],
    start:"2027-01-17T14:00",end:"2027-01-17T19:00",venue:"MAK Sports Arena, Jinja",city:"Jinja",price:{"from":15000,"note":"Tickets at UGX 15,000, 20,000 and 38,000 on Quicket."},organizer:"Muhammad Jazirl",
    desc:"Wear your jersey and meet old friends: DJ sets, a laser show and activities for children.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/412433-all-jerseys-reunion-party/"},{"name":"PinnKET","url":"https://www.pinnket.com/events/814C8065-8BF7-4F8F-BA29-C8D61540F758/"}],booking:"https://www.quicket.co.ug/events/412433-all-jerseys-reunion-party/",verify:"verified",base:110});
  add({slug:"navio-play-hard-work-harder-book",added:"2026-12-31",title:"Navio: Play Hard. Work Harder. Book Release",cat:"culture",tags:["book launch","hip hop","dinner"],artists:["Navio","The Mith"],
    start:"2027-01-22T17:00",end:"2027-01-22T23:00",venue:"Kabira Country Club",city:"Kampala",price:{"from":100000,"note":"Ticket UGX 100,000; dinner and book UGX 250,000; table for 5 UGX 2,000,000.","tickets":[{"name":"Ticket","price":100000},{"name":"Dinner and book","price":250000}],"tables":[{"name":"Table","price":2000000,"seats":5}]},organizer:"NavCorp",
    desc:"Rapper Navio releases his book Play Hard. Work Harder at Kabira Country Club, with The Mith.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/475043976/play-hard-work-harder-book-release/"},{"name":"allevents.ug","url":"https://www.allevents.ug/events/navios-play-hard-work-harder-book-launch"}],booking:"https://evento.ug/event/475043976/play-hard-work-harder-book-release/",verify:"verified",base:330});
  add({slug:"you-own-your-garden-so-water-it",added:"2026-12-31",title:"You Own Your Garden, So Water It!",cat:"business",tags:["masterclass","founders","public speaking","free"],artists:["Hellen Mukiranga"],
    start:"2027-01-23T15:00",end:"2027-01-23T19:00",venue:"Mt Zion Hotel, William Street",city:"Kampala",price:{"free":true,"note":"Free entry, open to all."},organizer:"Orators Centerstage Academy",
    desc:"A free master class and graduation for founders: inspirational stories, a business pitch session and speakers on finding your voice. Book a seat: 0776 409793.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/884301166/you-own-your-garden-so-water-it/"},{"name":"allevents.ug","url":"https://www.allevents.ug/events/you-own-your-garden-so-water-it"}],booking:"https://evento.ug/event/884301166/you-own-your-garden-so-water-it/",verify:"verified",base:100});
  add({slug:"solea-girls-wellness-experience",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/412774-sola/","site":"Quicket"},title:"Soléa: A Girls' Wellness Experience",cat:"food",tags:["wellness","yoga","brunch","women"],
    start:"2027-01-23T12:00",end:"2027-01-23T17:00",venue:"Venue to be announced, Kampala",city:"Kampala",price:{"from":85000,"note":"UGX 85,000 or 140,000 on Quicket."},organizer:"Rhea Rider",
    desc:"Yoga, Afro-inspired movement, wellness talks, games and a brunch. The location will be announced.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/412774-sola/"}],booking:"https://www.quicket.co.ug/events/412774-sola/",verify:"partial",base:110});
  add({slug:"pizza-and-chill-castor-lounge",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/409848-pizza-chill/","site":"Quicket"},title:"Pizza & Chill, 2nd Edition",cat:"food",tags:["pizza","games","music"],
    start:"2027-01-23T17:00",end:"2027-01-24T00:00",venue:"Castor Lounge, Sonde",city:"Kampala",price:{"from":35000,"note":"From UGX 35,000 on Quicket."},organizer:"Bee Shots",
    desc:"Food, music, games, photography and dancing at Castor Lounge, Sonde.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/409848-pizza-chill/"}],booking:"https://www.quicket.co.ug/events/409848-pizza-chill/",verify:"verified",base:90});
  add({slug:"gyes-slence-igwe-live-lira",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/412859-gyes-slence-igwe-live-in-concert/","site":"Quicket"},title:"Gyes Slence Igwe Live in Concert",cat:"concerts",tags:["live music","lira"],artists:["Gyes Slence Igwe"],
    start:"2027-01-24T14:00",end:"2027-01-25T00:00",venue:"Nelly Resort Hotel, Lira",city:"Lira",price:{"from":10000,"note":"General UGX 10,000; VIP 20,000; table 200,000; VVIP table 500,000.","tickets":[{"name":"General","price":10000},{"name":"VIP","price":20000}],"tables":[{"name":"Table","price":200000},{"name":"VVIP table","price":500000}]},organizer:"Northern Vibe Productions",
    desc:"Slence Igwe performs live in Lira City. Enquiries and tables: 0781 399239.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/412859-gyes-slence-igwe-live-in-concert/"}],booking:"https://www.quicket.co.ug/events/412859-gyes-slence-igwe-live-in-concert/",verify:"verified",base:130});
  add({slug:"gen-verde-in-concert-kampala",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/412312-gen-verde-in-concert-kampala/","site":"Quicket"},title:"Gen Verde in Concert",cat:"concerts",tags:["pop rock","live band","choreography"],artists:["Gen Verde"],
    start:"2027-02-13T15:00",end:"2027-02-13T18:00",venue:"Sharing Youth Center, Nsambya",city:"Kampala",price:{"from":20000,"note":"From UGX 20,000 on Quicket."},organizer:"Focolare Movement Uganda",
    desc:"The international all-female band brings its pop-rock show with choreography and video projections to Nsambya.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/412312-gen-verde-in-concert-kampala/"}],booking:"https://www.quicket.co.ug/events/412312-gen-verde-in-concert-kampala/",verify:"verified",base:170});
  add({slug:"kampala-study-abroad-expo-2027",added:"2026-12-31",title:"Kampala Study Abroad Expo",cat:"business",tags:["education","universities","scholarships","free"],
    start:"2027-02-24T10:00",venue:"Four Points by Sheraton Kampala",city:"Kampala",price:{"free":true,"note":"Free, register online."},organizer:"Studyxpo Education Fair",
    desc:"Meet representatives of more than 20 universities for advice on admissions, scholarships and visas.",
    sources:[{"name":"allevents.in","url":"https://allevents.in/kampala/kampala-study-abroad-expo-february-2027/200031153049744"}],booking:"https://allevents.in/kampala/kampala-study-abroad-expo-february-2027/200031153049744",verify:"partial",base:90});
  add({slug:"kampala-fintech-summit-2027",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/388226-2nd-annual-kampala-fintech-investment-summit/","site":"Quicket"},title:"2nd Annual Kampala Fintech & Investment Summit",cat:"business",tags:["fintech","investment","conference"],
    start:"2027-04-14T08:00",end:"2027-04-14T17:00",venue:"Four Points by Sheraton Kampala",city:"Kampala",price:{"from":150000,"note":"Tickets at UGX 150,000, 250,000 and 600,000 on Quicket."},organizer:"Mackenzie Microfinance Limited",
    desc:"Executives, investors, banks and startups discuss digital payments, mobile money, lending and AI in finance.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/388226-2nd-annual-kampala-fintech-investment-summit/"},{"name":"Oazis","url":"https://oazis.app/en/event/2nd-annual-kampala-fintech-investment-summit"}],booking:"https://www.quicket.co.ug/events/388226-2nd-annual-kampala-fintech-investment-summit/",verify:"verified",base:130});
  add({slug:"qs-masters-mba-fair-kampala-2027",added:"2026-12-31",title:"QS Discover Master's & MBA Fair",cat:"business",tags:["education","mba","free"],
    start:"2027-04-22T17:00",venue:"Four Points by Sheraton Kampala",city:"Kampala",price:{"free":true,"note":"Free entry as listed."},organizer:"QS",
    desc:"Meet universities offering master's and MBA programmes.",
    sources:[{"name":"Oazis","url":"https://oazis.app/en/event/qs-discover-master-s-mba-fair-kampala"}],booking:"https://oazis.app/en/event/qs-discover-master-s-mba-fair-kampala",verify:"partial",base:80});
  add({slug:"basoga-festival-2027",added:"2026-12-31",tickets:{"url":"https://www.quicket.co.ug/events/392070-basoga-festival/","site":"Quicket"},title:"Basoga Festival 2027",cat:"festivals",tags:["busoga","culture","music","food","fashion"],
    start:"2027-05-01T12:00",end:"2027-05-01T23:00",venue:"Venue to be announced, Kampala",city:"Kampala",price:{"from":20000,"note":"From UGX 20,000 on Quicket."},organizer:"Yazu Co. Ltd",
    desc:"Music, culture, fashion and food from Busoga, in Kampala. The exact venue is not on the listing yet.",
    sources:[{"name":"Quicket","url":"https://www.quicket.co.ug/events/392070-basoga-festival/"}],booking:"https://www.quicket.co.ug/events/392070-basoga-festival/",verify:"partial",base:210});
  add({slug:"omega-256-live-in-mbarara-2027",added:"2026-12-31",title:"Omega 256 Live in Mbarara",cat:"concerts",tags:["gospel","live music","mbarara"],artists:["Omega 256"],
    start:"2027-10-09T12:00",end:"2027-10-10T06:00",venue:"University Inn, Mbarara",city:"Mbarara",price:{"from":10000,"note":"From UGX 10,000."},organizer:"Diagram Evolution 9",
    desc:"Omega 256 performs live in Mbarara in October 2027.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/286154259/omega-256-live-mbarara-concert-2027/"}],booking:"https://evento.ug/event/286154259/omega-256-live-mbarara-concert-2027/",verify:"verified",base:200});
  add({slug:"piano-people-in-kampala-2027",added:"2026-12-31",title:"Piano People in Kampala",cat:"festivals",tags:["amapiano","open air","djs"],
    start:"2027-11-04T19:00",end:"2027-11-05T00:00",venue:"Millennium Grounds, Lugogo",city:"Kampala",price:{"free":true,"note":"Listed as free on Eventbrite."},organizer:"Piano People",
    desc:"The open-air amapiano party series comes to Lugogo with live performances and DJ sets.",
    sources:[{"name":"Eventbrite","url":"https://www.eventbrite.co.uk/e/piano-people-in-kampala-tickets-1995472307388"},{"name":"Oazis","url":"https://oazis.app/en/event/piano-people-in-kampala"}],booking:"https://www.eventbrite.co.uk/e/piano-people-in-kampala-tickets-1995472307388",verify:"partial",base:230});
  add({slug:"khata-return-tour-legacy-edition",added:"2026-12-31",tickets:{"url":"https://www.pinnket.com/events/100B4097-9510-4A13-9D9D-49BF0524F410/","site":"PinnKET"},title:"Khata Return Tour: The Legacy Edition",cat:"concerts",tags:["live music","tour"],artists:["Khata"],
    start:"2027-11-07T18:00",timeTBC:true,venue:"Venue to be announced, Kampala",city:"Kampala",price:{"from":100000,"note":"From UGX 100,000 plus a UGX 1,000 booking fee. Tables UGX 500,000 and 1,000,000."},organizer:"Brand Khata",
    desc:"Live performances, DJ sets, food and merchandise. The venue will be announced.",
    sources:[{"name":"PinnKET","url":"https://www.pinnket.com/events/100B4097-9510-4A13-9D9D-49BF0524F410/"}],booking:"https://www.pinnket.com/events/100B4097-9510-4A13-9D9D-49BF0524F410/",verify:"partial",base:150});

  /* ---------- Sent in by the owner, 31 Dec 2026 ---------- */
  add({slug:"radio-4-dance-party-spice-diana",added:"2026-12-31",title:"Radio 4 Dance Party ft. Spice Diana",cat:"concerts",tags:["new year","dance party","live music"],artists:["Spice Diana"],
    start:"2026-12-31T18:00",timeTBC:true,venue:"Sheraton Kampala Hotel",city:"Kampala",price:{"from":20000,"note":"Ordinary UGX 20,000; VIP UGX 50,000.","tickets":[{"name":"Ordinary","price":20000},{"name":"VIP","price":50000}]},organizer:"Radio 4 Ensunsuzi 103.3 FM",
    desc:"Spice Diana performs live at Radio 4's end-of-year dance party at the Sheraton.",
    sources:[],verify:"partial",base:460});
  add({slug:"mezo-nye-winnie-nwagi",added:"2026-12-31",title:"Mezo NYE ft. Winnie Nwagi",cat:"nightlife",tags:["new year","live music","djs","fireworks"],artists:["Winnie Nwagi","Mezo All Star DJs"],
    start:"2026-12-31T18:00",timeTBC:true,venue:"Mezo Noir, Kololo",city:"Kampala",price:{"note":"Entry fee is not on the poster. Call to reserve."},organizer:"Mezo Noir and Spinny Events",
    desc:"Winnie Nwagi and the Mezo All Star DJs close the year at Plot 8 Somero Road, with a fireworks display. Reservations: 039 324 7416.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/979277569/mezo-new-years-eve/"}],booking:"https://evento.ug/event/979277569/mezo-new-years-eve/",verify:"partial",base:440});
  add({slug:"before-the-rise-east-red-a-pass",added:"2026-12-31",title:"Before the Rise: New Year's Eve at East Red ft. A Pass",cat:"nightlife",tags:["new year","live music","dancers","countdown"],artists:["A Pass"],
    start:"2026-12-31T19:00",venue:"East Red, Acacia Avenue",city:"Kampala",price:{"note":"Entry fee is not on the poster. Message East Red to reserve a table."},organizer:"East Red",
    desc:"A Pass performs live from 7 PM till late, with DJs, dancers and a midnight countdown. Mabua Road, off Acacia Avenue.",
    sources:[],verify:"verified",base:400});
  add({slug:"fireworks-and-comedy-mansion-hotel",added:"2026-12-31",title:"Fireworks and Comedy with Madrat & Chiko",cat:"comedy",tags:["new year","comedy","fireworks","family"],artists:["Madrat & Chiko"],
    start:"2026-12-31T17:00",end:"2027-01-01T00:15",venue:"The Mansion Hotel, Jackson Crescent",city:"Kampala",price:{"note":"Entry fee is not on the poster. Call 0773 286445."},organizer:"The Mansion Hotel",
    desc:"A New Year's Eve family show with comedians Madrat and Chiko and fireworks. From 5 PM to midnight at Plot 15, Jackson Crescent Road. Call 0773 286445.",
    sources:[],verify:"verified",base:380});
  add({slug:"hangout-new-years-eve-xperience",added:"2026-12-31",title:"New Year's Eve Xperience at The Hangout",cat:"nightlife",tags:["new year","live music","djs","18+"],artists:["Mudra D Viral","Grenade Official","Maiden Cago","Vudu Child"],
    start:"2026-12-31T18:00",timeTBC:true,venue:"The Hangout Lounge, Kisasi",city:"Kampala",price:{"from":20000,"note":"Entry UGX 20,000; table UGX 300,000; VIP table UGX 500,000.","tickets":[{"name":"Entry","price":20000}],"tables":[{"name":"Table","price":300000},{"name":"VIP table","price":500000}]},organizer:"The Hangout Restaurant & Lounge",
    desc:"Mudra D Viral, Grenade Official, Maiden Cago and Vudu Child perform at Plot 65B Bahai Road, Kisasi. Reservations: 0700 432757. Over 18s only.",
    sources:[],verify:"partial",base:370});
  add({slug:"snap-lounge-mbale-nye",added:"2026-12-31",title:"New Year's Eve Party at Snap Lounge",cat:"nightlife",tags:["new year","djs","fireworks","mbale","18+"],artists:["DJ Zak Volts","DJ Robix"],
    start:"2026-12-31T18:00",timeTBC:true,venue:"Snap Lounge, Mbale",city:"Mbale",price:{"note":"Entry fee is not on the poster. Call to reserve."},organizer:"Snap Lounge Mbale",
    desc:"DJs Zak Volts and Robix see in 2027 in Mbale, with a mega fireworks display. Behind the NSSF offices, along Busamaga Road. Reservations: 0767 188862 or 0708 978011. Over 18s only.",
    sources:[],verify:"partial",base:220});
  add({slug:"le-jouri-31st-kg-the-deejay",added:"2026-12-31",title:"31st December Party at Le Jouri ft. KG the Deejay",cat:"nightlife",tags:["new year","djs","jinja"],artists:["KG the Deejay"],
    start:"2026-12-31T18:00",timeTBC:true,venue:"Le Jouri Lounge, Jinja",city:"Jinja",price:{"note":"Entry fee not announced. Call 0393 102614."},organizer:"Le Jouri Lounge",
    desc:"KG the Deejay plays Le Jouri's New Year's Eve party on Bell Avenue, Jinja. Call to confirm the time: 0393 102614.",
    sources:[],verify:"partial",base:210});
  add({slug:"wahala-wednesday-thrones",added:"2026-12-31",title:"Wahala Wednesday at Thrones",cat:"nightlife",tags:["bar night","djs","weekly"],
    start:"2027-01-06T18:00",end:"2027-01-07T00:00",timeTBC:true,venue:"Thrones Bar & Lounge, Luthuli Ring",city:"Kampala",price:{"free":true,"note":"Free entry as listed for earlier editions."},organizer:"African Simba Events",
    desc:"Thrones' long-running Wednesday party, organized by African Simba Events and held every week. The poster is from an earlier edition, so confirm this week's DJs before you go: 0754 033164.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/24587383/wahala-wednesdays/"}],booking:"https://evento.ug/event/24587383/wahala-wednesdays/",verify:"partial",base:300});
  add({slug:"wednesday-irene-ntale-weasel-krug",added:"2026-12-31",title:"Wednesday at Krug ft. Irene Ntale and Weasel",cat:"concerts",tags:["live music","djs"],artists:["Irene Ntale","Weasel"],
    start:"2026-12-30T18:00",end:"2026-12-31T06:00",timeTBC:true,venue:"Krug, Bandali Rise, Bugolobi",city:"Kampala",price:{"free":true,"note":"Free entry as listed."},organizer:"Krug",
    desc:"Irene Ntale and Weasel live at Krug, Plot 1 Bandali Rise.",
    sources:[{"name":"evento.ug","url":"https://evento.ug/event/255079888/irene-ntale-and-weasel-live-krug/"}],verify:"partial",base:280});
  add({slug:"salsa-night-banana-bar-dec-30",added:"2026-12-31",title:"Salsa Night at Banana Bar",cat:"nightlife",tags:["salsa","dance"],
    start:"2026-12-30T18:00",end:"2026-12-30T23:59",timeTBC:true,venue:"Banana Bar, Bugolobi",city:"Kampala",price:{"note":"Entry fee not announced."},organizer:"Banana Bar",
    desc:"A Wednesday salsa night at Banana Bar in Bugolobi.",
    sources:[],verify:"partial",base:90});
  add({slug:"ssemaganda-xperience-rustic-expeditions",added:"2026-12-31",title:"Ssemaganda Xperience",cat:"concerts",tags:["live music"],
    start:"2026-12-30T18:00",end:"2026-12-30T23:59",timeTBC:true,venue:"Rustic Expeditions, Muyenga",city:"Kampala",price:{"note":"Entry fee not announced."},organizer:"Rustic Expeditions",
    desc:"The Ssemaganda Xperience at Rustic Expeditions in Muyenga.",
    sources:[],verify:"partial",base:90});
  add({slug:"game-night-alchemist-dec-30",added:"2026-12-31",title:"Game Night at The Alchemist",cat:"nightlife",tags:["games","cards"],
    start:"2026-12-30T18:00",end:"2026-12-30T23:59",timeTBC:true,venue:"The Alchemist Kitchen and Bar, Bugolobi",city:"Kampala",price:{"note":"Entry fee not announced."},organizer:"The Alchemist Kampala",
    desc:"A Wednesday game night at The Alchemist, 31A Bandali Rise.",
    sources:[],verify:"partial",base:90});
  add({slug:"live-band-villa-dec-30",added:"2026-12-31",title:"Live Band Night at The Villa",cat:"concerts",tags:["live band"],
    start:"2026-12-30T18:00",end:"2026-12-30T23:59",timeTBC:true,venue:"The Villa Kampala",city:"Kampala",price:{"note":"Entry fee not announced."},organizer:"The Villa",
    desc:"A Wednesday live band night at The Villa.",
    sources:[],verify:"partial",base:90});
  add({slug:"live-band-zouk-dec-30",added:"2026-12-31",title:"Live Band Night at Zouk Lounge",cat:"concerts",tags:["live band"],
    start:"2026-12-30T18:00",end:"2026-12-30T23:59",timeTBC:true,venue:"Zouk Lounge, Spring Road, Bugolobi",city:"Kampala",price:{"note":"Entry fee not announced."},organizer:"Zouk Lounge & Restaurant",
    desc:"A Wednesday live band night at Zouk Lounge.",
    sources:[],verify:"partial",base:90});
  add({slug:"live-band-silver-springs-dec-30",added:"2026-12-31",title:"Live Band Night at Silver Springs",cat:"concerts",tags:["live band"],
    start:"2026-12-30T18:00",end:"2026-12-30T23:59",timeTBC:true,venue:"Silver Springs Hotel, Bugolobi",city:"Kampala",price:{"note":"Entry fee not announced."},organizer:"Silver Springs Hotel",
    desc:"A Wednesday live band night at Silver Springs.",
    sources:[],verify:"partial",base:90});

  /* ---------- Recently completed (kept online with status, for Aftermovie galleries) ---------- */
  add({slug:"nyege-nyege-2026",title:"Nyege Nyege 2026: Wakaliwood Edition",cat:"festivals",tags:["electronic","festival","music","nile"],
    start:"2026-11-19T12:00",end:"2026-11-22T23:59",venue:"Kalagala Falls",city:"Jinja",price:{note:"Ticket sales closed."},organizer:"Nyege Nyege",
    desc:"The 11th edition of Nyege Nyege on the banks of the Nile at Kalagala Falls, with more than 200 artists across seven stages, plus fashion, art, theatre, comedy and film.",
    sources:[{name:"Daily Monitor",url:"https://www.monitor.co.ug/uganda/lifestyle/entertainment/lights-camera-nile-nyege-nyege-2026-sets-stage-for-bigger-cultural-playground-5608702"}],verify:"verified",community:true,base:1500});
  add({slug:"bar-symphony-kingdom-kampala",title:"The Bar Symphony",cat:"concerts",tags:["orchestra","live band","bar night"],artists:["Josh SB","Julius Sese","Essie","Steve Keys"],
    start:"2026-11-15T18:00",timeTBC:true,venue:"Kingdom Kampala",city:"Kampala",price:{note:"Price not stated."},organizer:"The Singleton and WhiteCap Lager",
    desc:"A 12-piece orchestra under Joshua Waiswa reworked contemporary and dancehall songs with classical instruments, with Julius Sese, Essie and Steve Keys.",
    sources:[{name:"Nile Post via allAfrica",url:"https://allafrica.com/stories/202611180614.html"}],verify:"verified",community:true,base:400});
  add({slug:"guinness-matchday-supremacy-lounge",title:"Guinness Matchday: Super Sunday",cat:"sports",tags:["football","watch party","premier league"],
    start:"2026-11-22T17:00",end:"2026-11-22T22:00",timeTBC:true,venue:"Supremacy Lounge, Nakulabye",city:"Kampala",price:{note:"Free to watch. Bottle and bucket offers on the night."},organizer:"Guinness (Uganda Breweries)",
    desc:"Premier League Super Sunday on big screens with in-house MCs, including Liverpool vs Manchester United at 7:30 PM.",
    sources:[{name:"Matooke Republic",url:"https://www.matookerepublic.com/events-2/20261120/guinness-matchday-set-to-bring-premier-league-super-sunday-experience-to-supremacy-lounge-nakulabye-this-weekend/"}],verify:"verified",base:200});

  /* ---------- Demo content (not real events) ---------- */
  add({slug:"demo-kids-saturday-art-club",title:"Kids Saturday Art Club",cat:"family",tags:["kids","art","family"],
    relDays:2,time:"10:00",hours:3,venue:"Evently Demo Hall, Ntinda",city:"Kampala",price:{free:true},organizer:"Evently Demo Organizer",
    desc:"Demo content. A sample family event used to test the weekend planner and family filters. Replace or remove it from the Admin page.",verify:"demo",base:60});
  add({slug:"demo-founders-breakfast",title:"Kampala Founders Breakfast",cat:"business",tags:["startups","networking"],
    relDays:6,time:"07:30",hours:2,venue:"Evently Demo Hall, Ntinda",city:"Kampala",price:{from:35000},organizer:"Evently Demo Organizer",
    desc:"Demo content. A sample networking event used to test business filters and reminders.",verify:"demo",base:70});
  add({slug:"demo-rooftop-silent-disco",title:"Rooftop Silent Disco",cat:"nightlife",tags:["party","silent disco"],
    relDays:9,time:"20:00",hours:5,venue:"Evently Demo Rooftop, Kololo",city:"Kampala",price:{from:40000},organizer:"Evently Demo Organizer",status:"postponed",statusNote:"Postponed by the organizer. A new date will be announced.",
    desc:"Demo content. A sample event that shows how a postponed event is displayed.",verify:"demo",base:90});

  window.EVENTLY_SEED = e;

  window.EVENTLY_DEALS = [
    {id:"d1",slug:"blankets-and-wine-kampala-december-2026",kind:"Early promotion",title:"Early bird passes at UGX 100,000",desc:"Early bird passes are on sale on the official Blankets & Wine site. Chama House access is UGX 250,000.",until:"2026-12-13T12:00",verify:"verified",source:"https://www.allevents.ug/nigerian-afro-fusion-star-bnxn-set-to-headline-the-kamala-edition-of-blankets-wine-kampala-2026",untilNote:"End of early bird not stated. Shown until the event starts."},
    {id:"d2",slug:"4-pitchers-midweek-madness",kind:"Free event",title:"Free entry every Tuesday",desc:"Comedy and music with free entry at Dstrkt 24, Kira Road, from 7 PM.",until:"2027-03-31T23:59",verify:"partial",source:"https://www.matookerepublic.com/entertainment/events/20260530/kampala-gets-a-new-weekly-comedy-and-entertainment-hotspot/",untilNote:"Ongoing weekly series. Evently will review it at the end of March 2027."},
    {id:"d3",slug:"jaguza-hiphop-xenson",kind:"Discounted offer",title:"Entry at 30k",desc:"Listed as \"only 30k\" through Karitickets.",until:"2026-12-12T18:00",verify:"partial",source:"https://allevents.in/kampala/parties"},
    {id:"d4",slug:"guinness-matchday-supremacy-lounge",kind:"Last-minute deal",title:"Guinness bottle and bucket offers",desc:"Offers on Guinness bottles and buckets during the Super Sunday screenings.",until:"2026-11-22T22:00",verify:"verified",source:"https://www.matookerepublic.com/events-2/20261120/guinness-matchday-set-to-bring-premier-league-super-sunday-experience-to-supremacy-lounge-nakulabye-this-weekend/"},
    {id:"d7",slug:"pare-pare-rave-2026-uncle-waffles",kind:"Discounted offer",title:"Coca-Cola General Happiness tickets at UGX 70,000",desc:"Coca-Cola's General Happiness ticket gets you into Pare Pare Rave with Uncle Waffles for UGX 70,000 (fees added at checkout). Entry at the UMA Showgrounds gate. 18+ only. Pay on tkt.ug.",until:"2026-12-10T23:59",verify:"verified",source:"https://book.tkt.ug/pare-pare-rave",untilNote:"The poster says the offer expires 10 December. Evently shows it until the end of that day."},
    {id:"d8",slug:"buss-a-whine-soundclash-2026",kind:"Discounted offer",title:"Squad of 3 for UGX 120,000",desc:"Three entries on one ticket, UGX 40,000 each, against UGX 100,000 at the door. Advance only, limited availability. 18+ with photo ID. Pay on tkt.ug.",until:"2026-12-16T17:00",verify:"verified",source:"https://www.bussawhine.ug/",untilNote:"No end date stated. Shown until gates open, while tickets last."},
    {id:"d5",slug:"demo-founders-breakfast",kind:"Giveaway",title:"Win a seat at the Founders Breakfast",desc:"Demo content. Shows how a giveaway appears. No real prize.",untilRel:4,verify:"demo"},
    {id:"d6",slug:"demo-kids-saturday-art-club",kind:"Last-minute deal",title:"Bring a friend, both kids free",desc:"Demo content. Shows how a last-minute promotion appears.",untilRel:2,verify:"demo"}
  ];

  window.EVENTLY_CITIES = [
    {id:"kampala-central",name:"Kampala Central",lat:0.3136,lng:32.5811},
    {id:"kololo",name:"Kololo",lat:0.3330,lng:32.5930},
    {id:"bukoto",name:"Bukoto / Ntinda",lat:0.3530,lng:32.6050},
    {id:"bugolobi",name:"Bugolobi / Lugogo",lat:0.3230,lng:32.6100},
    {id:"kabalagala",name:"Kabalagala / Nsambya",lat:0.2980,lng:32.5930},
    {id:"wakiso",name:"Wakiso",lat:0.4044,lng:32.4594},
    {id:"entebbe",name:"Entebbe",lat:0.0512,lng:32.4637},
    {id:"jinja",name:"Jinja",lat:0.4244,lng:33.2042},
    {id:"mbarara",name:"Mbarara",lat:-0.6072,lng:30.6545},
    {id:"gulu",name:"Gulu",lat:2.7724,lng:32.2881},
    {id:"kisoro",name:"Kisoro",lat:-1.2850,lng:29.6850},
    {id:"kabale",name:"Kabale",lat:-1.2486,lng:29.9899},
    {id:"fort-portal",name:"Fort Portal",lat:0.6710,lng:30.2750},
    {id:"soroti",name:"Soroti",lat:1.7146,lng:33.6111}
  ];
})();

// Real event posters (organizer artwork collected from public listings, 2026-11-26, updated 2026-12-23). Admin/organizer uploads override these.
window.EVENTLY_POSTERS = new Set(["back-to-9-poetry-show", "basoga-festival-2027", "bubbles-olearys-nye-opening", "cantine-divino-nye", "cheers-to-friendship-eclub", "daisy-ebonies-theatre-la-bonita", "emiboozi-entebbe-nye", "gen-verde-in-concert-kampala", "gyes-slence-igwe-live-lira", "kampala-fintech-summit-2027", "kampala-study-abroad-expo-2027", "malfy-day-club-january-2027", "phaneroo-night-of-prayer-2026", "pizza-and-chill-castor-lounge", "sheraton-new-years-ball", "sheraton-new-years-day", "solea-girls-wellness-experience", "ugk-x-dtk-nye", "watumbe-block-party-peanuts", "radio-4-dance-party-spice-diana", "wahala-wednesday-thrones", "wednesday-irene-ntale-weasel-krug", "useless-mondays-mezo-noir", "tusker-malt-band-night-isabella", "enkuuka-2026-lubiri", "fireworks-and-comedy-mansion-hotel", "hangout-new-years-eve-xperience", "mezo-nye-winnie-nwagi", "before-the-rise-east-red-a-pass", "snap-lounge-mbale-nye", "one-night-in-dubai-izumi", "soul-rnb-fireworks-edition-zone-7", "1420-nye-party", "alla-vita-nye-mediterraneo", "shorts-na-lessu-kabza-de-small", "midnight-in-the-skyz-vinka", "odoo-business-show-kampala-2027", "all-jerseys-reunion-party-jinja", "midnight-symphony-aurous", "el-nivel-end-of-year-laika", "1159-club-baoli-nye", "new-years-eve-at-krug-kapeke", "rugby-chill-nye-vampino", "street-rave-nye-tales-bukoto", "new-year-rave-safari-maze", "fairway-new-years-eve-fiesta", "day-365-new-year-carnival-guvnor", "tudde-kumulamwa-exhibition-entebbe", "taste-of-uganda-brunch-la-cabana", "oldies-night-special-edition-guvnor", "old-school-soiree-vol-39", "boozy-brunch-thrones-january", "a-night-with-king-saha-le-jouri", "shutdown-sunday-elijah-kitaka", "girls-in-the-city-dj-tunez", "shema-awakening-3rd-edition", "all-black-friday-dope-caesar", "navio-play-hard-work-harder-book", "you-own-your-garden-so-water-it", "omega-256-live-in-mbarara-2027", "delirio-wednesday-nandy-sheebah", "comedy-store-awards-2026", "strictly-nyigos-mbarara", "winnie-nwagi-christmas-eve-tales", "blu-cloud-christmas-eve", "christmas-kiromo-le-jouri-jinja", "nomad-xmas-eve-chelsea-sloan", "velvet-and-vinyl-christmas-eve", "christmas-unwrapped-paradise-island", "christmas-eve-dinner-mestil", "christmas-eve-buffet-kabira", "christmas-eve-carols-entebbe-forest-lodge", "strings-and-beats-2nd-edition-ray-g", "piato-christmas-live-jazz", "villa-christmas-day-slick-stuart", "afrigo-band-christmas-guvnor", "brunch-with-santa-four-points", "christmas-lunch-hotel-africana", "fairway-christmas-brunch", "christmas-at-speke-resort", "christmas-day-dinner-mestil", "soroti-brunchill-rnb-edition", "gospel-boxing-day-groove", "tutahe-festival-2026-kabale", "afro-nile-festival-2026", "villa-boxing-day-lydia-jazmine", "abeeka-band-boxing-day-jinja", "boxing-day-bubbly-brunch-speke", "boxing-day-brunch-mestil", "boxing-day-sheraton", "royal-boxing-day-bugolobi", "grdn-daycation-silo-15", "chameleone-tribute-jinja-le-jouri", "detty-december-compozers-1420", "midnight-east-silo-15", "villa-new-year-elijah-kitaka", "50-years-of-greatness-mesach-semakula", "the-countdown-black-panther", "new-years-eve-rooftop-aldea", "nye-grand-bonanza-la-cabana", "champagne-deluxe-nye-le-chateau", "stonehaven-bottomless-brunch-nye", "nye-bbq-countdown-athena", "nye-mongolian-night-kabira", "new-years-bbq-silver-springs", "fireworks-fiesta-nyaika-fort-portal", "new-years-brunch-mestil", "kids-camping-adventure-lake-victoria", "after-10-stars-of-spice-diana", "omulangira-ndawusi-35-years", "unplugged-conversations-irene-ntale", "quonnect-market-day-back-to-school", "countdown-nye-kampala-marriott", "30-years-le-chateau-brunch", "4th-floor-intimate-experience", "african-theme-night-mestil", "afro-netion-wave-edition", "afrolatin-fridays-noors", "alur-cultural-festival-12th-edition", "annual-tourism-gala-2026", "ballers-party-guvnor", "bandali-day-one-street-one-night", "batwa-run-2026", "bien-alusa-continua-album-watch-party", "blankets-and-wine-kampala-december-2026", "blu3-up-close-christmas-together", "boozy-brunch-thrones", "braka-land-east-africa-2026", "buss-a-whine-soundclash-2026", "champion-bwoy-tour-bweyale", "christmas-eve-dinner-sheraton", "comedy-night-dr-hilary-okello", "diaspora-family-fun-day-2026", "el-nivel-rock-night", "excessive-fashion-for-amputees", "fancy-at-7-nyama-edition", "flava-meats-vibez-2026", "flower-show-native-plants-national-theatre", "frencha-nezza-the-journey-concert", "friends-of-mardrat-and-chiko-2026", "future-imaginations-festival", "garden-pop-out-kigali-takeover", "giving-season-market-wend-africa", "grand-christmas-lunch-kabira", "great-maro-concert", "gwokya-bbiri-stage-play", "hot-buttered-soul-rnb", "jack-daniels-off-the-record-karole-kasita", "jaguza-hiphop-xenson", "karakta-africa-2026-rebirth", "kidwyne-made-in-vegas", "king-saha-live-tales-lounge", "konshens-live-in-kampala-2026", "le-botti-ladies-night", "love-fest-2nd-edition", "luseke-nyam-nyam-juliana-code-base", "mad-club-opening-focalistic", "mad-club-opening-joshua-baraka-etania", "maleek-berry-bantu-vibes-kampala-2027", "mariam-ndagire-live-in-concert-2026", "market-by-motiv-3rd-edition", "melanin-soul-rnb-blackroots", "mezo-big-brunch-tropical", "millennials-picnic-2026", "new-years-eve-gala-mestil", "nina-roz-live-in-concert", "old-school-rnb-and-friends", "old-school-rnb-brunch-mezo-noir", "onomo-arts-experience-vol-6", "organised-chaos-november-2026", "pare-pare-rave-2026-uncle-waffles", "rachel-magoola-60-still-shining", "rhythm-and-soul-thursdays-spice-diana", "roast-and-rhyme-10", "rolex-festival-2026", "royal-night-national-theatre", "rugby-uganda-cup-finals-2026", "slick-stuart-roja-live-mbarara", "sonic-soiree-bebe-cool-unplugged", "spinny-and-friends-festival-2026", "supa-star-hours-thrones", "tbr-trap-boiler-room-pop-up-rave-vol-3", "the-pest-motion-aura-lounge", "timeless-xperience-7th-edition", "tugende-mu-kikadde-2026", "unlimited-jose-chameleone-live-2026", "villa-good-vibes-friday", "wine-tasting-journey-through-the-vines-4", "woodshed-thanksgiving-dinner", "world-aids-day-concert-lugogo-2026"]);
