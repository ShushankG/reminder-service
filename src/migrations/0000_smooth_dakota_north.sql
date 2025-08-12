CREATE TABLE `notification_ticket` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`subject` varchar(255),
	`content` text,
	`recepient_email` varchar(320) NOT NULL,
	`status` enum('PENDING','SUCCESS','FAILED') NOT NULL,
	`notification_time` timestamp NOT NULL,
	CONSTRAINT `notification_ticket_id` PRIMARY KEY(`id`)
);
