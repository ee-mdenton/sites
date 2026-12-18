// Artwork numbers stay stable to preserve links and feedback.
const DATA = {
  "groups": [
    {"n":2,"title":"Steam store & library","desc":"Compare the new capsules with the original Steam exports. Open the library hero to check the separate logo, a narrower crop and the central safe area."},
    {"n":3,"title":"Launch announcement","desc":"Try each line on the event cover, wide header, launch announcement and three social formats. Save a favorite for each image."},
    {"n":4,"title":"Social posts","desc":"Each set includes a feed post, a Reel cover and a Story. Compare the space around the title and the legibility of the message."},
    {"n":5,"title":"YouTube end card","desc":"Open the end card and turn on the guides to see where the video and subscribe button will appear."},
    {"n":6,"title":"Teachers Pay Teachers","desc":"Review the classroom resource cover alongside the lesson posts. The lesson title is provisional."},
    {"n":7,"title":"Simcoach website","desc":"Open either banner to switch between the example layout and clean artwork. The final site dimensions are still to come."},
    {"n":8,"title":"Press kit","desc":"Review the illustrated key art, the awards composition, the three wordmarks and the capsule lineup."},
    {"n":1,"title":"Award laurels","desc":"Compare four color treatments. Open a laurel to switch between light and dark backgrounds."},
    {"n":9,"title":"After launch","desc":"These optional stills explore an award quote and two directions for video end cards."}
  ],
  "items": [
    {"n":2,"id":"SteamHeader","num":"01","title":"Header capsule","sub":"Lighthouse at dusk","w":920,"h":430,"revised":true,"hasOriginal":true},
    {"n":2,"id":"SteamSmall","num":"02","title":"Small capsule","sub":"Original and three new options","w":462,"h":174,"hasOriginal":true,"restored":true},
    {"n":2,"id":"SteamMain","num":"03","title":"Main capsule","sub":"Palm islands • daylight","w":1232,"h":706,"revised":true,"hasOriginal":true},
    {"n":2,"id":"SteamVertical","num":"04","title":"Vertical capsule","sub":"Island beach • daylight","w":748,"h":896,"revised":true,"hasOriginal":true},
    {"n":2,"id":"LibraryCapsule","num":"05","title":"Library capsule","sub":"Palm beach • evening","w":600,"h":900,"revised":true,"hasOriginal":true},
    {"n":2,"id":"LibraryHeader","num":"06","title":"Library header","sub":"Island beach • evening","w":920,"h":430,"revised":true},
    {"n":2,"id":"LibraryHero","num":"07","title":"Library hero","sub":"Original Steam artwork • Lighthouse","w":3840,"h":1240,"mock":true,"hasOriginal":true,"restored":true},
    {"n":2,"id":"LibraryLogo","num":"08","title":"Library logo","sub":"Transparent • top center","w":1280,"h":285,"alpha":true},
    {"n":2,"id":"SteamBackground","num":"09","title":"Store page background","sub":"Optional • ambient scene","w":1438,"h":810},
    {"n":3,"id":"EventCover","num":"10","title":"Event cover","sub":"Steam announcement","w":800,"h":450,"primary":"A","revised":true},
    {"n":3,"id":"EventHeader","num":"11","title":"Event header","sub":"Wide Steam event page","w":1920,"h":622,"primary":"A","revised":true},
    {"n":3,"id":"Announcement","num":"12","title":"Launch artwork","sub":"Launch graphic • all four awards","w":1920,"h":1080,"primary":"B","revised":true},
    {"n":4,"id":"LaunchFeed","num":"13","title":"Launch day","sub":"Feed post","w":1080,"h":1350,"primary":"B","family":"Launch","revised":true},
    {"n":4,"id":"LaunchReel","num":"14","title":"Launch day","sub":"Reel cover","w":1080,"h":1920,"primary":"B","family":"Launch","revised":true},
    {"n":4,"id":"LaunchStory","num":"15","title":"Launch day","sub":"Story","w":1080,"h":1920,"primary":"B","family":"Launch","revised":true},
    {"n":4,"id":"AwardsFeed","num":"16","title":"Four awards in 2026","sub":"Feed post","w":1080,"h":1350,"family":"Awards","revised":true},
    {"n":4,"id":"AwardsReel","num":"17","title":"Four awards in 2026","sub":"Reel cover","w":1080,"h":1920,"family":"Awards","revised":true},
    {"n":4,"id":"AwardsStory","num":"18","title":"Four awards in 2026","sub":"Story","w":1080,"h":1920,"family":"Awards","revised":true},
    {"n":4,"id":"LessonFeed","num":"19","title":"Free classroom lesson","sub":"Feed post","w":1080,"h":1350,"family":"Lesson"},
    {"n":4,"id":"LessonReel","num":"20","title":"Free classroom lesson","sub":"Reel cover","w":1080,"h":1920,"family":"Lesson"},
    {"n":4,"id":"LessonStory","num":"21","title":"Free classroom lesson","sub":"Story","w":1080,"h":1920,"family":"Lesson"},
    {"n":4,"id":"WeeklyFeed","num":"22","title":"Weekly template","sub":"Feed post","w":1080,"h":1350,"family":"Weekly","revised":true},
    {"n":4,"id":"WeeklyReel","num":"23","title":"Weekly template","sub":"Reel cover • Coastal Core","w":1080,"h":1920,"family":"Weekly","revised":true},
    {"n":4,"id":"WeeklyStory","num":"24","title":"Weekly template","sub":"Story • balloon raft","w":1080,"h":1920,"family":"Weekly","revised":true},
    {"n":5,"id":"YouTubeEndCard","num":"25","title":"YouTube end card","sub":"Video and subscribe button on the left","w":1920,"h":1080,"revised":true},
    {"n":6,"id":"LessonCover","num":"26","title":"Classroom lesson cover","sub":"Square • working lesson title","w":2400,"h":2400},
    {"n":7,"id":"SimcoachBanner","num":"27","title":"Desktop banner","sub":"Trailer on the right • provisional size","w":2400,"h":900,"mock":true,"revised":true},
    {"n":7,"id":"SimcoachMobile","num":"28","title":"Mobile banner","sub":"Stacked layout • provisional size","w":1080,"h":1350,"mock":true,"revised":true},
    {"n":8,"id":"KeyArt","num":"29","title":"Launch key art","sub":"4K • title over the lagoon","w":3840,"h":2160,"revised":true},
    {"n":8,"id":"KeyArtClean","num":"30","title":"Text-free key art","sub":"4K • centered illustration","w":3840,"h":2160},
    {"n":8,"id":"PressAwards","num":"31","title":"Educator & press art","sub":"4K • four awards at Coastal Core","w":3840,"h":2160,"revised":true},
    {"n":8,"id":"LogoColor","num":"32","title":"Full-color wordmark","sub":"Transparent background","w":1908,"h":424,"alpha":true,"light":false},
    {"n":8,"id":"LogoWhite","num":"33","title":"White wordmark","sub":"Transparent background","w":1908,"h":424,"alpha":true,"light":false},
    {"n":8,"id":"LogoDark","num":"34","title":"Dark wordmark","sub":"Transparent background","w":1908,"h":424,"alpha":true,"light":true},
    {"n":8,"id":"PressCapsules","num":"35","title":"Press capsule row","sub":"Five store and library exports together","w":2594,"h":608,"alpha":true,"revised":true},
    {"n":1,"id":"GameOfTheYearGold","num":"36","title":"Game of the Year","sub":"Gold on dark","w":2000,"h":1000,"alpha":true,"light":false,"tone":"Gold"},
    {"n":1,"id":"GameplayGold","num":"37","title":"Excellence in Gameplay","sub":"Gold on dark","w":2000,"h":1000,"alpha":true,"light":false,"tone":"Gold"},
    {"n":1,"id":"HealthcareGold","num":"38","title":"Best in Healthcare","sub":"Gold on dark","w":2000,"h":1000,"alpha":true,"light":false,"tone":"Gold"},
    {"n":1,"id":"GeneralAudienceGold","num":"39","title":"Best General Audience Game","sub":"Gold on dark","w":2000,"h":1000,"alpha":true,"light":false,"tone":"Gold"},
    {"n":1,"id":"FourAwardsGold","num":"40","title":"4 Awards badge","sub":"Gold on dark","w":2000,"h":1000,"alpha":true,"light":false,"tone":"Gold"},
    {"n":1,"id":"AwardsGridGold","num":"41","title":"Two-by-two grid","sub":"Gold on dark","w":2560,"h":1280,"alpha":true,"light":false,"tone":"Gold"},
    {"n":1,"id":"AwardsRowGold","num":"42","title":"Row of four","sub":"Gold on dark","w":4800,"h":640,"alpha":true,"light":false,"tone":"Gold"},
    {"n":1,"id":"GameOfTheYearWhite","num":"43","title":"Game of the Year","sub":"White on dark","w":2000,"h":1000,"alpha":true,"light":false,"tone":"White"},
    {"n":1,"id":"GameplayWhite","num":"44","title":"Excellence in Gameplay","sub":"White on dark","w":2000,"h":1000,"alpha":true,"light":false,"tone":"White"},
    {"n":1,"id":"HealthcareWhite","num":"45","title":"Best in Healthcare","sub":"White on dark","w":2000,"h":1000,"alpha":true,"light":false,"tone":"White"},
    {"n":1,"id":"GeneralAudienceWhite","num":"46","title":"Best General Audience Game","sub":"White on dark","w":2000,"h":1000,"alpha":true,"light":false,"tone":"White"},
    {"n":1,"id":"FourAwardsWhite","num":"47","title":"4 Awards badge","sub":"White on dark","w":2000,"h":1000,"alpha":true,"light":false,"tone":"White"},
    {"n":1,"id":"AwardsGridWhite","num":"48","title":"Two-by-two grid","sub":"White on dark","w":2560,"h":1280,"alpha":true,"light":false,"tone":"White"},
    {"n":1,"id":"AwardsRowWhite","num":"49","title":"Row of four","sub":"White on dark","w":4800,"h":640,"alpha":true,"light":false,"tone":"White"},
    {"n":1,"id":"GameOfTheYearDark","num":"50","title":"Game of the Year","sub":"Dark on light","w":2000,"h":1000,"alpha":true,"light":true,"tone":"Dark"},
    {"n":1,"id":"GameplayDark","num":"51","title":"Excellence in Gameplay","sub":"Dark on light","w":2000,"h":1000,"alpha":true,"light":true,"tone":"Dark"},
    {"n":1,"id":"HealthcareDark","num":"52","title":"Best in Healthcare","sub":"Dark on light","w":2000,"h":1000,"alpha":true,"light":true,"tone":"Dark"},
    {"n":1,"id":"GeneralAudienceDark","num":"53","title":"Best General Audience Game","sub":"Dark on light","w":2000,"h":1000,"alpha":true,"light":true,"tone":"Dark"},
    {"n":1,"id":"FourAwardsDark","num":"54","title":"4 Awards badge","sub":"Dark on light","w":2000,"h":1000,"alpha":true,"light":true,"tone":"Dark"},
    {"n":1,"id":"AwardsGridDark","num":"55","title":"Two-by-two grid","sub":"Dark on light","w":2560,"h":1280,"alpha":true,"light":true,"tone":"Dark"},
    {"n":1,"id":"AwardsRowDark","num":"56","title":"Row of four","sub":"Dark on light","w":4800,"h":640,"alpha":true,"light":true,"tone":"Dark"},
    {"n":1,"id":"GameOfTheYearYellow","num":"57","title":"Game of the Year","sub":"Flat yellow","w":2000,"h":1000,"alpha":true,"light":false,"tone":"Yellow"},
    {"n":1,"id":"GameplayYellow","num":"58","title":"Excellence in Gameplay","sub":"Flat yellow","w":2000,"h":1000,"alpha":true,"light":false,"tone":"Yellow"},
    {"n":1,"id":"HealthcareYellow","num":"59","title":"Best in Healthcare","sub":"Flat yellow","w":2000,"h":1000,"alpha":true,"light":false,"tone":"Yellow"},
    {"n":1,"id":"GeneralAudienceYellow","num":"60","title":"Best General Audience Game","sub":"Flat yellow","w":2000,"h":1000,"alpha":true,"light":false,"tone":"Yellow"},
    {"n":1,"id":"FourAwardsYellow","num":"61","title":"4 Awards badge","sub":"Flat yellow","w":2000,"h":1000,"alpha":true,"light":false,"tone":"Yellow"},
    {"n":1,"id":"AwardsGridYellow","num":"62","title":"Two-by-two grid","sub":"Flat yellow","w":2560,"h":1280,"alpha":true,"light":false,"tone":"Yellow"},
    {"n":1,"id":"AwardsRowYellow","num":"63","title":"Row of four","sub":"Flat yellow","w":4800,"h":640,"alpha":true,"light":false,"tone":"Yellow"},
    {"n":9,"id":"QuoteFeed","num":"64","title":"Game of the Year quote","sub":"Feed post","w":1080,"h":1350,"revised":true},
    {"n":9,"id":"QuoteVertical","num":"65","title":"Game of the Year quote","sub":"Vertical post","w":1080,"h":1920,"revised":true},
    {"n":9,"id":"AdventureWide","num":"66","title":"Adventure ad still","sub":"Wide • video end frame","w":1920,"h":1080,"revised":true},
    {"n":9,"id":"AdventureVertical","num":"67","title":"Adventure ad still","sub":"Vertical • video end frame","w":1080,"h":1920,"revised":true},
    {"n":9,"id":"PlanningWide","num":"68","title":"Planning ad still","sub":"Wide • video end frame","w":1920,"h":1080,"revised":true},
    {"n":9,"id":"PlanningVertical","num":"69","title":"Planning ad still","sub":"Vertical • video end frame","w":1080,"h":1920,"revised":true}
  ],
  "lines": {"A":"Now out of Early Access","B":"The full adventure is here","C":"Version 1.0 is here","D":"Full release now available"}
};

// Published screenshot replacements. Design 02 has separate options for review.
const updatedShots = new Set(['06', '10', '12', '16', '17', '22', '24', '25', '27', '28', '67', '69']);
const ART_ROOT = 'https://tidekeeper-launch-review.tranquilsorbet6.chatgpt.site/art/';
function imageURL(name) {
  let version = /^(?:02|07L?s?|35s?|mini|mid)$/.test(name) ? 4 : 3;
  if (updatedShots.has(name.slice(0, 2)) && !name.endsWith('O')) version = 5;
  return ART_ROOT + name + '.webp?v=' + version;
}

// Design 02 stays on the original until a reviewer picks another preview.
const capsuleHeights = {462: 174, 184: 69, 120: 45};
const smallCapsules = [
  {
    key: 'original',
    title: 'Island',
    images: {
      462: './capsules/original-462.png?v=9b293800b6',
      184: './capsules/original-184.png?v=2cdafe2dee',
      120: './capsules/original-120.png?v=3e7cb34ec3',
    },
  },
  {
    key: 'A',
    title: 'Lighthouse',
    images: {
      462: './capsules/a-462.png?v=5d260d15ef',
      184: './capsules/a-184.png?v=bdf5b8ca31',
      120: './capsules/a-120.png?v=6e0a12198e',
    },
  },
  {
    key: 'B',
    title: 'Balloon house',
    images: {
      462: './capsules/b-462.png?v=a66086c7e0',
      184: './capsules/b-184.png?v=2de581f0fe',
      120: './capsules/b-120.png?v=2acadd075d',
    },
  },
  {
    key: 'C',
    title: 'Fin & Chumby',
    images: {
      462: './capsules/c-462.png?v=13d29ac52f',
      184: './capsules/c-184.png?v=329108b981',
      120: './capsules/c-120.png?v=fe108757a3',
    },
  },
];

const IM = {};
for (const item of DATA.items) {
  const variants = item.primary ? Object.keys(DATA.lines) : [''];
  if (item.hasOriginal) variants.push('O');
  if (item.mock) variants.push('L');
  for (const suffix of variants) {
    const key = item.num + suffix;
    const full = item.id === 'SteamSmall' ? smallCapsules[0].images[462] : imageURL(key);
    const thumb = item.w > 940 || item.h > 900 ? imageURL(key + 's') : full;
    IM[key] = {thumb, full};
  }
}
