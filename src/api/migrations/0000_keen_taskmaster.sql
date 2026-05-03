CREATE TABLE `campaigns` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`goal` text NOT NULL,
	`platforms` text NOT NULL,
	`status` text DEFAULT 'draft' NOT NULL,
	`start_date` text,
	`end_date` text,
	`budget` real,
	`target_audience` text,
	`tone` text,
	`notes` text,
	`posts_created` integer DEFAULT 0,
	`posts_published` integer DEFAULT 0,
	`created_at` text DEFAULT '' NOT NULL,
	`updated_at` text DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE TABLE `chat_messages` (
	`id` text PRIMARY KEY NOT NULL,
	`role` text NOT NULL,
	`content` text NOT NULL,
	`tool_calls` text,
	`metadata` text,
	`created_at` text DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE TABLE `content_ideas` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`description` text,
	`platform` text,
	`content_type` text,
	`viral_score` real,
	`hook` text,
	`status` text DEFAULT 'idea',
	`campaign_id` text,
	`created_at` text DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE TABLE `posts` (
	`id` text PRIMARY KEY NOT NULL,
	`campaign_id` text,
	`platform` text NOT NULL,
	`content_type` text NOT NULL,
	`status` text DEFAULT 'draft' NOT NULL,
	`caption` text,
	`hook` text,
	`hashtags` text,
	`image_url` text,
	`video_script` text,
	`ad_copy` text,
	`is_paid_ad` integer DEFAULT false,
	`scheduled_at` text,
	`published_at` text,
	`platform_post_id` text,
	`engagement_score` real,
	`notes` text,
	`created_at` text DEFAULT '' NOT NULL,
	`updated_at` text DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE TABLE `schedules` (
	`id` text PRIMARY KEY NOT NULL,
	`post_id` text NOT NULL,
	`platform` text NOT NULL,
	`scheduled_at` text NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`published_at` text,
	`error` text,
	`created_at` text DEFAULT '' NOT NULL
);
