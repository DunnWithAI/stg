// Faith at home. See docs/family-resources.md before adding a new Sunday.
const hub = '/faith-at-home'
const lectionary = 'https://lectionary.episcopalchurch.org/'
const guides = [
  ['this-sunday', 'This Sunday’s Gospel for kids'],
  ['by-age', 'Prayers by age'],
  ['questions', 'Questions kids ask about God'],
  ['episcopal-basics', 'Episcopal words for beginners'],
  ['seasons', 'Family traditions through the year'],
  ['serving', 'Volunteer together in New Orleans'],
]
export const faithLibrary = `<section id="library" class="entry"><div><h2>Family guides</h2>
</div>
<div class="pathlist">${guides.map(([slug, title]) => `<a class="textlink" href="${hub}/${slug}">${title}<span aria-hidden="true">→</span></a>`).join('')}</div></section>`

// Sunday in New Orleans, official Year B post, passage, title, retelling, question, shared practice, prayer.
const weeks = [
  [
    '2026-12-20',
    104,
    'Luke 1:26–38',
    'Mary has a question',
    'An angel visits Mary in Nazareth and tells her she’ll have a baby named Jesus. Mary wants to know how this can happen. She asks her question, listens and says yes.',
    'If an angel came to our kitchen tonight, what would you ask first?',
    'Put an extra chair by the table. Take turns sitting in it and asking a question about Christmas. Grown-ups get a turn, too. Keep one question to talk about on Christmas morning.',
    'God, thank you for listening to our questions. Give us courage when a new thing begins. Amen.',
  ],
  [
    '2026-12-27',
    226,
    'John 1:1–18',
    'A light in the dark',
    'John begins the story of Jesus way back at the beginning of everything. He calls Jesus the Word and compares his life to a light that keeps shining in the dark.',
    'Who made a hard day a little brighter for you?',
    'Go to a window at dusk. Look for the first porch light you can see. Each time another comes on, say thank you for someone who helped you this year.',
    'Jesus, light up the places where we feel alone. Help us notice a neighbor who could use a friend. Amen.',
  ],
  [
    '2027-01-03',
    103,
    'Luke 2:41–52',
    'A twelve-year-old with the teachers',
    'Mary and Joseph look everywhere for Jesus. They find him in the temple, listening to the teachers and asking questions. The grown-ups are amazed by what they hear.',
    'What would you love to teach the grown-ups in our family?',
    'Let a child teach you a game, a dance or a fact about an animal. Be the student for five minutes. Ask what they’d like to learn next.',
    'God, help us learn from one another, especially from the youngest voice in the room. Amen.',
  ],
  [
    '2027-01-10',
    111,
    'Mark 1:4–11',
    'Loved at the river',
    'John baptizes Jesus in the Jordan River. As Jesus comes out of the water, the Spirit comes down like a dove. Jesus hears how deeply he is loved.',
    'What does someone do that helps you know you’re loved?',
    'Listen to the water at the sink. As each person washes their hands, say their name and tell them one thing you love about them.',
    'God, thank you for knowing each of us by name. Help us remember your love today. Amen.',
  ],
  [
    '2027-01-17',
    86,
    'John 1:43–51',
    'An invitation from a friend',
    'Philip wants Nathanael to meet Jesus. Nathanael is doubtful about someone from Nazareth. Philip invites him to come along and see for himself.',
    'When have you changed your mind after meeting someone?',
    'Take turns introducing a favorite place in the neighborhood. Tell the others one thing they might miss if they walked right past it.',
    'Jesus, help us take another look at the people and places we think we know. Amen.',
  ],
  [
    '2027-01-24',
    169,
    'Mark 1:14–20',
    'Leaving the nets',
    'Jesus walks by the Sea of Galilee and calls two pairs of brothers to follow him. Some are fishing. Others are fixing nets. They leave their boats to go with him.',
    'What do you think the brothers wanted to know before they left?',
    'Make a boat from the couch cushions. Let everyone choose one thing to bring on a journey together. Ask who might like to come, too.',
    'Jesus, walk with us when we try something new. Help us make room for others. Amen.',
  ],
  [
    '2027-01-31',
    73,
    'Mark 1:21–28',
    'When the room got loud',
    'Jesus is teaching in a synagogue when a man cries out in distress. Jesus frees him from an unclean spirit. Everyone wonders about the power of Jesus’ words.',
    'What could we say to someone who feels embarrassed in a crowd?',
    'Practice saying a kind sentence in a quiet voice. Try “Would you like me to sit here with you?” Then practice waiting for the answer.',
    'God, help us see the person who needs a friend when everyone else is staring. Amen.',
  ],
  [
    '2027-02-07',
    166,
    'Mark 9:2–9',
    'A bright day on the mountain',
    'Jesus takes Peter, James and John up a mountain. His clothes shine, and Moses and Elijah appear. Peter tries to work out what to do. A voice from a cloud tells the friends to listen to Jesus.',
    'What helps you listen when there’s a lot going on?',
    'Before the music starts or the next parade rolls by, close your eyes together for ten seconds. Count the sounds you hear. Let someone else describe them first.',
    'Jesus, even in a noisy week, help us hear you. Amen.',
  ],
  [
    '2027-02-14',
    29,
    'Mark 1:9–15',
    'Company in the wilderness',
    'After his baptism Jesus spends forty days in the wilderness. There are wild animals and temptations, and angels care for him. Later he brings good news to Galilee.',
    'Who helped you through a tricky week?',
    'For the first Sunday in Lent, choose one person to encourage. Draw a small picture for them or send a voice message together.',
    'God, thank you for the people who care for us in hard times. Show us one way to care for someone else. Amen.',
  ],
  [
    '2027-02-21',
    54,
    'Mark 8:31–38',
    'Peter hears hard news',
    'Jesus tells his friends that he will suffer, die and rise again. Peter wants to stop him from saying such a hard thing. Jesus asks his friends to follow him even when it costs them something.',
    'When have you wished you could change some news you heard?',
    'Let each person finish “Today I wish…” if they want to. Listen without trying to fix anything. Ask whether they would like company or help.',
    'Jesus, stay close when we hear hard things. Give us someone we can tell. Amen.',
  ],
  [
    '2027-02-28',
    109,
    'John 2:13–22',
    'What belongs in a place of prayer?',
    'Jesus finds animals for sale and people changing money at the temple. He sends the animals out and overturns tables. Later his friends remember what he said about his body and the temple.',
    'What helps you remember to pray?',
    'Choose a spot at home for a quiet minute. Let a child decide what belongs there. A picture, a leaf or an empty space might be just right.',
    'God, make room for prayer in the middle of our busy days. Amen.',
  ],
  [
    '2027-03-07',
    60,
    'John 3:14–21',
    'How big is the world?',
    'Jesus speaks about God’s love for the whole world. He describes what it’s like to come into the light where our actions can be seen.',
    'Who lives far away from us but still belongs in our prayers?',
    'Draw three circles, one inside another. In the middle put your home, then New Orleans, then the wider world. Add a person or place to each circle.',
    'God, hold the people we know and the people we’ll never meet in your love. Amen.',
  ],
  [
    '2027-03-14',
    87,
    'John 12:20–33',
    'A single grain of wheat',
    'Some visitors want to meet Jesus. Jesus talks about a grain of wheat that falls into the earth and dies. From that one grain comes a whole harvest. He is helping his friends understand what lies ahead.',
    'What tiny thing have you watched become something much bigger?',
    'Draw the three stages of a plant’s life on a folded piece of paper. Open it one fold at a time to tell the story of the seed.',
    'God, help us trust you when we can’t see what is growing yet. Amen.',
  ],
  [
    '2027-03-21',
    189,
    'Mark 11:1–11',
    'The road into Jerusalem',
    'Jesus rides a young donkey into Jerusalem. People spread their coats and leafy branches on the road. Their welcome opens a week that will also bring sadness and the death of Jesus.',
    'Why do you think people used their own coats to welcome him?',
    'Make a path from folded towels. Walk it once with a joyful song, then once quietly. Let your child tell you how the two walks felt.',
    'Jesus, we want to walk with you on the happy days and the sad ones. Amen.',
  ],
  [
    '2027-03-28',
    48,
    'John 20:1–18',
    'Mary hears her name',
    'Mary Magdalene finds the tomb open. Through her tears she mistakes Jesus for the gardener. When he says her name, she knows him. She runs to tell his friends that Jesus is alive.',
    'Whose voice could you recognize with your eyes closed?',
    'Let one person close their eyes. Take turns saying their name and see if they can tell who spoke. Tell someone your favorite part of the Easter story.',
    'Risen Jesus, thank you for calling us by name. Help us share the joy of Easter. Amen.',
  ],
  [
    '2027-04-04',
    28,
    'John 20:19–31',
    'Thomas missed the visit',
    'When Jesus visits the disciples, Thomas is away. He finds it hard to believe their story. A week later, Jesus comes back and speaks to Thomas himself.',
    'What would you have wanted to see or ask?',
    'Start a family question jar. Slip one question inside and pick a night to open it together. Anyone can say “I don’t know yet.”',
    'Jesus, thank you for coming back for Thomas. Be with us when we wonder, too. Amen.',
  ],
  [
    '2027-04-11',
    96,
    'Luke 24:36b–48',
    'Fish for supper',
    'Jesus’ friends are startled when he appears among them. He shows them his hands and feet and asks for food. They give him some cooked fish, and he eats it with them.',
    'If someone you really missed came to supper, what would you cook?',
    'Set out the plates together. Tell a story about a memorable family meal, including who was there and what made you laugh.',
    'Jesus, join us at our table and help us welcome someone who is hungry. Amen.',
  ],
  [
    '2027-04-18',
    68,
    'John 10:11–18',
    'A voice the sheep know',
    'Jesus compares himself to a good shepherd who knows the sheep and stays to protect them. He talks about other sheep who belong with him, too.',
    'How can we help a new person feel like they belong?',
    'Make up a welcome for a child visiting your class for the first time. Think of one place you could show them and one game you could play together.',
    'Good Shepherd, thank you for knowing us. Help us notice who is missing. Amen.',
  ],
  [
    '2027-04-25',
    31,
    'John 15:1–8',
    'Branches on a vine',
    'Jesus tells his friends to picture a vine with branches that bear fruit. He is the vine, and they are the branches. Staying connected to him helps them grow.',
    'Who helps you grow in kindness?',
    'On a walk, find a branch. Trace with your eyes how it connects to the rest of the plant. Name someone who helps your family stay connected to God.',
    'Jesus, keep us close to you. Let kindness grow in us this week. Amen.',
  ],
]

function gospelWeek() {
  const picker = document.getElementById('gospel-date')
  const choices = [...document.querySelectorAll('[data-gospel]')]
  const url = new URL(location.href)
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Chicago' }).format(new Date())
  const sunday = new Date(today + 'T12:00:00Z')
  sunday.setUTCDate(sunday.getUTCDate() + ((7 - sunday.getUTCDay()) % 7))
  const exists = (key) => choices.some((el) => el.dataset.gospel === key)
  const current = sunday.toISOString().slice(0, 10)
  const key = exists(current) ? current : 'anytime'
  const requested = url.searchParams.get('week')
  const reset = document.getElementById('gospel-reset')
  function show(id) {
    picker.value = id
    choices.forEach((c) => (c.hidden = c.dataset.gospel !== id))
    reset.hidden = id === key
    reset.textContent = key === 'anytime' ? 'Any Sunday' : 'This Sunday'
  }
  show(exists(requested) ? requested : key)
  document.getElementById('gospel-select').hidden = false
  picker.onchange = () => {
    show(picker.value)
    url.searchParams.set('week', picker.value)
    history.replaceState(null, '', url)
  }
  reset.onclick = () => {
    picker.focus()
    show(key)
    url.searchParams.delete('week')
    history.replaceState(null, '', url)
  }
}
function readingGuide() {
  const asDate = (d) =>
    new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', {
      timeZone: 'UTC',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  return `<section id="story">
    <div class="entry"><div><h2>Read it together</h2><p>We’ve picked one Gospel reading from the Episcopal calendar for each Sunday below. You might hear another of the day’s readings in church.</p></div>
    <div id="gospel-select" hidden><label for="gospel-date">Choose a Sunday</label>
    <select id="gospel-date"><option value="anytime">A story for any Sunday</option>${weeks.map(([d]) => `<option value="${d}">${asDate(d)}</option>`).join('')}</select>
    <button type="button" id="gospel-reset">This Sunday</button></div></div>
    <div aria-live="polite">
    <div class="box" data-gospel="anytime">
    <p class="kicker">Any Sunday · Mark 10:13–16</p><h3>Making room for children</h3>
    <p>People bring children to Jesus. His disciples try to send them away. Jesus wants the children close to him. He takes them in his arms and blesses them.</p>
    <p><b>Talk together.</b> What could someone do to help you feel welcome in a new place?</p>
    <p><b>Try it.</b> Let your child show a favorite toy around the house. Where would they take a new friend first?</p>
    <p><b>Pray.</b> Jesus, thank you for welcoming us. Show us who needs a place beside us. Amen.</p>
    <a href="${lectionary}">Find this week’s readings on the Episcopal calendar</a></div>
    ${weeks
      .map(
        ([
          d,
          id,
          passage,
          title,
          story,
          question,
          activity,
          prayer,
        ]) => `<div class="box" data-gospel="${d}"><p class="kicker"><time datetime="${d}">${asDate(d)}</time> · ${passage}</p>
    <h3>${title}</h3><p>${story}</p><p><b>Talk together.</b> ${question}</p>
    <p><b>Try it.</b> ${activity}</p><p><b>Pray.</b> ${prayer}</p>
    <a href="${lectionary}lectionary-post/${id}?date=${d}&amp;year=Year+B+%2F+I">Read ${passage} in full</a></div>`,
      )
      .join('')}</div>
    <script>(${gospelWeek.toString()})()</script></section>`
}
export function registerFamilyResources({ page, entry, photo, btn, link, row }) {
  const more = (slug, label) => link(`${hub}/${slug}`, label)
  const all = link(hub + '#library', 'All family guides')
  const weekly = more('this-sunday', 'This Sunday’s Gospel')
  const end = (...next) => entry('next', 'Keep exploring', row(...next, all))
  const guide = (slug, title, h, pic, description, to, action, html) =>
    page(
      'faith-at-home/' + slug,
      title,
      h,
      'Faith at home',
      pic,
      description,
      row(btn('#' + to, action), all),
      html,
    )
  guide(
    'this-sunday',
    'This Sunday’s Gospel for Kids | St. George’s New Orleans',
    'A Sunday story to take home',
    'table',
    'Read the Gospel story together, try an activity and say a short prayer.',
    'story',
    'Find the story',
    readingGuide() +
      entry(
        'ages',
        'Make it your own',
        `<p><b>With a little one</b> · Pick a sound or a gesture from the story. Try it together every time you hear a certain word.</p><p><b>With a reader</b> · Open the full reading. What detail would your child add to the short version?</p><p><b>With a teenager</b> · Take turns choosing a person in the story. What would each of you want to ask them?</p>${row(link('/welcome', 'Visit on Sunday'), more('questions', 'More questions kids ask'))}`,
      ),
  )
  guide(
    'by-age',
    'Praying with Children and Teens | St. George’s',
    'Prayers as your child grows',
    'choristers',
    'Try a short prayer with your child at bedtime, at supper or on the way home.',
    'little',
    'Start with little ones',
    `<nav aria-label="Ages" class="jump"><a href="#little">Babies &amp; toddlers</a><a href="#preschool">Preschool</a><a href="#school">School age</a><a href="#teens">Teenagers</a></nav>` +
      entry(
        'little',
        'Babies and toddlers',
        `<h3>A blessing at bedtime</h3><p>Say your child’s name and name something their hands did today. Maybe they splashed water, squeezed your finger or sent a tower of blocks tumbling.</p><p class="quote">God, thank you for these busy hands. Give them rest tonight and something wonderful to discover tomorrow. Amen.</p><p>If they want it again, use the same words. A little one can wave or clap at the end.</p>`,
      ) +
      entry(
        'preschool',
        'Preschoolers',
        `<h3>A prayer on the block</h3><p>Let your child point to three things on a walk. A cracked sidewalk, a streetcar or a lizard can all be part of the prayer. Take turns naming what you see.</p><p class="quote">Thank you, God, for that lizard and the leaf it’s hiding under. Thank you for eyes that can spot it. Amen.</p><p>At home, let your child draw what they’d like to thank God for next.</p>`,
      ) +
      entry(
        'school',
        'School-age children',
        `<h3>One good thing, one hard thing</h3><p>At supper, go first. Tell the truth about a small disappointment as well as something good. Let your child pass or tell you later. Ask if they’d like either thing included in your prayer.</p><p class="quote">God, I loved hearing everyone laugh at lunch. I’m still sad about the argument on the way home. Help me find the words to try again. Amen.</p>`,
      ) +
      entry(
        'teens',
        'Teenagers',
        `<h3>On the ride home</h3><p>Try “Would you like me to listen, brainstorm or give you some quiet?” Respect the answer. If prayer would help, let them choose whether to say it aloud. Check before sharing their requests with anyone else.</p><p class="quote">God, you know what happened today. Give me a little space to breathe and the courage to face tomorrow. Amen.</p><p>For more words to borrow, try <a href="https://prayer.forwardmovement.org/">Forward Movement’s daily prayers</a>.</p>`,
      ) +
      end(weekly, more('questions', 'Questions about faith')),
  )
  guide(
    'questions',
    'Questions Kids Ask About God | St. George’s New Orleans',
    'When kids ask the big questions',
    'window',
    'A question about heaven might mean a child misses someone. Start with “What made you think of that today?”',
    'ask',
    'Find a question',
    entry(
      'ask',
      'Words you can borrow',
      [
        [
          'Can God hear me if I don’t talk?',
          'I believe God knows us even when we have no words. We can sit here quietly together. Would you like to draw a picture of what’s on your mind?',
          'Set aside a minute. When it’s over, let your child decide whether to show you the picture.',
        ],
        [
          'Why didn’t God do what I asked?',
          'I wish it had happened, too. I don’t know why it didn’t. You didn’t pray wrong, and you can tell God exactly how you feel.',
          'Resist the urge to explain away disappointment. Ask again tomorrow how they’re doing.',
        ],
        [
          'What happens when someone dies?',
          'When someone dies their body stops working. We believe that even death can’t separate us from God’s love. I don’t know exactly what heaven looks like. I miss them, too.',
          'Try saying the person’s name. Remember a favorite expression or make a dish they loved. A child may ask the same question many times.',
        ],
        [
          'Why do people get hurt?',
          'I don’t know why this happened. I believe God loves the person who got hurt. We can be sad, angry or confused. What did you see or hear?',
          'Listen for what they need today. You might offer to sit together or plan one kind thing to do for the person.',
        ],
        [
          'What if I’m not sure I believe?',
          'I’m glad you told me. We can keep asking questions together. Is there a part of the story you find hard to believe?',
          'Read John 20:19–31 together. Ask what Thomas needed from his friends. Give your child room to disagree.',
        ],
        [
          'Why do we go to church if we can pray here?',
          'We can pray in both places. At church, other people pray with us. On a day when I can’t find the words, I can listen to them sing.',
          'On Sunday, notice one thing that takes more than one person, like sharing the Peace or singing in harmony.',
        ],
      ]
        .map(
          ([q, a, idea], i) =>
            `<details${i === 0 ? ' open' : ''}><summary>${q}</summary><p class="quote">“${a}”</p><p>${idea}</p></details>`,
        )
        .join(''),
    ) +
      entry(
        'parents',
        'For the grown-ups',
        `<p>For more on listening to children, read <a href="https://buildfaith.org/theological-conversations-with-children/">Holy Questions from Building Faith</a>. Our clergy are available for a personal conversation.</p>${row(link('/pastoral-care-ministries', 'Pastoral care'), more('by-age', 'Prayers by age'))}`,
      ),
  )

  guide(
    'episcopal-basics',
    'Episcopal Worship for Families | St. George’s',
    'What does that word mean?',
    'font',
    'A family guide to the words you’ll hear at St. George’s on Sunday.',
    'start',
    'Start at the door',
    entry(
      'start',
      'At the door',
      `<h3>Episcopal</h3><p>We’re Christians who follow Jesus. Our church is part of the Anglican Communion, a family of churches around the world. “Episcopal” has to do with bishops, who help lead our churches.</p><h3>Parish</h3><p>Our local church community. When we say “parish hall,” we mean the room downstairs where we gather for coffee and treats.</p><h3>Font</h3><p>The stone bowl near the back of the church holds water for baptisms. In baptism we welcome someone into the life of the Church. Everyone makes a promise to help them grow in faith.</p>${row(link('/welcome#inside', 'See inside the church'), link('/baptisms-and-confirmations', 'Baptism at St. George’s'))}`,
    ) +
      entry(
        'listening',
        'In the pew',
        `<h3>Liturgy</h3><p>The things we do and say together in worship. The bulletin you receive at the door helps you follow along. The Book of Common Prayer holds many of the prayers we share with other Episcopal churches.</p><h3>Gospel and sermon</h3><p>The Gospel is the good news about Jesus. On Sunday we read from Matthew, Mark, Luke or John. In the sermon, the preacher connects the readings with life today.</p><h3>Creed</h3><p>A way of saying together what the Church believes about God. If you’re just getting to know these words, it’s fine to listen.</p>${weekly}`,
      ) +
      entry(
        'table',
        'Around the table',
        `<h3>The Peace</h3><p>We turn to greet one another. A smile, a wave or “Peace be with you” is plenty.</p><h3>Eucharist and Communion</h3><p>Eucharist means thanksgiving. At the altar, the table at the front, we remember Jesus sharing a meal with his friends. Sharing the bread and wine is called Holy Communion. Children are welcome to come close and see. You can also stay together in the pew.</p><h3>Dismissal</h3><p>We’re sent out to love and serve our neighbors.</p>${row(link('/explore-episcopal', 'More about Episcopal faith'), link('https://www.episcopalchurch.org/who-we-are/how-we-worship/', 'How Episcopalians worship'))}`,
      ),
  )
  guide(
    'seasons',
    'The Church Year for New Orleans Families | St. George’s',
    'A year of family traditions',
    'ashes',
    'From the first Sunday of Advent to the long green season after Pentecost, choose one small tradition you might want to repeat next year.',
    'advent',
    'Explore the seasons',
    `<nav class="jump" aria-label="Seasons"><a href="#advent">Advent &amp; Christmas</a><a href="#carnival">Epiphany &amp; Carnival</a><a href="#lent">Lent</a><a href="#easter">Holy Week &amp; Easter</a><a href="#pentecost">Pentecost</a></nav>` +
      entry(
        'advent',
        'Waiting for Christmas',
        `<h3>Four Sundays of Advent</h3><p>Put four paper stars on the refrigerator. Each Sunday, write or draw one thing you’re hoping for on a star. Look back at the first one when you get to the fourth.</p>
        <p>On <a href="/christmas-eve">Christmas Eve at St. George’s</a>, children can help tell the Nativity story in our pageant.</p>
        <h3>Christmas lasts twelve days</h3><p>After the presents are open, read Luke 2:1–20. Let a child decide who will be a shepherd, an angel or a very sleepy sheep. Keep a favorite carol going until Epiphany.</p>`,
      ) +
      entry(
        'carnival',
        'Epiphany and Carnival',
        `<p>On January 6, we remember the travelers who followed a star to find Jesus. In New Orleans, it’s also the beginning of Carnival season.</p><p>When you share a king cake, read Matthew 2:1–12. Ask everyone what they would bring a baby if they were coming a long way to visit. Could you bring one of those gifts to a family with a new baby?</p>`,
      ) +
      entry(
        'lent',
        'After Mardi Gras',
        `<p>Ash Wednesday begins Lent, a season of prayer and preparation for Easter. As you put away the costumes, let your child choose one small way to make room for someone else.</p><p>Each week, put a paper slip in a bowl with the name of someone to pray for or a way to help. On Sundays, draw a slip and decide together what to do.</p>${more('serving', 'Ways to help in New Orleans')}`,
      ) +
      entry(
        'easter',
        'From palms to Easter',
        `<p>On Palm Sunday, we remember Jesus entering Jerusalem. On Maundy Thursday, tell the story of Jesus washing his friends’ feet in John 13. Let your child choose a small way to care for the people at your table.</p><p>On Good Friday, we remember that Jesus died. Make space for sadness and questions. On Easter morning, read John 20:1–18. Invite your child to tell the story as Mary Magdalene, arriving at the tomb and discovering that Jesus is alive.</p>${more('questions', 'Talking about hard things')}`,
      ) +
      entry(
        'pentecost',
        'The long green season',
        `<p>At Pentecost, we celebrate the gift of the Holy Spirit. In Acts 2, people from many places hear the good news in their own languages. Learn how to say “peace” in another language spoken by someone you know.</p><p>As the Sundays after Pentecost stretch through summer and fall, look for green in church. Try a weekly walk and notice what’s growing or changing on your block.</p>${row(link('https://www.episcopalchurch.org/worship-prayer/seasonal-resources/', 'More seasonal resources'), link('/upcoming-events', 'Parish calendar'))}`,
      ),
  )
  guide(
    'serving',
    'Family Volunteer Ideas in New Orleans | St. George’s',
    'A helping hand at any age',
    'kitchen',
    'Have ten minutes at home or a whole Saturday morning? Here are ways to care for neighbors around New Orleans, with ideas for a first outing together.',
    'home',
    'Start at home',
    entry(
      'home',
      'Ten minutes at home',
      `<p><b>Little ones</b> can draw a card for someone who’s been home sick. Let them tell you what to write inside.</p><p><b>Older children</b> can choose an item from the Morning Call wish list. At St. George’s, this weekday ministry offers breakfast, practical supplies and a place to rest.</p><p><b>Teenagers</b> can invite a group to organize a food drive. Before collecting anything, look up what the receiving organization needs.</p>${row(link('/outreach-ministries#morning', 'Morning Call and its wish list'), link('https://no-hunger.org/volunteer/', 'Second Harvest youth projects'))}`,
    ) +
      entry(
        'garden',
        'A morning in the garden',
        `<p><b>Okra Abbey</b> hosts Saturday Community Days with gardening for children and adults. The usual window is 9 am to noon. Projects can include planting, composting or painting. Children under 16 need a parent or guardian with them.</p><p>Check the next posted date before setting out.</p>${link('https://okraabbey.com/volunteer', 'Okra Abbey Community Days')}`,
      ) +
      entry(
        'bank',
        'A food bank shift',
        `<p><b>Second Harvest</b> offers some volunteer shifts starting at age nine. Volunteers 14 and younger need an adult with them. Look for the age, length and location of the specific New Orleans shift before signing up. Youth groups have separate chaperone rules.</p>${link('https://no-hunger.org/volunteer/', 'Find a shift and check age requirements')}`,
      ) +
      entry(
        'sunday',
        'Sunday breakfast',
        `<p>Want to help cook Sunday breakfast with your child? Include their age and when you’re free so we can suggest a shift.</p>${row(link('/outreach-ministries#families', 'Serving at St. George’s'), link('/children-and-youth#regional', 'Camps and retreats'))}`,
      ),
  )
}
