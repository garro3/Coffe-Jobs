DROP TABLE IF EXISTS `applications`;
DROP TABLE IF EXISTS `jobs`;
DROP TABLE IF EXISTS `users`;
DROP TABLE IF EXISTS `companies`;

CREATE TABLE `users` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `lastname` varchar(100),
  `email` varchar(150) NOT NULL UNIQUE,
  `password_hash` text NOT NULL,
  `role` varchar(20) NOT NULL,
  `num` varchar(15) NOT NULL,
  `profile_image` varchar(255)
);

CREATE TABLE `companies` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `name` varchar(100) NOT NULL UNIQUE,
  `partner` tinyint(1) NOT NULL DEFAULT 0,
  `location` varchar(100),
  `siret` bigint,
  `description` text NOT NULL,
  `approved` tinyint(1) NOT NULL DEFAULT 0,
  `email` varchar(150) NOT NULL UNIQUE,
  `password_hash` text NOT NULL,
  `role` varchar(20) NOT NULL,
  `profile_image` varchar(255)
);

CREATE TABLE `jobs` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `title` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `salary` int NOT NULL,
  `location` varchar(100),
  `company_id` int NOT NULL,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE
);

CREATE TABLE `applications` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `message` text NOT NULL,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `user_id` int NOT NULL,
  `job_id` int NOT NULL,
  FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  FOREIGN KEY (`job_id`) REFERENCES `jobs` (`id`) ON DELETE CASCADE
);

INSERT INTO `users` (name, lastname, email, password_hash, role, num, profile_image) VALUES
('Admin', 'Principal', 'admin@joboard.com', '$2b$10$aypGEFuUJ.ncLYXC2LmtmuIzXpK.NjEtZ0kIVtWUjMpOe/qCTh9u6', 'admin', '+33601020304', NULL),
('Super', 'Admin', 'superadmin@joboard.com', '$2b$10$aypGEFuUJ.ncLYXC2LmtmuIzXpK.NjEtZ0kIVtWUjMpOe/qCTh9u6', 'admin', '+33601020305', NULL),
('Emily', 'Johnson', 'emily.johnson@email.com', '$2b$10$aypGEFuUJ.ncLYXC2LmtmuIzXpK.NjEtZ0kIVtWUjMpOe/qCTh9u6', 'applicant', '+33612345678', NULL),
('Michael', 'Smith', 'michael.smith@email.com', '$2b$10$aypGEFuUJ.ncLYXC2LmtmuIzXpK.NjEtZ0kIVtWUjMpOe/qCTh9u6', 'applicant', '+33623456789', NULL),
('Sarah', 'Williams', 'sarah.williams@email.com', '$2b$10$aypGEFuUJ.ncLYXC2LmtmuIzXpK.NjEtZ0kIVtWUjMpOe/qCTh9u6', 'applicant', '+33634567890', NULL),
('David', 'Brown', 'david.brown@email.com', '$2b$10$aypGEFuUJ.ncLYXC2LmtmuIzXpK.NjEtZ0kIVtWUjMpOe/qCTh9u6', 'applicant', '+33645678901', NULL),
('Jessica', 'Davis', 'jessica.davis@email.com', '$2b$10$aypGEFuUJ.ncLYXC2LmtmuIzXpK.NjEtZ0kIVtWUjMpOe/qCTh9u6', 'applicant', '+33656789012', NULL),
('James', 'Wilson', 'james.wilson@email.com', '$2b$10$aypGEFuUJ.ncLYXC2LmtmuIzXpK.NjEtZ0kIVtWUjMpOe/qCTh9u6', 'applicant', '+33667890123', NULL);

INSERT INTO `companies` (name, partner, location, siret, description, approved, email, password_hash, role, profile_image) VALUES
('TechVision', 1, 'Paris', 12345678901234, 'Leading company in web and mobile development, specialized in innovative solutions for startups and large corporations', 1, 'contact@techvision.fr', '$2b$10$aypGEFuUJ.ncLYXC2LmtmuIzXpK.NjEtZ0kIVtWUjMpOe/qCTh9u6', 'recrutor', NULL),
('DataFlow Analytics', 1, 'Lyon', 23456789012345, 'Data science and artificial intelligence consulting firm, supporting companies in their digital transformation', 1, 'hr@dataflow.fr', '$2b$10$aypGEFuUJ.ncLYXC2LmtmuIzXpK.NjEtZ0kIVtWUjMpOe/qCTh9u6', 'recrutor', NULL),
('GreenTech Solutions', 1, 'Marseille', 34567890123456, 'Pioneer in green technologies and renewable energy, developing sustainable solutions for a better future', 1, 'jobs@greentech.fr', '$2b$10$aypGEFuUJ.ncLYXC2LmtmuIzXpK.NjEtZ0kIVtWUjMpOe/qCTh9u6', 'recrutor', NULL),
('CloudSphere', 1, 'Toulouse', 45678901234567, 'Expert in cloud solutions and DevOps infrastructure for businesses of all sizes', 1, 'recruitment@cloudsphere.fr', '$2b$10$aypGEFuUJ.ncLYXC2LmtmuIzXpK.NjEtZ0kIVtWUjMpOe/qCTh9u6', 'recrutor', NULL),
('CyberSecure Pro', 0, 'Nantes', 56789012345678, 'Cybersecurity and data protection specialist for sensitive organizations', 0, 'contact@cybersecure.fr', '$2b$10$aypGEFuUJ.ncLYXC2LmtmuIzXpK.NjEtZ0kIVtWUjMpOe/qCTh9u6', 'recrutor', NULL);

INSERT INTO `jobs` (title, description, salary, location, company_id) VALUES
('Full Stack Developer React/Node.js', 'We are looking for a passionate developer to join our team. You will work on innovative projects using React, Node.js and MongoDB. Minimum 3 years of experience required.', 45000, 'Paris', 1),
('Mobile Developer Flutter', 'Cross-platform mobile application development with Flutter. Participation in all phases of development, from design to production deployment.', 42000, 'Paris', 1),
('Lead Backend Developer', 'As Lead Developer, you will manage a team of 5 developers and participate in the technical architecture of our solutions. Stack: Node.js, PostgreSQL, Redis.', 60000, 'Paris', 1),
('Senior Data Scientist', 'Big data analysis and machine learning model development. Proficiency in Python, TensorFlow and scikit-learn essential.', 55000, 'Lyon', 2),
('Data Engineer', 'Building and maintaining data pipelines. Experience with Apache Spark, Airflow and Big Data architectures desired.', 48000, 'Lyon', 2),
('Business Intelligence Analyst', 'Creating dashboards and reports to support decision-making. Expertise in SQL, Power BI and Tableau required.', 40000, 'Lyon', 2),
('Renewable Energy Engineer', 'Design and optimization of photovoltaic and wind systems. Engineering degree and minimum 2 years of experience.', 47000, 'Marseille', 3),
('Smart Grid Project Manager', 'Management of smart grid projects. Coordination of technical teams and client relations.', 52000, 'Marseille', 3),
('DevOps Engineer', 'Implementation and management of cloud infrastructures (AWS, Azure). Deployment automation with Kubernetes and Terraform.', 50000, 'Toulouse', 4),
('Cloud Solutions Architect', 'Design of scalable and secure cloud architectures. AWS Solutions Architect certification desired.', 65000, 'Toulouse', 4),
('SRE Site Reliability Engineer', 'Ensure availability and performance of our cloud services. Experience with monitoring, observability and incident management.', 58000, 'Toulouse', 4),
('Cybersecurity Analyst', 'Security threat monitoring and analysis. Conducting audits and penetration tests. CISSP or CEH certifications appreciated.', 46000, 'Nantes', 5),
('IT Security Consultant', 'IT security consulting for our clients. Conducting security audits and GDPR compliance support.', 51000, 'Nantes', 5);

INSERT INTO `applications` (message, user_id, job_id) VALUES
('Hello, I am very interested in this Full Stack developer position. I have 4 years of experience with React and Node.js and would be delighted to contribute to your innovative projects.', 3, 1),
('Passionate about mobile development, I am applying for the Flutter position. My portfolio demonstrates my ability to create high-performance and elegant applications.', 5, 2),
('With 6 years of experience in data science, I would like to join your team. I have worked on prediction and classification projects using TensorFlow.', 4, 4),
('I am applying for the Data Engineer position. My expertise in Spark and experience in building pipelines will allow me to be quickly operational.', 6, 5),
('Renewable energy engineer with 3 years of experience, I am motivated by your sustainable development mission and want to bring my skills to your projects.', 7, 7),
('As an experienced project manager in the smart grid field, I believe I can effectively contribute to your energy innovation initiatives.', 8, 8),
('AWS Solutions Architect certified, I am applying for the cloud architect position. I have designed several scalable architectures for major corporations.', 4, 10),
('My DevOps skills and passion for automation make me the ideal candidate for this position. I use Kubernetes and Terraform daily.', 3, 9),
('Cybersecurity analyst with CEH certification, I want to put my skills at the service of protecting your critical infrastructures.', 6, 12),
('Developer passionate about technical leadership, I am applying to lead your backend team. My experience in software architecture will be a major asset.', 8, 3),
('I am very interested in the Business Intelligence Analyst position. My proficiency in Power BI and analytical skills will allow me to create relevant dashboards.', 5, 6),
('IT security consultant with 5 years of experience in audit and GDPR compliance, I want to join your team to support your clients in their security needs.', 7, 13);