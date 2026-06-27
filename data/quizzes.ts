export type Question = { question:string; options:string[]; answer:string; explanation:string };
export type Quiz = { slug:string; title:string; category:string; difficulty:string; description:string; questions:Question[] };
export const categories = ['NBA','NFL','Movies','Music','Hip-Hop','History','Geography','Science','Animals','Food','Video Games','Disney','Bible','Math','Random Facts','Technology'];
export const quizzes: Quiz[] = [
{slug:'nba-legends',title:'NBA Legends Challenge',category:'NBA',difficulty:'Medium',description:'Test your knowledge of iconic basketball stars and moments.',questions:[
{question:'Which team did Michael Jordan win six championships with?',options:['Lakers','Bulls','Celtics','Knicks'],answer:'Bulls',explanation:'Jordan won all six NBA titles with Chicago.'},
{question:'Who is known as the King in modern NBA basketball?',options:['Stephen Curry','LeBron James','Kevin Durant','Tim Duncan'],answer:'LeBron James',explanation:'LeBron James is widely nicknamed King James.'},
{question:'What shot is worth three points?',options:['Free throw','Dunk','Layup','Shot beyond the arc'],answer:'Shot beyond the arc',explanation:'Shots made from behind the three-point line count for three.'},
{question:'Which player is famous for the skyhook?',options:['Kareem Abdul-Jabbar','Shaquille O’Neal','Kobe Bryant','Allen Iverson'],answer:'Kareem Abdul-Jabbar',explanation:'Kareem made the skyhook one of basketball’s most unstoppable shots.'},
{question:'What city do the Lakers play in?',options:['Miami','Los Angeles','Dallas','Phoenix'],answer:'Los Angeles',explanation:'The Lakers are based in Los Angeles.'}
]},
{slug:'movie-night',title:'Movie Night Trivia',category:'Movies',difficulty:'Easy',description:'A fun mix of popular movie questions.',questions:[
{question:'What kind of animal is Simba?',options:['Tiger','Lion','Bear','Wolf'],answer:'Lion',explanation:'Simba is the lion prince in The Lion King.'},
{question:'Which movie features a magical school called Hogwarts?',options:['Harry Potter','Frozen','Toy Story','Shrek'],answer:'Harry Potter',explanation:'Hogwarts is the wizarding school in the Harry Potter series.'},
{question:'In Toy Story, what is Woody?',options:['Robot','Cowboy doll','Dragon','Race car'],answer:'Cowboy doll',explanation:'Woody is a pull-string cowboy doll.'},
{question:'What movie has the song “Let It Go”?',options:['Moana','Frozen','Coco','Cars'],answer:'Frozen',explanation:'“Let It Go” became famous from Frozen.'},
{question:'Which superhero is known for a spider bite origin?',options:['Batman','Spider-Man','Iron Man','Black Panther'],answer:'Spider-Man',explanation:'Spider-Man gets powers after being bitten by a radioactive spider.'}
]},
{slug:'world-capitals',title:'World Capitals Speed Quiz',category:'Geography',difficulty:'Medium',description:'Can you match countries with their capitals?',questions:[
{question:'What is the capital of France?',options:['Paris','Rome','Madrid','Berlin'],answer:'Paris',explanation:'Paris is the capital of France.'},
{question:'What is the capital of Japan?',options:['Seoul','Tokyo','Beijing','Kyoto'],answer:'Tokyo',explanation:'Tokyo is Japan’s capital.'},
{question:'What is the capital of Egypt?',options:['Cairo','Lagos','Nairobi','Rabat'],answer:'Cairo',explanation:'Cairo is the capital of Egypt.'},
{question:'What is the capital of Canada?',options:['Toronto','Vancouver','Ottawa','Montreal'],answer:'Ottawa',explanation:'Ottawa is Canada’s capital.'},
{question:'What is the capital of Brazil?',options:['Rio de Janeiro','São Paulo','Brasília','Salvador'],answer:'Brasília',explanation:'Brasília is Brazil’s capital.'}
]},
{slug:'science-basics',title:'Science Basics',category:'Science',difficulty:'Easy',description:'Quick science questions for everyone.',questions:[
{question:'What planet is known as the Red Planet?',options:['Mars','Venus','Jupiter','Mercury'],answer:'Mars',explanation:'Mars looks reddish because of iron oxide on its surface.'},
{question:'What gas do humans need to breathe?',options:['Oxygen','Helium','Hydrogen','Carbon dioxide'],answer:'Oxygen',explanation:'Humans need oxygen to survive.'},
{question:'What is H2O commonly called?',options:['Salt','Water','Sugar','Air'],answer:'Water',explanation:'H2O is the chemical formula for water.'},
{question:'How many legs does an insect usually have?',options:['4','6','8','10'],answer:'6',explanation:'Insects have six legs.'},
{question:'What star is closest to Earth?',options:['Sirius','The Sun','Polaris','Vega'],answer:'The Sun',explanation:'The Sun is the closest star to Earth.'}
]},
{slug:'hip-hop-hits',title:'Hip-Hop Hits Trivia',category:'Hip-Hop',difficulty:'Medium',description:'Test your knowledge of artists, lyrics, and culture.',questions:[
{question:'Which city is often linked with the birth of hip-hop?',options:['Atlanta','Bronx, New York','Detroit','Houston'],answer:'Bronx, New York',explanation:'Hip-hop culture developed in the Bronx in New York City.'},
{question:'What does MC stand for in hip-hop?',options:['Music Captain','Master of Ceremonies','Main Chorus','Mix Control'],answer:'Master of Ceremonies',explanation:'MC means Master of Ceremonies.'},
{question:'Which producer is famous for the phrase “Another one”?',options:['DJ Khaled','Metro Boomin','Dr. Dre','Timbaland'],answer:'DJ Khaled',explanation:'DJ Khaled is widely associated with that catchphrase.'},
{question:'What is freestyle rap?',options:['Singing only','Improvised rap','A dance battle','A DJ scratch'],answer:'Improvised rap',explanation:'Freestyle often means rhyming spontaneously.'},
{question:'What tool does a DJ use to blend songs?',options:['Turntables','Paintbrush','Camera','Hammer'],answer:'Turntables',explanation:'DJs commonly use turntables or digital decks.'}
]},
{slug:'kids-random',title:'Kids Random Fun Quiz',category:'Kids',difficulty:'Easy',description:'Bright, simple trivia for younger players.',questions:[
{question:'How many days are in a week?',options:['5','6','7','8'],answer:'7',explanation:'There are seven days in one week.'},
{question:'What color do you get mixing red and blue?',options:['Green','Purple','Orange','Brown'],answer:'Purple',explanation:'Red and blue make purple.'},
{question:'What animal says moo?',options:['Cow','Dog','Duck','Cat'],answer:'Cow',explanation:'Cows are known for saying moo.'},
{question:'How many wheels does a bicycle have?',options:['1','2','3','4'],answer:'2',explanation:'A bicycle has two wheels.'},
{question:'What do bees make?',options:['Milk','Honey','Bread','Cheese'],answer:'Honey',explanation:'Bees make honey.'}
]}
];
export function getQuiz(slug:string){return quizzes.find(q=>q.slug===slug)}
export function byCategory(cat:string){return quizzes.filter(q=>q.category.toLowerCase()===cat.toLowerCase())}
