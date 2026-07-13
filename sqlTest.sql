
-- Users Table (Populated via Clerk Webhook upon registration)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    clerk_id VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Daily Energy and Mood Logs
CREATE TABLE energy_logs (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(255) REFERENCES users(clerk_id) ON DELETE CASCADE,
    log_date DATE NOT NULL UNIQUE,
    current_battery INT CHECK (current_battery BETWEEN 0 AND 100),
    mood_score INT CHECK (mood_score BETWEEN 1 AND 10)
);

-- Detailed Social Engagements
CREATE TABLE social_interactions (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(255) REFERENCES users(clerk_id) ON DELETE CASCADE,
    interaction_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    duration_minutes INT NOT NULL,
    relationship_category VARCHAR(50) NOT NULL, -- 'Work', 'Family', etc.
    custom_name VARCHAR(100) NULL,
    drain_score INT CHECK (drain_score BETWEEN -5 AND 5)
);





get battery, SOCIAL INTRACTION, Mood display, 