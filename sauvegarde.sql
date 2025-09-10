-- MySQL dump 10.13  Distrib 8.0.43, for Linux (x86_64)
--
-- Host: localhost    Database: yallabaxnatodolist
-- ------------------------------------------------------
-- Server version	8.0.43-0ubuntu0.24.04.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `BovTache`
--

DROP TABLE IF EXISTS `BovTache`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `BovTache` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nom` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('EN_COURS','TERMINEE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'EN_COURS',
  `user_id` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `BovTache_user_id_fkey` (`user_id`),
  CONSTRAINT `BovTache_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `BovUser` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `BovTache`
--

LOCK TABLES `BovTache` WRITE;
/*!40000 ALTER TABLE `BovTache` DISABLE KEYS */;
INSERT INTO `BovTache` VALUES (1,'todolist','créer un crud ','EN_COURS',1),(2,'nodejs','ttttttttttttttysujud-nsukjfh','EN_COURS',2);
/*!40000 ALTER TABLE `BovTache` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `BovUser`
--

DROP TABLE IF EXISTS `BovUser`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `BovUser` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nom` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prenom` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `login` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `BovUser_login_key` (`login`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `BovUser`
--

LOCK TABLES `BovUser` WRITE;
/*!40000 ALTER TABLE `BovUser` DISABLE KEYS */;
INSERT INTO `BovUser` VALUES (1,'keyta','salif','saliff','salkey'),(2,'Ahmad','dieng','diengg','metdieng');
/*!40000 ALTER TABLE `BovUser` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `_prisma_migrations`
--

DROP TABLE IF EXISTS `_prisma_migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `checksum` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `logs` text COLLATE utf8mb4_unicode_ci,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `applied_steps_count` int unsigned NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `_prisma_migrations`
--

LOCK TABLES `_prisma_migrations` WRITE;
/*!40000 ALTER TABLE `_prisma_migrations` DISABLE KEYS */;
INSERT INTO `_prisma_migrations` VALUES ('2deb6ace-f6b0-44e8-a730-36e00f64c6dc','6cc691cdc44c36d4de410aea96bde0553bed61b72cabe06e937184415aafdb0c','2025-09-09 14:49:22.220','20250909131708_init',NULL,NULL,'2025-09-09 14:49:22.202',1),('37a02c78-1f9b-48cd-9736-92434ea3df96','549944db522eb5a66e13f2d85a7124d6852f3a5c8997d5841d711b6274b8e889','2025-09-09 14:49:21.886','20250909090915_init',NULL,NULL,'2025-09-09 14:49:21.860',1),('3bf67286-b512-47fa-9268-6567ef36142d','d4af4d1e6477939387c5fbf423f8a0770d2cfee635be997e2cabd4a52c9b2ec6','2025-09-09 14:49:22.199','20250909131056_init',NULL,NULL,'2025-09-09 14:49:22.099',1),('46487701-de7c-4127-a68b-eed06a1e1fd5','f5b2fb48de8d239ff9c8652547ac3134abe3bed1ae78ab86683ae4f1d77fdf35','2025-09-09 14:49:21.919','20250909111311_init',NULL,NULL,'2025-09-09 14:49:21.890',1),('67f57368-d2ea-4f2a-9c2e-6caa3db0d1ce','ef7c70b2615eb003e9143a7f15f6297b77b63ee1b47e7e777742e03f43c803a4','2025-09-09 14:49:22.095','20250909115821_init',NULL,NULL,'2025-09-09 14:49:22.042',1),('ef0cdfb3-5d03-40e8-b809-69fbe0da0408','0eaefd5ae2b785be6ea32730e302071200a17d1a3291fb793dac087495d6e0b4','2025-09-09 14:49:21.989','20250909111759_init',NULL,NULL,'2025-09-09 14:49:21.922',1),('f45a992b-3b68-45c0-abe5-238b8d6de16e','7a41e97c1d11c68726955714c6261fe9f6686e080d61e6dd7c86f48e5b839f55','2025-09-09 14:49:22.039','20250909114333_init',NULL,NULL,'2025-09-09 14:49:21.992',1);
/*!40000 ALTER TABLE `_prisma_migrations` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-09-10  5:56:40
