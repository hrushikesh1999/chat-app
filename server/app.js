const express = require('express')
const bodyParser = require("body-parser");
const cors = require("cors");
const { v4: uuidv4 } = require('uuid');
const initialUsers = require('./testData/users')
const { getLastMessageByChat, getUnreadCountByChat } = require('./helpers')
const initialChats = require('./testData/chats')
const initialMessages = require('./testData/messages')
const app = express()
const port = 5000

let messages = [...initialMessages]
let users = [...initialUsers]
let chats = [...initialChats]

app.use(cors());
app.options('*', cors());

app.use(bodyParser.json());

app.post('/login', (req, res) => {
    const { username, password } = req.body
    const user = users.find(u => u.username === username)
    if (!user) {
        res.status(404).json({
            success: true,
            msg: "user not found."
        })
    }
    if (user.password === password) {
        res.status(200).json({
            success: true,
            msg: "login successfull.",
            data: user
        })
    } else {
        res.status(200).json({
            success: true,
            msg: "incorrect password."
        })
    }
})

app.get('/chat/all/:userId', (req, res) => {
    const userIdParam = req.params.userId;
    const userId = String(userIdParam); // normalize to string
    const { unread, page = 1, limit = 10 } = req.query;

    const pageNumber = parseInt(page);
    const limitNumber = parseInt(limit);

    // all chat_ids where this user appears
    const userChatIds = [
        ...new Set(
            messages
                .filter(m => String(m.sender_id) === userId || String(m.recipient_id) === userId)
                .map(m => m.chat_id)
        )
    ];

    let data = userChatIds.map(chatId => {
        // all messages for the chat (sorted by created_at to reliably pick last)
        const chatMessages = messages
            .filter(m => m.chat_id === chatId)
            .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));

        const last_message = chatMessages.length ? chatMessages[chatMessages.length - 1] : null;

        // unread count for this user in this chat
        const unread_count = chatMessages.filter(m => String(m.recipient_id) === userId && !m.read).length;

        // gather participants from messages
        const participants = new Set();
        chatMessages.forEach(m => {
            participants.add(String(m.sender_id));
            participants.add(String(m.recipient_id));
        });

        // remove current user -> remaining are the "other" participants
        participants.delete(userId);
        const otherParticipantIds = Array.from(participants); // could be 0 (bad data), 1 (1:1), >1 (group)

        // choose sender_details (for groups we pick the first other participant; adapt if you want group meta)
        let sender_details = null;
        if (otherParticipantIds.length > 0) {
            sender_details = users.find(u => String(u.id) === otherParticipantIds[0]) || null;
        } else if (last_message) {
            // fallback: try using last_message to find a non-user id
            const fallbackId = String(last_message.sender_id) === userId ? String(last_message.recipient_id) : String(last_message.sender_id);
            sender_details = users.find(u => String(u.id) === fallbackId) || null;
        } else {
            sender_details = null;
        }

        // optional: helpful debug log when sender_details is missing
        if (!sender_details) {
            console.warn(`No sender_details for chat ${chatId}. otherParticipantIds=${JSON.stringify(otherParticipantIds)}, last_message=${JSON.stringify(last_message)}`);
        }

        return {
            id: chatId,
            sender_details, // either user object or null
            last_message,
            unread_count
        };
    });

    if (unread === "true") {
        data = data.filter(x => x.unread_count > 0);
    }

    // pagination
    const startIndex = (pageNumber - 1) * limitNumber;
    const endIndex = startIndex + limitNumber;
    const paginatedData = data.slice(startIndex, endIndex);

    res.status(200).json({
        success: true,
        data: paginatedData,
        page: pageNumber,
        limit: limitNumber,
        totalPages: Math.ceil(data.length / limitNumber),
        totalItems: data.length
    });
});


app.get('/message/:chatId', (req, res) => {
    const { chatId } = req.params
    const { page = 1, limit = 10 } = req.query;

    const pageNumber = parseInt(page);
    const limitNumber = parseInt(limit);

    const chatMessages = messages.filter(x => x.chat_id === chatId)

    chatMessages.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    const startIndex = (pageNumber - 1) * limitNumber;
    const endIndex = startIndex + limitNumber;
    const paginatedMessages = chatMessages.slice(startIndex, endIndex);

    res.status(200).json({
        success: true,
        page: pageNumber,
        limit: limitNumber,
        totalPages: Math.ceil(chatMessages.length / limitNumber),
        totalItems: chatMessages.length,
        data: paginatedMessages
    })
})

app.get('/messages/after/:chatId/:lastMessageId', (req, res) => {
    const { chatId, lastMessageId } = req.params;
    const lastMsg = messages.find(m => m.id === lastMessageId)
    const newMessages = messages.filter(message => message.chat_id === chatId && new Date(message.created_at) > new Date(lastMsg.created_at));
    newMessages.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    res.status(200).json({ success: true, data: newMessages });
});

app.post('/message', (req, res) => {
    const message = req.body
    const newMessage = { ...message, id: uuidv4(), read: false }
    messages.push(newMessage)
    res.status(200).json({
        success: true,
        msg: "msg sent successfully."
    })
})

app.patch('/message/read', (req, res) => {
    const { messageIds, read } = req.body
    messages = messages.map(msg => {
        if (messageIds.includes(msg.id)) {
            return { ...msg, read };
        }
        return msg;
    });
    res.status(200).json({
        success: true,
        msg: "status updated successfully."
    })
})


app.listen(port, () => {
    console.log(`App listening on port ${port}`)
})