const scenes=[
['23:40','The night desk','Tomorrow’s paper just arrived.',
'It slid under the studio door, still warm. The front page says Johannesburg will go dark at midnight. The byline is yours. You haven’t written a word.',
['Run the blackout warning','Phones light up across the city. The power desk wants your source.',-14,32],
['Call the grid operator','The night engineer reports a steady grid and a very odd radio pulse.',12,-8],
['Show the paper on air','Vera holds up the front page. Half the city thinks it’s a publicity stunt.',-3,19]],
['23:44','Observatory wire','A signal from the Moon.',
'Every 89 seconds, a lunar relay plays six seconds of Vera’s voice. “Please, whatever you do, don’t…” Then static. A rival station calls it first contact.',
['Play the raw recording','Listeners pick out a second voice counting backwards.',5,13],
['Trace the relay with D.O.T.','The relay is bouncing a transmission from our own roof.',15,-11],
['Lead with “First contact?”','A million people tune in. The observatory retracts its interview offer.',-19,35]],
['23:48','Council directive','The Council wants silence.',
'The Council offers you exclusive access to the city’s emergency channel if you bury the tape. Vera has already put on her headphones.',
['Take the exclusive','You get the red phone. The public archive loses six seconds of history.',-8,22],
['Publish the offer','Other newsrooms recognise the wording. They got the same “exclusive”.',12,6],
['Protect the tape off-site','A librarian in Pretoria makes a copy. Your rivals take the lead.',17,-12]],
['23:52','A call from home','Someone knows the last line.',
'A caller claims the missing words are “print the second edition”. She knows what’s in your desk drawer. She also sounds exactly like you.',
['Put the caller on air','She reads tomorrow’s lottery numbers. The lines jam instantly.',-12,27],
['Ask about the drawer','“A letter from Dad,” she says. You find it under the spare keys.',14,-6],
['Ask listeners for evidence','Three readers send photos of tomorrow’s paper. Each has a different headline.',5,11]],
['23:55','The city desk','One block goes dark.',
'A tower in Hillbrow disappears from the skyline. Its caretaker says every resident switched off their lights to see the stars. The grid is still stable.',
['Broadcast the caretaker’s account','Whole streets join in. Children see the Milky Way in the studio telescope.',9,7],
['Call it the first outage','The caretaker posts the switch-off party video. Vera has to apologise.',-24,28],
['Check every substation','You confirm zero faults. By the time you return, the skyline is half gone.',17,-15]],
['23:58','Stop press','The ink begins to move.',
'The page on your desk is rewriting itself. The new headline says “EDITOR ORDERS CITY INTO DARKNESS”. A press downstairs starts rolling.',
['Cut power to the press','The rollers stop. So does the only live camera in the print room.',11,-13],
['Film the changing page','Viewers watch their own comments appear in tomorrow’s letters column.',-4,18],
['Let D.O.T. inspect the type','Between two metal letters, D.O.T. finds a tiny transmitter set to tomorrow.',13,-5]],
['23:59','Final edition','What will you print?',
'The missing audio finally clears. “Please, whatever you do, don’t let a headline make the decision for you.” Vera looks through the glass. Five seconds to air.',
['Invite the city to switch off','Vera counts down. One by one, the windows blink out.',-5,18],
['Print only what you can prove','The edition goes out with a timeline and the names of every source.',12,-4],
['Leave the front page blank','Vera holds a sheet of white paper to the camera for sixty seconds.',-3,-8]]
]
function result(log){
 let trust=50,reach=30
 log.forEach((v,i)=>{let a=scenes[i][4+v];trust+=a[2];reach+=a[3]})
 let ending=trust<30?0:reach<35?1:log[6]===2?2:log[6]===0?3:trust>=95&&reach>=75?5:4
 return {trust,reach,ending}
}
const ends=[
['The correction','City wakes to a paper it no longer believes','Your headline travelled farther than your evidence. At dawn, the caretaker starts a local station. Vera asks for the first interview.'],
['The empty studio','The truth goes out to eleven people','Your sources stand by every word. Almost everyone else has changed channels. The eleven listeners start a newspaper of their own.'],
['The white edition','An empty page breaks the loop','For the first time in 89 years, no paper arrives from tomorrow. At sunrise readers fill the blank page with drawings of the night sky.'],
['The accidental festival','Johannesburg turns out the lights','The city goes dark exactly on time, entirely by choice. Next year the anniversary becomes a public holiday. The Council claims it was their idea.'],
['The record keeper','No outage, no aliens, just us','The lights return. Your timeline becomes the first reliable record of a message travelling backwards through time. One question remains. Who sent it?'],
['The last editor','The future loses its monopoly on news','You earned enough trust to be believed and enough airtime to be heard. Readers compare all the editions and find the trick. The relay sent predictions until one came true. Tonight you made it print a correction.']
]
