import type { Activity } from "./curriculum";

export type StageName = "Easy" | "Medium" | "Hard";
export type StageQuestion = Pick<Activity,"prompt"|"options"|"answer"|"tip">;
export type TopicStages = { Easy: StageQuestion[]; Medium: StageQuestion[]; Hard: StageQuestion[] };

// Authored starter bank. Questions are deliberately varied by concept, not duplicated.
const foodChains: TopicStages = {
 Easy: [
  {prompt:"In a simple food chain, which living thing is the producer?",options:["Grass","Frog","Hawk"],answer:"Grass",tip:"Green plants make their own food using sunlight."},
  {prompt:"What does a producer make using sunlight?",options:["Its own food","Rocks","Rain"],answer:"Its own food",tip:"Plants use light energy to make food through photosynthesis."},
  {prompt:"Which organism is most likely to eat grass?",options:["Grasshopper","Eagle","Mushroom"],answer:"Grasshopper",tip:"A grasshopper can feed on plants."},
  {prompt:"What is a consumer in a food chain?",options:["An organism that eats other organisms","A plant that makes its own food","A non-living object"],answer:"An organism that eats other organisms",tip:"Consumers get energy by eating plants or animals."},
  {prompt:"Which one is a herbivore?",options:["Rabbit","Lion","Eagle"],answer:"Rabbit",tip:"Herbivores eat plants."},
  {prompt:"Which animal is a carnivore?",options:["Lion","Cow","Grasshopper"],answer:"Lion",tip:"Carnivores eat other animals."},
  {prompt:"What do the arrows in a food chain show?",options:["The direction energy moves","Where animals sleep","The size of each animal"],answer:"The direction energy moves",tip:"Arrows point from the food to the organism that eats it."},
  {prompt:"Which living thing could eat a grasshopper?",options:["Frog","Grass","Sunflower"],answer:"Frog",tip:"A frog may eat insects such as grasshoppers."},
  {prompt:"Which is the correct start of a simple food chain?",options:["Sun → grass","Frog → grass","Hawk → Sun"],answer:"Sun → grass",tip:"The Sun provides energy for plants to grow."},
  {prompt:"What is a food chain?",options:["A way to show who eats whom","A list of animal names","A kind of plant root"],answer:"A way to show who eats whom",tip:"A food chain shows how energy passes between living things."}
 ],
 Medium: [
  {prompt:"In grass → mouse → snake, which organism is the primary consumer?",options:["Mouse","Grass","Snake"],answer:"Mouse",tip:"The primary consumer eats the producer."},
  {prompt:"In grass → grasshopper → frog → snake, what does the frog eat?",options:["Grasshopper","Snake","Grass"],answer:"Grasshopper",tip:"Follow the arrows from the food towards the eater."},
  {prompt:"Why are green plants important in most food chains?",options:["They bring energy into the chain by making food","They eat all the animals","They remove all water"],answer:"They bring energy into the chain by making food",tip:"Plants capture sunlight and store energy in food."},
  {prompt:"A rabbit eats grass. What role does the rabbit have?",options:["Primary consumer","Producer","Decomposer"],answer:"Primary consumer",tip:"An animal that eats a producer is a primary consumer."},
  {prompt:"Which chain correctly shows a bird eating a caterpillar that eats a leaf?",options:["Leaf → caterpillar → bird","Bird → leaf → caterpillar","Caterpillar → bird → leaf"],answer:"Leaf → caterpillar → bird",tip:"Arrows point from the food to the organism that eats it."},
  {prompt:"What might happen to frogs if most grasshoppers disappeared?",options:["Frogs may have less food","Frogs would become producers","Frogs would make sunlight"],answer:"Frogs may have less food",tip:"A change in one population can affect organisms that depend on it."},
  {prompt:"Which organism is a decomposer?",options:["Fungus","Zebra","Eagle"],answer:"Fungus",tip:"Fungi and many bacteria break down dead material."},
  {prompt:"Why do decomposers matter in an ecosystem?",options:["They return nutrients to the environment","They stop plants growing","They make all animals predators"],answer:"They return nutrients to the environment",tip:"Decomposers break down remains and recycle nutrients."},
  {prompt:"If a snake eats a mouse, what is the snake in that link?",options:["A secondary consumer","A producer","A primary consumer"],answer:"A secondary consumer",tip:"The snake eats a primary consumer, so it is a secondary consumer."},
  {prompt:"Which statement about energy in a food chain is correct?",options:["Energy is transferred when one organism eats another","Energy moves from animals into the Sun","Energy is created by the arrows"],answer:"Energy is transferred when one organism eats another",tip:"Eating transfers some stored energy to the consumer."}
 ],
 Hard: [
  {prompt:"In grass → mouse → snake → eagle, what is the eagle's role?",options:["Tertiary consumer","Producer","Primary consumer"],answer:"Tertiary consumer",tip:"The eagle eats a secondary consumer, making it a tertiary consumer."},
  {prompt:"A disease greatly reduces grass plants. Which change is most likely to happen first?",options:["Plant-eating animals have less food","All predators increase immediately","The Sun stops giving energy"],answer:"Plant-eating animals have less food",tip:"Primary consumers depend directly on producers for food."},
  {prompt:"Why is less energy available at each higher feeding level?",options:["Organisms use energy for life processes and lose heat","Arrows remove energy","Predators do not need energy"],answer:"Organisms use energy for life processes and lose heat",tip:"Only some energy is passed on as food to the next level."},
  {prompt:"A food web has several links. Why can it be more realistic than one food chain?",options:["Most organisms have more than one food source or predator","It only includes plants","It shows no feeding relationships"],answer:"Most organisms have more than one food source or predator",tip:"Food webs connect many overlapping food chains."},
  {prompt:"If snakes disappear from grass → mouse → snake → eagle, what could happen to mice?",options:["Their numbers may increase","They become producers","They all turn into eagles"],answer:"Their numbers may increase",tip:"With fewer predators, more mice may survive, if other factors stay similar."},
  {prompt:"A pesticide reduces insect numbers. Birds that eat those insects decline too. What does this show?",options:["Organisms in a food web depend on one another","Birds make their own food","Insects are not part of ecosystems"],answer:"Organisms in a food web depend on one another",tip:"A change in one population can affect other connected populations."},
  {prompt:"Which is the best explanation for why a food chain usually begins with a producer?",options:["Producers convert an energy source into food energy","Producers eat every consumer","Consumers create sunlight"],answer:"Producers convert an energy source into food energy",tip:"Most ecosystems depend on producers capturing sunlight."},
  {prompt:"A scientist finds fewer decomposers in a forest. Which process may slow down?",options:["The breakdown of dead plants and animals","The rising of the Sun","The movement of the Moon"],answer:"The breakdown of dead plants and animals",tip:"Decomposers break down dead material and recycle nutrients."},
  {prompt:"In a pond food web, small fish eat insect larvae and large fish eat small fish. If insect larvae decrease, which group may be affected directly?",options:["Small fish","Large fish only","Water plants only"],answer:"Small fish",tip:"Small fish are directly linked to insect larvae as a food source."},
  {prompt:"A learner draws an arrow from a hawk to a mouse in a chain where the hawk eats the mouse. What correction is needed?",options:["Reverse the arrow so it points from mouse to hawk","Remove the mouse","Point the arrow at the Sun"],answer:"Reverse the arrow so it points from mouse to hawk",tip:"Arrows show the direction energy moves: from food to eater."}
 ]
};

export function getTopicStages(activity: Activity, subject: string): TopicStages | null {
 if (subject === "Science" && activity.title.toLowerCase() === "food chains") return foodChains;
 return null;
}
