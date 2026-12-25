// Movie Trivia, one question per line: question|right answer|wrong|wrong|wrong. Answers are shuffled when shown.
const QUESTIONS = `
Who played Don Vito Corleone in "The Godfather" (1972)?|Marlon Brando|Al Pacino|James Caan|Robert Duvall
In "The Godfather," what does a movie producer find in his bed?|A horse's head|A dead fish|A bag of money|A rattlesnake
Finish this line from "The Godfather": "Leave the gun. Take the..."|Cannoli|Money|Car|Wine
Who directed "The Godfather"?|Francis Ford Coppola|Martin Scorsese|Brian De Palma|Sergio Leone
Who played Michael Corleone in "The Godfather"?|Al Pacino|Robert De Niro|James Caan|John Cazale
In "The Godfather," what does Tom Hagen do for the Corleone family?|He's their lawyer|He's their doctor|He's their driver|He's their cook
Who played the young Vito Corleone in "The Godfather Part II"?|Robert De Niro|Al Pacino|Harvey Keitel|Joe Pesci
Who directed "Goodfellas"?|Martin Scorsese|Francis Ford Coppola|Sidney Lumet|Oliver Stone
Which actor gives the "Funny how?" speech in "Goodfellas"?|Joe Pesci|Robert De Niro|Ray Liotta|Paul Sorvino
Who played Henry Hill in "Goodfellas"?|Ray Liotta|Andy Garcia|Joe Pesci|Alec Baldwin
In "Goodfellas," Henry says he always wanted to be a what?|Gangster|Movie star|Boxer|Cop
What does Paulie slice with a razor blade in prison in "Goodfellas"?|Garlic|Salami|Bread|Cheese
Who played Jack Torrance in "The Shining"?|Jack Nicholson|Dustin Hoffman|Robert De Niro|Gene Hackman
What is the name of the hotel in "The Shining"?|The Overlook Hotel|The Bates Motel|The Plaza Hotel|The Grand Hotel
What word does Danny write on the door in "The Shining"?|REDRUM|HELP|RUN|DEATH
Who wrote the novel "The Shining"?|Stephen King|Ira Levin|William Peter Blatty|Peter Benchley
What does Jack use to break down the bathroom door in "The Shining"?|An axe|A baseball bat|A hammer|A chair
Who directed "The Shining"?|Stanley Kubrick|Alfred Hitchcock|John Carpenter|William Friedkin
Who played Regan, the possessed girl in "The Exorcist"?|Linda Blair|Sissy Spacek|Jodie Foster|Tatum O'Neal
In which city does most of "The Exorcist" take place?|Washington, D.C.|Boston|New York|Chicago
"Tubular Bells" is the famous music from which horror movie?|The Exorcist|The Omen|Halloween|Psycho
Who played the elderly Father Merrin in "The Exorcist"?|Max von Sydow|Gregory Peck|Alec Guinness|Vincent Price
What food was used for the famous vomit scene in "The Exorcist"?|Pea soup|Oatmeal|Guacamole|Lime gelatin
What is the name of the evil child in "The Omen"?|Damien|Danny|Michael|Adrian
Who played the American ambassador in "The Omen" (1976)?|Gregory Peck|Charlton Heston|Burt Lancaster|Kirk Douglas
What birthmark does the boy have in "The Omen"?|666|A pentagram|A black star|A snake
In "Burnt Offerings," what does the family rent for the summer?|An old mansion|A houseboat|A ski lodge|A lighthouse
Which Hollywood legend played Aunt Elizabeth in "Burnt Offerings"?|Bette Davis|Joan Crawford|Katharine Hepburn|Olivia de Havilland
Who starred with Laurence Olivier in "Sleuth" (1972)?|Michael Caine|Sean Connery|Peter O'Toole|Richard Burton
In "Sleuth," Laurence Olivier's character writes what kind of books?|Detective novels|Cookbooks|Romance novels|Children's books
Who played the washed-up playwright in "Deathtrap" (1982)?|Michael Caine|Dustin Hoffman|Alan Alda|Jack Lemmon
Which superhero star appeared with Michael Caine in "Deathtrap"?|Christopher Reeve|Michael Keaton|Adam West|Lou Ferrigno
The 1955 thriller "Diabolique" takes place at a what?|Boarding school|Hospital|Hotel|Theater
What language is spoken in the 1955 thriller "Diabolique"?|French|Italian|German|Spanish
In "Diabolique," where do the two women dump the body?|A swimming pool|A river|A well|A wine cellar
Who played Norman Bates in "Psycho" (1960)?|Anthony Perkins|Cary Grant|Montgomery Clift|Tony Curtis
Where is Marion Crane when she is attacked in "Psycho"?|In the shower|In her car|In bed|In the cellar
What is Norman's hobby in "Psycho"?|Stuffing birds|Playing piano|Collecting coins|Painting
Which actress starred in "The Birds"?|Tippi Hedren|Grace Kelly|Janet Leigh|Kim Novak
What California town is under attack in "The Birds"?|Bodega Bay|Malibu|Monterey|Santa Barbara
Which of these movies did Alfred Hitchcock direct?|North by Northwest|Charade|Double Indemnity|The Third Man
Why is James Stewart stuck at home in "Rear Window"?|He has a broken leg|He's snowed in|He's hiding from the mob|He's under arrest
What is James Stewart's character afraid of in "Vertigo"?|Heights|Water|The dark|Snakes
What chases Cary Grant through a field in "North by Northwest"?|A crop duster plane|A pack of dogs|A train|A helicopter
Who directed "Jaws"?|Steven Spielberg|George Lucas|Ridley Scott|Robert Zemeckis
Finish this line from "Jaws": "You're gonna need a bigger..."|Boat|Net|Hook|Gun
What is the name of the island in "Jaws"?|Amity Island|Skull Island|Shutter Island|Treasure Island
Who played Quint, the shark hunter in "Jaws"?|Robert Shaw|Roy Scheider|Richard Dreyfuss|Lee Marvin
What is Martin Brody's job in "Jaws"?|Police chief|Mayor|Lifeguard|Fisherman
Who composed the music for both "Jaws" and "Star Wars"?|John Williams|Ennio Morricone|Jerry Goldsmith|Henry Mancini
What is the name of Han Solo's ship in "Star Wars"?|Millennium Falcon|Enterprise|Nostromo|Death Star
Who played Han Solo in the original "Star Wars" movies?|Harrison Ford|Mark Hamill|Kurt Russell|Tom Selleck
What kind of creature is Chewbacca in "Star Wars"?|A Wookiee|An Ewok|A Jawa|A Hutt
On what planet does Luke Skywalker grow up in "Star Wars"?|Tatooine|Hoth|Endor|Dagobah
Who played Princess Leia in "Star Wars"?|Carrie Fisher|Sigourney Weaver|Karen Allen|Margot Kidder
Where does Yoda train Luke in "The Empire Strikes Back"?|A swamp|A desert|A volcano|A space station
Who was the voice of Darth Vader?|James Earl Jones|Morgan Freeman|Orson Welles|Christopher Lee
Who played Obi-Wan Kenobi in the original "Star Wars" (1977)?|Alec Guinness|Peter Cushing|Laurence Olivier|John Gielgud
What furry creatures help the heroes in "Return of the Jedi"?|Ewoks|Jawas|Gremlins|Wampas
What is Han Solo frozen in at the end of "The Empire Strikes Back"?|Carbonite|Ice|Amber|Kryptonite
What animal is Indiana Jones afraid of?|Snakes|Spiders|Rats|Bats
What is Indiana Jones trying to find in "Raiders of the Lost Ark"?|The Ark of the Covenant|The Holy Grail|Noah's Ark|A crystal skull
Who played Indiana Jones's father in "The Last Crusade"?|Sean Connery|Michael Caine|Donald Sutherland|Max von Sydow
What is everyone searching for in "Indiana Jones and the Last Crusade"?|The Holy Grail|The Ark of the Covenant|A lost city of gold|The Maltese Falcon
What rolls after Indy at the start of "Raiders of the Lost Ark"?|A giant boulder|A mine cart|A barrel|A steamroller
Who is Indy's young sidekick in "Temple of Doom"?|Short Round|Sallah|Mikey|Data
What does Indiana Jones carry on his belt along with his gun?|A whip|A sword|A slingshot|A boomerang
What does Steve McQueen ride toward the border fence in "The Great Escape"?|A motorcycle|A horse|A bicycle|A jeep
What is Steve McQueen's nickname in "The Great Escape"?|The Cooler King|The Tunnel King|The Scrounger|The Forger
What are the three tunnels named in "The Great Escape"?|Tom, Dick, and Harry|Huey, Dewey, and Louie|Larry, Moe, and Curly|Peter, Paul, and Mary
What do the prisoners whistle in "The Bridge on the River Kwai"?|Colonel Bogey March|Yankee Doodle|Dixie|When Johnny Comes Marching Home
Who played Colonel Nicholson in "The Bridge on the River Kwai"?|Alec Guinness|William Holden|David Niven|John Mills
What does Ralphie want for Christmas in "A Christmas Story"?|A BB gun|A bicycle|A train set|A sled
In "A Christmas Story," everyone warns Ralphie that he'll do what?|Shoot his eye out|Break his arm|Get coal|Catch a cold
What does Flick get his tongue stuck to in "A Christmas Story"?|A flagpole|A mailbox|A sled|An icicle
What "major award" does the dad win in "A Christmas Story"?|A leg lamp|A bowling trophy|A new car|A turkey
What animal costume does Ralphie's aunt send him in "A Christmas Story"?|A pink bunny|A brown bear|A yellow duck|A reindeer
What is the name of the masked killer in "Halloween"?|Michael Myers|Jason Voorhees|Freddy Krueger|Norman Bates
Who starred as babysitter Laurie Strode in "Halloween" (1978)?|Jamie Lee Curtis|Sissy Spacek|Linda Blair|Shelley Duvall
Jamie Lee Curtis's mother, Janet Leigh, starred in which horror classic?|Psycho|The Birds|Rosemary's Baby|The Haunting
Where does the first "Friday the 13th" take place?|A summer camp|A high school|A farmhouse|A hospital
Where does Freddy Krueger attack in "A Nightmare on Elm Street"?|In people's dreams|In mirrors|In the sewers|On the phone
What is dumped on Carrie at the prom in "Carrie" (1976)?|Pig's blood|Red paint|Fruit punch|Ice water
Who played the title role in "Carrie" (1976)?|Sissy Spacek|Linda Blair|Mia Farrow|Karen Black
Who played Ripley in "Alien" (1979)?|Sigourney Weaver|Linda Hamilton|Carrie Fisher|Karen Allen
Which movie used the line "In space no one can hear you scream"?|Alien|Star Wars|2001: A Space Odyssey|The Black Hole
In "Poltergeist," the ghosts first speak to Carol Anne through what?|The television|The telephone|A mirror|A doll
Who starred in "Rosemary's Baby"?|Mia Farrow|Faye Dunaway|Ellen Burstyn|Jane Fonda
In which state is the haunted house in "The Amityville Horror"?|New York|Maine|Massachusetts|Pennsylvania
Where does "The Thing" (1982) take place?|Antarctica|Alaska|Siberia|The moon
Who is the masked killer in "The Texas Chain Saw Massacre"?|Leatherface|Pinhead|Ghostface|Candyman
In "Invasion of the Body Snatchers," the copies of people grow in what?|Pods|Eggs|Coffins|Test tubes
In "Gremlins," when must you never feed a mogwai?|After midnight|Before dawn|On a full moon|On Christmas
What is the name of the cute, furry pet in "Gremlins"?|Gizmo|Stripe|Slimer|Benji
What giant figure attacks New York in "Ghostbusters"?|Marshmallow Man|Pillsbury Doughboy|Michelin Man|King Kong
Who played Dr. Peter Venkman in "Ghostbusters"?|Bill Murray|Dan Aykroyd|Harold Ramis|Chevy Chase
What kind of car is the time machine in "Back to the Future"?|DeLorean|Corvette|Ferrari|Trans Am
How fast must the car go to time travel in "Back to the Future"?|88 miles per hour|55 miles per hour|100 miles per hour|120 miles per hour
Who played Marty McFly in "Back to the Future"?|Michael J. Fox|Matthew Broderick|Tom Cruise|Ralph Macchio
What candy does Elliott use to lure E.T.?|Reese's Pieces|M&M's|Skittles|Milk Duds
What does Roy sculpt a mountain out of at dinner in "Close Encounters"?|Mashed potatoes|Meatloaf|Rice|Ice cream
In what city does "Rocky" take place?|Philadelphia|New York|Chicago|Detroit
Who does Rocky fight for the title in the first "Rocky"?|Apollo Creed|Clubber Lang|Ivan Drago|Jake LaMotta
Who played Clubber Lang in "Rocky III"?|Mr. T|Carl Weathers|Hulk Hogan|Dolph Lundgren
What country is Ivan Drago from in "Rocky IV"?|The Soviet Union|East Germany|Poland|Sweden
What does Rocky punch while training in the meat locker?|Sides of beef|Blocks of ice|Bags of flour|Frozen turkeys
Who says "You talkin' to me?" in "Taxi Driver"?|Robert De Niro|Al Pacino|Harvey Keitel|Dustin Hoffman
What sport is "Raging Bull" about?|Boxing|Bullfighting|Football|Wrestling
Who says "Say hello to my little friend!" in "Scarface" (1983)?|Al Pacino|Robert De Niro|Andy Garcia|Joe Pesci
What does Al Pacino's character rob in "Dog Day Afternoon"?|A bank|A train|A casino|A jewelry store
What is the name of the nurse in "One Flew Over the Cuckoo's Nest"?|Nurse Ratched|Nurse Wilkes|Nurse Houlihan|Nurse Diesel
Who starred as McMurphy in "One Flew Over the Cuckoo's Nest"?|Jack Nicholson|Dustin Hoffman|Warren Beatty|Paul Newman
What is Jack Nicholson's job in "Chinatown"?|Private detective|Newspaper reporter|Lawyer|Chef
Who played Dirty Harry?|Clint Eastwood|Charles Bronson|Burt Reynolds|Steve McQueen
Finish Dirty Harry's question: "Do I feel...?"|Lucky|Scared|Fast|Tired
Who was "the Good" in "The Good, the Bad and the Ugly"?|Clint Eastwood|Lee Van Cleef|Eli Wallach|John Wayne
Who played the Sundance Kid?|Robert Redford|Paul Newman|Steve McQueen|Warren Beatty
What do Paul Newman and Robert Redford play in "The Sting"?|Con men|Cowboys|Reporters|Astronauts
In the famous chase in "The French Connection," what is the car chasing?|An elevated train|A helicopter|A speedboat|A fire truck
Who won an Oscar as Popeye Doyle in "The French Connection"?|Gene Hackman|Roy Scheider|Walter Matthau|George C. Scott
What kind of car does Steve McQueen drive in "Bullitt"?|Ford Mustang|Chevy Camaro|Porsche 911|Pontiac GTO
What instrument does the boy on the porch play in "Deliverance"?|Banjo|Fiddle|Harmonica|Accordion
How are the four friends traveling in "Deliverance"?|By canoe|By motorcycle|By train|On horseback
In "Apocalypse Now," Kilgore loves the smell of what in the morning?|Napalm|Coffee|Gunpowder|Victory
What deadly game is played in "The Deer Hunter"?|Russian roulette|Chicken|Poker|Darts
During which war does "Platoon" take place?|Vietnam War|World War II|Korean War|World War I
Who played Bluto in "Animal House"?|John Belushi|Bill Murray|Dan Aykroyd|John Candy
What kind of party do they throw in "Animal House"?|A toga party|A luau|A masquerade ball|A pajama party
Who says "We're on a mission from God"?|The Blues Brothers|The Ghostbusters|The Three Amigos|Father Merrin
What animal is Bill Murray trying to get rid of in "Caddyshack"?|A gopher|A raccoon|A skunk|A squirrel
In "Airplane!," who says "And don't call me Shirley"?|Leslie Nielsen|Lloyd Bridges|Robert Stack|Peter Graves
Who directed "Blazing Saddles" and "Young Frankenstein"?|Mel Brooks|Woody Allen|Carl Reiner|John Landis
Who played Dr. Frankenstein in "Young Frankenstein"?|Gene Wilder|Marty Feldman|Peter Boyle|Peter Sellers
What makes the horse sounds in "Monty Python and the Holy Grail"?|Coconuts|Spoons|Wooden shoes|Drums
Where is the Griswold family headed in "National Lampoon's Vacation"?|Walley World|Disneyland|Las Vegas|Yellowstone
Who played Clark Griswold in "Christmas Vacation"?|Chevy Chase|Steve Martin|Bill Murray|Randy Quaid
What building is taken over in "Die Hard"?|Nakatomi Plaza|The Glass Tower|Trump Tower|The Chrysler Building
Who played the villain Hans Gruber in "Die Hard"?|Alan Rickman|Jeremy Irons|Gary Oldman|Christopher Walken
What is John McClane missing for most of "Die Hard"?|His shoes|His badge|His glasses|His watch
What is Tom Cruise's call sign in "Top Gun"?|Maverick|Iceman|Goose|Viper
Who says "I'll be back" in "The Terminator"?|Arnold Schwarzenegger|Sylvester Stallone|Bruce Willis|Chuck Norris
Who played Sandy in "Grease"?|Olivia Newton-John|Stockard Channing|Farrah Fawcett|Goldie Hawn
Which group sang the hits in "Saturday Night Fever"?|The Bee Gees|ABBA|The Eagles|Fleetwood Mac
Why are the students at school on a Saturday in "The Breakfast Club"?|Detention|Play rehearsal|A final exam|Football practice
What kind of car do the friends borrow in "Ferris Bueller's Day Off"?|Ferrari|DeLorean|Porsche|Cadillac
What chore teaches Daniel to block in "The Karate Kid"?|Waxing cars|Washing dishes|Mowing the lawn|Raking leaves
What does Vizzini keep saying in "The Princess Bride"?|"Inconceivable!"|"Impossible!"|"As you wish!"|"Unbelievable!"
Who played the Bandit in "Smokey and the Bandit"?|Burt Reynolds|Clint Eastwood|Kris Kristofferson|Jerry Reed
What are they hauling in "Smokey and the Bandit"?|Beer|Gold|Oranges|Fireworks
What happens to the ship in "The Poseidon Adventure"?|It flips upside down|It hits an iceberg|It's taken by pirates|It catches fire
What is on fire in "The Towering Inferno"?|A skyscraper|A forest|An oil rig|A lighthouse
What does Charlton Heston find on the beach in "Planet of the Apes"?|The Statue of Liberty|His spaceship|The White House|The Golden Gate Bridge
What is the name of the computer in "2001: A Space Odyssey"?|HAL 9000|R2-D2|Skynet|Robby
Who says "Here's looking at you, kid" in "Casablanca"?|Humphrey Bogart|Clark Gable|Cary Grant|James Cagney
In "12 Angry Men," who are the twelve men?|A jury|A baseball team|Soldiers|Bank robbers
Who played Hannibal Lecter in "The Silence of the Lambs"?|Anthony Hopkins|Ben Kingsley|Alan Rickman|Jeremy Irons
What covers the hole in Andy's cell wall in "The Shawshank Redemption"?|A poster|A bookshelf|A calendar|A blanket
What does Forrest Gump say life is like?|A box of chocolates|A long road|A game of ping-pong|A bus ride
Who starred in "My Cousin Vinny"?|Joe Pesci|Danny DeVito|Al Pacino|John Travolta
Who played Al Capone in "The Untouchables" (1987)?|Robert De Niro|Al Pacino|Sean Connery|Joe Pesci
Who played the "number one fan" in "Misery"?|Kathy Bates|Glenn Close|Sissy Spacek|Jessica Lange
What pet ends up in a pot in "Fatal Attraction"?|A rabbit|A cat|A parrot|A goldfish
Who played Superman in the 1978 movie?|Christopher Reeve|George Reeves|Michael Keaton|Tom Selleck
Who played Lex Luthor in "Superman" (1978)?|Gene Hackman|Jack Nicholson|Telly Savalas|Donald Pleasence
Who played James Bond in "Goldfinger"?|Sean Connery|Roger Moore|George Lazenby|Timothy Dalton
What does Oddjob throw as a weapon in "Goldfinger"?|His hat|A knife|A gold bar|A playing card
The James Bond villain called Jaws is known for what?|Metal teeth|A hook hand|A glass eye|A pet shark
Which James Bond movie was Roger Moore's first?|Live and Let Die|Moonraker|Dr. No|Thunderball
In "Wait Until Dark," what is different about Audrey Hepburn's character?|She is blind|She is a spy|She is a ghost|She is a twin
Who starred with Bette Davis in "What Ever Happened to Baby Jane?"|Joan Crawford|Barbara Stanwyck|Lauren Bacall|Ava Gardner
Which detective solves the case in "Murder on the Orient Express"?|Hercule Poirot|Sherlock Holmes|Philip Marlowe|Sam Spade
Where do people hide from zombies in "Night of the Living Dead"?|A farmhouse|A shopping mall|A church|A school
Who turned into an insect in "The Fly" (1986)?|Jeff Goldblum|Kurt Russell|Bill Pullman|Dennis Quaid
What country does Tony Montana come from in "Scarface" (1983)?|Cuba|Colombia|Mexico|Panama
In which city does Tony Montana build his empire in "Scarface" (1983)?|Miami|Los Angeles|New York|Las Vegas
What message does Tony Montana see on a blimp in "Scarface"?|The World Is Yours|Welcome to Miami|Crime Doesn't Pay|Live and Let Live
What kind of race is the famous scene in "Ben-Hur"?|A chariot race|A foot race|A boat race|A camel race
Which Bible figure did Charlton Heston play in "The Ten Commandments"?|Moses|Noah|Abraham|King David
What does Charlton Heston part in "The Ten Commandments"?|The Red Sea|The Nile River|The Dead Sea|The clouds
Finish Charlton Heston's famous line: "Soylent Green is..."|People|Poison|Plastic|Everywhere
Finish this "Planet of the Apes" line: "Take your stinking paws off me, you..."|Damned dirty ape|Filthy animal|Big gorilla|Rotten monkey
What is Al Pacino's job in "Serpico"?|Police officer|Lawyer|Firefighter|Reporter
What is different about Al Pacino's character in "Scent of a Woman"?|He is blind|He is deaf|He can't walk|He lost his memory
What dance does Al Pacino do in a restaurant in "Scent of a Woman"?|The tango|The waltz|The twist|The cha-cha
What do Al Pacino and Robert De Niro sit down and share in "Heat"?|Coffee|A pizza|A bottle of wine|A cigar
What does Al Pacino shout to get the crowd going in "Dog Day Afternoon"?|"Attica!"|"Freedom!"|"Justice!"|"Hoo-ah!"
In which movie does Al Pacino say "Just when I thought I was out, they pull me back in"?|The Godfather Part III|Scarface|Heat|Serpico
Which brothers directed "No Country for Old Men"?|The Coen brothers|The Farrelly brothers|The Russo brothers|The Warner brothers
What does the killer flip to decide people's fate in "No Country for Old Men"?|A coin|A playing card|A knife|A poker chip
What does Llewelyn find in the desert in "No Country for Old Men"?|A case full of money|A buried treasure|A lost child|A crashed plane
In which state does most of "No Country for Old Men" take place?|Texas|Arizona|Nevada|Oklahoma
What is Marge's job in "Fargo"?|Police chief|Car dealer|Nurse|Waitress
What machine is used to get rid of a body in "Fargo"?|A wood chipper|A snow blower|A car crusher|A cement mixer
What does the Dude want replaced in "The Big Lebowski"?|His rug|His car|His couch|His television
What sport do the friends play in "The Big Lebowski"?|Bowling|Golf|Softball|Pool
What is the Dude's favorite drink in "The Big Lebowski"?|White Russian|Martini|Margarita|Root beer
What do Nicolas Cage and Holly Hunter steal in "Raising Arizona"?|A baby|A race car|A diamond|A horse
What are the three heroes running from in "O Brother, Where Art Thou?"|A prison chain gang|The Army|A circus|A tornado
What does Rooster Cogburn wear in "True Grit"?|An eye patch|A gold tooth|A wooden leg|A red bandana
`.trim().split('\n').map(line => { const [question, answer, ...wrong] = line.split('|'); return { question, answer, wrong }; });
