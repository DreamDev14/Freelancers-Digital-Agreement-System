<?php
 
$Host2 = "https://hirekoro.com";
$Host3 = "https://www.hirekoro.com";
$Host4 = "https://secure.aamarpay.com"; 


 
 
$Adlimit = 30;  
$AdminProImage = "https://hirekoro.com/images/icons/icon-72x72.png";

date_default_timezone_set('Asia/Dhaka');
$servername = "localhost";
$username = "root";         //"hirekoro_user";
$password = "";        //SZpOaEYXB64WY0iq
$dbname = "demo";   
// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);
// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
} 


$dt = new DateTime();
$CurrentTime = $dt->format('Y-m-d H:i:s'); 


include('myfunctions.php');
 

/*

INSERT INTO users (uid,email,aboutme,regitime,last_notificationo_open_time,last_message_open_time,last_SearchAds_open_time,name,phone)
VALUES ('VLykbkVTcXVUKqjtNsJdkrDeaNaUVGY','00000000001@hirekoro.com','Hello BD!','2018-12-06 00:59:11','2018-12-06 00:59:11','2018-12-06 00:59:11','2018-12-06 00:59:11','00000000001','00000000001');
INSERT INTO BkashNumbers (uid) VALUES ('VLykbkVTcXVUKqjtNsJdkrDeaNaUVGY');
INSERT INTO BankDetails (uid) VALUES ('VLykbkVTcXVUKqjtNsJdkrDeaNaUVGY');
INSERT INTO verifications (UID,NID,Passport,Drive,PhotoID)
        VALUES ('VLykbkVTcXVUKqjtNsJdkrDeaNaUVGY','verfied','verfied','verfied','verfied');
INSERT INTO myworksamples (uid)
        VALUES ('VLykbkVTcXVUKqjtNsJdkrDeaNaUVGY');		
		
		
		INSERT INTO users (uid,email,aboutme,regitime,last_notificationo_open_time,last_message_open_time,last_SearchAds_open_time,name,phone)
VALUES ('eRGBsQgLYdVMUfoRRoajknkjCumydId','00000000002@hirekoro.com','Hello BD!','2018-12-06 00:59:11','2018-12-06 00:59:11','2018-12-06 00:59:11','2018-12-06 00:59:11','00000000002','00000000002');
INSERT INTO BkashNumbers (uid) VALUES ('eRGBsQgLYdVMUfoRRoajknkjCumydId');
INSERT INTO BankDetails (uid) VALUES ('eRGBsQgLYdVMUfoRRoajknkjCumydId');
INSERT INTO verifications (UID,NID,Passport,Drive,PhotoID)
        VALUES ('eRGBsQgLYdVMUfoRRoajknkjCumydId','verfied','verfied','verfied','verfied');
INSERT INTO myworksamples (uid)
        VALUES ('eRGBsQgLYdVMUfoRRoajknkjCumydId');
		
	
	INSERT INTO users (uid,email,aboutme,regitime,last_notificationo_open_time,last_message_open_time,last_SearchAds_open_time,name,phone)
VALUES ('UEZUbZYxRKrCkPbUsCQkgZGnNEQGink','00000000003@hirekoro.com','Hello BD!','2018-12-06 00:59:11','2018-12-06 00:59:11','2018-12-06 00:59:11','2018-12-06 00:59:11','00000000003','00000000003');
INSERT INTO BkashNumbers (uid) VALUES ('UEZUbZYxRKrCkPbUsCQkgZGnNEQGink');
INSERT INTO BankDetails (uid) VALUES ('UEZUbZYxRKrCkPbUsCQkgZGnNEQGink');
INSERT INTO verifications (UID,NID,Passport,Drive,PhotoID)
        VALUES ('UEZUbZYxRKrCkPbUsCQkgZGnNEQGink','verfied','verfied','verfied','verfied');
INSERT INTO myworksamples (uid)
        VALUES ('UEZUbZYxRKrCkPbUsCQkgZGnNEQGink');
		
		
			INSERT INTO users (uid,email,aboutme,regitime,last_notificationo_open_time,last_message_open_time,last_SearchAds_open_time,name,phone)
VALUES ('JQUGsjDMKjLkiCSfwwnlpdtTfVIZfui','00000000004@hirekoro.com','Hello BD!','2018-12-06 00:59:11','2018-12-06 00:59:11','2018-12-06 00:59:11','2018-12-06 00:59:11','00000000004','00000000004');
INSERT INTO BkashNumbers (uid) VALUES ('JQUGsjDMKjLkiCSfwwnlpdtTfVIZfui');
INSERT INTO BankDetails (uid) VALUES ('JQUGsjDMKjLkiCSfwwnlpdtTfVIZfui');
INSERT INTO verifications (UID,NID,Passport,Drive,PhotoID)
        VALUES ('JQUGsjDMKjLkiCSfwwnlpdtTfVIZfui','verfied','verfied','verfied','verfied');
INSERT INTO myworksamples (uid)
        VALUES ('JQUGsjDMKjLkiCSfwwnlpdtTfVIZfui');

	
		
		INSERT INTO users (uid,email,aboutme,regitime,last_notificationo_open_time,last_message_open_time,last_SearchAds_open_time,name,phone)
VALUES ('darkuser12345','darkuser12345@hirekoro.com','User unknown or may have been blocked','2018-12-06 00:59:11','2018-12-06 00:59:11','2018-12-06 00:59:11','2018-12-06 00:59:11','Unknown user','0000000000');
INSERT INTO BkashNumbers (uid) VALUES ('darkuser12345');
INSERT INTO BankDetails (uid) VALUES ('darkuser12345');
INSERT INTO verifications (UID,NID,Passport,Drive,PhotoID)
        VALUES ('darkuser12345','none','none','none','none');
INSERT INTO myworksamples (uid)
        VALUES ('darkuser12345');




DELETE FROM mainads;
DELETE FROM aggrements;
DELETE FROM notifications;
DELETE FROM offers;
DELETE FROM messages;
DELETE FROM feedbacks;  
DELETE FROM services; 
DELETE FROM comments; 

DELETE FROM aaadmins;
DELETE FROM adminmessages;
DELETE FROM reports;
DELETE FROM users;
DELETE FROM verifications; 


CREATE TABLE aggrements (id varchar(100) NOT NULL,
	OfferID varchar(100) NOT NULL,
	boldmessagefor varchar(100) NOT NULL,
	postedTime DATETIME NOT NULL,
	updatedTime DATETIME NOT NULL,
	paymentstate varchar(10), 
	readunread varchar(1), 
    PRIMARY KEY (id) );
	
	
	

	
	
	CREATE TABLE hgfpayments (id varchar(100) NOT NULL, 
	afterchargesprice varchar(11) NOT NULL,
	uid varchar(100) NOT NULL,
	OfferID varchar(100) NOT NULL,
	amount int(11) NOT NULL,
	postedTime DATETIME NOT NULL,
    PRIMARY KEY (id) );
	
	CREATE TABLE a12gwaggcompleted (id varchar(100) NOT NULL,
	OfferID varchar(200) NOT NULL, 
    PRIMARY KEY (id));
	
	CREATE TABLE aasdqwwithdrawn (id varchar(100) NOT NULL,
	OfferID varchar(100) NOT NULL,
	adminuid varchar(100) NOT NULL,
    PRIMARY KEY (id));
	

CREATE TABLE feedbacks (id varchar(100) NOT NULL,
    offerID varchar(100) NOT NULL,
	score int(1) NOT NULL,
	comment varchar(500),
	writerID varchar(100) NOT NULL,
	reciverID varchar(100) NOT NULL,
	postedTime DATETIME NOT NULL,
    PRIMARY KEY (id) );
	
	
CREATE TABLE messages (id varchar(100) NOT NULL,
	aggrementID varchar(100) NOT NULL,
	senderID varchar(100) NOT NULL,
	reciverID varchar(100) NOT NULL,
	message varchar(500) NOT NULL,
	postedTime DATETIME NOT NULL,
    PRIMARY KEY (id) );
	
	
	CREATE TABLE offers (id varchar(100) NOT NULL,
	AdID varchar(100) NOT NULL,
	price int(11) NOT NULL,
    postedTime DATETIME NOT NULL,
    posterID varchar(100) NOT NULL,
	description varchar(500) NOT NULL, 
	readunread varchar(1),
    PRIMARY KEY (id) );


CREATE TABLE comments (id varchar(100) NOT NULL,
	AdID varchar(100) NOT NULL,
    postedTime DATETIME NOT NULL,
    posterID varchar(100) NOT NULL,
	comment varchar(500) NOT NULL,
    PRIMARY KEY (id) );
	
	
	CREATE TABLE offercomments (id varchar(100) NOT NULL,
	OfferID varchar(100) NOT NULL,
    postedTime DATETIME NOT NULL,
    posterID varchar(100) NOT NULL,
	comment varchar(500) NOT NULL,
    PRIMARY KEY (id) );

 
	
	CREATE TABLE users (uid varchar(100) NOT NULL,
	email varchar(200) NOT NULL, 
    name varchar(200) NOT NULL ,
	regitime DATETIME NOT NULL,
    lastonline DATETIME,	
	token varchar(1000),
    phone varchar(20) NOT NULL,
	proimg varchar(500),
	NID varchar(500),
	Passport varchar(500),
	Drive varchar(500),
	PhotoID varchar(500),
	aboutme varchar(1500),
	last_notificationo_open_time DATETIME,
	last_message_open_time DATETIME,
	last_SearchAds_open_time DATETIME,
    PRIMARY KEY (uid) );
	
	
	CREATE TABLE mainads (id varchar(100) NOT NULL,
	title varchar(300) NOT NULL,
    postedTime DATETIME NOT NULL,
    posterID varchar(100) NOT NULL,
	updatedTime DATETIME NOT NULL,
	description varchar(1000) NOT NULL,
    address varchar(500) NOT NULL, 
	duedate DATETIME NOT NULL,
    budget int(20) NOT NULL,
	state varchar(100) NOT NULL,
    PRIMARY KEY (id) );
	
	
CREATE TABLE images (name varchar(100) NOT NULL,
    url varchar(1000) NOT NULL,
	type varchar(100) NOT NULL,
	postedTime DATETIME NOT NULL);

	
		
	CREATE TABLE notifications (
	id varchar(100) NOT NULL,
    postedTime DATETIME NOT NULL,
    senderID varchar(100) NOT NULL,	
	reciverID varchar(100) NOT NULL,
	type varchar(200) NOT NULL,
	typeID varchar(500) NOT NULL,
	readunread varchar(1),
    PRIMARY KEY (id) );
	
	CREATE TABLE verifications (
	UID varchar(100) NOT NULL,
	NID varchar(20),
	Passport varchar(20),
	Drive varchar(20),
	PhotoID varchar(20), 
    PRIMARY KEY (UID) );
	
	 
	
	CREATE TABLE hirekoroadminus (uid varchar(100) NOT NULL, 
    PRIMARY KEY (uid));
	
	CREATE TABLE reports (id varchar(100) NOT NULL,
	reporterID varchar(100) NOT NULL,
	message varchar(500) NOT NULL,
	type varchar(200) NOT NULL,
	AdminRead varchar(200),
	typeID varchar(200) NOT NULL,
	postedTime DATETIME,
    PRIMARY KEY (id));
	
	CREATE TABLE BkashNumbers (uid varchar(100) NOT NULL,
	phonenumb varchar(100), 
    PRIMARY KEY (uid));
	
	CREATE TABLE BankDetails (uid varchar(100) NOT NULL,
	holdername varchar(200), 
	accnum varchar(200), 
	bankname varchar(200), 
	bankbranch varchar(200), 
    PRIMARY KEY (uid));
	
	CREATE TABLE jobnoti123 (uid varchar(100) NOT NULL,	
    PRIMARY KEY (uid));
	
	CREATE TABLE paymenrq (uid varchar(100) NOT NULL,
	earningEST  int(11) ,  
    PRIMARY KEY (uid));
	
	CREATE TABLE paymentrqcompleter (id varchar(100) NOT NULL, 
    useruid varchar(100) NOT NULL, 
	adminuid varchar(100) NOT NULL, 
	reciptid varchar(200) NOT NULL, 
	postedTime DATETIME,	
    PRIMARY KEY (id));
	
	
	CREATE TABLE refundedagreements (aggrementID varchar(100) NOT NULL,  
	adminuid varchar(100) NOT NULL, 
	reciptid varchar(100) NOT NULL, 
	postedTime DATETIME,	
    PRIMARY KEY (aggrementID));
	
	CREATE TABLE myworksamples (uid varchar(200) NOT NULL,  
	worksample1 varchar(300),  
	worksample2 varchar(300),
	worksample3 varchar(300),
	worksample4 varchar(300),
	worksample5 varchar(300),
    PRIMARY KEY (uid));
	
	
	
	
	
	DROP TABLE a12gwaggcompleted;
	DROP TABLE aasdqwwithdrawn;
	DROP TABLE BankDetails;
	DROP TABLE BkashNumbers;
	DROP TABLE jobnoti123;
	DROP TABLE offercomments;
	DROP TABLE paymenrq; 
	
	
	
	
	
	ALTER TABLE myworksamples
    ADD worksample6 varchar(300);
	
	ALTER TABLE myworksamples
    ADD worksample7 varchar(300);
	
	ALTER TABLE myworksamples
    ADD worksample8 varchar(300);
	
	ALTER TABLE myworksamples
    ADD worksample9 varchar(300);
	
	ALTER TABLE myworksamples
    ADD worksample10 varchar(300);
	
	
	
	
    CREATE TABLE hirekoroadminus (uid varchar(100) NOT NULL, 
	name varchar(200), 
	lastonline DATETIME,
    PRIMARY KEY (uid));
	
	CREATE TABLE services (id varchar(200) NOT NULL,  
	posterID varchar(200) NOT NULL, 
	category varchar(200) NOT NULL, 
	title varchar(300),  
	description varchar(1000),
	location varchar(300),
	price int(11),
	views int(100),
	ratingplus int(100),
    PRIMARY KEY (id));
	
	
	
	INSERT INTO `users` (`uid`, `email`, `name`, `regitime`, `lastonline`, `token`, `phone`, `proimg`, `NID`, `Passport`, `Drive`, `PhotoID`, `aboutme`, `last_notificationo_open_time`, `last_message_open_time`, `last_SearchAds_open_time`) VALUES ('Hirekoro', 'Hirekoro@Hirekoro.com', 'Hirekoro', '2019-04-09 00:00:00', '2019-04-09 00:00:00', NULL, '016173452354', NULL, NULL, NULL, NULL, NULL, NULL, '2019-04-09 00:00:00', '2019-04-09 00:00:00', '2019-04-09 00:00:00');
	
	
ALTER TABLE users MODIFY email varchar(200);
ALTER TABLE users MODIFY aboutme varchar(5000);
ALTER TABLE users MODIFY name varchar(200);
ALTER TABLE mainads MODIFY description varchar(5000);
ALTER TABLE services MODIFY description varchar(5000);
	
	
	
	CREATE TABLE accesstokerbase (uid varchar(100),
	tokenstr varchar(1000),
	postedTime DATETIME);
	
    CREATE TABLE verifiedphones (phone varchar(100),
	email varchar(500),
	PRIMARY KEY (phone));
	
	CREATE TABLE passchangeTokens (phone varchar(100),
	updatedTime DATETIME,
	token varchar(10),
	attemps int(3),
	PRIMARY KEY (phone));
	
	
	INSERT INTO `accesstokerbase` (`uid`, `tokenstr`, `postedTime`) VALUES ('Hirekoro', 'Hirekoro@Hirekoro.com', '2019-04-09 00:00:00');
	

*/
 
?>