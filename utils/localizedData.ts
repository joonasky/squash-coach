import i18n from '@/i18n';
import { CategoryData, ChallengeCategory } from './scoreStorage';

// English challenge categories
const enChallengeCategories: CategoryData[] = [
  {
    id: 'Volley',
    name: 'Volley Challenges',
    description: 'Practice different volley shots from the mid-court position',
    challenges: [
      {
        id: 'basic-volley',
        name: 'Basic Volley',
        description: 'Fundamental volley technique and control',
        instructions: [
          '1. Stand in the middle of the court',
          '2. Have a partner feed you balls at shoulder height',
          '3. Hit volleys alternating between forehand and backhand',
          '4. Aim for the front wall above the service line',
          '5. Count successful volleys that hit the target area',
          '6. Record your score out of 100 attempts'
        ]
      },
      {
        id: 'drop-volley',
        name: 'Drop Volley',
        description: 'Master the delicate drop volley shot',
        instructions: [
          '1. Position yourself mid-court',
          '2. Practice soft touch volleys',
          '3. Aim to drop the ball just above the tin',
          '4. Focus on racket control and gentle contact',
          '5. Count successful drop volleys',
          '6. Record your score out of 50 attempts'
        ]
      },
      {
        id: 'attacking-volley',
        name: 'Attacking Volley',
        description: 'Work on aggressive volleys to win points',
        instructions: [
          '1. Take position in the front court',
          '2. Hit attacking volleys with pace',
          '3. Aim for winners to the back corners',
          '4. Focus on timing and power',
          '5. Count successful attacking shots',
          '6. Record your score out of 75 attempts'
        ]
      }
    ]
  },
  {
    id: 'Drive',
    name: 'Drive Challenges', 
    description: 'Master straight and cross-court drive shots',
    challenges: [
      {
        id: 'straight-drive',
        name: 'Straight Drive',
        description: 'Master the fundamental straight drive shot',
        instructions: [
          '1. Start from the back corner of the court',
          '2. Drop the ball and hit a drive down the side wall',
          '3. Aim for the ball to hit the front wall and die in the back corner',
          '4. Alternate between forehand and backhand drives',
          '5. Count drives that hit the target area accurately',
          '6. Record your score out of 100 attempts'
        ]
      },
      {
        id: 'attacking-drive',
        name: 'Attacking Drive',
        description: 'Develop power and pace in your drives',
        instructions: [
          '1. Position yourself in mid-court',
          '2. Hit drives with increased pace',
          '3. Target the back wall for tight length',
          '4. Focus on consistent power and placement',
          '5. Count successful attacking drives',
          '6. Record your score out of 80 attempts'
        ]
      },
      {
        id: 'working-drive',
        name: 'Working Drive',
        description: 'Practice consistent, controlled drives',
        instructions: [
          '1. Start from various court positions',
          '2. Hit controlled drives with good length',
          '3. Focus on consistency over power',
          '4. Aim for second bounce near back wall',
          '5. Count successful working drives',
          '6. Record your score out of 100 attempts'
        ]
      }
    ]
  },
  {
    id: 'Cross',
    name: 'Cross-Court Challenges',
    description: 'Develop precision in cross-court shots',
    challenges: [
      {
        id: 'basic-cross',
        name: 'Basic Cross Court',
        description: 'Fundamental cross-court technique',
        instructions: [
          '1. Position yourself in the back corner',
          '2. Hit cross-court shots to the opposite back corner',
          '3. Ball should hit the front wall first, then side wall',
          '4. Aim for the ball to bounce in the opposite back quarter',
          '5. Practice both forehand and backhand cross courts',
          '6. Record your score out of 100 attempts'
        ]
      },
      {
        id: 'attacking-cross',
        name: 'Attacking Cross',
        description: 'Aggressive cross-court for winners',
        instructions: [
          '1. Take the ball early in mid-court',
          '2. Hit aggressive cross-courts with pace',
          '3. Aim for tight angles to the nick',
          '4. Focus on creating winner opportunities',
          '5. Count successful attacking crosses',
          '6. Record your score out of 60 attempts'
        ]
      },
      {
        id: 'defensive-cross',
        name: 'Defensive Cross',
        description: 'High, slow cross-court for time',
        instructions: [
          '1. From a defensive position',
          '2. Hit high, slow cross-courts',
          '3. Focus on buying time to recover',
          '4. Aim for good height and width',
          '5. Count successful defensive crosses',
          '6. Record your score out of 80 attempts'
        ]
      }
    ]
  }
];

// Finnish challenge categories
const fiChallengeCategories: CategoryData[] = [
  {
    id: 'Volley',
    name: 'Lento-haasteet',
    description: 'Harjoittele erilaisia lentolyöntejä keskikentän asemasta',
    challenges: [
      {
        id: 'basic-volley',
        name: 'Peruslento',
        description: 'Lentotekniikan ja kontrollin perusteet',
        instructions: [
          '1. Seiso kentän keskellä',
          '2. Pyydä kumppania syöttämään palloja hartioiden korkeudelle',
          '3. Lyö lentoja vuorotellen kämmen- ja rystylyönneillä',
          '4. Tähtää etuseinään syöttöviivan yläpuolelle',
          '5. Laske onnistuneet lennot, jotka osuvat tavoitealueelle',
          '6. Kirjaa tuloksesi 100 yrityksen jälkeen'
        ]
      },
      {
        id: 'drop-volley',
        name: 'Tippalento',
        description: 'Hallitse herkkä tippalentotekniikka',
        instructions: [
          '1. Asetu keskikentälle',
          '2. Harjoittele pehmeitä lentolyöntejä',
          '3. Tähtää pudottamaan pallo juuri tinan yläpuolelle',
          '4. Keskity mailaotteeseen ja lempeään kontaktiin',
          '5. Laske onnistuneet tippalennot',
          '6. Kirjaa tuloksesi 50 yrityksen jälkeen'
        ]
      },
      {
        id: 'attacking-volley',
        name: 'Hyökkäyslento',
        description: 'Harjoittele aggressiivisia lentolyöntejä pisteiden voittamiseksi',
        instructions: [
          '1. Ota asema etukenttään',
          '2. Lyö hyökkäyslentolyöntejä vauhdilla',
          '3. Tähtää voittolyönteihín takakulmiin',
          '4. Keskity ajoitukseen ja voimaan',
          '5. Laske onnistuneet hyökkäyslyönnit',
          '6. Kirjaa tuloksesi 75 yrityksen jälkeen'
        ]
      }
    ]
  },
  {
    id: 'Drive',
    name: 'Ajotushaasteet',
    description: 'Hallitse suorat ja ristiviistot ajotuslyönnit',
    challenges: [
      {
        id: 'straight-drive',
        name: 'Suora Ajotus',
        description: 'Hallitse suoran ajotuslyönnin perusteet',
        instructions: [
          '1. Aloita kentän takakulmasta',
          '2. Pudota pallo ja lyö ajotus sivuseinää pitkin',
          '3. Tähtää niin, että pallo osuu etuseinään ja kuolee takakulmaan',
          '4. Vuottele kämmen- ja rystyajotuksia',
          '5. Laske ajotukset, jotka osuvat tarkasti tavoitealueelle',
          '6. Kirjaa tuloksesi 100 yrityksen jälkeen'
        ]
      },
      {
        id: 'attacking-drive',
        name: 'Hyökkäysajotus',
        description: 'Kehitä voimaa ja vauhtia ajotuksiisi',
        instructions: [
          '1. Asetu keskikentälle',
          '2. Lyö ajotuksia lisätyllä vauhdilla',
          '3. Tähtää takaseinään tiukaksi pituudeksi',
          '4. Keskity tasaiseen voimaan ja sijoitteluun',
          '5. Laske onnistuneet hyökkäysajotukset',
          '6. Kirjaa tuloksesi 80 yrityksen jälkeen'
        ]
      },
      {
        id: 'working-drive',
        name: 'Työajotus',
        description: 'Harjoittele tasaisia, kontrolloituja ajotuksia',
        instructions: [
          '1. Aloita eri kentän asemista',
          '2. Lyö kontrolloituja ajotuksia hyvällä pituudella',
          '3. Keskity tasaisuuteen voiman sijaan',
          '4. Tähtää toiseen pomppimiseen lähelle takaseinää',
          '5. Laske onnistuneet työajotukset',
          '6. Kirjaa tuloksesi 100 yrityksen jälkeen'
        ]
      }
    ]
  },
  {
    id: 'Cross',
    name: 'Ristiviistohaasteet',
    description: 'Kehitä tarkkuutta ristiviistolyönneissä',
    challenges: [
      {
        id: 'basic-cross',
        name: 'Perusristiviisto',
        description: 'Ristiviistotekniikan perusteet',
        instructions: [
          '1. Asetu takakulmaan',
          '2. Lyö ristiviistoja vastakkaiseen takakulmaan',
          '3. Pallon tulisi osua ensin etuseinään, sitten sivuseinään',
          '4. Tähtää niin, että pallo pomppii vastakkaisessa takaneljänneksessä',
          '5. Harjoittele sekä kämmen- että rystyristiviistoja',
          '6. Kirjaa tuloksesi 100 yrityksen jälkeen'
        ]
      },
      {
        id: 'attacking-cross',
        name: 'Hyökkäysristiviisto',
        description: 'Aggressiivinen ristiviisto voittolyönteihín',
        instructions: [
          '1. Ota pallo aikaisin keskikentässä',
          '2. Lyö aggressiivisia ristiviistoja vauhdilla',
          '3. Tähtää tiukkoihin kulmiin kulman loveukseen',
          '4. Keskity voittomahdollisuuksien luomiseen',
          '5. Laske onnistuneet hyökkäysristiviistot',
          '6. Kirjaa tuloksesi 60 yrityksen jälkeen'
        ]
      },
      {
        id: 'defensive-cross',
        name: 'Puolustusristiviisto',
        description: 'Korkea, hidas ristiviisto ajan voittamiseen',
        instructions: [
          '1. Puolustusasemasta',
          '2. Lyö korkeita, hitaita ristiviistoja',
          '3. Keskity ajan voittamiseen palautumiseksi',
          '4. Tähtää hyvään korkeuteen ja leveyteen',
          '5. Laske onnistuneet puolustusristiviistot',
          '6. Kirjaa tuloksesi 80 yrityksen jälkeen'
        ]
      }
    ]
  }
];

export const getLocalizedChallengeCategories = (): CategoryData[] => {
  const language = i18n.language || 'en';
  return language.startsWith('fi') ? fiChallengeCategories : enChallengeCategories;
};

export const getLocalizedChallengeById = (challengeId: string) => {
  const categories = getLocalizedChallengeCategories();
  for (const category of categories) {
    const challenge = category.challenges.find(c => c.id === challengeId);
    if (challenge) return challenge;
  }
  return null;
};

export const getLocalizedCategoryById = (categoryId: ChallengeCategory) => {
  const categories = getLocalizedChallengeCategories();
  return categories.find(c => c.id === categoryId) || null;
};