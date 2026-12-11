/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19  Distrib 10.11.16-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: idatrestaurant
-- ------------------------------------------------------
-- Server version	10.11.16-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `idatrestaurant`
--

/*!40000 DROP DATABASE IF EXISTS `idatrestaurant`*/;

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `idatrestaurant` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */;

USE `idatrestaurant`;

--
-- Table structure for table `cliente`
--

DROP TABLE IF EXISTS `cliente`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `cliente` (
  `idcliente` int(11) NOT NULL AUTO_INCREMENT,
  `dni` varchar(8) NOT NULL,
  `nombres` varchar(200) NOT NULL,
  `telefono` varchar(20) NOT NULL,
  `correo` varchar(100) NOT NULL,
  `fechasistema` date NOT NULL,
  `usuario` int(2) NOT NULL,
  `estadocliente` int(2) NOT NULL,
  PRIMARY KEY (`idcliente`),
  UNIQUE KEY `dni` (`dni`),
  UNIQUE KEY `telefono` (`telefono`),
  UNIQUE KEY `correo` (`correo`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cliente`
--

LOCK TABLES `cliente` WRITE;
/*!40000 ALTER TABLE `cliente` DISABLE KEYS */;
INSERT INTO `cliente` VALUES
(1,'41322161','ARMANDO LOPEZ ALIAGA','9898989','aliaga@gmail.com','2025-07-01',1,1),
(2,'41542378','SUSANA VILLARAN PEREZ','987654389','susanita@gmail.com','2025-07-23',1,1),
(3,'31234254','pedro','454545','amen@gmail.com','2025-07-26',1,1),
(4,'31234222','pedro','4545411999','amen111@gmail.com','2025-07-26',1,1),
(6,'31554222','pedro','45454555','amen555111@gmail.com','2025-07-26',1,1),
(7,'1111111','juan','985653234','juan@gmail.com','2025-07-26',1,1),
(8,'3232323','CESAR AUGUSTO','08090','carlo222s@hotmail.com','2025-07-26',1,1),
(9,'23434234','fsdfsdf','234234234','sandoya01@hotmail.com','2025-07-26',1,1),
(10,'45434','fsdf','sdfsdfs','alvarezedu@gmail.com','2025-07-26',1,1),
(13,'898989','ewrer','erer','carlos@hotmail.com','2025-07-26',1,1),
(14,'448989','CESAR AUGUSTO','34','sdsdsds@hotmail.com','2025-07-26',1,1),
(15,'6661212','scsasd AUGUSTO','3223454','carloqwqws@hotmail.com','2025-07-26',1,1),
(16,'353434','DARWIN FREDY LOPEZ SANDOYA','4554545','dadads@hotmail.com','2025-07-26',1,1),
(17,'ccsx','cczxczxz','zxczxc','alberto@hotmail.com','2025-07-26',1,1),
(18,'56322161','mario ruiz','878787878','carlo23s@hotmail.com','2025-07-26',1,1),
(19,'12309878','maria parado','54555','maria@gmail.com','2025-11-29',1,1);
/*!40000 ALTER TABLE `cliente` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `mesa`
--

DROP TABLE IF EXISTS `mesa`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `mesa` (
  `idmesa` int(11) NOT NULL AUTO_INCREMENT,
  `codigoinventario` varchar(20) NOT NULL,
  `numeromesa` int(11) NOT NULL DEFAULT 1,
  `nombremessa` varchar(100) NOT NULL,
  `zona` varchar(50) NOT NULL DEFAULT 'salon',
  `ubicacionmesa` varchar(100) NOT NULL DEFAULT 'Salón Principal',
  `descripcionmesa` text NOT NULL,
  `cantidadsillas` int(11) NOT NULL DEFAULT 4,
  `precioadelanto` decimal(10,2) NOT NULL DEFAULT 30.00,
  `imagen` longtext NOT NULL,
  `caracteristicas` text DEFAULT NULL,
  `estadomesa` varchar(20) NOT NULL DEFAULT 'disponible',
  `bloqueo_expira` bigint(20) DEFAULT NULL,
  `bloqueo_fecha` varchar(20) DEFAULT NULL,
  `bloqueo_hora` varchar(20) DEFAULT NULL,
  `bloqueo_token` varchar(80) DEFAULT NULL,
  `bloqueo_latido` bigint(20) DEFAULT NULL,
  `fecharegistro` date NOT NULL DEFAULT curdate(),
  `usuario` int(2) NOT NULL DEFAULT 1,
  `estadouso` int(2) NOT NULL DEFAULT 1,
  `estadogeneral` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`idmesa`),
  UNIQUE KEY `nombremessa` (`nombremessa`),
  UNIQUE KEY `codigoinventario` (`codigoinventario`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `mesa`
--

LOCK TABLES `mesa` WRITE;
/*!40000 ALTER TABLE `mesa` DISABLE KEYS */;
INSERT INTO `mesa` VALUES
(1,'M-01',1,'Mesa Roble 1','ventana','Ventana','Ubicación central con iluminación tenue y sillones acolchados.',2,30.00,'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=600&q=80','Íntima, Cerca a la cava, Música ambiental suave','disponible',NULL,NULL,NULL,NULL,NULL,'2026-12-10',1,1,1),
(2,'M-02',2,'Mesa Roble 2','salon','Salón Principal','Mesa cuadrada espaciosa para familias o grupos de amigos.',4,45.00,'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80','Vista a la cocina abierta, Sillas ergonómicas','disponible',NULL,NULL,NULL,NULL,NULL,'2026-12-10',1,1,1),
(3,'M-03',3,'Mesa Imperial','salon','Salón Principal','Mesa ejecutiva para reuniones corporativas o familias numerosas.',8,75.00,'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80','Capacidad ampliada, Servicio preferencial','disponible',NULL,NULL,NULL,NULL,NULL,'2026-12-10',1,1,1),
(4,'M-04',4,'Terraza Sol Poniente','terraza','Terraza','Romántica mesa en el balcón con vistas espectaculares al atardecer.',2,40.00,'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=600&q=80','Vista panorámica, Calefactor exterior, Velas aromáticas','disponible',NULL,NULL,NULL,NULL,NULL,'2026-12-10',1,1,1),
(5,'M-05',5,'Terraza Lounge','terraza','Terraza','Espacio al aire libre con sillones modulares y ambiente lounge.',4,55.00,'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=600&q=80','Cócteles de autor, Ambiente al aire libre','disponible',NULL,NULL,NULL,NULL,NULL,'2026-12-10',1,1,1),
(6,'M-06',6,'Terraza Bahía','terraza','Terraza','Mesa amplia al aire libre con vista abierta y sombra retráctil.',6,65.00,'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?auto=format&fit=crop&w=600&q=80','Vista 180°, Zona para celebraciones','disponible',NULL,NULL,NULL,NULL,NULL,'2026-12-10',1,1,1),
(7,'M-07',7,'Cava Privada Don Manuel','vip','VIP','Salón reservado dentro de la cava subterránea con sumiller dedicado.',6,80.00,'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80','Privacidad total, Sommelier exclusivo, Maridaje guiado','disponible',NULL,NULL,NULL,NULL,NULL,'2026-12-10',1,1,1),
(8,'M-08',8,'Palco Presidencial','vip','VIP','La mesa más exclusiva del restaurante, vajilla de plata y cristalería fina.',10,100.00,'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=600&q=80','Acceso VIP, Atención de Chef, Entrada privada','disponible',NULL,NULL,NULL,NULL,NULL,'2026-12-10',1,1,1),
(9,'M-09',9,'Jardín Olivo','jardin','Jardín de Invierno','Rodeada de plantas naturales y orquídeas bajo techo de cristal.',2,35.00,'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80','Jardín botánico, Tranquilidad absoluta','disponible',NULL,NULL,NULL,NULL,NULL,'2026-12-10',1,1,1),
(10,'M-10',10,'Jardín Fuente de Agua','jardin','Jardín de Invierno','Mesa junto al susurro relajante de la fuente de piedra natural.',4,50.00,'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=600&q=80','Sonido de agua, Climatizada','disponible',NULL,NULL,NULL,NULL,NULL,'2026-12-10',1,1,1),
(12,'M-11',11,'Ventana Panorámica 1','ventana','Ventana','Mesa luminosa junto al ventanal principal con vista directa a la avenida.',2,35.00,'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=600&q=80','Luz natural, Vista exterior, Ideal para parejas','disponible',NULL,NULL,NULL,NULL,NULL,'2026-12-11',1,1,1),
(13,'M-12',12,'Ventana Panorámica 2','ventana','Ventana','Amplia mesa junto al ventanal lateral con cortinas traslúcidas y ambiente acogedor.',4,45.00,'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80','Ventanal amplio, Climatizada, Sillas confort','disponible',NULL,NULL,NULL,NULL,NULL,'2026-12-11',1,1,1),
(14,'M-13',13,'Salón Familiar Roble 3','salon','Salón Principal','Mesa rectangular de roble macizo diseñada para almuerzos familiares.',6,60.00,'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80','Espacio familiar, Servicio preferencial, Cerca a barra','disponible',NULL,NULL,NULL,NULL,NULL,'2026-12-11',1,1,1),
(15,'M-14',14,'Terraza Mirador','terraza','Terraza','Mesa esquinera en terraza abierta con pérgola de madera e iluminación cálida.',4,55.00,'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=600&q=80','Aire libre, Pérgola, Vista abierta','disponible',NULL,NULL,NULL,NULL,NULL,'2026-12-11',1,1,1),
(16,'M-15',15,'Jardín Orquídeas','jardin','Jardín de Invierno','Rincón privado rodeado de orquídeas naturales y luz cálida de jardín.',6,65.00,'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=600&q=80','Entorno botánico, Privacidad, Música suave','disponible',NULL,NULL,NULL,NULL,NULL,'2026-12-11',1,1,1);
/*!40000 ALTER TABLE `mesa` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `platos`
--

DROP TABLE IF EXISTS `platos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `platos` (
  `idplato` int(11) NOT NULL AUTO_INCREMENT,
  `nombreplato` varchar(150) NOT NULL,
  `categoria` varchar(50) NOT NULL,
  `descripcion` text NOT NULL,
  `precio` decimal(10,2) NOT NULL DEFAULT 0.00,
  `imagen` longtext NOT NULL,
  `tiempopreparacion` varchar(50) NOT NULL DEFAULT '15-20 min',
  `esespecialidad` tinyint(1) NOT NULL DEFAULT 0,
  `estadoplato` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`idplato`),
  UNIQUE KEY `nombreplato` (`nombreplato`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `platos`
--

LOCK TABLES `platos` WRITE;
/*!40000 ALTER TABLE `platos` DISABLE KEYS */;
INSERT INTO `platos` VALUES
(1,'Ceviche Clásico de Corvina','entradas','Dados frescos de corvina marinados en zumo de limón recién exprimido, ají limo, cebolla morada, choclo desgranado y camote glaseado.',48.00,'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?auto=format&fit=crop&w=800&q=80','15-20 min',1,1),
(2,'Causa Limeña con Pulpa de Cangrejo','entradas','Suave masa de papa amarilla sazonada con ají amarillo y limón, rellena de abundante pulpa de cangrejo y palta fuerte.',36.00,'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80','15 min',0,1),
(3,'Tequeños Crujientes de Lomo','entradas','Masa wantán rellena de trozos de lomo saltado flameado, servidos con guacamole cremoso de la casa.',32.00,'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80','12-15 min',0,1),
(4,'Carpaccio de Res Trufado','entradas','Láminas finas de lomo de res con vinagreta de trufas negras, láminas de queso parmesano reggiano y alcaparras crocantes.',42.00,'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80','10 min',1,1),
(5,'Lomo Saltado con Risotto al Ají Amarillo','fondos','Trozos tiernos de lomo fino salteados al wok con cebolla crujiente, tomates jugosos y reducción de soya, sobre cremoso risotto huancaína.',58.00,'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80','20-25 min',1,1),
(6,'Arroz con Mariscos al Fuego','fondos','Arroz criollo meloso con mixtura de mariscos seleccionados (langostinos, calamares, conchas) flambeados con pisco quebranta.',54.00,'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80','25 min',1,1),
(7,'Seco de Asado de Tira con Tacu Tacu','fondos','Costilla de res cocida a fuego lento durante 8 horas en salsa de cilantro norteño y chicha de jora, acompañada de tacu tacu crocante.',64.00,'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80','20 min',1,1),
(8,'Salmón Grillado en Reducción de Maracuyá','fondos','Filete de salmón fresco sellado a la plancha, bañado en salsa agridulce de maracuyá y acompañado de puré de camote rústico.',56.00,'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80','20 min',0,1),
(9,'Suspiro a la Limeña Tradicional','postres','Cremoso manjar blanco a base de yemas y leche evaporada, coronado con merengue al oporto y un toque de canela recién molida.',22.00,'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80','8 min',0,1),
(10,'Volcán de Chocolate Belga 70%','postres','Bizcocho tibio de cacao fino de aroma con corazón fundido de chocolate caliente, servido con helado artesanal de vainilla de Papantla.',28.00,'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80','12 min',1,1),
(11,'Tarta de Queso con Frutos del Bosque','postres','Cheesecake horneado al estilo vasco, cremoso por dentro con coulis artesanal de frambuesas y arándanos silvestres.',24.00,'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80','8 min',0,1),
(12,'Pisco Sour Catedral Tradicional','bebidas','Nuestra receta emblemática: Pisco Quebranta premium, zumo fresco de limón, jarabe de goma, clara de huevo y gotas de amargo de angostura.',32.00,'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80','5-8 min',1,1),
(13,'Chilcano de Maracuyá y Muña','bebidas','Pisco Acholado seleccionado, pulpa natural de maracuyá, infusión de muña andina, ginger ale y hielo cristalino.',26.00,'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=800&q=80','5 min',0,1),
(14,'Chicha Morada Maíz Criollo (Jarra)','bebidas','Bebida artesanal preparada con maíz morado, piña dorada, manzana, canela y clavo de olor. Refrescante y 100% natural.',18.00,'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=800&q=80','3 min',0,1),
(16,'chicharron','entradas','buena sazon',55.00,'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80','15-20 min',0,1),
(17,'crocante','entradas','buenos ingredientes',22.00,'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80','15-20 min',0,1),
(18,'crocante rustico','entradas','bien hecho',25.00,'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80','15-20 min',0,1);
/*!40000 ALTER TABLE `platos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reserva`
--

DROP TABLE IF EXISTS `reserva`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `reserva` (
  `idreserva` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(30) DEFAULT NULL,
  `nombre` varchar(150) NOT NULL DEFAULT '',
  `telefono` varchar(30) NOT NULL DEFAULT '',
  `correo` varchar(150) NOT NULL DEFAULT '',
  `dni` varchar(20) DEFAULT NULL,
  `idmesa` int(11) DEFAULT NULL,
  `mesa_codigo` varchar(20) DEFAULT NULL,
  `mesa_nombre` varchar(100) NOT NULL DEFAULT '',
  `zona_nombre` varchar(100) DEFAULT NULL,
  `cliente` int(11) DEFAULT NULL,
  `mesa` int(11) DEFAULT NULL,
  `fechareserva` date NOT NULL,
  `horainicio` varchar(20) NOT NULL,
  `horafin` varchar(20) DEFAULT NULL,
  `cantidadpersonas` int(2) NOT NULL,
  `motivo` varchar(200) DEFAULT '',
  `notas` text DEFAULT NULL,
  `monto` decimal(10,2) NOT NULL DEFAULT 0.00,
  `tipopago` varchar(50) NOT NULL DEFAULT 'YAPE',
  `codigo_operacion` varchar(60) DEFAULT NULL,
  `estado` varchar(30) NOT NULL DEFAULT 'Confirmada',
  `fechasistema` date NOT NULL DEFAULT curdate(),
  `usuario` int(2) NOT NULL DEFAULT 1,
  `estadoreserva` int(2) NOT NULL DEFAULT 1,
  PRIMARY KEY (`idreserva`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reserva`
--

LOCK TABLES `reserva` WRITE;
/*!40000 ALTER TABLE `reserva` DISABLE KEYS */;
INSERT INTO `reserva` VALUES
(3,'#RES-5555','carlos','955666322','carlos@gmail.com',NULL,1,'M-01','Mesa Roble 1','Ventana',1,1,'2026-12-11','12:00','12:00',2,'Ninguna','Ninguna',30.00,'YAPE',NULL,'Confirmada','2026-12-11',1,1),
(4,'#RES-7348','andre','987 654 321','andre@gmail.com','71234567',1,'M-01','Mesa Roble 1','Ventana',1,1,'2026-12-11','13:00','13:00',2,'Sin notas adicionales','Sin notas adicionales',30.00,'TARJETA','955427','Confirmada','2026-12-11',1,1),
(5,'#RES-8812','juan','987544322','juan@gmail.com','72217115',1,'M-01','Mesa Roble 1','Ventana',1,1,'2026-12-12','13:00','13:00',2,'Sin notas adicionales','Sin notas adicionales',30.00,'YAPE','5757554','Confirmada','2026-12-11',1,1),
(6,'#RES-5185','jose','987542555','jose@gmail.com',NULL,3,'M-03','Mesa Imperial','Salón Principal',1,3,'2026-12-11','13:00','13:00',2,'Sin notas adicionales','Sin notas adicionales',75.00,'YAPE','878895','Confirmada','2026-12-11',1,1);
/*!40000 ALTER TABLE `reserva` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-11  4:23:20
