CREATE DATABASE IF NOT EXISTS real_estate_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE real_estate_db;

CREATE TABLE users ( user_id INT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(255) NOT NULL UNIQUE, password_hash VARCHAR(255) NOT NULL, full_name VARCHAR(150), phone VARCHAR(20), avatar_url TEXT, role ENUM('user','admin') NOT NULL DEFAULT 'user', is_verified BOOLEAN NOT NULL DEFAULT FALSE, is_active BOOLEAN NOT NULL DEFAULT TRUE, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP );
CREATE INDEX idx_users_email ON users(email);

CREATE TABLE otp_tokens ( token_id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, token VARCHAR(10) NOT NULL, purpose ENUM('email_verify','password_reset') NOT NULL, is_used BOOLEAN DEFAULT FALSE, expires_at TIMESTAMP NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, INDEX idx_otp_user (user_id), INDEX idx_otp_token (token), FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE );

CREATE TABLE property_types ( type_id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL UNIQUE, is_active BOOLEAN DEFAULT TRUE );
CREATE TABLE cities ( city_id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(150) NOT NULL UNIQUE, country VARCHAR(100) DEFAULT 'Vietnam', is_active BOOLEAN DEFAULT TRUE );
CREATE TABLE districts ( district_id INT AUTO_INCREMENT PRIMARY KEY, city_id INT NOT NULL, name VARCHAR(150) NOT NULL, zipcode VARCHAR(20), is_active BOOLEAN DEFAULT TRUE, UNIQUE (city_id, name), FOREIGN KEY (city_id) REFERENCES cities(city_id) ON DELETE CASCADE );

CREATE TABLE properties ( property_id INT AUTO_INCREMENT PRIMARY KEY, owner_id INT NOT NULL, type_id INT NOT NULL, district_id INT, title VARCHAR(300) NOT NULL, slug VARCHAR(255) UNIQUE, description TEXT, listing_type ENUM('sale','rent') NOT NULL, address TEXT, price_usd DECIMAL(18,2) NOT NULL, area_m2 DECIMAL(10,2), bedrooms SMALLINT, bathrooms SMALLINT, direction ENUM('north','south','east','west','northeast','northwest','southeast','southwest'), video_url TEXT, mod_status ENUM('pending','approved','rejected') DEFAULT 'pending', listing_status ENUM('active','negotiating','sold','rented','hidden') DEFAULT 'active', created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, FOREIGN KEY (owner_id) REFERENCES users(user_id) ON DELETE CASCADE, FOREIGN KEY (type_id) REFERENCES property_types(type_id), FOREIGN KEY (district_id) REFERENCES districts(district_id) );
ALTER TABLE properties ADD FULLTEXT INDEX idx_properties_fts (title, description);
CREATE INDEX idx_prop_price_area ON properties(price_usd, area_m2);
CREATE INDEX idx_prop_type_district ON properties(type_id, district_id);
CREATE INDEX idx_prop_status ON properties(mod_status, listing_status);
CREATE INDEX idx_prop_rooms ON properties(bedrooms, bathrooms);

CREATE TABLE property_images ( image_id INT AUTO_INCREMENT PRIMARY KEY, property_id INT NOT NULL, image_url TEXT NOT NULL, sort_order SMALLINT DEFAULT 0, uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (property_id) REFERENCES properties(property_id) ON DELETE CASCADE );
CREATE TABLE recently_viewed ( id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, property_id INT NOT NULL, viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, UNIQUE (user_id, property_id), FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE, FOREIGN KEY (property_id) REFERENCES properties(property_id) ON DELETE CASCADE );
CREATE TABLE favorites ( favorite_id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, property_id INT NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, UNIQUE (user_id, property_id), FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE, FOREIGN KEY (property_id) REFERENCES properties(property_id) ON DELETE CASCADE );

CREATE TABLE conversations ( conversation_id INT AUTO_INCREMENT PRIMARY KEY, property_id INT, buyer_id INT NOT NULL, seller_id INT NOT NULL, last_message_at TIMESTAMP, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, UNIQUE (property_id, buyer_id, seller_id), FOREIGN KEY (property_id) REFERENCES properties(property_id) ON DELETE SET NULL, FOREIGN KEY (buyer_id) REFERENCES users(user_id) ON DELETE CASCADE, FOREIGN KEY (seller_id) REFERENCES users(user_id) ON DELETE CASCADE );
CREATE TABLE messages ( message_id INT AUTO_INCREMENT PRIMARY KEY, conversation_id INT NOT NULL, sender_id INT NOT NULL, body TEXT NOT NULL, type ENUM('text','image') DEFAULT 'text', is_read BOOLEAN DEFAULT FALSE, sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (conversation_id) REFERENCES conversations(conversation_id) ON DELETE CASCADE, FOREIGN KEY (sender_id) REFERENCES users(user_id) ON DELETE CASCADE );
CREATE INDEX idx_messages_conversation ON messages(conversation_id, sent_at);

CREATE TABLE notifications ( notification_id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, type VARCHAR(50), title VARCHAR(255), body TEXT, ref_id INT, ref_type VARCHAR(50), is_read BOOLEAN DEFAULT FALSE, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE );
CREATE INDEX idx_notifications_user_read ON notifications(user_id, is_read);

CREATE TABLE reports ( report_id INT AUTO_INCREMENT PRIMARY KEY, reporter_id INT NOT NULL, property_id INT NOT NULL, reason VARCHAR(100), details TEXT, status ENUM('pending','reviewed','dismissed') DEFAULT 'pending', created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (reporter_id) REFERENCES users(user_id) ON DELETE CASCADE, FOREIGN KEY (property_id) REFERENCES properties(property_id) ON DELETE CASCADE );
CREATE TABLE reviews ( review_id INT AUTO_INCREMENT PRIMARY KEY, reviewer_id INT NOT NULL, reviewee_id INT NOT NULL, property_id INT, rating SMALLINT NOT NULL CHECK (rating >= 1 AND rating <= 5), comment TEXT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, UNIQUE (reviewer_id, reviewee_id, property_id), FOREIGN KEY (reviewer_id) REFERENCES users(user_id) ON DELETE CASCADE, FOREIGN KEY (reviewee_id) REFERENCES users(user_id) ON DELETE CASCADE, FOREIGN KEY (property_id) REFERENCES properties(property_id) ON DELETE SET NULL );
CREATE TABLE admin_logs ( log_id INT AUTO_INCREMENT PRIMARY KEY, admin_id INT, action VARCHAR(100), target_type VARCHAR(50), target_id INT, note TEXT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (admin_id) REFERENCES users(user_id) ON DELETE SET NULL );

CREATE TABLE user_preferences ( pref_id INT AUTO_INCREMENT PRIMARY KEY, user_id INT UNIQUE, preferred_currency VARCHAR(10) DEFAULT 'USD', updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE );
CREATE TABLE exchange_rates ( currency_code VARCHAR(10) PRIMARY KEY, rate_to_usd DECIMAL(18, 6) NOT NULL, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP );
