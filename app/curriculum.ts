"use client";

export type Subject = "Maths" | "English" | "Science";
export type Activity = { title: string; prompt: string; options: string[]; answer: string; tip: string; badge: string; objective: string; tryIt: string; curriculum?: string; term?: string; workedExample?: string[] };
const item = (title:string,prompt:string,options:string[],answer:string,tip:string,badge:string,objective:string,tryIt:string):Activity=>({title,prompt,options,answer,tip,badge,objective,tryIt});

export const activities: Record<Subject, Activity[]> = {
 Maths: [
  item("Count the objects","Count these groups: 🍎 🍎 🍎. How many apples are there?",["2","3","4"],"3","Touch each apple once as you count: one, two, three.","🔢 Counting to 5","I can count objects one by one.","Put 5 safe objects on a table. Count them slowly, touching each one."),
  item("One more","Lumi has 2 stars. Teddy gives Lumi 1 more. How many stars now?",["2","3","4"],"3","Start at 2 and count one more: 3.","⭐ One more","I can find one more than a number.","Show 2 fingers, then open 1 more finger. Count all your fingers."),
  item("Add and shine","What is 4 + 3?",["6","7","8"],"7","Count on from 4: 5, 6, 7.","➕ Addition","I can add two numbers.","Use 4 blocks and add 3 more. Count the whole group."),
  item("Take away","There are 6 balloons. 2 float away. How many are left?",["3","4","5"],"4","Take 2 away from 6: 5, then 4.","➖ Subtraction","I can subtract by taking away.","Draw 6 circles and cross out 2. Count what remains."),
  item("Place value","In the number 24, how many tens are there?",["2","4","24"],"2","The 2 is in the tens place, so it means 2 tens.","🔟 Tens and ones","I can identify tens and ones.","Make 24 using 2 bundles of ten sticks and 4 single sticks."),
  item("Add two-digit numbers","What is 23 + 14?",["27","37","47"],"37","Add tens: 20 + 10 = 30. Add ones: 3 + 4 = 7. Total 37.","🧮 Addition strategies","I can add tens and ones.","Use bundles or a number line to show 23 + 14."),
  item("Multiplication groups","There are 3 bags with 4 marbles in each. How many marbles altogether?",["7","12","14"],"12","3 groups of 4 means 4 + 4 + 4 = 12.","✖️ Multiplication","I can multiply equal groups.","Draw 3 circles and place 4 dots in each circle."),
  item("Fractions","A pizza is cut into 4 equal slices. You eat 1 slice. What fraction did you eat?",["1/2","1/4","3/4"],"1/4","One of four equal parts is one quarter.","🍕 Fractions","I can name a fraction of a whole.","Fold a paper circle into 4 equal parts and shade one part."),
  item("Multiples","Which number is a multiple of 6?",["14","18","20"],"18","6 × 3 = 18, so 18 is a multiple of 6.","🔢 Multiples","I can recognise multiples.","Skip-count in sixes: 6, 12, 18, 24."),
  item("Equivalent fractions","Which fraction is equivalent to 1/2?",["2/4","1/3","3/4"],"2/4","Two quarters cover the same amount as one half.","🧩 Equivalent fractions","I can recognise equivalent fractions.","Draw two equal rectangles. Split one into halves and the other into quarters."),
  item("Area","A rectangle is 5 cm long and 3 cm wide. What is its area?",["8 cm²","15 cm²","16 cm²"],"15 cm²","Area = length × width = 5 × 3 = 15 cm².","📐 Area","I can calculate the area of a rectangle.","Draw a 5-by-3 grid and count the square units."),
  item("Percentages","What is 25% of 80?",["10","20","40"],"20","25% is one quarter. One quarter of 80 is 20.","💯 Percentages","I can find a simple percentage.","Share 80 counters into four equal groups. One group is 25%."),
  item("Factors","Which number is a factor of 24?",["5","6","7"],"6","24 ÷ 6 = 4 with no remainder, so 6 is a factor.","🔍 Factors","I can identify factors of a number.","List the multiplication facts that make 24."),
  item("Order of operations","What is 3 + 4 × 2?",["14","11","10"],"11","Multiply first: 4 × 2 = 8. Then add 3 to get 11.","🧠 Number rules","I can apply the order of operations.","Write the multiplication part first, then complete the addition."),
  item("Integers","What is −3 + 7?",["−10","4","10"],"4","Start at −3 and move 7 steps to the right on a number line.","🌡️ Integers","I can add positive and negative numbers.","Draw a number line from −5 to 5 and make seven forward jumps from −3."),
  item("Algebra launch","If x + 4 = 10, what is x?",["4","5","6"],"6","Subtract 4 from both sides: x = 10 − 4 = 6.","🚀 Algebra","I can solve a simple equation.","Use a balance idea: remove 4 from both sides of x + 4 = 10.")
 ],
 English: [
  item("First sounds","Which word begins with the /m/ sound?",["Sun","Moon","Fish"],"Moon","Moon starts with the m sound. Say mmm-moon!","🔤 Beginning sounds","I can hear the first sound in a word.","Look around and find something that starts with the same sound as moon."),
  item("Rhyming words","Which word rhymes with cat?",["Sun","Hat","Dog"],"Hat","Cat and hat have the same ending sound.","🎵 Rhyming","I can hear words that rhyme.","Say cat, hat, mat and pat aloud. Make up another rhyming word."),
  item("Capital letters","Choose the sentence written correctly.",["the dog runs.","The dog runs.","The Dog runs"],"The dog runs.","A sentence begins with a capital letter and ends with punctuation.","✏️ Sentence basics","I can use a capital letter at the start.","Write your name and a sentence about something you like."),
  item("Naming words","Which word names an animal?",["Run","Rabbit","Quickly"],"Rabbit","Rabbit is a noun because it names an animal.","🐰 Nouns","I can identify naming words.","Name three people, three animals and three things around you."),
  item("Action words","Which word is a verb?",["Jump","Blue","Table"],"Jump","A verb tells us what someone or something does.","🏃 Verbs","I can identify action words.","Act out three verbs such as jump, clap and dance."),
  item("Punctuation","Which punctuation mark ends a question?",[".","?","!"],"?","A question mark is used at the end of a question.","❔ Punctuation","I can choose punctuation for a sentence.","Write one question you would like to ask Teddy Tumi."),
  item("Adjectives","Which word best describes a soft teddy bear?",["Fluffy","Quickly","Under"],"Fluffy","Fluffy describes what the teddy bear is like. It is an adjective.","🧸 Adjectives","I can use describing words.","Describe your favourite toy using three adjectives."),
  item("Comprehension clues","Mia shivered and put on a thick coat. How was she probably feeling?",["Hot","Cold","Sleepy"],"Cold","Shivering and wearing a thick coat are clues that Mia is cold.","🔎 Reading clues","I can use clues to understand a text.","Read a short story and find two clues about how a character feels."),
  item("Synonyms","Which word is closest in meaning to happy?",["Joyful","Angry","Tired"],"Joyful","A synonym is a word with a similar meaning.","🌈 Synonyms","I can recognise words with similar meanings.","Think of another word that means happy."),
  item("Past tense","Choose the correct past tense: Yesterday, we ___ to the park.",["go","went","going"],"went","Went is the past tense of go.","⏳ Tenses","I can use past tense verbs.","Tell someone three things you did yesterday."),
  item("Main idea","A paragraph explains how bees collect nectar and help flowers. What is its main idea?",["Bees help flowers","Cars are fast","Winter is cold"],"Bees help flowers","The main idea tells what most of the paragraph is about.","📖 Main idea","I can identify the main idea of a text.","Read a paragraph and explain it in one sentence."),
  item("Parts of speech","In 'The bright sun shines', which word is the adjective?",["The","bright","shines"],"bright","Bright describes the sun, so it is an adjective.","📝 Parts of speech","I can identify adjectives in a sentence.","Write a sentence and underline its describing word."),
  item("Direct speech","Which punctuation marks show the exact words someone says?",["Brackets","Quotation marks","Commas only"],"Quotation marks","Quotation marks go around the exact words spoken.","💬 Direct speech","I can recognise direct speech.","Write a short conversation between Lumi and Teddy using quotation marks."),
  item("Inference","A character quietly closes the door and tiptoes away. What can you infer?",["They do not want to make noise","They are swimming","They are baking"],"They do not want to make noise","An inference is a sensible idea based on clues in a text.","🕵️ Inference","I can make an inference using clues.","Find a character's action in a story and explain what it suggests."),
  item("Figurative language","'The classroom was a zoo' is an example of what?",["Simile","Metaphor","Alliteration"],"Metaphor","It compares the classroom to a zoo without using like or as.","🎨 Figurative language","I can recognise a metaphor.","Create a metaphor to describe a very busy place."),
  item("Grammar agreement","Choose the correct sentence.",["The children is playing.","The children are playing.","The children am playing."],"The children are playing.","Children is plural, so the verb are agrees with the subject.","🪐 Grammar","I can make subjects and verbs agree.","Write one sentence about one child and another about many children.")
 ],
 Science: [
  item("Living things","Which one is a living thing?",["Rock","Tree","Chair"],"Tree","A tree grows, needs water and can reproduce. It is living.","🌱 Living things","I can tell living and non-living things apart.","Look at a plant and name what it needs to stay alive."),
  item("Our senses","Which sense do we use to hear music?",["Sight","Hearing","Smell"],"Hearing","Our ears help us hear sounds.","👂 Human body","I can name the five senses.","Name one thing you can see, hear, smell, taste and touch."),
  item("Weather","What do we call water falling from clouds?",["Rain","Smoke","Dust"],"Rain","Rain is precipitation and is part of the water cycle.","🌧️ Weather","I can describe common weather conditions.","Look outside and describe today's weather using two words."),
  item("Plant needs","What do most green plants need to grow?",["Sunlight and water","Plastic and paint","Only darkness"],"Sunlight and water","Plants need light, water, air and suitable conditions to grow.","🌻 Plants","I can describe what plants need.","Observe a plant over several days and record changes."),
  item("Materials","Which material is usually transparent?",["Clear glass","Wood","Cardboard"],"Clear glass","Transparent materials let light pass through so we can see through them.","🔬 Materials","I can describe material properties.","Compare a clear cup, paper and a wooden object. Which lets light through?"),
  item("Healthy habits","Which habit helps keep your teeth healthy?",["Brush twice a day","Eat sweets all day","Never drink water"],"Brush twice a day","Brushing with fluoride toothpaste helps remove plaque.","🪥 Healthy living","I can name habits that support health.","Practise brushing movements with a toothbrush and discuss healthy routines."),
  item("Food chains","In a simple food chain, what is usually the producer?",["Grass","Lion","Eagle"],"Grass","Green plants make their own food and are producers.","🌿 Food chains","I can identify a producer in a food chain.","Draw grass → grasshopper → frog and point to the producer."),
  item("Water cycle","What is the process called when liquid water changes into water vapour?",["Freezing","Evaporation","Melting"],"Evaporation","Heat from the Sun can cause water to evaporate.","💧 Water cycle","I can describe evaporation.","Watch a small puddle dry on a sunny day from a safe place."),
  item("Habitats","What is a habitat?",["A place where an organism lives","A type of weather","A kind of rock"],"A place where an organism lives","A habitat provides living things with resources such as food, water and shelter.","🦋 Habitats","I can explain what a habitat provides.","Choose an animal and name its habitat, food and shelter."),
  item("States of matter","Which state of matter has a fixed shape and fixed volume?",["Solid","Liquid","Gas"],"Solid","A solid keeps its own shape and volume.","🧊 Matter","I can compare solids, liquids and gases.","Sort safe everyday examples into solids and liquids."),
  item("Energy","Which is a renewable energy source?",["Sunlight","Coal","Petrol"],"Sunlight","Sunlight is naturally replenished and can be used to generate energy.","☀️ Energy","I can identify renewable energy sources.","Draw one way people can use sunlight for energy."),
  item("Earth care","Which action helps reduce waste?",["Reuse a bottle","Throw everything away","Leave taps running"],"Reuse a bottle","Reusing items helps reduce waste and saves resources.","♻️ Caring for Earth","I can suggest ways to reduce waste.","Find one item at home that can be reused safely."),
  item("Electric circuits","What is needed for a simple circuit to work?",["A complete path","A broken wire","Only a switch"],"A complete path","Electric current needs a complete conducting path to flow.","🔋 Electricity","I can explain why a circuit must be complete.","Draw a battery, wires and a bulb connected in a closed loop."),
  item("Forces","What force pulls objects towards Earth?",["Magnetism","Gravity","Friction"],"Gravity","Gravity is the force of attraction between masses.","🍎 Forces","I can identify gravity as a force.","Drop a soft ball from a safe height and observe its movement."),
  item("Planet Earth","Which planet do we live on?",["Mars","Earth","Jupiter"],"Earth","Earth is our home planet and the third planet from the Sun.","🌍 Space","I can identify Earth in our solar system.","Draw the Sun and the eight planets in order."),
  item("Adaptations","Why might a cactus have spines instead of broad leaves?",["To reduce water loss and protect it","To swim faster","To make snow"],"To reduce water loss and protect it","Spines help reduce water loss and can discourage animals from eating the cactus.","🌵 Adaptations","I can explain how a feature helps an organism survive.","Choose an animal or plant and describe one useful adaptation.")
 ]
};


// Expanded topic bank: two additional age-appropriate adventures for every grade.
// The original two activities per grade are retained and combined in grade order.
const additionalActivities: Record<Subject, Activity[]> = {
 Maths: [
  item("Number matching","Which number matches five objects? 🍎🍎🍎🍎🍎",["3","5","7"],"5","Count each apple once. There are five apples, so the number is 5.","🔢 Number matching","I can match a group of objects to a number.","Place five small objects in a row and match them to the numeral 5."),
  item("Big and small","Which group has more stars: ⭐⭐ or ⭐⭐⭐⭐?",["The first group","The second group","They are equal"],"The second group","Count both groups. Four is more than two.","⭐ Comparing groups","I can compare two small groups.","Make two groups with different numbers of counters and say which has more."),
  item("Number bonds","Which two numbers make 5?",["2 and 3","1 and 1","4 and 2"],"2 and 3","Two plus three makes five. You can show it with your fingers.","🧩 Number bonds","I can split a number into two parts.","Show five counters, then split them into two groups."),
  item("Addition story","There are 3 birds. 2 more birds join them. How many birds are there?",["4","5","6"],"5","Start with three and count two more: four, five.","🐦 Addition stories","I can solve a simple addition story.","Draw three birds, then draw two more and count them all."),
  item("Skip counting","What comes next? 2, 4, 6, __",["7","8","9"],"8","The numbers go up by two each time: 2, 4, 6, 8.","🔁 Skip counting","I can count forwards in twos.","Count pairs of socks or shoes in twos."),
  item("Subtraction story","Sam has 9 oranges and gives away 3. How many remain?",["5","6","7"],"6","Take three away from nine: 8, 7, 6.","🍊 Subtraction stories","I can subtract by counting backwards.","Draw nine circles and cross out three."),
  item("Number patterns","What number is missing? 5, 10, __, 20",["12","15","18"],"15","The pattern counts in fives: 5, 10, 15, 20.","🔟 Number patterns","I can complete a counting pattern.","Count forwards in fives using your fingers."),
  item("Time","How many minutes are in one hour?",["30","60","100"],"60","One hour has sixty minutes.","⏰ Time","I can read and talk about time.","Look at a clock and count the minute marks around its face."),
  item("Rounding","Round 47 to the nearest ten.",["40","50","60"],"50","47 is closer to 50 than to 40, so it rounds to 50.","📍 Rounding","I can round a two-digit number to the nearest ten.","Place 47 on a number line between 40 and 50."),
  item("Multiplication facts","What is 5 × 4?",["9","20","25"],"20","Five groups of four make twenty.","✖️ Times tables","I can use multiplication facts.","Count five groups of four counters."),
  item("Division","Share 24 sweets equally between 6 children. How many does each child get?",["3","4","6"],"4","24 divided by 6 is 4 because 6 groups of 4 make 24.","➗ Division","I can share into equal groups.","Draw six circles and share 24 dots equally."),
  item("Decimal place value","What is the value of the 6 in 3.6?",["6 ones","6 tenths","6 hundreds"],"6 tenths","The first digit after the decimal point shows tenths.","🔎 Decimals","I can identify tenths in a decimal number.","Shade six tenths on a strip divided into ten equal parts."),
  item("Angles","Which angle is smaller than a right angle?",["Acute angle","Obtuse angle","Straight angle"],"Acute angle","An acute angle is less than 90 degrees.","📐 Angles","I can compare common angle types.","Make an acute angle using two strips of paper."),
  item("Ratio","The ratio of red to blue counters is 2:3. How many blue counters are there if there are 2 red counters?",["2","3","5"],"3","In the ratio 2:3, the second number tells us there are three blue counters for every two red.","⚖️ Ratio","I can interpret a simple ratio.","Build a group with two red counters and three blue counters."),
  item("Negative numbers","Which number is colder: −2°C or 3°C?",["−2°C","3°C","They are equal"],"−2°C","Negative two is below zero, so it is colder than three degrees.","🌡️ Negative numbers","I can compare positive and negative numbers.","Mark −2 and 3 on a number line."),
  item("Algebra patterns","If y = 3, what is y + 8?",["10","11","12"],"11","Replace y with 3: 3 + 8 = 11.","🧠 Substitution","I can substitute a value into a simple expression.","Choose a number for a letter and add a number to it.")
 ],
 English: [
  item("Letter recognition","Which letter does the word sun begin with?",["S","M","T"],"S","Sun begins with the /s/ sound and the letter S.","🔤 Letter sounds","I can recognise a letter's first sound.","Say sun slowly and listen for its first sound."),
  item("Everyday words","Which word names something you can read?",["Book","Run","Blue"],"Book","A book is something we read.","📚 Everyday words","I can recognise familiar naming words.","Find a book at home and point to its title."),
  item("Word families","Which word belongs to the -at family?",["Mat","Dog","Pen"],"Mat","Mat rhymes with cat and has the same -at ending.","🎵 Word families","I can recognise simple word families.","Make a list of words that end in -at."),
  item("Sentence order","Choose the words in the correct order.",["Plays the child.","The child plays.","Child the plays."],"The child plays.","A simple sentence often starts with who or what, followed by the action.","✏️ Building sentences","I can put words in a sensible sentence order.","Use word cards to build a sentence about Teddy Tumi."),
  item("Plural words","What is the plural of one book?",["Bookes","Books","Book"],"Books","We usually add s to make book plural: books.","📖 Singular and plural","I can make a regular noun plural.","Write the names of one object and then more than one."),
  item("Describing words","Which word describes the size of an elephant?",["Huge","Quietly","Under"],"Huge","Huge tells us about the elephant's size. It is an adjective.","🐘 Adjectives","I can choose describing words.","Describe an animal using three adjectives."),
  item("Reading sequence","What should you do first when following a recipe?",["Read the instructions","Eat the food","Wash the dishes"],"Read the instructions","Reading the instructions first helps you understand each step.","🧾 Sequencing","I can identify the first step in instructions.","Explain the steps for making a sandwich in order."),
  item("Pronouns","Which word can replace 'Thabo' in a sentence about a boy?",["He","They","We"],"He","He is a pronoun that can replace a boy's name.","👤 Pronouns","I can use a pronoun to avoid repeating a name.","Replace a person's name with he or she in a sentence."),
  item("Context clues","The path was slippery after the rain. What does slippery mean?",["Hard to walk on safely","Very colourful","Full of flowers"],"Hard to walk on safely","The rain gives us a clue that the path may be wet and slippery.","🔍 Vocabulary clues","I can use sentence clues to understand a word.","Choose an unfamiliar word in a story and look for clues around it."),
  item("Conjunctions","Which word joins these ideas: I like apples ___ bananas?",["and","under","quickly"],"and","And joins two words or ideas together.","🔗 Joining words","I can use a conjunction to join ideas.","Join two short sentences using and."),
  item("Paragraph purpose","What is the topic sentence usually used for?",["To introduce the main idea","To list every spelling word","To end a story only"],"To introduce the main idea","A topic sentence tells the reader what the paragraph is mainly about.","📝 Paragraphs","I can identify a paragraph's main idea.","Write one opening sentence about your favourite animal."),
  item("Fact and opinion","Which sentence is an opinion?",["The Sun is a star.","I think summer is the best season.","A week has seven days."],"I think summer is the best season.","An opinion tells what someone thinks or feels.","💭 Fact or opinion","I can tell a fact from an opinion.","Say one fact and one opinion about your school."),
  item("Homophones","Which word completes this sentence: I can ___ the birds singing.",["hear","here","hare"],"hear","Hear means to listen with your ears. Here means a place.","👂 Homophones","I can choose the correct homophone from context.","Make a sentence using hear and another using here."),
  item("Prefixes","What does the prefix un- do in the word unhappy?",["It means not happy","It means very happy","It changes it to a place"],"It means not happy","The prefix un- can mean not, so unhappy means not happy.","🧩 Prefixes","I can explain the meaning of a common prefix.","Add un- to kind, fair and safe. Discuss each new word."),
  item("Summarising","What is a good summary?",["A short account of the main points","Every word copied from the text","A new unrelated story"],"A short account of the main points","A summary keeps the important ideas and leaves out less important details.","📖 Summarising","I can retell the main points briefly.","Read a short paragraph and explain it in two sentences."),
  item("Editing","Which sentence is punctuated correctly?",["where are you going?","Where are you going?","Where are you going"],"Where are you going?","A question starts with a capital letter and ends with a question mark.","✍️ Editing","I can edit capital letters and punctuation.","Check a short sentence for a capital letter and an ending mark.")
 ],
 Science: [
  item("My body","Which body part helps you smell a flower?",["Nose","Knee","Elbow"],"Nose","Your nose helps you smell different scents.","👃 My senses","I can name the body part used for smelling.","Smell a safe familiar food and describe its scent."),
  item("Animal homes","Where does a bird usually build its nest?",["In a tree","Under the sea","Inside a rock"],"In a tree","Many birds build nests in trees or other safe places.","🐦 Animal homes","I can describe where an animal lives.","Look for a bird nest from a safe distance without disturbing it."),
  item("Day and night","What gives Earth most of its daylight?",["The Sun","The Moon","A torch"],"The Sun","The side of Earth facing the Sun experiences day.","☀️ Day and night","I can explain where daylight comes from.","Notice how sunlight changes across the day."),
  item("Plant parts","Which part of a plant usually takes in water from the soil?",["Roots","Flowers","Fruit"],"Roots","Roots absorb water and help hold a plant in the ground.","🌱 Plant parts","I can name the basic parts of a plant.","Look at a small plant and identify its roots, stem and leaves."),
  item("Pushes and pulls","Which action is a pull?",["Opening a drawer towards you","Kicking a ball away","Pushing a door"],"Opening a drawer towards you","A pull brings an object closer to you.","🧲 Forces","I can identify pushes and pulls.","Gently push and pull a safe object and describe the difference."),
  item("Sound","What makes a drum produce sound?",["Its surface vibrates","It changes colour","It becomes colder"],"Its surface vibrates","A drum skin vibrates when it is struck, making sound waves.","🥁 Sound","I can describe how vibrations make sound.","Tap a drum or container gently and feel the vibration."),
  item("Water safety","Which is the safest way to save water while brushing your teeth?",["Turn off the tap","Leave the tap running","Use a hose"],"Turn off the tap","Turning off the tap while brushing avoids wasting clean water.","💧 Saving water","I can suggest ways to save water.","Make a list of three ways your family can save water."),
  item("Shadows","What do you need to make a clear shadow?",["A light source and an object","Only water","A loud sound"],"A light source and an object","A shadow forms when an object blocks light.","🔦 Light and shadows","I can explain how a shadow forms.","Shine a torch at a safe object and observe its shadow."),
  item("Soil","Which soil type usually lets water pass through quickly?",["Sandy soil","Clay soil","Very sticky clay"],"Sandy soil","Sandy soil has larger spaces between grains, so water drains more quickly.","🪴 Soil","I can compare simple soil properties.","Compare how water moves through small samples of sand and clay with adult help."),
  item("Food groups","Which food is a good source of protein?",["Beans","Sweets","Soft drink"],"Beans","Beans contain protein, which helps the body grow and repair itself.","🥗 Nutrition","I can identify foods that provide protein.","Look at a meal and identify one protein food."),
  item("Reproduction in plants","Which part of many flowering plants can develop into a fruit?",["Flower","Root hair","Thorn"],"Flower","After pollination and fertilisation, parts of a flower can develop into fruit and seeds.","🌼 Plant life cycles","I can describe how flowers are linked to fruit.","Observe a fruit and find the seeds inside with adult help."),
  item("Weather instruments","Which instrument measures temperature?",["Thermometer","Ruler","Compass"],"Thermometer","A thermometer measures how hot or cold something is.","🌡️ Weather tools","I can name a tool used to measure temperature.","Look at a thermometer with an adult and read its scale."),
  item("Mixtures","What is a mixture?",["Two or more substances together","Only one pure substance","A type of force"],"Two or more substances together","A mixture contains substances combined physically.","🧪 Materials","I can describe a simple mixture.","Mix sand and small stones, then discuss how they can be separated."),
  item("Solar system","Which object orbits the Earth?",["The Moon","The Sun","Mars"],"The Moon","The Moon is Earth's natural satellite and travels around Earth.","🌙 Space","I can identify the Moon as Earth's natural satellite.","Observe the Moon on different nights and notice its changing appearance."),
  item("Conservation","Why should we protect wetlands?",["They support plants and animals and help manage water","They are useful only for building roads","They have no living things"],"They support plants and animals and help manage water","Wetlands provide habitats, help filter water and reduce flooding.","🦆 Ecosystems","I can explain why wetlands are important.","Draw a wetland and include two living things that depend on it."),
  item("Scientific investigation","Why should you change only one factor at a time in a fair test?",["So you can see what caused the result","To make the test confusing","So no observations are needed"],"So you can see what caused the result","Changing one variable at a time helps you understand what affected the outcome.","🔬 Fair testing","I can describe one rule for a fair investigation.","Plan a simple test and decide what one thing you will change.")
 ]
};

for (const subject of ["Maths","English","Science"] as Subject[]) {
 const original = activities[subject];
 const additions = additionalActivities[subject];
 const byGrade: Activity[] = [];
 for (let grade = 0; grade < 8; grade++) {
  byGrade.push(...original.slice(grade * 2, grade * 2 + 2));
  byGrade.push(...additions.slice(grade * 2, grade * 2 + 2));
 }
 activities[subject] = byGrade;
}

// Catch incorrect answer keys and malformed choices in the Grade 1 lesson set
// before learners reach the quiz screen.
for (const subject of ["Maths","English","Science"] as Subject[]) {
 const gradeOneLessons = activities[subject].slice(4, 8);
 if (gradeOneLessons.length !== 4) throw new Error(`Grade 1 ${subject} must contain four lessons.`);
 for (const lesson of gradeOneLessons) {
  if (!lesson.prompt.trim() || lesson.options.length !== 3 || new Set(lesson.options).size !== 3 || !lesson.options.includes(lesson.answer)) {
   throw new Error(`Grade 1 ${subject} lesson "${lesson.title}" has an invalid prompt, options or answer key.`);
  }
 }
}


// South African DBE ATP-aligned division pathway.
// Grade 4: 3-digit ÷ 1-digit; Grade 5: 3-digit ÷ 2-digit;
// Grade 6: 4-digit ÷ 3-digit; Grade 7: long division and checking strategies.
export const divisionByGrade: Record<number, Activity> = {
 4: {
  title:"Long division: 3-digit ÷ 1-digit",
  prompt:"Work out 864 ÷ 4. What is the answer?",
  options:["206","216","224"], answer:"216",
  tip:"Use the long-division steps: divide, multiply, subtract, bring down. Start with 8 ÷ 4 = 2. Bring down 6: 6 ÷ 4 = 1 remainder 2. Bring down 4 to make 24; 24 ÷ 4 = 6. The answer is 216.",
  badge:"➗ Whole numbers · Division",
  objective:"I can divide a 3-digit whole number by a 1-digit number using a written method.",
  tryIt:"Write 864 ÷ 4. Set it out using the long-division bracket. Say each step aloud: divide, multiply, subtract, bring down.",
  curriculum:"DBE ATP Grade 4 · Whole numbers: division of at least 3-digit by 1-digit numbers",
  term:"Term 1–2 foundation / practise throughout the year",
  workedExample:["Set out 4 ) 864.","8 ÷ 4 = 2. Write 2 above the 8.","2 × 4 = 8. Subtract: 8 − 8 = 0.","Bring down 6. 6 ÷ 4 = 1 remainder 2. Write 1 above the 6.","1 × 4 = 4. Subtract: 6 − 4 = 2.","Bring down 4 to make 24. 24 ÷ 4 = 6.","6 × 4 = 24. Subtract: 24 − 24 = 0. Answer: 216. Check: 216 × 4 = 864."]
 },
 5: {
  title:"Long division: 3-digit ÷ 2-digit",
  prompt:"Work out 672 ÷ 21. What is the answer?",
  options:["30","32","34"], answer:"32",
  tip:"Estimate first: 21 is close to 20, and 672 ÷ 20 is about 34. Try 3 as the first quotient digit: 21 × 3 = 63. Subtract from 67 to get 4, bring down 2 to make 42. 21 goes into 42 twice. The answer is 32.",
  badge:"➗ Whole numbers · Division",
  objective:"I can divide a 3-digit whole number by a 2-digit number and check using multiplication.",
  tryIt:"Set out 672 ÷ 21. Estimate, divide the first part, subtract, bring down the next digit, then check 32 × 21.",
  curriculum:"DBE ATP Grade 5 · Whole numbers: division of at least 3-digit by 2-digit numbers",
  term:"Term 2",
  workedExample:["Set out 21 ) 672.","21 does not go into 6, so look at 67.","21 goes into 67 three times: 3 × 21 = 63.","Subtract 67 − 63 = 4. Bring down 2 to make 42.","21 goes into 42 two times: 2 × 21 = 42.","Subtract 42 − 42 = 0. Answer: 32.","Check: 32 × 21 = 672."]
 },
 6: {
  title:"Long division: 4-digit ÷ 3-digit",
  prompt:"Work out 4 368 ÷ 112. What is the answer?",
  options:["38","39","42"], answer:"39",
  tip:"Look at the first three digits: 436. 112 goes into 436 three times because 112 × 3 = 336. Subtract to get 100, bring down 8 to make 1 008. 112 goes into 1 008 nine times. The answer is 39.",
  badge:"➗ Whole numbers · Division",
  objective:"I can use long division to divide a 4-digit whole number by a 3-digit number.",
  tryIt:"Set out 4 368 ÷ 112. Estimate first, show each subtraction clearly and check your quotient by multiplying it by 112.",
  curriculum:"DBE ATP Grade 6 · Whole numbers: division of at least 4-digit by 3-digit numbers; long division",
  term:"Term 1 · Division",
  workedExample:["Set out 112 ) 4 368.","112 goes into 436 three times: 3 × 112 = 336.","Subtract: 436 − 336 = 100. Bring down 8 to make 1 008.","112 goes into 1 008 nine times: 9 × 112 = 1 008.","Subtract to get 0. Answer: 39.","Check: 39 × 112 = 4 368."]
 },
 7: {
  title:"Long division: multi-step whole-number problems",
  prompt:"A school has 5 184 exercise books. They are packed equally into 24 boxes. How many books go in each box?",
  options:["206","216","224"], answer:"216",
  tip:"Divide 5 184 by 24. 24 goes into 51 twice (48), remainder 3. Bring down 8 to make 38; 24 goes once, remainder 14. Bring down 4 to make 144; 24 goes six times. The quotient is 216. Check: 216 × 24 = 5 184.",
  badge:"➗ Whole numbers · Problem-solving",
  objective:"I can use long division to solve and check a real-life whole-number problem.",
  tryIt:"Write the number sentence 5 184 ÷ 24. Estimate the answer, use long division, then check with multiplication. A calculator may be used to check your result.",
  curriculum:"DBE ATP Grade 7 · Whole numbers: calculations using all operations; long division; solving problems",
  term:"Term 1 · Whole numbers",
  workedExample:["Write 24 ) 5 184.","24 goes into 51 twice: 2 × 24 = 48. Subtract: 51 − 48 = 3.","Bring down 8 to make 38. 24 goes into 38 once. Subtract: 38 − 24 = 14.","Bring down 4 to make 144. 24 goes into 144 six times.","6 × 24 = 144. Subtract to get 0. Answer: 216 books per box.","Check: 216 × 24 = 5 184. The answer is reasonable."]
 }
};
