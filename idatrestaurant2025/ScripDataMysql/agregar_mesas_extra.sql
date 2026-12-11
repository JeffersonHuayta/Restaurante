SET NAMES utf8mb4;
USE idatrestaurant;

INSERT IGNORE INTO `mesa`
(`codigoinventario`, `numeromesa`, `nombremessa`, `zona`, `ubicacionmesa`, `descripcionmesa`, `cantidadsillas`, `precioadelanto`, `imagen`, `caracteristicas`, `estadomesa`, `fecharegistro`, `usuario`, `estadouso`, `estadogeneral`)
VALUES
('M-11', 11, 'Ventana Panorámica 1', 'ventana', 'Ventana', 'Mesa luminosa junto al ventanal principal con vista directa a la avenida.', 2, 35.00, 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=600&q=80', 'Luz natural, Vista exterior, Ideal para parejas', 'disponible', CURDATE(), 1, 1, 1),
('M-12', 12, 'Ventana Panorámica 2', 'ventana', 'Ventana', 'Amplia mesa junto al ventanal lateral con cortinas traslúcidas y ambiente acogedor.', 4, 45.00, 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80', 'Ventanal amplio, Climatizada, Sillas confort', 'disponible', CURDATE(), 1, 1, 1),
('M-13', 13, 'Salón Familiar Roble 3', 'salon', 'Salón Principal', 'Mesa rectangular de roble macizo diseñada para almuerzos familiares.', 6, 60.00, 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80', 'Espacio familiar, Servicio preferencial, Cerca a barra', 'disponible', CURDATE(), 1, 1, 1),
('M-14', 14, 'Terraza Mirador', 'terraza', 'Terraza', 'Mesa esquinera en terraza abierta con pérgola de madera e iluminación cálida.', 4, 55.00, 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=600&q=80', 'Aire libre, Pérgola, Vista abierta', 'disponible', CURDATE(), 1, 1, 1),
('M-15', 15, 'Jardín Orquídeas', 'jardin', 'Jardín de Invierno', 'Rincón privado rodeado de orquídeas naturales y luz cálida de jardín.', 6, 65.00, 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=600&q=80', 'Entorno botánico, Privacidad, Música suave', 'disponible', CURDATE(), 1, 1, 1);

