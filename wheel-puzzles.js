// Wheel of Fortune puzzles, by category. Add your own! Words can be up to 12 letters, and a puzzle
// has to fit on four rows of 12 (about 40 letters is safe).
const PUZZLES = {
  'Christmas': [
    'Jingle bells', 'Deck the halls', 'A partridge in a pear tree', 'Rudolph the red-nosed reindeer',
    'Hanging stockings by the fireplace', 'Milk and cookies for Santa', 'Kissing under the mistletoe',
    'Wrapping presents at midnight', 'Home for the holidays', 'Decorating the tree', 'Ugly Christmas sweater',
    'Dashing through the snow', 'Gingerbread house', 'All is calm, all is bright', 'Checking the list twice',
  ],
  'Phrase': [
    'Better late than never', 'A piece of cake', 'Once in a blue moon', 'Beating around the bush',
    'The best of both worlds', 'Barking up the wrong tree', 'Break a leg', 'Hit the nail on the head',
    'Let the cat out of the bag', 'Back to square one', 'Burning the midnight oil', 'Easier said than done',
    'Every cloud has a silver lining', 'Feeling under the weather', 'Go the extra mile', 'In the nick of time',
    'It takes two to tango', 'Kill two birds with one stone', 'Last but not least', 'Long time no see',
    'Off the beaten path', 'On cloud nine', 'Practice makes perfect', 'Raining cats and dogs',
    'Rise and shine', 'Speak of the devil', 'The early bird gets the worm', 'The icing on the cake',
    'Time flies when you\'re having fun', 'Two peas in a pod', 'When pigs fly', 'Your guess is as good as mine',
    'A blessing in disguise', 'Actions speak louder than words', 'Look before you leap', 'Out of the blue',
    'Think outside the box', 'Third time\'s the charm', 'Wild goose chase', 'You can say that again',
  ],
  'Food & Drink': [
    'Macaroni and cheese', 'Peanut butter and jelly sandwich', 'Spaghetti and meatballs', 'Hot apple pie with ice cream',
    'Freshly squeezed orange juice', 'Chicken noodle soup', 'Blueberry pancakes', 'Chocolate chip cookies',
    'Bacon and eggs', 'Strawberry shortcake', 'Grilled cheese and tomato soup', 'Mashed potatoes and gravy',
    'Fish and chips', 'Pumpkin spice latte', 'Buttered popcorn', 'Philly cheesesteak', 'Maryland crab cakes',
    'Banana split', 'Corn on the cob', 'Warm cinnamon rolls', 'Iced tea with lemon', 'Garlic bread',
  ],
  'Around the House': [
    'Comfortable couch', 'Washer and dryer', 'Junk drawer', 'Bookshelf full of mysteries', 'Grandfather clock',
    'Kitchen table', 'Fluffy pillows', 'Front porch swing', 'Cast-iron skillet', 'Alarm clock',
    'Vacuum cleaner', 'Family photo album', 'Coffee maker', 'Handmade quilt', 'Welcome mat', 'Backyard bird feeder',
  ],
  'What Are You Doing?': [
    'Walking the dog', 'Baking bread', 'Planting a vegetable garden', 'Taking a nap', 'Singing in the shower',
    'Looking for my glasses', 'Reading a good book', 'Doing a crossword puzzle', 'Watching the sunset',
    'Playing board games', 'Building a snowman', 'Folding the laundry', 'Roasting marshmallows',
    'Driving with the windows down', 'Learning to play guitar', 'Flying a kite', 'Collecting seashells',
    'Waiting in line', 'Jumping in puddles', 'Telling ghost stories',
  ],
  'Place': [
    'The Grand Canyon', 'Niagara Falls', 'New York City', 'Local farmers market', 'The Statue of Liberty',
    'Botanical garden', 'Public library', 'Golden Gate Bridge', 'Rocky Mountains', 'Tropical island',
    'Yellowstone National Park', 'The Eiffel Tower', 'Covered bridge', 'Quiet country road', 'Amusement park',
    'Cozy little coffee shop', 'Natural history museum', 'Sandy beach', 'The Great Wall of China', 'Small-town diner',
  ],
  'Living Things': [
    'Bald eagle', 'Golden retriever puppy', 'Monarch butterfly', 'Giant panda', 'Bottlenose dolphin',
    'Weeping willow tree', 'Hummingbird', 'Emperor penguins', 'Black-eyed Susan', 'Calico cat', 'Great horned owl',
    'Snapping turtle', 'Venus flytrap', 'Red fox', 'Long-stemmed roses', 'Galloping horses',
  ],
  'Title': [
    'The Wizard of Oz', 'It\'s a Wonderful Life', 'Pride and Prejudice', 'Little Women', 'The Sound of Music',
    'Alice in Wonderland', 'Gone with the Wind', 'Beauty and the Beast', 'Singin\' in the Rain',
    'Charlotte\'s Web', 'Anne of Green Gables', 'The Secret Garden', 'Raiders of the Lost Ark', 'A Christmas Carol',
    'The Lion King', 'Treasure Island', 'Mary Poppins', 'Back to the Future',
  ],
};
