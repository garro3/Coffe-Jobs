CREATE TABLE `companies` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `name` varchar(100),
  `location` varchar(100),
  `description` text
);

CREATE TABLE `jobs` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `title` varchar(100),
  `description` text,
  `salary` int,
  `location` varchar(100),
  `company_id` int,
  `created_at` timestamp
);

CREATE TABLE `users` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `name` varchar(100),
  `email` varchar(150),
  `password_hash` text,
  `role` varchar(20),
  `num` int
);

CREATE TABLE `applications` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `message` text,
  `created_at` timestamp,
  `user_id` int,
  `job_id` int
);

ALTER TABLE `jobs` ADD FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`);

ALTER TABLE `applications` ADD FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

ALTER TABLE `applications` ADD FOREIGN KEY (`job_id`) REFERENCES `jobs` (`id`);

ALTER TABLE `applications` ADD FOREIGN KEY (`job_id`) REFERENCES `applications` (`id`);
