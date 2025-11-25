-- Run this on your DigitalOcean Managed MySQL cluster (requires SSL).

use manokan;

CREATE TABLE IF NOT EXISTS `chickens` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `batch_name` VARCHAR(120) NOT NULL,
  `quantity` INT NOT NULL DEFAULT 0,
  `status` VARCHAR(60) NOT NULL DEFAULT 'Healthy',
  `notes` TEXT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

