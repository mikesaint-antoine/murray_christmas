// Crossword words and clues, one per line as WORD|clue. Add your own: letters only, 3 to 11 long.
const CLUES = `
ACE|Highest card in many games
ACORN|Oak tree's nut
ACTOR|Person on a stage
ADOBE|Sun-dried brick
AGENDA|List for a meeting
AIRPORT|Where to catch a flight
ALARM|Morning wake-up sound
ALASKA|Largest U.S. state
ALBUM|Book of family photos
ALMOND|Nut used to make marzipan
AMBER|Fossilized tree resin
ANCHOR|It keeps a ship in place
ANGEL|Tree topper with wings
ANKLE|Joint above the foot
ANT|Tiny picnic pest
APPLE|Fruit in Snow White's story
APRIL|Month known for showers
APRON|Cook's cover-up
ARENA|Place for a big concert
ARIZONA|Grand Canyon's state
ARROW|It's shot from a bow
ATLAS|Book of maps
ATTIC|Room under the roof
AUNT|Cousin's mom
AUTUMN|Season of falling leaves
AVOCADO|Main ingredient in guacamole
BACON|Crispy breakfast strips
BADGE|Sheriff's star
BAGEL|Round roll with a hole
BAKER|Person who makes bread
BALLET|Dance performed on tiptoe
BANANA|Fruit you peel
BANJO|Bluegrass instrument
BARN|Home for cows and hay
BASIL|Herb in pesto
BASKET|Place to put Easter eggs
BEACH|Sandy vacation spot
BEAR|Honey-loving animal
BEE|Buzzing honey maker
BELL|It jingles on a sleigh
BICYCLE|Two-wheeled ride
BINGO|Winning shout in a numbers game
BIRD|Feathered flier
BISCUIT|It's good with gravy
BLANKET|Cozy cover on a cold night
BLIZZARD|Severe snowstorm
BLUE|Color of a clear sky
BOOK|Library loan
BOOTS|Footwear for the snow
BOW|Finishing touch on a present
BREAD|Sandwich need
BRIDGE|Way across a river
BROOM|Tool for sweeping
BUBBLE|Soapy sphere
BUTTER|Toast topper
BUTTON|Shirt fastener
CABIN|Log house in the woods
CACTUS|Prickly desert plant
CAKE|Birthday dessert
CALENDAR|It has twelve pages
CAMEL|Animal with a hump
CAMERA|It takes pictures
CANDLE|Wax light
CANDY|Halloween haul
CANOE|Boat you paddle
CARAMEL|Chewy golden candy
CARD|Holiday mail
CAROL|Song sung door to door
CARROT|Snowman's nose
CASTLE|Home for a king and queen
CAT|Animal that purrs
CELERY|Crunchy stalk
CHAIR|Seat with a back
CHALK|Sidewalk artist's tool
CHEESE|Word said for a photo
CHERRY|Sundae topper
CHESS|Game with knights and bishops
CHICKEN|Bird that asks "Why cross the road?"
CHIMNEY|Santa's way in
CHOCOLATE|Sweet made from cacao
CINNAMON|Spice in a sticky roll
CIRCUS|Show with clowns and acrobats
CLOCK|It has two hands but can't clap
CLOUD|Fluffy thing in the sky
CLOVER|Lucky find with four leaves
COAL|Naughty child's stocking stuffer
COAT|Winter wear
COCOA|Hot drink with marshmallows
COFFEE|Morning pick-me-up
COIN|Penny or dime
COMET|Reindeer named for a space object
COOKIE|Treat left out for Santa
CORN|Food on a cob
COTTON|Soft fabric for T-shirts
COUCH|Living room seat
COW|Animal that says moo
CRAB|Sideways walker on the beach
CRAYON|Coloring stick
CRIB|Baby's bed
CROWN|Royal headwear
CUPID|Reindeer named for a god of love
DAISY|Flower for "loves me, loves me not"
DANCE|Move to the music
DANCER|Reindeer after Dasher
DECEMBER|Last month of the year
DEER|Bambi, for one
DESERT|Dry, sandy place
DESK|Place to do homework
DIAMOND|Baseball field, or a sparkly stone
DICE|Cubes in many board games
DINNER|Evening meal
DOG|Animal said to be our best friend
DOLPHIN|Clever sea mammal
DONKEY|Eeyore, for one
DOOR|Place to hang a wreath
DOUGH|Bread before baking
DRAGON|Fire-breathing beast
DREAM|It happens while you sleep
DRUM|Instrument for the little boy in a carol
DUCK|Bird that quacks
EAGLE|National bird of the U.S.
EAR|You hear with it
EARTH|Third planet from the sun
EASEL|Painter's stand
ECHO|Sound that comes back
EGG|Breakfast item with a yolk
EGGNOG|Creamy Christmas drink
EGYPT|Land of the pyramids
EIGHT|Number of legs on a spider
ELBOW|Bend in the arm
ELEPHANT|Animal that never forgets
ELEVATOR|Ride between floors
ELF|One of Santa's helpers
ELM|Shade tree
EMAIL|Letter without a stamp
ENGINE|Part under a car's hood
ENVELOPE|Letter holder
ERASER|Pencil's pink end
EVE|Day before a holiday
EYE|The Mona Lisa has two, but no brows
FAIRY|Tooth collector
FAMILY|Relatives
FARM|Old MacDonald had one
FEATHER|Bit of a bird
FENCE|Tom Sawyer's painting job
FERRY|Boat that carries cars
FIDDLE|Violin at a hoedown
FIRE|Warm thing in a hearth
FLAG|It flies on a pole
FLAMINGO|Pink bird that stands on one leg
FLORIDA|The Sunshine State
FLOUR|Baker's white powder
FLOWER|Rose or tulip
FLUTE|Woodwind held sideways
FOG|Weather that made Rudolph useful
FOREST|Place full of trees
FORK|Utensil with prongs
FOX|Sly animal
FRANCE|Home of the Eiffel Tower
FRIDAY|Last day of the school week
FRIEND|Pal
FROG|Animal that says ribbit
FROSTY|Snowman with a corncob pipe
FUDGE|Rich chocolate square
GARDEN|Place to grow tomatoes
GARLAND|String of tree decorations
GARLIC|Vampire repellent
GATE|Opening in a fence
GHOST|One of three that visit Scrooge
GIFT|Something under the tree
GINGER|Spice in a bread house
GIRAFFE|Animal with the longest neck
GLOBE|Round map
GLOVE|Hand warmer
GLUE|Sticky stuff
GOAT|Bearded farm animal
GOLD|One gift of the three wise men
GOLF|Sport with eighteen holes
GOOSE|Mother of nursery rhymes
GRAPE|Fruit on a vine
GRAVY|Topping for mashed potatoes
GREEN|Color of holly leaves
GRINCH|Green Christmas thief
GUITAR|Instrument with six strings
HALO|Angel's ring
HAM|Holiday dinner meat
HAMMER|It hits the nail on the head
HARP|Instrument angels play
HAT|What brought Frosty to life
HAWAII|State made of islands
HEART|Valentine shape
HEDGEHOG|Small spiny animal
HELMET|Bike rider's protection
HEN|One of three French birds in a carol
HERO|One who saves the day
HOLIDAY|Special day off
HOLLY|Plant with red berries
HOME|Where the heart is
HONEY|Sweet stuff from a hive
HORSE|Animal you can ride
HOTEL|Place to stay on a trip
HOUSE|It stirred not, the night before Christmas
ICE|Frozen water
ICICLE|Frozen spike hanging from a roof
IGLOO|House built from snow
INK|Pen filler
IRELAND|The Emerald Isle
IRON|Tool for wrinkled shirts
ISLAND|Land with water all around
ITALY|Boot-shaped country
IVY|Climbing plant paired with holly
JACKET|Light coat
JAM|Peanut butter's partner
JELLYFISH|Stinging sea creature
JIGSAW|Puzzle with many pieces
JOKE|It has a punch line
JUDGE|Person with a gavel
JUICE|Orange drink at breakfast
JULY|Month with fireworks
JUNGLE|Tarzan's home
KANGAROO|Hopping animal with a pouch
KANSAS|Dorothy's home state
KAYAK|Boat spelled the same backward
KETCHUP|Topping for fries
KETTLE|Tea maker's pot
KEY|Lock opener
KITCHEN|Room with a stove
KITE|Toy for a windy day
KITTEN|Baby cat
KNEE|Joint in the middle of the leg
KNIFE|Butter spreader
KOALA|Eucalyptus-eating animal
LADDER|It has rungs
LADYBUG|Red insect with black spots
LAKE|Superior or Erie
LAMP|Light on a nightstand
LAVENDER|Purple plant with a calming scent
LEAF|Thing raked in the fall
LEMON|Sour yellow fruit
LEMONADE|Stand-up summer drink
LETTER|Mail for Santa
LIBRARY|Quiet place full of books
LIGHTS|They twinkle on the tree
LILY|Flower on a pad
LION|King of the jungle
LIST|Santa checks it twice
LIZARD|Gecko, for one
LOBSTER|Maine seafood
LOG|Yule item
MAGIC|Rabbit-in-a-hat act
MAGNET|It sticks to the fridge
MAILBOX|Place for letters
MAPLE|Syrup tree
MARCH|Month that comes in like a lion
MEDAL|Olympic prize
MELON|Honeydew, for one
MERRY|Word before Christmas
MILK|Drink that goes with cookies
MIRROR|It shows your reflection
MITTEN|Glove without fingers
MOON|It lights up the night sky
MOOSE|Large antlered animal
MOUNTAIN|Everest, for one
MOUSE|It wasn't stirring, in a poem
MOVIE|Theater showing
MUFFIN|Blueberry breakfast treat
MUG|Cocoa cup
MUSEUM|Building full of art
MUSIC|Notes on a page
MUSTARD|Yellow hot dog topping
NAP|Short sleep
NECKLACE|Jewelry with a pendant
NEEDLE|Hard thing to find in a haystack
NEST|Home in a tree
NICE|Opposite of naughty
NICKEL|Five-cent coin
NIGHT|Silent time in a carol
NOODLE|Soup strand
NORTH|Direction of Santa's pole
NOSE|Rudolph's bright feature
NOVEL|Long book of fiction
NURSE|Hospital helper
NUTCRACKER|Christmas ballet, with "The"
OAK|Tree that grows from an acorn
OATMEAL|Hot breakfast cereal
OCEAN|Atlantic or Pacific
OCTOPUS|Sea creature with eight arms
OLIVE|Martini garnish
ONION|Vegetable that makes you cry
ORANGE|Fruit and a color
ORCHARD|Place to pick apples
ORNAMENT|Tree decoration
OTTER|Playful river animal
OVEN|Cookie baker's need
OWL|Bird that hoots
PAINT|Artist's supply
PAJAMAS|Clothes for Christmas morning
PANCAKE|Flat breakfast food
PANDA|Black and white bamboo eater
PAPER|It wraps presents
PARADE|March down Main Street
PARIS|The City of Light
PARROT|Bird that can talk
PEACH|Fuzzy fruit
PEANUT|Nut that isn't really a nut
PEAR|Fruit from a partridge's tree
PEARL|Oyster's treasure
PEN|Writer's tool
PENCIL|It needs sharpening
PENGUIN|Bird in a tuxedo
PEPPER|Salt's partner
PIANO|Instrument with 88 keys
PICKLE|Cucumber in brine
PICNIC|Meal on a blanket
PIE|Thanksgiving dessert
PILLOW|Soft spot for your head
PILOT|Person who flies a plane
PINE|Christmas tree type
PIRATE|Treasure-hunting sailor
PIZZA|Pie with pepperoni
PLANET|Mars or Venus
POCKET|Place for loose change
POET|Writer of rhymes
POLAR|Kind of bear or express
POPCORN|Movie theater snack
PORCH|Spot for a swing
POTATO|Vegetable that can be mashed
PRANCER|Reindeer who struts
PRESENT|Gift, or right now
PRETZEL|Salty twisted snack
PUDDLE|Rainy-day splash spot
PUMPKIN|Jack-o'-lantern, before carving
PUPPY|Young dog
PURPLE|Red and blue, mixed
PUZZLE|What you're solving
QUEEN|Most powerful chess piece
QUILT|Patchwork bedcover
QUIZ|Short test
RABBIT|Long-eared hopper
RADIO|Place to hear songs in the car
RAIN|Reason for an umbrella
RAINBOW|Colorful arc in the sky
RECIPE|Cook's instructions
RED|Color of Santa's suit
REINDEER|Sleigh puller
RIBBON|Bow material
RICE|Grain served with stir-fry
RING|One of five golden gifts
RIVER|The Mississippi, for one
ROBIN|Red-breasted bird
ROBOT|Mechanical helper
ROCKET|Way to reach outer space
ROME|City with the Colosseum
ROOF|Landing spot for a sleigh
ROSE|Flower with thorns
RUDOLPH|The most famous reindeer of all
RUG|Floor cover
SADDLE|Horse rider's seat
SAILBOAT|Wind-powered vessel
SALAD|Bowl of greens
SALT|Shaker filler
SANDWICH|Lunch between slices
SANTA|Man with a bag of toys
SATURN|Planet with rings
SCARF|Neck warmer
SCHOOL|Place with teachers
SCISSORS|They beat paper
SCOOTER|Two-wheeler you push with a foot
SCROOGE|He said "Bah! Humbug!"
SEASHELL|Beach souvenir
SHARK|Fish with a famous fin
SHEEP|Animal to count at bedtime
SHIP|Large ocean vessel
SHOVEL|Snow remover
SILVER|Second-place color
SKATE|Glide on ice
SKI|Go down a snowy slope
SLED|Ride down a snowy hill
SLEIGH|Santa's ride
SLIPPERS|Cozy indoor shoes
SNAIL|Slow animal with a shell
SNOW|White Christmas need
SNOWFLAKE|No two are alike, they say
SNOWMAN|One made of three big balls
SOAP|Bar in the bathroom
SOCK|It gets lost in the dryer
SOUP|Food in a bowl with crackers
SPAGHETTI|Pasta with meatballs
SPARKLE|Glitter
SPIDER|Web maker
SPOON|Soup utensil
SPRING|Season when flowers bloom
SQUIRREL|Bushy-tailed nut gatherer
STAMP|Envelope need
STAR|Topper for a tree
STOCKING|It's hung by the chimney with care
STORY|Bedtime request
STRAWBERRY|Red fruit with seeds outside
SUGAR|Sweet stuff in a bowl
SUITCASE|Traveler's bag
SUMMER|Warmest season
SUN|Star at the center of it all
SUNFLOWER|Tall yellow bloom
SWAN|One of seven a-swimming
SWEATER|Knitted winter top
TABLE|Where dinner is served
TAXI|Yellow city car
TEA|Drink from a pot
TEACHER|Person at the front of the class
TEAPOT|Short and stout pourer
TEDDY|Kind of bear for a child
TENNIS|Sport with a net and rackets
TENT|Camper's shelter
TEXAS|The Lone Star State
TIGER|Striped big cat
TINSEL|Shiny strands on a tree
TOAST|Browned bread
TOMATO|Red fruit in a BLT
TOOTH|Dentist's concern
TOY|Product of Santa's workshop
TRAIN|It may circle the Christmas tree
TREE|Christmas centerpiece
TRUMPET|Brass instrument
TULIP|Dutch spring flower
TURKEY|Thanksgiving bird
TURTLE|Slow reptile, or a kind of dove
TWELVE|Number of days of Christmas
UMBRELLA|Rainy-day need
UNCLE|Dad's brother
UNICORN|Horse with a horn
VANILLA|Plain ice cream flavor
VASE|Flower holder
VIOLET|Purple flower
VIOLIN|Smallest orchestra string
VIXEN|Reindeer that's also a female fox
VOLCANO|Mountain that erupts
WAFFLE|Breakfast food with squares
WAGON|Little red ride
WALNUT|Wrinkly brown nut
WALRUS|Arctic animal with tusks
WATCH|Clock for the wrist
WATER|It comes from a tap
WATERMELON|Big summer fruit with a green rind
WHALE|Largest animal in the sea
WHEEL|Vanna's co-star
WINDOW|Glass with a view
WINTER|Coldest season
WIZARD|Merlin, for one
WOLF|Animal that howls at the moon
WREATH|Circle on the front door
YARN|Knitter's need
YELLOW|Color of a banana
YOGURT|Creamy cup in the dairy aisle
ZEBRA|Horse with stripes
ZIPPER|Jacket closer
ZOO|Place to see lions and monkeys
`.trim().split('\n').map(line => { const [word, clue] = line.split('|'); return { word, clue }; });
