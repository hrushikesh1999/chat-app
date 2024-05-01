let messages = [
    {
        id: "1",
        chat_id: "1",
        content: "hi",
        sender_id: "1", // Rohit
        recipient_id: "2", // Aisha
        created_at: "2024-05-01T04:14:45.614Z",
        read: true
    },
    {
        id: "2",
        chat_id: "1",
        content: "whatsup",
        sender_id: "2", // Aisha
        recipient_id: "1", // Rohit
        created_at: "2024-05-02T10:14:45.614Z",
        read: true
    },
    // Rohit & David
    {
        id: "3",
        chat_id: "2",
        content: "Hey David, are you coming to the game tonight?",
        sender_id: "1",
        recipient_id: "3",
        created_at: "2024-05-03T08:30:00.000Z",
        read: false
    },
    {
        id: "4",
        chat_id: "2",
        content: "Yes Rohit, see you there!",
        sender_id: "3",
        recipient_id: "1",
        created_at: "2024-05-03T08:35:00.000Z",
        read: false
    },
    // Emily & Mohit
    {
        id: "5",
        chat_id: "3",
        content: "Hi Mohit, did you finish the assignment?",
        sender_id: "4",
        recipient_id: "5",
        created_at: "2024-05-04T09:00:00.000Z",
        read: true
    },
    {
        id: "6",
        chat_id: "3",
        content: "Yes Emily, I sent it to you by email.",
        sender_id: "5",
        recipient_id: "4",
        created_at: "2024-05-04T09:05:00.000Z",
        read: true
    },
    // Sophia & Liam
    {
        id: "7",
        chat_id: "4",
        content: "Good morning Liam!",
        sender_id: "6",
        recipient_id: "7",
        created_at: "2024-05-05T07:45:00.000Z",
        read: true
    },
    {
        id: "8",
        chat_id: "4",
        content: "Morning Sophia!",
        sender_id: "7",
        recipient_id: "6",
        created_at: "2024-05-05T07:46:00.000Z",
        read: true
    },
    // Fatima & Aisha
    {
        id: "9",
        chat_id: "5",
        content: "Aisha, are you free for a call today?",
        sender_id: "8",
        recipient_id: "2",
        created_at: "2024-05-06T12:00:00.000Z",
        read: false
    },
    {
        id: "10",
        chat_id: "5",
        content: "Yes Fatima, let's talk at 2 PM.",
        sender_id: "2",
        recipient_id: "8",
        created_at: "2024-05-06T12:05:00.000Z",
        read: false
    },
    // David & Fatima
    {
        id: "11",
        chat_id: "6",
        content: "Fatima, did you get the documents?",
        sender_id: "3",
        recipient_id: "8",
        created_at: "2024-05-07T14:20:00.000Z",
        read: true
    },
    {
        id: "12",
        chat_id: "6",
        content: "Yes David, thank you!",
        sender_id: "8",
        recipient_id: "3",
        created_at: "2024-05-07T14:21:00.000Z",
        read: true
    },
    // Rohit & Emily
    {
        id: "13",
        chat_id: "7",
        content: "Emily, are you joining the meeting?",
        sender_id: "1",
        recipient_id: "4",
        created_at: "2024-05-08T10:00:00.000Z",
        read: false
    },
    {
        id: "14",
        chat_id: "7",
        content: "Yes Rohit, I'll be there.",
        sender_id: "4",
        recipient_id: "1",
        created_at: "2024-05-08T10:01:00.000Z",
        read: false
    },
    // Mohit & Sophia
    {
        id: "15",
        chat_id: "8",
        content: "Sophia, can you send me the notes?",
        sender_id: "5",
        recipient_id: "6",
        created_at: "2024-05-09T15:30:00.000Z",
        read: true
    },
    {
        id: "16",
        chat_id: "8",
        content: "Sure Mohit, sending now.",
        sender_id: "6",
        recipient_id: "5",
        created_at: "2024-05-09T15:32:00.000Z",
        read: true
    },
    // Liam & Fatima
    {
        id: "17",
        chat_id: "9",
        content: "Fatima, are you coming to the party?",
        sender_id: "7",
        recipient_id: "8",
        created_at: "2024-05-10T18:00:00.000Z",
        read: false
    },
    {
        id: "18",
        chat_id: "9",
        content: "Yes Liam, see you there!",
        sender_id: "8",
        recipient_id: "7",
        created_at: "2024-05-10T18:05:00.000Z",
        read: false
    },
    // Aisha & David
    {
        id: "19",
        chat_id: "10",
        content: "David, can you review my code?",
        sender_id: "2",
        recipient_id: "3",
        created_at: "2024-05-11T11:00:00.000Z",
        read: true
    },
    {
        id: "20",
        chat_id: "10",
        content: "Sure Aisha, I'll check it today.",
        sender_id: "3",
        recipient_id: "2",
        created_at: "2024-05-11T11:05:00.000Z",
        read: true
    },
    {
        id: "21",
        chat_id: "1",
        content: "Hey Rohit, long time no see!",
        sender_id: "2",
        recipient_id: "1",
        created_at: "2024-05-03T08:22:15.614Z",
        read: false
    },
    {
        id: "22",
        chat_id: "2",
        content: "Yo Rohit, are you joining cricket practice today?",
        sender_id: "3",
        recipient_id: "1",
        created_at: "2024-05-03T09:45:11.614Z",
        read: false
    },
    {
        id: "23",
        chat_id: "7",
        content: "Rohit, did you finish the project?",
        sender_id: "4",
        recipient_id: "1",
        created_at: "2024-05-03T11:05:40.614Z",
        read: false
    },
    {
        id: "24",
        chat_id: "11",
        content: "Bhai Rohit, party kab de raha hai?",
        sender_id: "5",
        recipient_id: "1",
        created_at: "2024-05-03T12:20:55.614Z",
        read: true
    },
    {
        id: "25",
        chat_id: "12",
        content: "Hey Rohit! Let’s catch up soon.",
        sender_id: "6",
        recipient_id: "1",
        created_at: "2024-05-03T13:14:22.614Z",
        read: false
    },
    {
        id: "26",
        chat_id: "13",
        content: "Rohit bro, want to hit the gym together?",
        sender_id: "7",
        recipient_id: "1",
        created_at: "2024-05-03T14:01:45.614Z",
        read: true
    },
    {
        id: "27",
        chat_id: "14",
        content: "Salam Rohit, hope you're doing well.",
        sender_id: "8",
        recipient_id: "1",
        created_at: "2024-05-03T15:37:29.614Z",
        read: true
    },
    {
    id: "28",
    chat_id: "15", // NEW chat
    content: "Hey Rohit, wanna join for football tomorrow?",
    sender_id: "9",
    recipient_id: "1",
    created_at: "2024-05-04T08:10:00.000Z",
    read: false
},
{
    id: "29",
    chat_id: "15",
    content: "Sure Ryan, count me in!",
    sender_id: "1",
    recipient_id: "9",
    created_at: "2024-05-04T08:12:00.000Z",
    read: false
},

// Rohit & Meera
{
    id: "30",
    chat_id: "16", // NEW chat
    content: "Hi Rohit, did you check the new project design?",
    sender_id: "10",
    recipient_id: "1",
    created_at: "2024-05-04T09:30:00.000Z",
    read: true
},
{
    id: "31",
    chat_id: "16",
    content: "Yes Meera, looks really good 👍",
    sender_id: "1",
    recipient_id: "10",
    created_at: "2024-05-04T09:35:00.000Z",
    read: true
},

// Rohit & Alex
{
    id: "32",
    chat_id: "17", // NEW chat
    content: "Rohit bro, let’s hit the gym later?",
    sender_id: "11",
    recipient_id: "1",
    created_at: "2024-05-04T10:00:00.000Z",
    read: false
},
{
    id: "33",
    chat_id: "17",
    content: "Sounds good Alex, see you at 7 PM!",
    sender_id: "1",
    recipient_id: "11",
    created_at: "2024-05-04T10:05:00.000Z",
    read: false
},
// Rohit & Nina
{
    id: "34",
    chat_id: "18", // NEW chat
    content: "Hey Rohit, are you joining the music fest?",
    sender_id: "12",
    recipient_id: "1",
    created_at: "2024-05-05T08:45:00.000Z",
    read: false
},
{
    id: "35",
    chat_id: "18",
    content: "Yes Nina! I already got the passes 😎",
    sender_id: "1",
    recipient_id: "12",
    created_at: "2024-05-05T08:50:00.000Z",
    read: false
},

// Rohit & Arjun
{
    id: "36",
    chat_id: "19", // NEW chat
    content: "Rohit, shall we go for a bike ride this weekend?",
    sender_id: "13",
    recipient_id: "1",
    created_at: "2024-05-05T09:15:00.000Z",
    read: true
},
{
    id: "37",
    chat_id: "19",
    content: "Sounds perfect bro, let’s plan Saturday morning 🚴",
    sender_id: "1",
    recipient_id: "13",
    created_at: "2024-05-05T09:20:00.000Z",
    read: true
},

// Rohit & Chloe
{
    id: "38",
    chat_id: "20", // NEW chat
    content: "Good morning Rohit, did you review my PR?",
    sender_id: "14",
    recipient_id: "1",
    created_at: "2024-05-05T10:05:00.000Z",
    read: false
},
{
    id: "39",
    chat_id: "20",
    content: "Morning Chloe, reviewing it right now 👨‍💻",
    sender_id: "1",
    recipient_id: "14",
    created_at: "2024-05-05T10:10:00.000Z",
    read: false
},

// Rohit & Kabir
{
    id: "40",
    chat_id: "21", // NEW chat
    content: "Bhai Rohit, movie tonight?",
    sender_id: "15",
    recipient_id: "1",
    created_at: "2024-05-05T11:00:00.000Z",
    read: true
},
{
    id: "41",
    chat_id: "21",
    content: "Yes Kabir, let’s book for 9 PM 🍿",
    sender_id: "1",
    recipient_id: "15",
    created_at: "2024-05-05T11:05:00.000Z",
    read: true
}

];

module.exports = messages