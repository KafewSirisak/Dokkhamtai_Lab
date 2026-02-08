-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               10.4.32-MariaDB - mariadb.org binary distribution
-- Server OS:                    Win64
-- HeidiSQL Version:             12.14.0.7165
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Dumping database structure for patient
CREATE DATABASE IF NOT EXISTS `patient` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */;
USE `patient`;

-- Dumping structure for table patient.access_log
CREATE TABLE IF NOT EXISTS `access_log` (
  `log_id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) DEFAULT NULL,
  `action` varchar(100) DEFAULT NULL,
  `action_time` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`log_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `access_log_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `user_account` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.access_log: ~0 rows (approximately)

-- Dumping structure for table patient.chemistry
CREATE TABLE IF NOT EXISTS `chemistry` (
  `order_id` int(11) NOT NULL,
  `fbs` varchar(20) DEFAULT NULL,
  `bs` varchar(20) DEFAULT NULL,
  `bun` varchar(20) DEFAULT NULL,
  `dtx` varchar(20) DEFAULT NULL,
  `creatinine_egfr` varchar(20) DEFAULT NULL,
  `uric_acid` varchar(20) DEFAULT NULL,
  `hba1c` varchar(20) DEFAULT NULL,
  `lipid_profile` varchar(20) DEFAULT NULL,
  `cholesterol` varchar(20) DEFAULT NULL,
  `triglyceride` varchar(20) DEFAULT NULL,
  `hdl` varchar(20) DEFAULT NULL,
  `ldl` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`order_id`),
  CONSTRAINT `chemistry_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `order_request` (`order_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.chemistry: ~0 rows (approximately)

-- Dumping structure for table patient.hematology
CREATE TABLE IF NOT EXISTS `hematology` (
  `order_id` int(11) NOT NULL,
  `cbc` varchar(20) DEFAULT NULL,
  `hct` varchar(20) DEFAULT NULL,
  `esr` varchar(20) DEFAULT NULL,
  `dcip` varchar(20) DEFAULT NULL,
  `of` varchar(20) DEFAULT NULL,
  `g6pd` varchar(20) DEFAULT NULL,
  `microfilaria` varchar(20) DEFAULT NULL,
  `malaria_film` varchar(20) DEFAULT NULL,
  `reticulocyte_count` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`order_id`),
  CONSTRAINT `hematology_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `order_request` (`order_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.hematology: ~0 rows (approximately)

-- Dumping structure for table patient.immunology
CREATE TABLE IF NOT EXISTS `immunology` (
  `order_id` int(11) NOT NULL,
  `scrub_typhus` varchar(20) DEFAULT NULL,
  `sputum_cs` varchar(20) DEFAULT NULL,
  `urine_cs` varchar(20) DEFAULT NULL,
  `pus_cs` varchar(20) DEFAULT NULL,
  `csf_cs` varchar(20) DEFAULT NULL,
  `stool_cs` varchar(20) DEFAULT NULL,
  `pleural_cs` varchar(20) DEFAULT NULL,
  `synovial_cs` varchar(20) DEFAULT NULL,
  `ascitic_cs` varchar(20) DEFAULT NULL,
  `hemo_automate` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`order_id`),
  CONSTRAINT `immunology_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `order_request` (`order_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.immunology: ~0 rows (approximately)

-- Dumping structure for table patient.order_request
CREATE TABLE IF NOT EXISTS `order_request` (
  `order_id` int(11) NOT NULL AUTO_INCREMENT,
  `hn` varchar(9) DEFAULT NULL,
  `staff_name` varchar(100) DEFAULT NULL,
  `staff_lastname` varchar(100) DEFAULT NULL,
  `order_datetime` datetime DEFAULT NULL,
  `priority` varchar(20) DEFAULT NULL,
  `status` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`order_id`),
  KEY `hn` (`hn`),
  CONSTRAINT `order_request_ibfk_1` FOREIGN KEY (`hn`) REFERENCES `patient` (`hn`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.order_request: ~0 rows (approximately)

-- Dumping structure for table patient.patient
CREATE TABLE IF NOT EXISTS `patient` (
  `hn` varchar(9) NOT NULL,
  `patient_name` varchar(100) NOT NULL,
  `patient_lastname` varchar(100) NOT NULL,
  `gender` varchar(10) NOT NULL,
  `birthdate` date NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `type` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`hn`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.patient: ~1 rows (approximately)
REPLACE INTO `patient` (`hn`, `patient_name`, `patient_lastname`, `gender`, `birthdate`, `phone`, `type`) VALUES
	('000055555', 'พงศกร', 'นอนในคาบ', 'ชาย', '2004-09-04', '0812345678', 'กำลังตรวจ');

-- Dumping structure for table patient.report
CREATE TABLE IF NOT EXISTS `report` (
  `report_id` int(11) NOT NULL AUTO_INCREMENT,
  `order_id` int(11) DEFAULT NULL,
  `approver_id` varchar(20) DEFAULT NULL,
  `report_time` datetime DEFAULT NULL,
  `report_status` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`report_id`),
  KEY `order_id` (`order_id`),
  KEY `approver_id` (`approver_id`),
  CONSTRAINT `report_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `order_request` (`order_id`),
  CONSTRAINT `report_ibfk_2` FOREIGN KEY (`approver_id`) REFERENCES `staff` (`staff_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.report: ~0 rows (approximately)

-- Dumping structure for table patient.specimen
CREATE TABLE IF NOT EXISTS `specimen` (
  `specimen_id` int(11) NOT NULL AUTO_INCREMENT,
  `order_id` int(11) DEFAULT NULL,
  `specimen_type` varchar(50) DEFAULT NULL,
  `collection_time` datetime DEFAULT NULL,
  `collector` varchar(100) DEFAULT NULL,
  `specimen_status` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`specimen_id`),
  KEY `order_id` (`order_id`),
  CONSTRAINT `specimen_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `order_request` (`order_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.specimen: ~0 rows (approximately)

-- Dumping structure for table patient.staff
CREATE TABLE IF NOT EXISTS `staff` (
  `staff_id` varchar(20) NOT NULL,
  `name` varchar(100) NOT NULL,
  `lastname` varchar(100) NOT NULL,
  `department` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`staff_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.staff: ~0 rows (approximately)

-- Dumping structure for table patient.statistics
CREATE TABLE IF NOT EXISTS `statistics` (
  `stat_id` int(11) NOT NULL AUTO_INCREMENT,
  `order_id` int(11) DEFAULT NULL,
  `generated_time` datetime DEFAULT current_timestamp(),
  `summary_data` text DEFAULT NULL,
  PRIMARY KEY (`stat_id`),
  KEY `order_id` (`order_id`),
  CONSTRAINT `statistics_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `order_request` (`order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.statistics: ~0 rows (approximately)

-- Dumping structure for table patient.test_master
CREATE TABLE IF NOT EXISTS `test_master` (
  `test_id` int(11) NOT NULL AUTO_INCREMENT,
  `test_name` varchar(100) NOT NULL,
  `reference_range` varchar(100) DEFAULT NULL,
  `unit` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`test_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.test_master: ~0 rows (approximately)

-- Dumping structure for table patient.test_result
CREATE TABLE IF NOT EXISTS `test_result` (
  `result_id` int(11) NOT NULL AUTO_INCREMENT,
  `specimen_id` int(11) DEFAULT NULL,
  `test_id` int(11) DEFAULT NULL,
  `result_value` varchar(50) DEFAULT NULL,
  `abnormal_flag` char(1) DEFAULT NULL,
  `analysis_time` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`result_id`),
  KEY `specimen_id` (`specimen_id`),
  KEY `test_id` (`test_id`),
  CONSTRAINT `test_result_ibfk_1` FOREIGN KEY (`specimen_id`) REFERENCES `specimen` (`specimen_id`),
  CONSTRAINT `test_result_ibfk_2` FOREIGN KEY (`test_id`) REFERENCES `test_master` (`test_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.test_result: ~0 rows (approximately)

-- Dumping structure for table patient.user_account
CREATE TABLE IF NOT EXISTS `user_account` (
  `user_id` int(11) NOT NULL AUTO_INCREMENT,
  `staff_id` varchar(20) DEFAULT NULL,
  `username` varchar(50) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `username` (`username`),
  KEY `staff_id` (`staff_id`),
  CONSTRAINT `user_account_ibfk_1` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`staff_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.user_account: ~0 rows (approximately)

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
