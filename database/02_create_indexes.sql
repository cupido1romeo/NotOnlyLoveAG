-- Performance Indexes for NotOnlyLove
-- Execute this after creating tables

CREATE INDEX idx_users_location ON users(location_lat, location_lng);
CREATE INDEX idx_users_age ON users(age);
CREATE INDEX idx_users_gender ON users(gender);
CREATE INDEX idx_users_looking_for ON users(looking_for_gender);
CREATE INDEX idx_users_registration ON users(is_registration_complete);
CREATE INDEX idx_users_last_active ON users(last_active);

CREATE INDEX idx_photos_user ON photos(user_id);
CREATE INDEX idx_photos_primary ON photos(user_id, is_primary);

CREATE INDEX idx_user_interests_user ON user_interests(user_id);
CREATE INDEX idx_user_interests_interest ON user_interests(interest_id);

CREATE INDEX idx_swipes_swiper ON swipes(swiper_id);
CREATE INDEX idx_swipes_swiped ON swipes(swiped_id);
CREATE INDEX idx_swipes_action ON swipes(swiper_id, action);

CREATE INDEX idx_matches_user1 ON matches(user1_id);
CREATE INDEX idx_matches_user2 ON matches(user2_id);
CREATE INDEX idx_matches_created ON matches(created_at);

CREATE INDEX idx_messages_match ON messages(match_id, created_at);
CREATE INDEX idx_messages_sender ON messages(sender_id);
CREATE INDEX idx_messages_unread ON messages(match_id) WHERE read_at IS NULL;