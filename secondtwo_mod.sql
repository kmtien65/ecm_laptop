USE secondtwo;

/* ============================
   0) CREATE DATABASE IF NOT EXISTS
   ============================ */
IF DB_ID('secondtwo') IS NULL
    CREATE DATABASE secondtwo;

/* ============================
   1) DROP TABLES IF EXISTS (đúng thứ tự FK)
   ============================ */
IF OBJECT_ID('secondtwo.dbo.products_distinctives','U') IS NOT NULL DROP TABLE secondtwo.dbo.products_distinctives;
IF OBJECT_ID('secondtwo.dbo.detailed_invoices','U')      IS NOT NULL DROP TABLE secondtwo.dbo.detailed_invoices;
IF OBJECT_ID('secondtwo.dbo.stock_receipts','U')         IS NOT NULL DROP TABLE secondtwo.dbo.stock_receipts;
IF OBJECT_ID('secondtwo.dbo.Addresses','U')              IS NOT NULL DROP TABLE secondtwo.dbo.Addresses;
IF OBJECT_ID('secondtwo.dbo.Comments','U')               IS NOT NULL DROP TABLE secondtwo.dbo.Comments;
IF OBJECT_ID('secondtwo.dbo.Carts','U')                  IS NOT NULL DROP TABLE secondtwo.dbo.Carts;
IF OBJECT_ID('secondtwo.dbo.user_Histories','U')         IS NOT NULL DROP TABLE secondtwo.dbo.user_Histories;
IF OBJECT_ID('secondtwo.dbo.mail_codes','U')             IS NOT NULL DROP TABLE secondtwo.dbo.mail_codes;
IF OBJECT_ID('secondtwo.dbo.Invoices','U')               IS NOT NULL DROP TABLE secondtwo.dbo.Invoices;
IF OBJECT_ID('secondtwo.dbo.Products','U')               IS NOT NULL DROP TABLE secondtwo.dbo.Products;
IF OBJECT_ID('secondtwo.dbo.Distinctives','U')           IS NOT NULL DROP TABLE secondtwo.dbo.Distinctives;
IF OBJECT_ID('secondtwo.dbo.Categories','U')             IS NOT NULL DROP TABLE secondtwo.dbo.Categories;
IF OBJECT_ID('secondtwo.dbo.Brands','U')                 IS NOT NULL DROP TABLE secondtwo.dbo.Brands;
IF OBJECT_ID('secondtwo.dbo.Suppliers','U')              IS NOT NULL DROP TABLE secondtwo.dbo.Suppliers;
IF OBJECT_ID('secondtwo.dbo.Banner','U')                 IS NOT NULL DROP TABLE secondtwo.dbo.Banner;
IF OBJECT_ID('secondtwo.dbo.Accounts','U')               IS NOT NULL DROP TABLE secondtwo.dbo.Accounts;

/* ============================
   2) CREATE TABLES + CONSTRAINTS
   ============================ */

/* Accounts */
CREATE TABLE secondtwo.dbo.Accounts (
    id        VARCHAR(20)   NOT NULL,
    name      NVARCHAR(50)  NOT NULL,
    Password  VARCHAR(100)   NOT NULL,
    Phone     VARCHAR(10),
    email     NVARCHAR(100) NOT NULL UNIQUE,
    address   NVARCHAR(200),
    image     NVARCHAR(200),
    admin     BIT           NOT NULL,
    status    BIT           NOT NULL DEFAULT 1,
    confirm   BIT,
    OTP       VARCHAR(20),
    CONSTRAINT PK_Accounts PRIMARY KEY (id)
);

/* Addresses */
CREATE TABLE secondtwo.dbo.Addresses (
    id         BIGINT IDENTITY(1,1) PRIMARY KEY,
    detail     NVARCHAR(255),
    ward       NVARCHAR(100),
    district   NVARCHAR(100),
    province   NVARCHAR(100),
    is_default BIT,
    account_id VARCHAR(20) NOT NULL,
    CONSTRAINT FK_Addresses_Accounts FOREIGN KEY (account_id)
        REFERENCES secondtwo.dbo.Accounts(id)
);

/* Banner */
CREATE TABLE secondtwo.dbo.Banner (
    stt     INT IDENTITY(1,1) PRIMARY KEY,
    img     NVARCHAR(MAX),
    isActive BIT,
    link    NVARCHAR(255),
    isBlank BIT
);

/* Categories */
CREATE TABLE secondtwo.dbo.Categories (
    id          VARCHAR(20)  NOT NULL,
    name        NVARCHAR(255),
    description NVARCHAR(MAX),
    is_hot      BIT,
    CONSTRAINT PK_Categories PRIMARY KEY (id)
);

/* Products */
CREATE TABLE secondtwo.dbo.Products (
    id           VARCHAR(20)   NOT NULL,
    name         NVARCHAR(MAX) NOT NULL,
    quantity     INT           NOT NULL,
    price        FLOAT         NOT NULL,
    description  NVARCHAR(MAX),
    status       BIT           NOT NULL,
    image1       NVARCHAR(MAX),
    image2       NVARCHAR(MAX),
    is_hot       BIT           DEFAULT 0,
    category_id  VARCHAR(20)   NOT NULL,
    CONSTRAINT PK_Products PRIMARY KEY (id),
    CONSTRAINT FK_Products_Categories FOREIGN KEY (category_id)
        REFERENCES secondtwo.dbo.Categories(id)
);

/* Distinctives */
CREATE TABLE secondtwo.dbo.Distinctives (
    id   VARCHAR(20)   NOT NULL,
    name NVARCHAR(MAX),
    CONSTRAINT PK_Distinctives PRIMARY KEY (id)
);

/* products_distinctives (bridge) */
CREATE TABLE secondtwo.dbo.products_distinctives (
    id              INT IDENTITY(1,1) NOT NULL,
    product_id      VARCHAR(20)       NOT NULL,
    distinctive_id  VARCHAR(20)       NOT NULL,
    CONSTRAINT PK_products_distinctives PRIMARY KEY (id),
    CONSTRAINT FK_pd_Product      FOREIGN KEY (product_id)     REFERENCES secondtwo.dbo.Products(id),
    CONSTRAINT FK_pd_Distinctive  FOREIGN KEY (distinctive_id) REFERENCES secondtwo.dbo.Distinctives(id)
);

/* Comments */
CREATE TABLE secondtwo.dbo.Comments (
    id         INT IDENTITY(1,1) NOT NULL,
    content    NVARCHAR(MAX),
    like_count INT,
    orderDate  NVARCHAR(100) NOT NULL,
    user_id    VARCHAR(20)   NOT NULL,
    CONSTRAINT PK_Comments PRIMARY KEY (id),
    CONSTRAINT FK_Comments_Accounts FOREIGN KEY (user_id)
        REFERENCES secondtwo.dbo.Accounts(id)
);

/* Invoices */
CREATE TABLE secondtwo.dbo.Invoices (
    id           VARCHAR(20)  NOT NULL,
    address      NVARCHAR(200),
    status       NVARCHAR(50) NOT NULL,
    node         NVARCHAR(200),
    order_date   DATETIME     NOT NULL,
    total_amount FLOAT,
    user_id      VARCHAR(20)  NOT NULL,
    CONSTRAINT PK_Invoices PRIMARY KEY (id),
    CONSTRAINT FK_Invoices_Accounts FOREIGN KEY (user_id)
        REFERENCES secondtwo.dbo.Accounts(id)
);

/* detailed_invoices */
CREATE TABLE secondtwo.dbo.detailed_invoices (
    id             INT IDENTITY(1,1) NOT NULL,
    quantity       INT           NOT NULL,
    payment_method NVARCHAR(200) NOT NULL,
    invoice_id     VARCHAR(20)   NOT NULL,
    product_id     VARCHAR(20)   NOT NULL,
    CONSTRAINT PK_detailed_invoices PRIMARY KEY (id),
    CONSTRAINT FK_Detail_Invoice  FOREIGN KEY (invoice_id) REFERENCES secondtwo.dbo.Invoices(id),
    CONSTRAINT FK_Detail_Product  FOREIGN KEY (product_id) REFERENCES secondtwo.dbo.Products(id)
);

/* Carts */
CREATE TABLE secondtwo.dbo.Carts (
    id         INT IDENTITY(1,1) NOT NULL,
    user_id    VARCHAR(20) NOT NULL,
    quantity   INT         NOT NULL,
    order_date DATE        NOT NULL,
    status     NVARCHAR(50) NOT NULL,
    CONSTRAINT PK_Carts PRIMARY KEY (id),
    CONSTRAINT FK_Carts_Accounts FOREIGN KEY (user_id)
        REFERENCES secondtwo.dbo.Accounts(id)
);

/* Brands */
CREATE TABLE secondtwo.dbo.Brands (
    id           VARCHAR(20)   NOT NULL,
    name         NVARCHAR(200) NOT NULL,
    phone_number VARCHAR(10)   NOT NULL,
    email        NVARCHAR(100),
    address      NVARCHAR(MAX),
    CONSTRAINT PK_Brands PRIMARY KEY (id)
);

/* Suppliers */
CREATE TABLE secondtwo.dbo.Suppliers (
    id           VARCHAR(20)   NOT NULL,
    name         NVARCHAR(200) NOT NULL,
    phone_number VARCHAR(10)   NOT NULL,
    email        NVARCHAR(100),
    address      NVARCHAR(MAX),
    CONSTRAINT PK_Suppliers PRIMARY KEY (id)
);

/* stock_receipts */
CREATE TABLE secondtwo.dbo.stock_receipts (
    id          INT IDENTITY(1,1) NOT NULL,
    quantity    INT    NOT NULL,
    price       FLOAT  NOT NULL,
    order_date  NVARCHAR(100) NOT NULL,
    product_id  VARCHAR(20) NOT NULL,
    supplier_id VARCHAR(20) NOT NULL,
    brand_id    VARCHAR(20) NOT NULL,
    CONSTRAINT PK_DetailedReceipt PRIMARY KEY (id),
    CONSTRAINT FK_sr_Product   FOREIGN KEY (product_id)  REFERENCES secondtwo.dbo.Products(id)  ON DELETE CASCADE,
    CONSTRAINT FK_sr_Supplier  FOREIGN KEY (supplier_id) REFERENCES secondtwo.dbo.Suppliers(id) ON DELETE CASCADE,
    CONSTRAINT FK_sr_Brand     FOREIGN KEY (brand_id)    REFERENCES secondtwo.dbo.Brands(id)    ON DELETE CASCADE
);

/* user_Histories */
CREATE TABLE secondtwo.dbo.user_Histories (
    id_history   INT IDENTITY(1,1) NOT NULL,
    note         NVARCHAR(200),
    history_date DATE        NOT NULL,
    history_time NVARCHAR(20) NOT NULL,
    user_id      VARCHAR(20) NOT NULL,
    CONSTRAINT PK_history PRIMARY KEY (id_history),
    CONSTRAINT FK_user_Histories_Accounts FOREIGN KEY (user_id)
        REFERENCES secondtwo.dbo.Accounts(id)
);

/* mail_codes */
CREATE TABLE secondtwo.dbo.mail_codes (
    id        INT IDENTITY(1,1) NOT NULL,
    code_node NVARCHAR(200),
    user_id   VARCHAR(20) NOT NULL,
    CONSTRAINT PK_mail_codes PRIMARY KEY (id),
    CONSTRAINT FK_mail_codes_Accounts FOREIGN KEY (user_id)
        REFERENCES secondtwo.dbo.Accounts(id)
);

/* ============================
   3) INSERT DATA
   ============================ */

/* Accounts */
INSERT INTO secondtwo.dbo.Accounts (id,name,Password,Phone,email,address,image,admin,status,confirm,OTP) VALUES
('U001','Nguyen Van A','$2a$12$yPschvSXlYDuFUzuIEr22epznI.cdX8HfcySEtsdqtQzx3L5LBXum','0234567890','admin@gmail.com',N'Địa chỉ người dùng 1','avartar1.jpg',1,1,NULL,NULL),
('U002',N'Nguyễn Nhựt Đông','$2a$12$yPschvSXlYDuFUzuIEr22epznI.cdX8HfcySEtsdqtQzx3L5LBXum','0393618987','0393618987dong@gmail.com',N'Ấp hoà phú xã định thành  , huyện thoại sơn tỉnh an giang','avartar2.jpg',0,1,NULL,NULL),
('U003',N'Trần Tấn Khanh','$2a$12$yPschvSXlYDuFUzuIEr22epznI.cdX8HfcySEtsdqtQzx3L5LBXum','0987654322','khanhttpc03027@fpt.edu.vn',N'Số nhà 10, Đường Trần Hưng Đạo, Quận 8, TP.HCM','avartar3.jpg',0,1,NULL,NULL),
('U004',N'Trần Văn Hoàng','$2a$12$yPschvSXlYDuFUzuIEr22epznI.cdX8HfcySEtsdqtQzx3L5LBXum','0987654321','trantankhanh31102003@gmail.com',N'Số nhà 4, Đường Lê Lợi, Quận 2, TP.HCM','avartar4.jpg',0,1,NULL,NULL),
('U005',N'Lê Thị Minh Anh','$2a$12$yPschvSXlYDuFUzuIEr22epznI.cdX8HfcySEtsdqtQzx3L5LBXum','0234567890','anhle@gmail.com',N'Số nhà 5, Đường Nguyễn Đình Chiểu, Quận 3, TP.HCM','avartar5.jpg',0,1,NULL,NULL),
('U006',N'Phạm Văn Tuấn','$2a$12$yPschvSXlYDuFUzuIEr22epznI.cdX8HfcySEtsdqtQzx3L5LBXum','0987654321','tuantuan@gmail.com',N'Số nhà 6, Đường Trần Phú, Quận 4, TP.HCM','avartar6.jpg',0,1,NULL,NULL),
('U007',N'Vũ Thị Hương','$2a$12$yPschvSXlYDuFUzuIEr22epznI.cdX8HfcySEtsdqtQzx3L5LBXum','0123456789','huongvu@gmail.com',N'Số nhà 7, Đường Lý Tự Trọng, Quận 5, TP.HCM','avartar7.jpg',0,1,NULL,NULL),
('U008',N'Ngô Đình Thảo','$2a$12$yPschvSXlYDuFUzuIEr22epznI.cdX8HfcySEtsdqtQzx3L5LBXum','0987654321','thaongo@gmail.com',N'Số nhà 8, Đường Nguyễn Văn Cừ, Quận 6, TP.HCM','avartar8.jpg',0,1,NULL,NULL),
('U009',N'Trương Văn Thắng','$2a$12$yPschvSXlYDuFUzuIEr22epznI.cdX8HfcySEtsdqtQzx3L5LBXum','0234567890','thangtruong@gmail.com',N'Số nhà 9, Đường Hùng Vương, Quận 7, TP.HCM','avartar9.jpg',0,1,NULL,NULL),
('U010',N'Nguyễn Thị Mai','$2a$12$yPschvSXlYDuFUzuIEr22epznI.cdX8HfcySEtsdqtQzx3L5LBXum','0987654321','mainguyen@gmail.com',N'Số nhà 10, Đường Trần Hưng Đạo, Quận 8, TP.HCM','avartar10.jpg',0,1,NULL,NULL);

/* Categories */
INSERT INTO secondtwo.dbo.Categories (id,name,description,is_hot) VALUES
('C001',N'Balo',N'Mô tả danh mục 1',NULL),
('C002',N'Bàn phím',N'Mô tả danh mục 2',NULL),
('C003',N'Lót chuột',N'Mô tả danh mục 2',NULL),
('C004',N'Chuột',N'Mô tả danh mục 2',NULL),
('C005',N'Tay nghe',N'Mô tả danh mục 2',NULL),
('C006',N'Sạc dự phòng',N'Mô tả danh mục 2',NULL),
('C007',N'Dây nguồn',N'Mô tả danh mục 2',NULL),
('C008',N'Tản nhiệt',N'Mô tả danh mục 2',NULL),
('C009',N'Cổng sạc',N'Mô tả danh mục 2',NULL),
('C010',N'Pin loptop',N'Mô tả danh mục 2',NULL);

/* Distinctives (hai nhóm id như bạn dùng: D001/D002 và D1/D2/D3) */
INSERT INTO secondtwo.dbo.Distinctives (id,name) VALUES
('D001',N'Có dây'),
('D002',N'Không giây'),
('D1',N'Chống nước'),
('D2',N'Chống bụi'),
('D3',N'Chống xước');

/* Brands */
INSERT INTO secondtwo.dbo.Brands (id,name,phone_number,email,address) VALUES
('B001','Asus','0829232859','Nike@gmail.com',N'Địa chỉ nike'),
('B002','Logitech','0829232811','lo@gmail.com',N'Địa chỉ gu'),
('B003','HP','0829232829','hp@gmail.com',N'Địa chỉ nike'),
('B004','Acer','0829232848','acer@gmail.com',N'Địa chỉ gu'),
('B005','Linovo','0987567889','lino@gmail.com',N'Địa chỉ nike'),
('B006','Apple','0829232812','ap@gmail.com',N'Địa chỉ gu');

/* Suppliers */
INSERT INTO secondtwo.dbo.Suppliers (id,name,phone_number,email,address) VALUES
('S001','Digi-Key Electronics','0829232222','digi1@gmail.com',N'Địa chỉ ncc1'),
('S002','Mouser Electronics','0829232333','mousser2@gmail.com',N'Địa chỉ ncc2'),
('S003','Newark','0829234822','newwark@gmail.com',N'Địa chỉ ncc1'),
('S004','Arrow Electronics','0829235833','arrow@gmail.com',N'Địa chỉ ncc2'),
('S005','Avnet','0829232622','avnet1@gmail.com',N'Địa chỉ ncc1'),
('S006','RS Components','0827232833','components2@gmail.com',N'Địa chỉ ncc2'),
('S007','SparkFun Electronics','0129232822','sparkfun@gmail.com',N'Địa chỉ ncc1'),
('S008','Jameco Electronics','0829932833','jamaco@gmail.com',N'Địa chỉ ncc2');

/* Products */
INSERT INTO secondtwo.dbo.Products (id,name,quantity,price,description,status,image1,image2,is_hot,category_id) VALUES
('P001',N'Balo GARNACH Roadster - Phiên bản đặc biệt Trực Tiếp Game',100,150000,N'Được sản xuất từ những vật liệu siêu nhẹ...',1,'balo.png','balo2.png',0,'C001'),
('P002',N'Logitech G604 Lightspeed Wireless Gaming Mouse 16000 DPI Hero 16K Sensor Bluetooth Mouse',50,1000000,N'MAKE YOUR PLAY...',1,'ChuotKhongDay1.png','ChuotKhongDay2.png',0,'C001'),
('P003',N'AJAZZ K870T RGB Mechanical Keyboard 87 Keys...',80,700000,N'Dual-mode keyboard...',1,'Banphim1.png','Banphim2.png',0,'C001'),
('P004',N'Chuột Gaming EM901X WIRELESS – Black',120,490000,N'Chuột không dây HXSJ...',1,'DareUEM901XRGB1.png','DareUEM901XRGB2.png',0,'C001'),
('P005',N'Bàn phím cơ AKKO 3084 v2 RGB – White...',30,220000,N'Chiếc bàn phím mới nhất...',1,'Banphim1.png','Banphim2.png',0,'C001'),
('P006',N'ROG Ranger BP3703 Gaming Backpack',120,290000,N'ROG Ranger BP3703 RGB...',1,'BaloAsusROGRangerBP3703GamingBackpack.png','BaloAsusROGRangerBP3703GamingBackpack2.png',0,'C001'),
('P007',N'K68 2.4G/BT5.0 Wireless Gaming Mechanical Keyboard 68 Keys...',100,250000,N'K68 Gaming Keyboard...',1,'gk65.png','gk652.png',0,'C001'),
('P008',N'Bàn phím cơ Gaming có dây Bloody A4tech B540',40,900000,N'Tính nhất quán...',1,'BloodyA4techB540.png','BloodyA4techB5402.png',0,'C001'),
('P009',N'BÀN PHÍM CÓ DÂY STEELSERIES APEX PRO MINI US 64820',70,1700000,N'ROG là thương hiệu...',1,'STEELSERIESAPEXPROMINIUS64820.png','STEELSERIESAPEXPROMINIUS648202.png',0,'C001'),
('P010',N'Chuột có dây Logitech M100R new-NSS',90,200000,N'Tính nhất quán...',1,'LogitechM100R.png','LogitechM100R2.png',0,'C001'),
('P011',N'Chuột có dây MICROSOFT ERGONOMIC BLACK (RJG-00005)',60,220000,N'Tính nhất quán...',1,'MICROSOFTERGONOMICBLACK.png','MICROSOFTERGONOMICBLACK2.png',0,'C001'),
('P012',N'Bàn di,tấm lót chuột chơi game Mouse pad',50,100000,N'Tính nhất quán...',1,'lotchuot.png','lotchuot2.png',0,'C001'),
('P013',N'Miếng lót chuột Mouse pad KINGMASTER Y1...',10,90000,N'Tính nhất quán...',1,'MousepadKINGMASTE.png','MousepadKINGMASTE2.png',0,'C001'),
('P014',N'Miếng lót chuột Mouse pad KINGMASTER Y1...',80,200000,N'Tính nhất quán...',1,'NewmenMP-550.png','NewmenMP-5502.png',0,'C001'),
('P015',N'Lót chuột (Pad Mouse) Marvo MG010 Led RGB...',40,180000,N'Tính nhất quán...',1,'MarvoMG010.png','MarvoMG0102.png',0,'C001'),
('P016',N'Tai Nghe Bluetooth Chụp Tai Prolink PHB6003E0',70,370000,N'Tính nhất quán...',1,'ProlinkPHB6003E2.png','ProlinkPHB6003E.png',0,'C001'),
('P017',N'Tai nghe Gaming chụp tai (Headphone Gaming) Microlab G7',90,400000,N'Tính nhất quán...',1,'MicrolabG.png','MicrolabG2.png',0,'C001'),
('P018',N'Tai nghe bluetooth chống ồn chủ động Edifier W820NB màu White',60,300000,N'Tính nhất quán...',1,'w820nb-112.png','w820nb-11.png',0,'C001'),
('P019',N'Bàn phím Gaming HAVIT KB488L',30,280000,N'Tính nhất quán...',1,'kb488l-12.png','kb488l-1.png',0,'C001'),
('P020',N'Leopold FC660C Silent Blue Grey',50,260000,N'Tính nhất quán...',1,'LeopoldFC660C.png','LeopoldFC660C2.png',0,'C001');

/* Invoices (I001..I040 + INVxxxx) */
INSERT INTO secondtwo.dbo.Invoices (id,order_date,address,status,user_id) VALUES
('I001','2025-01-10 08:30:00','address1',N'delivery','U001'),
('I002','2025-02-09 14:45:00','address1',N'delivery','U002'),
('I003','2025-03-12 10:15:00','address1',N'pending','U003'),
('I004','2025-04-08 16:20:00','address1',N'delivery','U004'),
('I005','2025-05-13 12:00:00','address1',N'delivery','U003'),
('I006','2025-06-12 09:30:00','address1',N'delivery','U004'),
('I007','2025-07-11 17:40:00','address1',N'pending','U004'),
('I008','2025-08-07 13:25:00','address1',N'delivery','U002'),
('I009','2025-09-15 11:10:00','address1',N'delivery','U004'),
('I010','2025-10-14 18:15:00','address1',N'delivery','U003'),
('I011','2025-11-06 07:50:00','address1',N'pending','U004'),
('I012','2025-12-05 16:05:00','address1',N'delivery','U001'),
('I013','2025-01-18 09:30:00','address1',N'delivery','U003'),
('I014','2025-02-17 14:15:00','address1',N'delivery','U003'),
('I015','2025-03-04 11:45:00','address1',N'delivery','U002'),
('I016','2025-04-16 10:00:00','address1',N'complete','U003'),
('I017','2025-05-19 15:20:00','address1',N'delivery','U002'),
('I018','2025-06-03 08:10:00','address1',N'pending','U002'),
('I019','2025-07-21 13:30:00','address1',N'delivery','U002'),
('I020','2025-07-20 09:55:00','address1',N'pending','U002'),
('I021','2025-01-10 11:40:00','address1',N'pending','U001'),
('I022','2025-02-09 14:00:00','address1',N'pending','U002'),
('I023','2025-03-12 16:30:00','address1',N'complete','U003'),
('I024','2025-04-08 08:15:00','address1',N'delivery','U004'),
('I025','2025-05-13 10:30:00','address1',N'delivery','U003'),
('I026','2025-08-12 14:45:00','address1',N'pending','U004'),
('I027','2025-12-11 09:20:00','address1',N'pending','U004'),
('I028','2025-11-07 13:55:00','address1',N'delivery','U002'),
('I029','2025-09-15 10:10:00','address1',N'delivery','U004'),
('I030','2025-01-14 15:40:00','address1',N'delivery','U003'),
('I031','2025-02-06 12:25:00','address1',N'pending','U004'),
('I032','2025-03-05 17:30:00','address1',N'delivery','U001'),
('I033','2025-05-18 11:50:00','address1',N'cancelled','U003'),
('I034','2025-11-17 10:15:00','address1',N'delivery','U003'),
('I035','2025-07-04 13:05:00','address1',N'cancelled','U002'),
('I036','2025-09-16 09:45:00','address1',N'pending','U003'),
('I037','2025-01-19 14:20:00','address1',N'cancelled','U002'),
('I038','2025-12-03 12:30:00','address1',N'delivery','U002'),
('I039','2025-02-21 16:40:00','address1',N'pending','U002'),
('I040','2025-03-20 08:55:00','address1',N'delivery','U002');

INSERT INTO secondtwo.dbo.Invoices (id,order_date,address,status,user_id)
SELECT 'INV001','2025-01-01 08:30:00','address1','pending','U002' UNION ALL
SELECT 'INV002','2025-02-01 14:45:00','address1','pending','U002' UNION ALL
SELECT 'INV003','2025-03-01 10:15:00','address1','delivery','U002' UNION ALL
SELECT 'INV004','2025-04-01 16:20:00','address1','delivery','U002' UNION ALL
SELECT 'INV005','2025-05-01 12:00:00','address1','delivery','U002' UNION ALL
SELECT 'INV006','2025-06-01 09:30:00','address1','delivery','U003' UNION ALL
SELECT 'INV007','2025-07-01 17:40:00','address1','pending','U003' UNION ALL
SELECT 'INV008','2025-08-01 13:25:00','address1','delivery','U003' UNION ALL
SELECT 'INV009','2025-09-01 11:10:00','address1','delivery','U003' UNION ALL
SELECT 'INV010','2025-10-01 18:15:00','address1','delivery','U003' UNION ALL
SELECT 'INV011','2025-11-01 07:50:00','address1','delivery','U003' UNION ALL
SELECT 'INV012','2025-12-01 16:05:00','address1','pending','U003' UNION ALL
SELECT 'INV0022','2025-02-01 09:15:00','address1','delivery','U002' UNION ALL
SELECT 'INV0032','2025-03-01 15:30:00','address1','pending','U002' UNION ALL
SELECT 'INV0042','2025-07-01 14:20:00','address1','delivery','U004' UNION ALL
SELECT 'INV0052','2025-05-01 11:30:00','address1','delivery','U002' UNION ALL
SELECT 'INV0062','2025-07-01 10:40:00','address1','pending','U004' UNION ALL
SELECT 'INV0072','2025-07-01 09:25:00','address1','delivery','U004' UNION ALL
SELECT 'INV0082','2025-07-01 18:50:00','address1','delivery','U004' UNION ALL
SELECT 'INV0092','2025-09-01 13:15:00','address1','delivery','U004' UNION ALL
SELECT 'INV0102','2025-11-01 12:45:00','address1','pending','U003' UNION ALL
SELECT 'INV0112','2025-11-01 16:30:00','address1','delivery','U004' UNION ALL
SELECT 'INV0122','2025-12-01 14:55:00','address1','delivery','U002';

/* detailed_invoices (đợt 1) */
INSERT INTO secondtwo.dbo.detailed_invoices (invoice_id,product_id,quantity,payment_method) VALUES
('I001','P002',1,N'Thanh toán qua ví điện tử'),
('I002','P003',3,N'Thanh toán khi nhận hàng'),
('I002','P004',2,N'Thanh toán qua thẻ tín dụng'),
('I003','P005',1,N'Thanh toán khi nhận hàng'),
('I003','P006',4,N'Thanh toán qua ví điện tử'),
('I004','P007',2,N'Thanh toán khi nhận hàng'),
('I004','P008',1,N'Thanh toán qua thẻ tín dụng'),
('I005','P009',3,N'Thanh toán khi nhận hàng'),
('I005','P010',2,N'Thanh toán qua ví điện tử'),
('I006','P011',1,N'Thanh toán khi nhận hàng'),
('I006','P012',3,N'Thanh toán qua thẻ tín dụng'),
('I007','P013',2,N'Thanh toán khi nhận hàng'),
('I007','P014',1,N'Thanh toán qua ví điện tử'),
('I008','P015',4,N'Thanh toán khi nhận hàng'),
('I008','P016',2,N'Thanh toán qua thẻ tín dụng'),
('I009','P017',1,N'Thanh toán khi nhận hàng'),
('I009','P018',3,N'Thanh toán qua ví điện tử'),
('I010','P019',2,N'Thanh toán khi nhận hàng'),
('I010','P020',1,N'Thanh toán qua thẻ tín dụng');

/* stock_receipts */
INSERT INTO secondtwo.dbo.stock_receipts (product_id,supplier_id,brand_id,quantity,price,order_date) VALUES
('P001','S001','B001',100,150,'2023-06-30'),
('P002','S001','B001',50,400,'2023-06-29'),
('P003','S001','B001',120,200,'2023-06-28'),
('P004','S001','B001',80,300,'2023-06-27'),
('P005','S001','B001',60,250,'2023-06-26'),
('P006','S001','B001',90,350,'2023-06-25'),
('P007','S001','B001',110,180,'2023-06-24'),
('P008','S001','B001',70,400,'2023-06-23'),
('P009','S001','B001',95,220,'2023-06-22'),
('P010','S002','B002',120,250,'2023-06-21'),
('P011','S002','B002',80,300,'2023-10-20'),
('P012','S002','B002',65,350,'2023-11-19'),
('P013','S002','B002',105,190,'2023-12-18'),
('P014','S002','B002',75,400,'2023-04-17'),
('P015','S002','B002',100,230,'2023-06-16'),
('P016','S002','B002',115,270,'2023-06-15'),
('P017','S002','B002',85,320,'2023-06-14'),
('P018','S002','B002',55,400,'2023-06-13'),
('P019','S002','B002',70,200,'2023-06-12'),
('P020','S002','B002',90,350,'2023-12-11');

/* detailed_invoices (đợt 2 qua SELECT UNION ALL) */
INSERT INTO secondtwo.dbo.detailed_invoices (invoice_id,product_id,quantity,payment_method)
SELECT 'INV001','P001',2,N'Thanh toán khi nhận hàng' UNION ALL
SELECT 'INV002','P002',1,N'Thanh toán khi nhận hàng' UNION ALL
SELECT 'INV003','P003',3,N'Thanh toán khi nhận hàng' UNION ALL
SELECT 'INV004','P004',2,N'Thanh toán khi nhận hàng' UNION ALL
SELECT 'INV005','P005',1,N'Thanh toán khi nhận hàng' UNION ALL
SELECT 'INV006','P006',2,N'Thanh toán khi nhận hàng' UNION ALL
SELECT 'INV007','P007',3,N'Thanh toán khi nhận hàng' UNION ALL
SELECT 'INV008','P008',1,N'Thanh toán khi nhận hàng' UNION ALL
SELECT 'INV009','P009',2,N'Thanh toán khi nhận hàng' UNION ALL
SELECT 'INV010','P010',3,N'Thanh toán khi nhận hàng' UNION ALL
SELECT 'INV011','P011',1,N'Thanh toán khi nhận hàng' UNION ALL
SELECT 'INV012','P012',2,N'Thanh toán khi nhận hàng';

/* detailed_invoices (đợt 3 VALUES dài – giữ nguyên như bạn) */
INSERT INTO secondtwo.dbo.detailed_invoices (invoice_id,product_id,quantity,payment_method) VALUES
('INV001','P001',2,N'Thanh toán khi nhận hàng'),('INV001','P002',1,N'Thanh toán khi nhận hàng'),
('INV002','P003',3,N'Thanh toán khi nhận hàng'),('INV002','P004',2,N'Thanh toán khi nhận hàng'),
('INV003','P005',1,N'Thanh toán khi nhận hàng'),('INV003','P006',2,N'Thanh toán khi nhận hàng'),
('INV004','P007',3,N'Thanh toán khi nhận hàng'),('INV004','P008',1,N'Thanh toán khi nhận hàng'),
('INV005','P009',2,N'Thanh toán khi nhận hàng'),('INV005','P010',1,N'Thanh toán khi nhận hàng'),
('INV006','P011',2,N'Thanh toán khi nhận hàng'),('INV006','P012',3,N'Thanh toán khi nhận hàng'),
('INV007','P013',1,N'Thanh toán khi nhận hàng'),('INV007','P014',2,N'Thanh toán khi nhận hàng'),
('INV008','P015',3,N'Thanh toán khi nhận hàng'),('INV008','P016',1,N'Thanh toán khi nhận hàng'),
('INV009','P017',2,N'Thanh toán khi nhận hàng'),('INV009','P018',1,N'Thanh toán khi nhận hàng'),
('INV010','P019',2,N'Thanh toán khi nhận hàng'),('INV010','P020',3,N'Thanh toán khi nhận hàng'),
('INV011','P001',1,N'Thanh toán khi nhận hàng'),('INV011','P002',2,N'Thanh toán khi nhận hàng'),
('INV012','P003',3,N'Thanh toán khi nhận hàng'),
('INV0022','P001',2,N'Thanh toán khi nhận hàng'),('INV0032','P002',1,N'Thanh toán khi nhận hàng'),
('INV0042','P003',3,N'Thanh toán khi nhận hàng'),('INV0052','P004',2,N'Thanh toán khi nhận hàng'),
('INV0062','P005',1,N'Thanh toán khi nhận hàng'),('INV0072','P006',2,N'Thanh toán khi nhận hàng'),
('INV0082','P007',3,N'Thanh toán khi nhận hàng'),('INV0092','P008',1,N'Thanh toán khi nhận hàng'),
('INV0102','P009',2,N'Thanh toán khi nhận hàng'),('INV0112','P010',1,N'Thanh toán khi nhận hàng'),
('INV0122','P011',2,N'Thanh toán khi nhận hàng'),
('I001','P001',2,N'Thanh toán khi nhận hàng'),('I001','P002',1,N'Thanh toán khi nhận hàng'),
('I002','P003',3,N'Thanh toán khi nhận hàng'),('I002','P004',2,N'Thanh toán khi nhận hàng'),
('I003','P005',1,N'Thanh toán khi nhận hàng'),('I003','P006',2,N'Thanh toán khi nhận hàng'),
('I004','P007',3,N'Thanh toán khi nhận hàng'),('I004','P008',1,N'Thanh toán khi nhận hàng'),
('I005','P009',2,N'Thanh toán khi nhận hàng'),('I005','P010',1,N'Thanh toán khi nhận hàng'),
('I006','P011',2,N'Thanh toán khi nhận hàng'),('I006','P012',3,N'Thanh toán khi nhận hàng'),
('I007','P013',1,N'Thanh toán khi nhận hàng'),('I007','P014',2,N'Thanh toán khi nhận hàng'),
('I008','P015',3,N'Thanh toán khi nhận hàng'),('I008','P016',1,N'Thanh toán khi nhận hàng'),
('I009','P017',2,N'Thanh toán khi nhận hàng'),('I009','P018',1,N'Thanh toán khi nhận hàng'),
('I010','P019',2,N'Thanh toán khi nhận hàng'),('I010','P020',3,N'Thanh toán khi nhận hàng'),
('I011','P001',1,N'Thanh toán khi nhận hàng'),('I011','P002',2,N'Thanh toán khi nhận hàng'),
('I012','P003',3,N'Thanh toán khi nhận hàng'),('I013','P013',1,N'Thanh toán khi nhận hàng'),
('I014','P014',2,N'Thanh toán khi nhận hàng'),('I015','P015',3,N'Thanh toán khi nhận hàng'),
('I016','P016',1,N'Thanh toán khi nhận hàng'),('I017','P017',2,N'Thanh toán khi nhận hàng'),
('I018','P018',1,N'Thanh toán khi nhận hàng'),('I019','P019',2,N'Thanh toán khi nhận hàng'),
('I020','P020',3,N'Thanh toán khi nhận hàng'),('I021','P001',2,N'Thanh toán khi nhận hàng'),
('I021','P002',1,N'Thanh toán khi nhận hàng'),('I023','P003',3,N'Thanh toán khi nhận hàng'),
('I024','P004',2,N'Thanh toán khi nhận hàng'),('I025','P005',1,N'Thanh toán khi nhận hàng'),
('I026','P006',2,N'Thanh toán khi nhận hàng'),('I027','P007',3,N'Thanh toán khi nhận hàng'),
('I028','P008',1,N'Thanh toán khi nhận hàng'),('I029','P009',2,N'Thanh toán khi nhận hàng'),
('I030','P010',1,N'Thanh toán khi nhận hàng'),('I031','P011',2,N'Thanh toán khi nhận hàng'),
('I032','P012',3,N'Thanh toán khi nhận hàng'),('I033','P013',1,N'Thanh toán khi nhận hàng'),
('I034','P014',2,N'Thanh toán khi nhận hàng'),('I035','P015',3,N'Thanh toán khi nhận hàng'),
('I036','P016',1,N'Thanh toán khi nhận hàng'),('I037','P017',2,N'Thanh toán khi nhận hàng'),
('I038','P018',1,N'Thanh toán khi nhận hàng'),('I039','P019',2,N'Thanh toán khi nhận hàng'),
('I040','P020',3,N'Thanh toán khi nhận hàng');

/* products_distinctives (2 đợt) */
INSERT INTO secondtwo.dbo.products_distinctives (product_id,distinctive_id) VALUES
('P001','D1'),('P001','D2'),('P002','D2'),('P003','D3'),('P006','D1'),('P006','D2'),('P006','D3');

INSERT INTO secondtwo.dbo.products_distinctives (product_id,distinctive_id) VALUES
(N'P001','D001'),(N'P001','D002'),(N'P002','D001'),(N'P006','D001'),(N'P006','D002');

/* Comments */
INSERT INTO secondtwo.dbo.Comments (content,like_count,orderDate,user_id) VALUES
(N'Đồ xịn 1',2,'07-08-2025','U001'),
(N'Đồ xịn 2',1,'07-08-2025','U001'),
(N'Đồ xịn 3',10,'07-08-2025','U002'),
(N'Đồ xịn 4',3,'07-08-2025','U002'),
(N'Đồ xịn 5',4,'07-08-2025','U003'),
(N'Đồ xịn 6',7,'07-08-2025','U004'),
(N'Đồ xịn 7',8,'07-08-2025','U005'),
(N'Đồ xịn 8',5,'07-08-2025','U006');
