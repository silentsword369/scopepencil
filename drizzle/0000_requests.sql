CREATE TABLE inquiries(email TEXT PRIMARY KEY, studio TEXT NOT NULL, source TEXT NOT NULL, offer TEXT NOT NULL, submitted TEXT DEFAULT CURRENT_TIMESTAMP);
--> statement-breakpoint
CREATE TABLE activity(day TEXT, action TEXT, source TEXT, events INTEGER DEFAULT 1, PRIMARY KEY(day,action,source));
