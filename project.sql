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
  `chem_test_id` int(11) NOT NULL AUTO_INCREMENT,
  `chem_test_type` varchar(50) NOT NULL DEFAULT '',
  PRIMARY KEY (`chem_test_id`)
) ENGINE=InnoDB AUTO_INCREMENT=1013 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.chemistry: ~12 rows (approximately)
REPLACE INTO `chemistry` (`chem_test_id`, `chem_test_type`) VALUES
	(1001, 'FBS'),
	(1002, 'BS'),
	(1003, 'BUN'),
	(1004, 'DTX'),
	(1005, 'Creatinine + eGFR'),
	(1006, 'Uric Acid'),
	(1007, 'HbA1c'),
	(1008, 'Lipid Profile'),
	(1009, 'Cholesterol'),
	(1010, 'Triglyceride'),
	(1011, 'HDL'),
	(1012, 'LDL');

-- Dumping structure for table patient.health
CREATE TABLE IF NOT EXISTS `health` (
  `hn` varchar(9) NOT NULL,
  `temperature` decimal(4,1) DEFAULT NULL,
  `pulse_rate` int(11) DEFAULT NULL,
  `respiratory_rate` int(11) DEFAULT NULL,
  `blood_pressure` varchar(20) DEFAULT NULL,
  `weight` int(11) DEFAULT NULL,
  `height` int(11) DEFAULT NULL,
  `bmi` decimal(4,2) DEFAULT NULL,
  `blood_group` varchar(5) DEFAULT NULL,
  `u_disease` varchar(50) DEFAULT NULL,
  `medication` varchar(50) DEFAULT NULL,
  `past_surgeries` varchar(100) DEFAULT NULL,
  `drug_allergy` varchar(50) DEFAULT NULL,
  KEY `hn` (`hn`),
  CONSTRAINT `health_ibfk_1` FOREIGN KEY (`hn`) REFERENCES `patient` (`hn`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.health: ~0 rows (approximately)

-- Dumping structure for table patient.hematology
CREATE TABLE IF NOT EXISTS `hematology` (
  `hema_test_id` int(11) NOT NULL AUTO_INCREMENT,
  `hema_test_type` varchar(50) NOT NULL DEFAULT '',
  PRIMARY KEY (`hema_test_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2010 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.hematology: ~9 rows (approximately)
REPLACE INTO `hematology` (`hema_test_id`, `hema_test_type`) VALUES
	(2001, 'CBC'),
	(2002, 'Hct'),
	(2003, 'ESR'),
	(2004, 'DCIP'),
	(2005, 'OF'),
	(2006, 'G-9-PD'),
	(2007, 'Microfilaria'),
	(2008, 'Malaria film (MP)'),
	(2009, 'Reticulocyte count');

-- Dumping structure for table patient.immunology
CREATE TABLE IF NOT EXISTS `immunology` (
  `immu_test_id` int(11) NOT NULL AUTO_INCREMENT,
  `immu_test_type` varchar(50) NOT NULL DEFAULT '',
  PRIMARY KEY (`immu_test_id`)
) ENGINE=InnoDB AUTO_INCREMENT=3011 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.immunology: ~10 rows (approximately)
REPLACE INTO `immunology` (`immu_test_id`, `immu_test_type`) VALUES
	(3001, 'Scrub Typhus'),
	(3002, 'Sputum C/S'),
	(3003, 'Urine C/S'),
	(3004, 'Pus C/S'),
	(3005, 'CSF C/S'),
	(3006, 'Stool C/S'),
	(3007, 'Pleural C/S'),
	(3008, 'Synovial C/S'),
	(3009, 'Ascitic C/S'),
	(3010, 'Hemo Automate');

-- Dumping structure for table patient.lab_test_list
CREATE TABLE IF NOT EXISTS `lab_test_list` (
  `order_id` int(11) NOT NULL AUTO_INCREMENT,
  `lab_test_id` int(11) NOT NULL,
  KEY `FK_lab_test_list_order_request` (`order_id`),
  KEY `FK_lab_test_list_immunology` (`lab_test_id`),
  CONSTRAINT `FK_lab_test_list_chemistry` FOREIGN KEY (`lab_test_id`) REFERENCES `chemistry` (`chem_test_id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  CONSTRAINT `FK_lab_test_list_hematology` FOREIGN KEY (`lab_test_id`) REFERENCES `hematology` (`hema_test_id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  CONSTRAINT `FK_lab_test_list_immunology` FOREIGN KEY (`lab_test_id`) REFERENCES `immunology` (`immu_test_id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  CONSTRAINT `FK_lab_test_list_order_request` FOREIGN KEY (`order_id`) REFERENCES `order_request` (`order_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.lab_test_list: ~0 rows (approximately)

-- Dumping structure for table patient.order_request
CREATE TABLE IF NOT EXISTS `order_request` (
  `order_id` int(11) NOT NULL AUTO_INCREMENT,
  `hn` varchar(9) NOT NULL,
  `order_datetime` datetime NOT NULL,
  `priority` varchar(50) NOT NULL,
  `status` varchar(20) NOT NULL,
  `room` varchar(20) NOT NULL,
  PRIMARY KEY (`order_id`),
  KEY `hn` (`hn`),
  CONSTRAINT `order_request_ibfk_1` FOREIGN KEY (`hn`) REFERENCES `patient` (`hn`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.order_request: ~3 rows (approximately)
REPLACE INTO `order_request` (`order_id`, `hn`, `order_datetime`, `priority`, `status`, `room`) VALUES
	(1, '002135845', '0000-00-00 00:00:00', '', 'ตรวจแล้ว', ''),
	(2, '000055555', '0000-00-00 00:00:00', '', 'กำลังตรวจ', ''),
	(3, '002354869', '0000-00-00 00:00:00', '', 'รอตรวจ', '');

-- Dumping structure for table patient.patient
CREATE TABLE IF NOT EXISTS `patient` (
  `hn` varchar(9) NOT NULL,
  `title` varchar(20) NOT NULL,
  `patient_name` varchar(100) NOT NULL,
  `patient_lastname` varchar(100) NOT NULL,
  `gender` varchar(10) NOT NULL,
  `birthdate` date NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `type` varchar(20) NOT NULL,
  `address` varchar(50) DEFAULT NULL,
  `religion` varchar(50) DEFAULT NULL,
  `nationality` varchar(50) DEFAULT NULL,
  `health_coverage` varchar(50) DEFAULT NULL,
  `appointment` datetime DEFAULT NULL,
  PRIMARY KEY (`hn`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.patient: ~3 rows (approximately)
REPLACE INTO `patient` (`hn`, `title`, `patient_name`, `patient_lastname`, `gender`, `birthdate`, `phone`, `type`, `address`, `religion`, `nationality`, `health_coverage`, `appointment`) VALUES
	('000055555', 'นาย', 'พงศกร', 'นอนในคาบ', 'ชาย', '2004-09-04', '0812345678', 'OPD', NULL, NULL, NULL, NULL, NULL),
	('002135845', 'นางสาว', 'มัฎศิญากรเกศญ์', 'พรหมจารีย์พินาศ', 'หญิง', '2000-12-22', '0953166378', 'IPD', '', NULL, '', NULL, NULL),
	('002354869', 'นาย', 'ลำเทียน', 'จ้องผสมพันธ์', 'ชาย', '2000-01-03', '0848239712', 'OPD', NULL, NULL, NULL, NULL, NULL);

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
  `order_id` int(11) NOT NULL,
  `specimen_type` varchar(50) NOT NULL,
  `collection_time` datetime NOT NULL,
  `specimen_status` varchar(20) NOT NULL,
  PRIMARY KEY (`specimen_id`),
  KEY `order_id` (`order_id`),
  CONSTRAINT `specimen_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `order_request` (`order_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.specimen: ~0 rows (approximately)

-- Dumping structure for table patient.staff
CREATE TABLE IF NOT EXISTS `staff` (
  `staff_id` varchar(20) NOT NULL,
  `title` varchar(20) NOT NULL,
  `name` varchar(100) NOT NULL,
  `lastname` varchar(100) NOT NULL,
  `department` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`staff_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table patient.staff: ~3 rows (approximately)
REPLACE INTO `staff` (`staff_id`, `title`, `name`, `lastname`, `department`, `phone`, `email`) VALUES
	('S001', 'ทนพ.', 'นิธินัย', 'เหินเวหา', 'Laboratory', '0898765432', 'nithinai@gmail.com'),
	('S002', 'ทนพญ.', 'รรรรรร', 'ประจงจิต', 'Laboratory', '0933373535', 'rrrrrr@gmail.com'),
	('S003', 'ทนพ.', 'สมศักดิ์', 'หวังกระแทกคาง', 'Laboratory', '0969696969', 'smashahhh@gmail.com');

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
  `specimen_id` int(11) NOT NULL,
  `result_value` varchar(50) NOT NULL,
  `test_id` int(11) NOT NULL,
  `abnormal_flag` char(1) NOT NULL,
  `analysis_time` datetime NOT NULL DEFAULT current_timestamp(),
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
  `password` varchar(50) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` varchar(20) NOT NULL,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `username` (`username`),
  KEY `staff_id` (`staff_id`),
  CONSTRAINT `user_account_ibfk_1` FOREIGN KEY (`staff_id`) REFERENCES `staff` (`staff_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci ROW_FORMAT=COMPRESSED;

-- Dumping data for table patient.user_account: ~3 rows (approximately)
REPLACE INTO `user_account` (`user_id`, `staff_id`, `username`, `password`, `password_hash`, `role`) VALUES
	(1, 'S001', 'DH_001', 'DH_001_PW', '$2a$12$BU4Yu0S1jEaDotgD0GUFke6h0rINF0.kD1aZwcE51iXr2EiC63k/K', 'Department Head'),
	(2, 'S002', 'MT_001', 'MT_001_PW', '$2a$12$2.ayBiAtwgE8XnD0GNswuuqpz1hl/FN9k3S3DMZbVVRb3neHj9hfm', 'Medical Technologist'),
	(3, 'S003', 'AS_001', 'AS_001_PW', '$2a$12$HrwmYX9m0/Z64vvHz19qU.yPo9Ljo5k4fcjOWGERCsZonkpOoSbWO', 'Assistant');

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
