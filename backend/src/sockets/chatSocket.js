const pool = require('../config/db');

module.exports = function(io) {
    io.on('connection', (socket) => {
        console.log('User connected:', socket.id);

        socket.on('join', (userId) => {
            socket.join(`user_${userId}`);
            console.log(`User ${userId} joined their room`);
        });

        socket.on('sendMessage', async (data) => {
            const { conversation_id, sender_id, receiver_id, body, type } = data;
            try {
                const [result] = await pool.query(
                    'INSERT INTO messages (conversation_id, sender_id, body, type) VALUES (?, ?, ?, ?)',
                    [conversation_id, sender_id, body, type || 'text']
                );
                
                await pool.query(
                    'UPDATE conversations SET last_message_at = NOW() WHERE conversation_id = ?',
                    [conversation_id]
                );

                const message = {
                    message_id: result.insertId,
                    conversation_id,
                    sender_id,
                    body,
                    type: type || 'text',
                    sent_at: new Date()
                };

                io.to(`user_${receiver_id}`).emit('newMessage', message);
                
                await pool.query(
                    `INSERT INTO notifications (user_id, type, title, body, ref_id, ref_type) 
                     VALUES (?, 'message', 'New Message', ?, ?, 'conversation')`,
                    [receiver_id, 'You have a new message', conversation_id]
                );

            } catch (error) {
                console.error('Socket sendMessage error:', error);
            }
        });

        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });
    });
};
