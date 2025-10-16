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



INSERT INTO companies (name, location, description) VALUES
('TechCorp', 'Paris', 'Entreprise spécialisée en technologies web'),
('DataSolutions', 'Lyon', 'Solutions data et analytics'),
('GreenEnergy', 'Marseille', 'Énergies renouvelables et durables');

-- Jobs
INSERT INTO jobs (title, description, salary, location, company_id) VALUES
('Développeur Web', 'Développement d\'applications web en Ruby on Rails', 40000, 'Paris', 1),
('Data Analyst', 'Analyse et visualisation de données', 38000, 'Lyon', 2),
('Ingénieur Énergie', 'Conception de solutions énergétiques', 45000, 'Marseille', 3);

-- Users
INSERT INTO users (name, email, password_hash, role, num) VALUES
('Clément', 'clement@example.com', 'hashedpassword123', 'candidate', 1),
('Alice', 'alice@example.com', 'hashedpassword456', 'recruiter', 2),
('Bob', 'bob@example.com', 'hashedpassword789', 'candidate', 3);

-- Applications
INSERT INTO applications (message, user_id, job_id) VALUES
('Je suis très intéressé par ce poste', 1, 1),
('Je pense avoir les compétences requises', 3, 2);