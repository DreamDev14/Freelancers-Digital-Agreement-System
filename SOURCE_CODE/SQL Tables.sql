CREATE TABLE Services (serviceid varchar(100) NOT NULL,
	posterid varchar(100) NOT NULL,
	category varchar(100) NOT NULL,
	title varchar(300) NOT NULL,
	description varchar(1000) NOT NULL,
	location varchar(300) NOT NULL, 
	price int(20) NOT NULL,
    PRIMARY KEY (serviceid));



	CREATE TABLE Users (uid varchar(100) NOT NULL,
	email varchar(200) NOT NULL, 
    name varchar(200) NOT NULL ,
	password varchar(200) NOT NULL , 
    phone varchar(20) NOT NULL,     
	aboutme varchar(1500),   
	location varchar(300) NOT NULL,
	userstate varchar(10) NOT NULL,
	score int(20) NOT NULL,
    PRIMARY KEY (uid) );
	
	
	CREATE TABLE JobADs (jobid varchar(100) NOT NULL,
	title varchar(300) NOT NULL,
	posterid varchar(100) NOT NULL,
	description varchar(1000) NOT NULL,
	location varchar(300) NOT NULL, 
	budget int(20) NOT NULL, 
    PRIMARY KEY (jobid) );
	
	
    CREATE TABLE Applications (applicationid varchar(100) NOT NULL,
	commonid varchar(100) NOT NULL,
	price int(11) NOT NULL, 
    posterid varchar(100) NOT NULL,
	description varchar(500) NOT NULL, 
	state varchar(10) NOT NULL,
    PRIMARY KEY (applicationid) );
    
	
	CREATE TABLE comments (commentid varchar(100) NOT NULL,
	commonid varchar(100) NOT NULL,
    postedTime DATETIME NOT NULL,
    posterid varchar(100) NOT NULL,
	comment varchar(500) NOT NULL,
    PRIMARY KEY (commentid) );