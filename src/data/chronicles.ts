export interface FriendshipChapter {
  number: string;
  date: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  hue: string;
}

export const friendshipChapters: FriendshipChapter[] = [
  {
    number: "01",
    date: "YEAR / DATE",
    title: "The Beginning",
    description: "Every friendship has a first page. Add a few words about how yours began.",
    image: "/memories/photos/photo26.jpeg",
    imageAlt: "A photograph of two friends together",
    hue: "287",
  },
  {
    number: "02",
    date: "YEAR / DATE",
    title: "Getting Closer",
    description: "The conversations got longer, the jokes got funnier, and friendship started to feel like its own little world.",
    image: "/memories/photos/photo15.jpeg",
    imageAlt: "A photograph of two friends together",
    hue: "326",
  },
  {
    number: "03",
    date: "YEAR / DATE",
    title: "The Unforgettable Moments",
    description: "Save a space for the moments, conversations, and little things you never want to forget.",
    image: "/memories/photos/photo18.jpeg",
    imageAlt: "A close portrait photograph",
    hue: "37",
  },
  {
    number: "04",
    date: "YEAR / DATE",
    title: "The Fights, The Silence & The Comebacks",
    description: "Not every chapter is effortless. Somehow, one small conversation can help everything feel familiar again.",
    image: "/memories/photos/photo10.jpeg",
    imageAlt: "A portrait outdoors",
    hue: "264",
  },
  {
    number: "05",
    date: "STILL UNFOLDING",
    title: "Still Making Memories",
    description: "Five years in, there are still plenty of pages left to fill — at our own pace, one day at a time.",
    image: "/memories/photos/photo1.jpeg",
    imageAlt: "A photograph of two friends together",
    hue: "343",
  },
];

export interface MemoryClip {
  title: string;
  caption: string;
  src: string;
  poster: string;
}

export const friendshipStartDate = ""; // Set to YYYY-MM-DD when you know the date.

export const starMessages = [
  { title: "Your Presence", highlight: "YOU MAKE ORDINARY DAYS SPECIAL.", message: "You probably don't realise this, Nandhu, but sometimes just talking to you makes an ordinary day feel a little better. It's funny how one person can become such a familiar part of everyday life." },
  { title: "Our Conversations", highlight: "EVERY CONVERSATION BECOMES A MEMORY.", message: "From serious discussions to the most meaningless conversations ever, we've somehow managed to talk about everything and nothing. And honestly, those random conversations are some of my favourite memories." },
  { title: "The Delulu Side", highlight: "NEVER STOP BEING DELULU.", message: "Never change your crazy, dramatic, unpredictable Delulu personality. The world already has enough serious people. It needs someone like you!" },
  { title: "Our Little Fights", highlight: "OUR STORY HOLDS EVERY CHAPTER.", message: "We've had disagreements, misunderstandings and moments when neither of us wanted to talk. But those moments are also part of our story. I'm grateful for the understanding we've built along the way." },
  { title: "Five Years", highlight: "FIVE YEARS. COUNTLESS MEMORIES.", message: "Five years of friendship, countless conversations and memories that can't be measured in numbers. I don't know what every future chapter holds, but I'm glad these first chapters have you in them." },
  { title: "Your Dreams", highlight: "I'LL ALWAYS BE CHEERING FOR YOU.", message: "I genuinely hope you achieve everything you've been working towards. I hope one day you look back and feel proud of the person you've become. I'll always be cheering for you." },
];

export const friendshipLetters = [
  { title: "Open when you miss our conversations", highlight: "YOU MAKE ORDINARY DAYS SPECIAL.", message: "Hey Nandhu!\n\nMissing our conversations? 😂\n\nGo through our old chats if you want. You'll probably find something embarrassing, something funny or something that makes you wonder how we even became this weird.\n\nNo matter how busy life gets, I hope we never lose the ability to have those random conversations that make time disappear.\n\nAnd yes, you still owe me many more conversations!" },
  { title: "Open when you're feeling low", highlight: "YOU ARE STRONGER THAN YOU THINK.", message: "Hey Delulu,\n\nFirst of all, take a deep breath.\n\nYou don't have to be strong and happy every single day. It's okay to have difficult days. It's okay to feel confused, tired or lost sometimes.\n\nJust remember that one bad day doesn't define your life.\n\nYou're capable of so much more than you sometimes give yourself credit for. Be patient with yourself, keep moving forward and never underestimate your own strength.\n\nAnd please don't forget to smile. It suits you!" },
  { title: "Open when you achieve something amazing", highlight: "I KNEW YOU COULD DO IT!", message: "NANDHUUUU! 🎉\n\nI hope you're celebrating yourself properly because you deserve every bit of happiness that comes with your achievements.\n\nKeep dreaming bigger. Keep working harder. Don't let anyone make you doubt your potential.\n\nAnd remember, this is just one chapter. There are so many more achievements waiting for you.\n\nProud of you, Delulu!" },
  { title: "Open when you need a reason to smile", highlight: "YOU MEAN MORE THAN YOU REALISE.", message: "HELLOOOO, MADAM DELULU! 😂\n\nAre you smiling yet?\n\nIf not, remember that you're dealing with someone who has voluntarily tolerated your drama, your moods, your teasing and your unlimited supply of randomness for five years.\n\nThat's a pretty impressive achievement, honestly.\n\nNow stop being serious for a moment and SMILE!" },
];

export const surpriseBoxes = [
  { title: "Certified Irritation Specialist", message: "Congratulations!\n\nYou've officially received the award for:\n• Most unpredictable conversations.\n• Unlimited dramatic expressions.\n• Professional-level teasing.\n• Making normal situations unnecessarily complicated.\n\nAnd somehow, despite all this, you're still one of my favourite people to talk to.\n\nKeep irritating me, Delulu! 😂" },
  { title: "Five Years in One Little Box", message: "Five years cannot fit inside one box.\n\nNot the conversations, not the laughter, not the silly arguments, not the misunderstandings and definitely not all the memories.\n\nBut if I could preserve one thing from these five years, it would be the feeling of having a friendship where even ordinary moments became worth remembering.\n\nThank you for being part of that." },
  { title: "Something I Don't Say Often", message: "Nandhu,\n\nI may not always express it properly, but I genuinely appreciate you.\n\nThank you for the conversations, the laughter, the patience, the memories and even the moments when we didn't agree.\n\nYou have been a meaningful part of my life, and I hope you never underestimate how much your friendship is appreciated.\n\nI'm really glad we became friends." },
];

export const futureCapsuleHighlight = "HEY NANDHU, I HOPE LIFE IS BEAUTIFUL FOR YOU.";
export const futureCapsuleMessage = "If you're reading this years later, I hope life has treated you beautifully.\n\nI hope you've achieved the dreams you once talked about. I hope you're doing something that makes you genuinely happy. I hope you've travelled, explored, experienced new things and created countless beautiful memories.\n\nMaybe life has become busier. Maybe our conversations aren't as frequent as they used to be. Maybe we've both changed in ways we can't imagine today.\n\nBut I hope you never forget this version of us.\n\nThe random conversations, the silly fights, the laughter, the teasing and all those ordinary days that somehow became special.\n\nWherever life takes you, I hope you keep that beautiful smile.\n\nAnd one more thing...\n\nNEVER STOP BEING DELULU. The world isn't ready for a serious Nandhu! 😂\n\nWith lots of memories,\nYour Best Friend.";

export const finaleMessage = "Some people enter our lives and become part of our everyday stories.\n\nFive years ago, I couldn't have imagined all the conversations, laughter, arguments, memories and little moments that would eventually become part of our friendship.\n\nYOU ARE A BEAUTIFUL PART OF MY STORY.\n\nWe've grown, changed, disagreed, laughed and made memories along the way.\n\nAnd today, I just want to celebrate YOU.\n\nNot just because it's your birthday, but because you deserve to be celebrated.\n\nTo my favourite Delulu,\n\nKeep smiling. Keep dreaming. Keep growing. Keep irritating everyone around you.\n\nAnd never stop being YOU.\n\nHere's to more laughter, more memories and many more beautiful chapters ahead.\n\n— Your Best Friend";

export const memoryClips: MemoryClip[] = [
  {
    title: "The Random Conversations",
    caption: "A little window into one of our conversations.",
    src: "/memories/videos/portrait/video1.mp4",
    poster: "/memories/photos/photo18.jpeg",
  },
  {
    title: "The Unforgettable Smiles",
    caption: "A familiar face, a familiar kind of moment.",
    src: "/memories/videos/portrait/video2.mp4",
    poster: "/memories/photos/photo15.jpeg",
  },
  {
    title: "Just Us Being Us",
    caption: "One more little moment worth keeping.",
    src: "/memories/videos/portrait/video5.mp4",
    poster: "/memories/photos/photo26.jpeg",
  },
];

export const birthdayPhotos = [
  { src: "/memories/photos/photo1.jpeg", alt: "A photograph of two friends together", title: "Together, in a little moment" },
  { src: "/memories/photos/photo3.jpeg", alt: "A close portrait photograph", title: "A familiar smile" },
  { src: "/memories/photos/photo7.jpeg", alt: "A portrait photograph", title: "A little snapshot" },
  { src: "/memories/photos/photo10.jpeg", alt: "A portrait outdoors", title: "A moment outside" },
  { src: "/memories/photos/photo11.jpeg", alt: "A full-length portrait outdoors", title: "A quiet outdoor moment" },
  { src: "/memories/photos/photo15.jpeg", alt: "A photograph of two friends together", title: "Side by side" },
  { src: "/memories/photos/photo17.jpeg", alt: "A portrait outdoors", title: "A sunlit snapshot" },
  { src: "/memories/photos/photo18.jpeg", alt: "A close portrait photograph", title: "A soft little moment" },
  { src: "/memories/photos/photo19.jpeg", alt: "A photograph of a hand holding a flower", title: "A flower and a memory" },
  { src: "/memories/photos/photo21.jpeg", alt: "A close portrait photograph", title: "A candid smile" },
  { src: "/memories/photos/photo22.jpeg", alt: "A portrait photograph outdoors", title: "A day in the open air" },
  { src: "/memories/photos/photo23.jpeg", alt: "A close portrait photograph", title: "A face I know by heart" },
  { src: "/memories/photos/photo24.jpeg", alt: "A portrait photograph", title: "A bright little snapshot" },
  { src: "/memories/photos/photo26.jpeg", alt: "A photograph of two friends together", title: "Us, together" },
];
