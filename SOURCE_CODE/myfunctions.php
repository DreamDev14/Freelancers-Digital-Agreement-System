<?php

 
 



 

function GetUserByID($UserID,$conn)
{ 
	    $sql = "SELECT uid,name,email,aboutme,phone,proimg,token,lastonline FROM users WHERE uid = ?";
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$UserID);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$User = $result->fetch_assoc();	

        if($User["token"]){
			 $User["token"] = true;
		}else{
			 $User["token"] = false;
		}	  
	 	 
	 
	    $User["lastonline"] = str_replace("-","/",$User["lastonline"]);
	    $User["jobsdone"] = JobsCompleted($User["uid"],$conn);
		$StarPre = TotalReviewsANDstars($User["uid"],$conn);
		$User["stars"] = $StarPre["stars"];
		$User["totalFeed"] = $StarPre["totalFeed"];
		 
		
		return $User;
		
}


 

function GetMyWorkSamples($UserID,$conn){
	
	$SamplesArr = Array();
	
	 	$sql = "SELECT * FROM myworksamples WHERE uid = ?";
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$UserID);
		$stmt->execute();
		$result = $stmt->get_result();  
		
		while ($row = $result->fetch_assoc()) {
   
            if($row['worksample1']){
			  array_push($SamplesArr,$row['worksample1']); 	
			}
			
			if($row['worksample2']){
			  array_push($SamplesArr,$row['worksample2']); 	
			}
			
			if($row['worksample3']){
			  array_push($SamplesArr,$row['worksample3']); 	
			}
			
			if($row['worksample4']){
			  array_push($SamplesArr,$row['worksample4']); 	
			}
			
			if($row['worksample5']){
			  array_push($SamplesArr,$row['worksample5']); 	
			}
			
			if($row['worksample6']){
			  array_push($SamplesArr,$row['worksample6']); 	
			}
			
			if($row['worksample7']){
			  array_push($SamplesArr,$row['worksample7']); 	
			}
			
			if($row['worksample8']){
			  array_push($SamplesArr,$row['worksample8']); 	
			}
            
		
		}
		
		
		return $SamplesArr;
	
}


function TotalReviewsANDstars($UserID,$conn){
	
	$sql = "SELECT COUNT(id) AS 'totalFeed',AVG(score) 
		AS 'stars' FROM feedbacks WHERE reciverID = ?";
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$UserID);
		$stmt->execute();
		$result = $stmt->get_result();
		$row = $result->fetch_assoc();
		
		if(!$row["stars"]){
			$row["stars"] = 0.0;
		}


		$row["stars"] = number_format((float)$row["stars"], 1, '.', '');	
		
		
		return $row;
	
	
}

 
function JobsCompleted($UserID,$conn){
	
	$sql = "SELECT COUNT(feedbacks.id) AS 'jobsdone' FROM feedbacks
	        INNER JOIN offers ON offers.id = feedbacks.offerID
			WHERE feedbacks.reciverID = ? AND offers.posterID = ?";
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('ss',$UserID,$UserID);
		$stmt->execute();
		$result = $stmt->get_result();
		$row = $result->fetch_assoc();
		 	
		
		
		return $row["jobsdone"];
	
	
} 
 
 
function GetUserByID_SMALL($UserID,$conn)
{     
		if($UserID == 'nouser'){
			
			$User["proimg"] = "pRoFiLe_uSer_iMaGe_blankuser.png";
			$User["name"] = "User Inactive";
			$User["uid"] = "User Inactive";
			$User["email"] = "User Inactive";
			$User["phone"] = "User Inactive";
			
		}
		
	    $User = null;
	
	    $sql = "SELECT uid,name,phone,email,proimg,lastonline FROM users WHERE uid = ?";
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$UserID);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$User = $result->fetch_assoc();	
 	  
	  
	    $User["lastonline"] = str_replace("-","/",$User['lastonline']); 
	    return $User;
	 
}


function generate_random_letters($length) {
    $random = '';
    for ($i = 0; $i < $length; $i++) {
        $random .= chr(rand(ord('A'), ord('Z')));
    }
    return $random;
}



function GetUserByID_PhoneLess($UserID,$conn)
{     
		if($UserID == 'nouser'){
			
			$User["proimg"] = "pRoFiLe_uSer_iMaGe_blankuser.png";
			$User["name"] = "User Inactive";
			$User["uid"] = "User Inactive";
			$User["email"] = "User Inactive";
			$User["phone"] = "User Inactive";
			$User["lastonline"] = str_replace("-","/",$CurrentTime);
			
		} 
		
	    $User = null;
	
	    $sql = "SELECT uid,name,proimg,email,lastonline FROM users WHERE uid = ?";
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$UserID);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$User = $result->fetch_assoc();
 
	     
		$User["lastonline"] = str_replace("-","/",$User['lastonline']);           
		 
	  
	    return $User;
	 
}
 


function CheckUserByPhone($Phone,$conn)
{ 

		$DoesExist = null;
	
		$sql = "SELECT phone FROM users WHERE phone = ?";
		$stmt = $conn->prepare($sql); 
		$stmt->bind_param('s',$Phone);
		$stmt->execute();
		$res = $stmt->get_result();
		$DoesExist = $res->fetch_assoc();
 
		if(!$DoesExist){ 		
		
			return;
			
		}else{
			
			 
			echo "Account with this phone alread exists";
			
		}
	
	
}


 
	 
function GetAdByID($AdID,$conn)
{
     
$sql = "SELECT id,title,postedTime,updatedTime,posterID AS 'poster',description,address,duedate,budget,state FROM mainads WHERE id = ?";	 
 
 
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$AdID);
		$stmt->execute(); 
		$result = $stmt->get_result(); 
		$myObj = $result->fetch_assoc();
		 
        $myObj["postedTime"] = str_replace("-","/",$myObj['postedTime']);
		$myObj["updatedTime"] = str_replace("-","/",$myObj['postedTime']);
		$myObj["poster"] = GetUserByID_SMALL($myObj["poster"],$conn);
		$myObj["TagableUsers"] = GetTagableUsers($conn,$myObj);  
		$myObj["commentNumber"] = GetAdCommentCount($AdID,$conn);
		$myObj["ApplicationNumber"] = GetAdApplicationCount($AdID,$conn); 
		 
	  
		 
         return $myObj;
		
 
}

function GetAdCommentCount($AdID,$conn){
	   
	    $ThisCount = 0;
	
		$sql = "SELECT COUNT(*) AS 'commentNumber' FROM comments WHERE AdID = ?";
	    $stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$AdID);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$row = $result->fetch_assoc();
		  
		$ThisCount = $row["commentNumber"]; 
		
	    return $ThisCount;
       	
	
}

function GetAdApplicationCount($AdID,$conn){
	
	$ThisCount = 0;
	
		$sql = "SELECT COUNT(*) AS 'ApplicationNumber' FROM offers WHERE AdID = ?";	 

	    $stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$AdID);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$row = $result->fetch_assoc();
		  
		$ThisCount = $row["ApplicationNumber"]; 
	
	return $ThisCount;
}
 
 
 
 



 
function EarningsOverview($UID,$conn)
{
	 
	       $EarningsObject = new StdClass; 
		   $EarningsObject->uid = $UID; 
		   $EarningsObject->total = 0; 
           $EarningsObject->available = 0; 
		   $EarningsObject->Earning6Months = [];

        $dt = new DateTime();
        $CurrentTime = $dt->format('Y-m-d H:i:s'); 

        $LastTime=Date('Y-m-d H:i:s', strtotime("-180 days"));		   
	 
	    $sql = "SELECT Month(hgfpayments.postedTime) AS Month , SUM(hgfpayments.amount) AS 'amount' FROM hgfpayments 
		INNER JOIN offers ON offers.id = hgfpayments.OfferID    		
		WHERE offers.posterID = ? 
		AND hgfpayments.afterchargesprice != 'R'
        AND hgfpayments.postedTime < ?
        AND hgfpayments.postedTime > ?
        GROUP BY Month(hgfpayments.postedTime)";	 

		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('sss',$UID,$CurrentTime,$LastTime);
		$stmt->execute(); 
	    $result = $stmt->get_result();  
		
		while ($row1 = $result->fetch_assoc()) {
			
            $monthNum  = $row1["Month"];
            $dateObj   = DateTime::createFromFormat('!m', $monthNum);
            $monthName = $dateObj->format('F');
			$row1["Month"] = $monthName;
			
            array_push($EarningsObject->Earning6Months,$row1); 
		
		}			
		
		
		 $sql = "SELECT SUM(hgfpayments.amount) AS 'amount' FROM hgfpayments 
		INNER JOIN offers ON offers.id = hgfpayments.OfferID     		
		WHERE offers.posterID = ?
		AND hgfpayments.afterchargesprice != 'R'";	 

		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$UID);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$row = $result->fetch_assoc();
		$mytotal = $row["amount"];
	  
	  
	  
	    $sql = "SELECT SUM(hgfpayments.amount) AS 'amount' FROM hgfpayments 
		INNER JOIN offers ON offers.id = hgfpayments.OfferID     		
		WHERE offers.posterID = ?
		AND hgfpayments.afterchargesprice != 'R'
		AND hgfpayments.afterchargesprice = 'A'";	 

		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$UID);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$row = $result->fetch_assoc();
		$myavailable = $row["amount"];
	    
		
		if($mytotal && $mytotal > 0){
			$EarningsObject->total = $mytotal;
		}
		
		if($myavailable && $myavailable > 0){
		    $EarningsObject->available = $myavailable; 	
		}
		  
           
		 
		
        return $EarningsObject;
 

}	 	








	  


 
 
 
function GetOnlyOfferByID($OfferID,$conn)
{
	    $myObj = null;
	 
	    $sql = "SELECT id,AdID,posterID AS 'poster',postedTime,description,price,readunread FROM offers WHERE offers.id = ?";	 

		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$OfferID);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$myObj = $result->fetch_assoc();
	    $myObj["postedTime"] = str_replace("-","/",$myObj["postedTime"]);
        $myObj["poster"] = GetUserByID_SMALL($myObj["poster"],$conn);  
	 
 
		
        return $myObj;
	 		

}	 


	 
function CreateNotification($senderID,$reciverID,$type,$typeID,$conn)
{
  
$ID = uniqid().uniqid();
$dt = new DateTime();
$dt->add(new DateInterval('PT1S'));
$CurrentTime = $dt->format('Y-m-d H:i:s'); 	

	$sql = "INSERT INTO notifications (id,senderID,postedTime,reciverID,type,typeID)
    VALUES (?,?,?,?,?,?)";	 
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('ssssss',$ID,$senderID,$CurrentTime,$reciverID,$type,$typeID);
		$stmt->execute();
        $stmt->close();		
		
	$notiOB = new StdClass;
	$notiOB->notification = true;  	
		   
	SendRealtimeNoti($notiOB,$reciverID);
	$Token = GetUserTOKENbyID($reciverID,$conn);		
	SendCMESSAGE_2($reciverID,$conn);
	
	 


}	 



function CheckAccessCode_Validity($userid,$precode,$conn){
	 
	    $sql = "SELECT * FROM accesstokerbase WHERE accesstokerbase.uid = ?";	 

		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$userid);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$myObj = $result->fetch_assoc();
	
	$code = $myObj["tokenstr"];
	 
	
    $dt = new DateTime();
    $CurrentTime = $dt->format('Y-m-d H:i:s'); 	
	
	$password = "HirekoroEncryption2019";
	$decrypted_string = openssl_decrypt($code,"AES-128-ECB",$password);
 
	if($decrypted_string && $decrypted_string > $CurrentTime && $code == $precode){
		
		//Token is Valid   
		
		//echo "Token is Valid";
		exit();
		
	}else{
		
		 
		
	$DUEDATE=Date('Y-m-d H:i:s', strtotime("+3 days"));		 
	$tokenstr = openssl_encrypt($DUEDATE,"AES-128-ECB",$password);
		 
   
		
		 $sql = "INSERT INTO verifiedphones (uid,tokenstr,postedTime)
         VALUES (?,?,?) ON DUPLICATE KEY UPDATE    
tokenstr = ?, postedTime = ?";
         $stmt = $conn->prepare($sql);
         $stmt->bind_param('sssss',$userid,$tokenstr,$DUEDATE,$tokenstr,$DUEDATE);
         $stmt->execute(); 


    $notiOB = new StdClass;
	$notiOB->newupdatefrom_Firebase = $tokenstr;  	
		   
	SendRealtimeNoti($notiOB,$userid);
	
	//echo "NewToken_Updated";
		exit();

	}
	 

}



function CompareUser_Post_access($code,$userid,$conn){
	
	 $sql = "SELECT * FROM accesstokerbase WHERE uid = ?";	 

		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$userid);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$myObj = $result->fetch_assoc();
		 
		if($myObj["tokenstr"] && $myObj["tokenstr"] == $code){ 
			return;
		}else{
			echo "Access Denied!"; $conn->close(); exit();
			
		}
	
}


function Get_UserID_AccessCode($code,$conn){
	
	    $sql = "SELECT * FROM accesstokerbase WHERE tokenstr = ?";	 

		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$code);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$myObj = $result->fetch_assoc();
		 
		return $myObj["uid"];
	  
}


function GetUserTOKENbyID($UserID,$conn)
{       

$Token = null; 
       

$sql = "SELECT token FROM users WHERE uid = ?";	 

	    $stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$UserID);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$row = $result->fetch_assoc();
		
		if($row){
			$Token = $row["token"];
		}
	 
		
        return $Token;
	
}
 

 
  
	
  
function SendCloudMessage($token,$title,$description,$image,$link) {
	
	    if($token == null || $token == "null"){return;}

		$image = $image;
		
        $data = array("to" => $token ,
                      "notification" => array( "title" => $title , "body" => $description, "icon" => $image, "click_action" => $link, ));                                                                    
        $data_string = json_encode($data);
        $headers = array
        (
             'Authorization: key=AIzaSyCt03sBbWNw0ja5e51ENDHqr3n41WJ4xGo', 
             'Content-Type: application/json'
        );                                                                                 

        $ch = curl_init();  

        curl_setopt( $ch,CURLOPT_URL, 'https://fcm.googleapis.com/fcm/send' );                                                                  
        curl_setopt( $ch,CURLOPT_POST, true );  
        curl_setopt( $ch,CURLOPT_HTTPHEADER, $headers );
        curl_setopt( $ch,CURLOPT_RETURNTRANSFER, true );
        curl_setopt( $ch,CURLOPT_POSTFIELDS, $data_string);                                                                  

        $result = curl_exec($ch); 	
        curl_close ($ch);
	


}



function SendCMESSAGE_2($UserID,$conn) {
	
	    $title = "Hirekoro.com";
		$description = "আপনার কিছু নোটিফিকেশন/মেসেজ এসেছে ! এখুনই চলে আসুন  Hirekoro.com এ";
	    $link = "index.html";
	    $image = "../img/prohirekoro.png";
	    $token = GetUserTOKENbyID($UserID,$conn);
	 
	    if(!$token){return;}
		
        $data = array("to" => $token ,
                      "notification" => array( "title" => $title , "body" => $description, "icon" => $image, "click_action" => $link, ));                                                                    
        $data_string = json_encode($data);
        $headers = array
        (
             'Authorization: key=AIzaSyCt03sBbWNw0ja5e51ENDHqr3n41WJ4xGo', 
             'Content-Type: application/json'
        );                                                                                 

        $ch = curl_init();  

        curl_setopt( $ch,CURLOPT_URL, 'https://fcm.googleapis.com/fcm/send' );                                                                  
        curl_setopt( $ch,CURLOPT_POST, true );  
        curl_setopt( $ch,CURLOPT_HTTPHEADER, $headers );
        curl_setopt( $ch,CURLOPT_RETURNTRANSFER, true );
        curl_setopt( $ch,CURLOPT_POSTFIELDS, $data_string);                                                                  

        $result = curl_exec($ch); 	
        curl_close ($ch);
	


}

 



function GetAllOffersByAd($AdID,$conn){	

        $ArrayApp = Array();

        $sql = "SELECT offers.id,offers.readunread,offers.posterID,
		offers.price FROM offers
        INNER JOIN mainads ON mainads.id = offers.AdID 		
		WHERE offers.AdID = ? AND offers.posterID != 'USER_REQUESTED_DELETE' ORDER BY offers.postedTime DESC";
        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$AdID);
		$stmt->execute();
        $result = $stmt->get_result(); 		
		while ($row = $result->fetch_assoc()) {
   
            $row['posterID'] = GetUserRatingForOffer($row['posterID'],$conn);   
            array_push($ArrayApp,$row);
		
		}	

		  
		return $ArrayApp;
	
}


 

function GetAllCommentsByAd($AdID,$conn){
	
 $ArrayApp = Array();

        $sql = "SELECT comments.id,comments.posterID,comments.comment,comments.postedTime FROM comments
        INNER JOIN mainads ON mainads.id = comments.AdID 		
		WHERE comments.AdID = ? ORDER BY comments.postedTime ASC";
        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$AdID);
		$stmt->execute();
        $result = $stmt->get_result(); 		
		while ($row = $result->fetch_assoc()) {
   
            $row['postedTime'] = str_replace("-","/",$row['postedTime']);
            $row['posterID'] = GetUserByID_PhoneLess($row['posterID'],$conn);
            $row['Images'] = GetImages($row['id'],$conn);			
            array_push($ArrayApp,$row);
		
		}	

		  
		return $ArrayApp;
	
}


function GetAllCommentsByOffer($offerID,$conn){
	
 $ArrayApp = Array();

        $sql = "SELECT comments.id,comments.posterID,comments.comment,comments.postedTime FROM comments
        INNER JOIN offers ON offers.id = comments.AdID 		
		WHERE comments.AdID = ? ORDER BY comments.postedTime ASC";
        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$offerID);
		$stmt->execute();
        $result = $stmt->get_result(); 		
		while ($row = $result->fetch_assoc()) {
   
            $row['postedTime'] = str_replace("-","/",$row['postedTime']);
            $row['posterID'] = GetUserByID_PhoneLess($row['posterID'],$conn);
            $row['Images'] = GetImages($row['id'],$conn);			
            array_push($ArrayApp,$row);
		
		}	

		  
		return $ArrayApp;
	
}


function GetOfferFeedbacksByeID($conn,$OfferID){
	
	
	   $Feeeds = Array();
	
	
		 $sql = "SELECT writerID,score,comment FROM feedbacks WHERE offerID = ?";	        
		
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$OfferID);
		$stmt->execute();
		$result = $stmt->get_result();  		
		while ($row = $result->fetch_assoc()) {
             
			$row["poster"] = GetUserByID_PhoneLess($row["writerID"],$conn); 
            array_push($Feeeds,$row); 
		
		}	
	
	
	  return $Feeeds;
	
	
}
 


function GetServiceFeedbacks($conn,$serviceID){
	
	
	   $Feeeds = Array();
	
	
		 $sql = "SELECT feedbacks.comment , feedbacks.writerID FROM feedbacks
         INNER JOIN offers ON offers.id = feedbacks.offerID
		 INNER JOIN mainads ON mainads.id = offers.AdID 
		 WHERE mainads.state = ? AND feedbacks.reciverID = offers.posterID";	        
		
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$serviceID);
		$stmt->execute();
		$result = $stmt->get_result();  		
		while ($row = $result->fetch_assoc()) {
              
			$row["writerID"] = GetUserByID_PhoneLess($row["writerID"],$conn);
            array_push($Feeeds,$row); 
		
		}	
	
	
	  return $Feeeds;
	
	
}



function GetUserProfileServices($conn,$UID){
	
	
	     $services = Array();
	
	
	    $sql = "SELECT * FROM services WHERE posterID = ? AND category != 'USER_REQUESTED_DELETE' ORDER BY views DESC";

        $stmt = $conn->prepare($sql); 
		$stmt->bind_param('s',$UID);
		$stmt->execute();
		$result = $stmt->get_result(); 		
		while ($row = $result->fetch_assoc()) {			
    
			 $row["Images"] = GetMyWorkSamples($row["id"],$conn);
             array_push($services,$row);
		
		}
  
	
	
	  return $services;
	
	
}



function GetServiceFeedbackStar($conn,$serviceID){
	  
	  
		 $sql = "SELECT AVG(feedbacks.score) AS 'stars' FROM feedbacks
         INNER JOIN offers ON offers.id = feedbacks.offerID
		 INNER JOIN mainads ON mainads.id = offers.AdID 
		 WHERE mainads.state = ? AND feedbacks.reciverID = offers.posterID";	 
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$serviceID);
		$stmt->execute();
		$result = $stmt->get_result();
		$row = $result->fetch_assoc();
		
		if(!$row["stars"]){
			$row["stars"] = 0.0;
		}


		$row["stars"] = number_format((float)$row["stars"], 1, '.', '');	
		
		
		return $row["stars"];
	
	
}


function GetSMALLimg($str){	
	
	return "https://firebasestorage.googleapis.com/v0/b/hirekoro-beta-asisx/o/".$str."?alt=media";
}

 




function GetLastMessageByAGGID($AGGID,$conn)
{
	
	  $myObj = null;
		
     
	  $sql = "SELECT message,senderID 
	  FROM messages WHERE aggrementID = ? 
	  ORDER BY postedTime DESC LIMIT 1";	 

	    $stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$AGGID);
		$stmt->execute();
		$result = $stmt->get_result();
        $myObj = $result->fetch_assoc();	
	 
		
		
        return $myObj;
	 
	 
	 

}


function GetLastNotifcationsCountByUser($UID,$conn)
{

$dt = new DateTime();
$CurrentTime = $dt->format('Y-m-d H:i:s');
$OBJECTV = new StdClass;
$OBJECTV->MessageCount = 0;
$OBJECTV->SearchAdsCount = 0;
$OBJECTV->NotificationsCount = 0;

$LastMessageTime = "";
$LastSearchAdsTime = "";
$LastNotificationsTime = "";


        $sql = "SELECT last_message_open_time,last_SearchAds_open_time,last_notificationo_open_time 
		FROM users WHERE uid = ?";	

        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$UID);
		$stmt->execute();
		$result = $stmt->get_result();
        $row = $result->fetch_assoc();	
		
		$LastMessageTime = $row["last_message_open_time"];
        $LastSearchAdsTime = $row["last_SearchAds_open_time"];
        $LastNotificationsTime = $row["last_notificationo_open_time"];
		 
		  
		$sql = "SELECT COUNT(id) AS 'counter' FROM notifications 
		WHERE (reciverID = ? OR reciverID = 'everyone') AND postedTime > ?";	 

	    $stmt = $conn->prepare($sql);
	    $stmt->bind_param('ss',$UID,$LastNotificationsTime);
		$stmt->execute();
		$result = $stmt->get_result();
        $row = $result->fetch_assoc();	
		$OBJECTV->NotificationsCount = $row["counter"];
		 
		 	
	$sql = "SELECT COUNT(aggrements.id) AS 'counter' FROM aggrements
      INNER JOIN offers ON offers.id = aggrements.OfferID
	  INNER JOIN mainads ON mainads.id = offers.AdID
	  WHERE (offers.posterID = ? OR mainads.posterID = ? )	
      AND aggrements.updatedTime > ?";	 

	    $stmt = $conn->prepare($sql);
	    $stmt->bind_param('sss',$UID,$UID,$LastMessageTime);
		$stmt->execute();
		$result = $stmt->get_result();
        $row = $result->fetch_assoc();	
		$OBJECTV->MessageCount = $row["counter"];
		 
	 
	

        return $OBJECTV;

}

 
   
 
 
function GetImages($ID,$conn){
	
	$imagesArr = Array();
    $ID = "%".$ID."%";	
	
	
	
	    $sql = "SELECT url,name,type FROM images WHERE url LIKE ?";
	
	    $stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$ID);
        $stmt->execute();
		 $result = $stmt->get_result(); 		
		while ($row = $result->fetch_assoc()) {
			  
			array_push($imagesArr,$row);	
		
		}
	
	 
		  
	return $imagesArr;
	
}
 
 
function UpdateServiceView($CurrentView,$serviceID,$conn){
	
	$CurrentView = $CurrentView + 1;
	
	$sql = "UPDATE services SET views = ? WHERE id = ?";		
        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('ss',$CurrentView,$serviceID);
		$stmt->execute();
		$stmt->close(); 
	
	
} 

 
 function SendRealtimeNoti($TGGG,$UserID){
                                                                         
        $data_string = json_encode($TGGG);		
		

        $headers = array
        (
              
             'Content-Type: application/json; charset=utf-8' 
        );                                                                                 

        $ch = curl_init();  

        curl_setopt( $ch,CURLOPT_URL, 'https://hirekoro-beta.firebaseio.com/'.$UserID.'.json?auth=8F1uWRIbLuzjX70ngOaWUZHElkNrOd6AanucYjsP'); 
        curl_setopt( $ch, CURLOPT_CUSTOMREQUEST, "PUT");		
        curl_setopt( $ch,CURLOPT_POST, true );  
        curl_setopt( $ch,CURLOPT_HTTPHEADER, $headers );
        curl_setopt( $ch,CURLOPT_RETURNTRANSFER, true );
        curl_setopt( $ch,CURLOPT_POSTFIELDS, $data_string);                                                                  

        $result = curl_exec($ch); //echo $result;
        curl_close ($ch);
 
}
 
 
 
  function SendPasscordeUpdateCure($phone,$Password){
              
			   		   
$to = $phone."@hirekoro.com";
$token = "38a953512b1115ffd9f9b3eb4af86191"; 

$url = "https://asia-northeast1-hirekoro-beta.cloudfunctions.net/HttpPaseChange";


$data= array(
'email'=>"$to",
'password'=>"$Password",
'token'=>"$token"
); // Add parameters in key value
$ch = curl_init(); // Initialize cURL
curl_setopt($ch, CURLOPT_URL,$url);
curl_setopt($ch, CURLOPT_ENCODING, '');
curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($data));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_FORBID_REUSE, 1);
curl_setopt($ch, CURLOPT_HTTPHEADER, array('Connection: Close'));
$smsresult = curl_exec($ch);

echo $smsresult;
 
}
 
 
   // SendPasscordeUpdateCure("01617402953","87654321");
	 

function LastNotiOpenTime($CurrentTime,$UID,$conn){
	
$sql = "UPDATE users SET last_notificationo_open_time = ? WHERE uid = ?";		
        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('ss',$CurrentTime,$UID);
		$stmt->execute();
		$stmt->close(); 
	
	
}

function LastMessageOpenTime($CurrentTime,$UID,$conn){
	
$sql = "UPDATE users SET last_message_open_time = ? WHERE uid = ?";		
        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('ss',$CurrentTime,$UID);
		$stmt->execute();
		$stmt->close(); 
	
	
}

function LastSearchOpenTime($CurrentTime,$UID,$conn){
	
$sql = "UPDATE users SET last_SearchAds_open_time = ? WHERE uid = ?";
        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('ss',$CurrentTime,$UID);
		$stmt->execute();
		$stmt->close();  
	 
}
 
 

function AdminCreateReport($type,$typeID,$message,$reporterID,$postedTime,$conn){
	
	$sql = "SELECT * FROM reports WHERE reporterID = ? 
	AND typeID = ? AND type = ? ";
      $stmt = $conn->prepare($sql);
	  $stmt->bind_param('sss',$reporterID,$typeID,$type);
	  $stmt->execute();
	  $result = $stmt->get_result(); 
	  $myObj = $result->fetch_assoc();
	  
	  if($myObj["id"]){
		  return;
	  }
	
	
	$id = uniqid()."".uniqid();
	
$sql = "INSERT INTO reports (id,type,typeID,message,reporterID,postedTime,AdminRead)
VALUES (?,?,?,?,?,?,'N')";

      $stmt = $conn->prepare($sql);
	  $stmt->bind_param('ssssss',$id,$type,$typeID,$message,$reporterID,$postedTime);
	  $stmt->execute(); 
	  $stmt->close(); 
  
	
}

function AdminCheck($userid,$conn){
	
	$sql = "SELECT * FROM hirekoroadminus WHERE uid = ? ";
      $stmt = $conn->prepare($sql);
	  $stmt->bind_param('s',$userid);
	  $stmt->execute();
	  $result = $stmt->get_result(); 
	  $myObj = $result->fetch_assoc();
	  
	  if($myObj && $myObj["uid"]  && $myObj["uid"]==$userid){
		  return true;
	  }else{
		  
		  return false;
		  
	  }
  
	
}

function GetAdIDFromCommentID($CommentID,$conn){
	
	$sql = "SELECT mainads.id AS 'AdID' FROM comments
	INNER JOIN mainads ON mainads.id = comments.AdID
	WHERE comments.id = ? ";
      $stmt = $conn->prepare($sql);
	  $stmt->bind_param('s',$CommentID);
	  $stmt->execute();
	  $result = $stmt->get_result(); 
	  $myObj = $result->fetch_assoc();
	  
	   if($myObj &&  $myObj['AdID']){
		   return $myObj['AdID'];
	   }
	
}
  
  
 
  


function SendSMSFunction($phoneN,$NewM){
	
	
	     //01677402953//
$to = $phoneN;
$token = "38a953512b1115ffd9f9b3eb4af86191";
$message = $NewM;

$url = "http://api.greenweb.com.bd/api.php";


$data= array(
'to'=>"$to",
'message'=>"$message",
'token'=>"$token"
); // Add parameters in key value
$ch = curl_init(); // Initialize cURL
curl_setopt($ch, CURLOPT_URL,$url);
curl_setopt($ch, CURLOPT_ENCODING, '');
curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($data));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_FORBID_REUSE, 1);
curl_setopt($ch, CURLOPT_HTTPHEADER, array('Connection: Close'));
$smsresult = curl_exec($ch);

            //sendsms end//
}


 



function GetUserIDfromEmail($email,$conn){
	
	    $sql = "SELECT uid FROM users WHERE email = ?";
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$email);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$User = $result->fetch_assoc();	



	
		
		return $User['uid'];
	
}


function CheckUserServiceLIMIT($UID,$conn){
	
	    $sql = "SELECT COUNT(id) AS 'adnumber' 
		FROM services WHERE posterID = ? AND category != 'USER_REQUESTED_DELETE'";
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$UID);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$row = $result->fetch_assoc();

        return 	$row["adnumber"];
 
	
}


function GetUserIDfromPhone($phone,$conn){
	
	    $sql = "SELECT * FROM users WHERE phone = ?";
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$phone);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$User = $result->fetch_assoc();	
 
		
		return $User['phone'];
	
}


function UpdateUserLastOnline($UID,$CurrentTime,$conn){
	
	$sql = "UPDATE users SET lastonline = '$CurrentTime' WHERE uid = ?";		
        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$UID);
		$stmt->execute();
		$stmt->close(); 	
	
	
}


function Encrypto($s){
	
	$password = "iqapjofskqiupwrqp";
	$encrypted_string=openssl_encrypt($s,"AES-128-ECB",$password);
	
	return $encrypted_string;
	
}

function Decrypto($s){
	
	$password = "iqapjofskqiupwrqp";
	$decrypted_string=openssl_decrypt($s,"AES-128-ECB",$password);
	
	return $decrypted_string;
}


function InvolvedUsersJOBAD($AdID,$conn){
	
	$Users = [];
	
	$sql = "SELECT posterID FROM comments 
	WHERE AdID = ? GROUP BY posterID";
      $stmt = $conn->prepare($sql);
	  $stmt->bind_param('s',$AdID);
	  $stmt->execute();
	  $result = $stmt->get_result();  		
		while ($row = $result->fetch_assoc()) {
              
            array_push($Users,$row["posterID"]); 
		
		}
		
		
	$sql = "SELECT posterID FROM offers 
	WHERE AdID = ? GROUP BY posterID";
      $stmt = $conn->prepare($sql);
	  $stmt->bind_param('s',$AdID);
	  $stmt->execute();
	  $result = $stmt->get_result();  		
		while ($row = $result->fetch_assoc()) {
              
             array_push($Users,$row["posterID"]); 
		
		}	
		
		
	$sql = "SELECT posterID FROM mainads 
	WHERE id = ?";
      $stmt = $conn->prepare($sql);
	  $stmt->bind_param('s',$AdID);
	  $stmt->execute();
	  $result = $stmt->get_result();
      $row = $result->fetch_assoc(); 
	  array_push($Users,$row["posterID"]); 	 
		
	
	$Users = array_unique($Users);
	
	return $Users;
	
}

 


function GetLastMessage($aggID,$conn){
	
	 $sql = "SELECT senderID,reciverID,id,SUBSTR(message,1,100) AS 'message',postedTime,aggrementID FROM messages 
     WHERE aggrementID = ?
     ORDER BY postedTime DESC LIMIT 1";
      $stmt = $conn->prepare($sql);
	  $stmt->bind_param('s',$aggID);
	  $stmt->execute();
	  $result = $stmt->get_result();  
	  $value = $result->fetch_assoc();	
	 
	  
	  return $value;
	
	
}

 function GetUserRatingForOffer($UserID,$conn)
{ 
	    $sql = "SELECT uid,name,proimg,email FROM users WHERE uid = ?";
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$UserID);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$User = $result->fetch_assoc();	  
	 		
	 
			
	    $User["jobsdone"] = JobsCompleted($User["uid"],$conn);
		$StarPre = TotalReviewsANDstars($User["uid"],$conn);
		$User["stars"] = $StarPre["stars"]; 
		 
		
		return $User;
		
}


function SugestedSurvicesArray($keyword,$Limit,$conn){
	
		$arr = [];

if (strpos($keyword, "500") == false) { 

$sql = "SELECT * FROM services 
WHERE (LOWER(title) LIKE LOWER(?) 
OR LOWER(description) LIKE LOWER(?)
OR LOWER(category) LIKE LOWER(?)
OR LOWER(location) LIKE LOWER(?)
OR LOWER(posterID) LIKE LOWER(?)) AND category != 'USER_REQUESTED_DELETE'
ORDER BY postedTime DESC LIMIT $Limit"; 
 
        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('sssss',$keyword,$keyword,$keyword,$keyword,$keyword); 
    
} 
else{

 	 
$sql = "SELECT * FROM services 
WHERE price = '500' AND category != 'USER_REQUESTED_DELETE'
ORDER BY postedTime DESC LIMIT $Limit"; 

        $stmt = $conn->prepare($sql); 

    
} 


        $stmt->execute();
	    $result = $stmt->get_result();  		
		while ($row = $result->fetch_assoc()) {
             
            $row["stars"] = GetServiceFeedbackStar($conn,$row["id"]); 
            $row["Images"] = GetMyWorkSamples($row["id"],$conn);			 
            array_push($arr,$row);
		
		}	
		
		 return $arr; 

 
	
}




/*

function SugestedSurvicesArray($keyword,$Limit,$conn){
	
		$arr = [];

if (strpos($keyword, "500") == false) { 

$sql = "SELECT * FROM services 
WHERE (LOWER(title) LIKE LOWER(?) 
OR LOWER(description) LIKE LOWER(?)
OR LOWER(category) LIKE LOWER(?)
OR LOWER(location) LIKE LOWER(?)
OR LOWER(posterID) LIKE LOWER(?)) AND category != 'USER_REQUESTED_DELETE'
ORDER BY ratingplus DESC ,views DESC ,id DESC LIMIT $Limit"; 
 
        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('sssss',$keyword,$keyword,$keyword,$keyword,$keyword); 
    
} 
else{

 	 
$sql = "SELECT * FROM services 
WHERE price = '500' AND category != 'USER_REQUESTED_DELETE'
ORDER BY ratingplus DESC ,views DESC ,id DESC LIMIT $Limit"; 

        $stmt = $conn->prepare($sql); 

    
} 


        $stmt->execute();
	    $result = $stmt->get_result();  		
		while ($row = $result->fetch_assoc()) {
             
            $row["stars"] = GetServiceFeedbackStar($conn,$row["id"]); 
            $row["Images"] = GetMyWorkSamples($row["id"],$conn);			 
            array_push($arr,$row);
		
		}	
		
		 return $arr; 

 
	
}

*/
 

function GetSurvicesArray($keyword,$Limit,$Lastviews,$conn){
	
	$arr = [];
	
if (strpos($keyword, "500") == false) { 


$sql = "SELECT * FROM services 
WHERE (LOWER(title) LIKE LOWER(?) 
OR LOWER(description) LIKE LOWER(?)
OR LOWER(category) LIKE LOWER(?)
OR LOWER(location) LIKE LOWER(?)
OR LOWER(posterID) LIKE LOWER(?))
AND category != 'USER_REQUESTED_DELETE'
ORDER BY postedTime DESC LIMIT ? OFFSET ?";

        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('sssssii',$keyword,$keyword,$keyword,$keyword,$keyword,$Limit,$Lastviews); 
 
	



    
} 
else{

 
	  
	   $sql = "SELECT * FROM services 
WHERE price = '500' AND category != 'USER_REQUESTED_DELETE'
ORDER BY postedTime DESC LIMIT ? OFFSET ?";

        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('ii',$Limit,$Lastviews); 
 
	  
 
 
    
}  


        $stmt->execute();
	    $result = $stmt->get_result();  		
		while ($row = $result->fetch_assoc()) {
             
              $row["stars"] = GetServiceFeedbackStar($conn,$row["id"]); 
              $row["Images"] = GetMyWorkSamples($row["id"],$conn);
		  
              array_push($arr,$row);
		
		}	
	
	     
		   
		   
		   return $arr;
	 
	
}

 



function GetSurvicesArrayNEW($keyword,$Limit,$Lastviews,$conn){
	
	$arr = [];
	$TotalNumber = 0;
	
	
if (strpos($keyword, "500") == false) { 


	  		
	$sql = "SELECT COUNT(id) AS 'total' FROM services 
WHERE (LOWER(title) LIKE LOWER(?) 
OR LOWER(description) LIKE LOWER(?)
OR LOWER(category) LIKE LOWER(?)
OR LOWER(location) LIKE LOWER(?)
OR LOWER(posterID) LIKE LOWER(?))
AND category != 'USER_REQUESTED_DELETE'";
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('sssss',$keyword,$keyword,$keyword,$keyword,$keyword); 
		$stmt->execute();
		$result = $stmt->get_result();
		$row = $result->fetch_assoc();
		
		if($row["total"]){
			$TotalNumber = $row["total"];
		}
		 
		
 
	  
	  
	  
$sql = "SELECT * FROM services 
WHERE (LOWER(title) LIKE LOWER(?) 
OR LOWER(description) LIKE LOWER(?)
OR LOWER(category) LIKE LOWER(?)
OR LOWER(location) LIKE LOWER(?)
OR LOWER(posterID) LIKE LOWER(?))
AND category != 'USER_REQUESTED_DELETE'
ORDER BY ratingplus DESC ,postedTime DESC LIMIT ? OFFSET ?";

        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('sssssii',$keyword,$keyword,$keyword,$keyword,$keyword,$Limit,$Lastviews); 
		



    
} 
else{
	
$sql = "SELECT COUNT(id) AS 'total' FROM services 
WHERE price = '500' AND category != 'USER_REQUESTED_DELETE'";
	
	    $stmt = $conn->prepare($sql);  
		$stmt->execute();
		$result = $stmt->get_result();
		$row = $result->fetch_assoc();
		
		if($row["total"]){
			$TotalNumber = $row["total"];
		}
		 

	  
	   $sql = "SELECT * FROM services 
WHERE price = '500' AND category != 'USER_REQUESTED_DELETE'
ORDER BY ratingplus DESC ,postedTime DESC LIMIT ? OFFSET ?";

        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('ii',$Limit,$Lastviews); 
 
	  

 
    
}  


        $stmt->execute();
	    $result = $stmt->get_result();  		
		while ($row = $result->fetch_assoc()) {
             
              $row["stars"] = GetServiceFeedbackStar($conn,$row["id"]); 
              $row["Images"] = GetMyWorkSamples($row["id"],$conn);
		  
              array_push($arr,$row);
		
		}	
	
	     
		   $myObj = new StdClass;
		    $myObj->arr = $arr;
			  $myObj->TotalNumber = $TotalNumber;
		   
		   return $myObj;
	 
	
}










/*


function GetSurvicesArray($keyword,$Limit,$Lastviews,$conn){
	
	$arr = [];
	
if (strpos($keyword, "500") == false) { 


  if($Lastviews){
	  
$sql = "SELECT * FROM services 
WHERE (LOWER(title) LIKE LOWER(?) 
OR LOWER(description) LIKE LOWER(?)
OR LOWER(category) LIKE LOWER(?)
OR LOWER(location) LIKE LOWER(?)
OR LOWER(posterID) LIKE LOWER(?))
AND category != 'USER_REQUESTED_DELETE'
ORDER BY ratingplus DESC ,views DESC ,postedTime DESC LIMIT ? OFFSET ?";

        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('sssssii',$keyword,$keyword,$keyword,$keyword,$keyword,$Limit,$Lastviews); 
 
	  
  }else{
	  
	  
		
$sql = "SELECT * FROM services 
WHERE (LOWER(title) LIKE LOWER(?) 
OR LOWER(description) LIKE LOWER(?)
OR LOWER(category) LIKE LOWER(?)
OR LOWER(location) LIKE LOWER(?)
OR LOWER(posterID) LIKE LOWER(?)) AND category != 'USER_REQUESTED_DELETE'
ORDER BY ratingplus DESC ,views DESC ,postedTime DESC LIMIT ?";  

        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('sssssi',$keyword,$keyword,$keyword,$keyword,$keyword,$Limit); 
	  
	   
  }	



    
} 
else{


  if($Lastviews){
	  
	   $sql = "SELECT * FROM services 
WHERE price = '500' AND category != 'USER_REQUESTED_DELETE'
ORDER BY ratingplus DESC ,views DESC ,postedTime DESC LIMIT ? OFFSET ?";

        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('ii',$Limit,$Lastviews); 
 
	  
  }else{
	   
$sql = "SELECT * FROM services 
WHERE price = '500' AND category != 'USER_REQUESTED_DELETE'
ORDER BY ratingplus DESC ,views DESC ,postedTime DESC LIMIT ?";  
	  
	    $stmt = $conn->prepare($sql);
	    $stmt->bind_param('i',$Limit); 
	   
  }	
 
    
}  


        $stmt->execute();
	    $result = $stmt->get_result();  		
		while ($row = $result->fetch_assoc()) {
             
              $row["stars"] = GetServiceFeedbackStar($conn,$row["id"]); 
              $row["Images"] = GetMyWorkSamples($row["id"],$conn);
		  
              array_push($arr,$row);
		
		}	
	
	     
		   
		   
		   return $arr;
	 
	
}


*/


function Create_Services_catelog($conn){
	
	$arr = array();
	 
		$sql = "SELECT * FROM services 
                WHERE category != 'USER_REQUESTED_DELETE'
                ORDER BY postedTime DESC LIMIT 50"; 
	  
      $stmt = $conn->prepare($sql);
	  $stmt->execute();
	  $result = $stmt->get_result();  		
		while ($row = $result->fetch_assoc()) {
			
			   $Title = "I will do ".htmlspecialchars_decode($row["category"])." for you";
			   $row["price"] = $row["price"]." BDT";
			   
			   $row["imageLINK"] = Icon_Image_By_category($row["category"]);
			    	
               $row["description"] = "Find my ".htmlspecialchars_decode($row["category"])." services on hirekoro.com!"; 
			   
			   array_push($arr,array($row["id"],'available for order','new',$row["description"],$row["imageLINK"],'https://hirekoro.com/LoginPage/servicefullview.html?id='.$row["id"],$Title,$row["price"],'Hirekoro'));
			    
		
		}
		 
	
$list = array (
    array('id', 'availability', 'condition', 'description', 'image_link', 'link', 'title', 'price', 'brand')
);

for($x = 0; $x < count($arr); $x++){  
	
      array_push($list,$arr[$x]); 	
		 
} 


   return $list;

	
}




function Icon_Image_By_category($category){
	
	$xxx = strtolower(explode(" ",$category)[0]);
	
	if($xxx){
		
		return "https://hirekoro.com/images/".$xxx."1.png";
		
	}else{
		
		return "https://hirekoro.com/images/other1.png";
		
	}
		
		/*
	
	if(strpos($category, "Web")){
		
		return "https://hirekoro.com/images/web.png";
		
	}else if(strpos($category, "Graphics")){
		
		return "https://hirekoro.com/images/graphics.png";
		
	}else if(strpos($category, "Video")){
		
		return "https://hirekoro.com/images/video.png";
		
	}else if(strpos($category, "Photography")){
		
		return "https://hirekoro.com/images/photography.png";
		
	}else if(strpos($category, "Digital")){
		
		return "https://hirekoro.com/images/digital.png";
		
	}else if(strpos($category, "Writing")){
		
		return "https://hirekoro.com/images/writing.png";
		
	}else if(strpos($category, "Computer")){
		
		return "https://hirekoro.com/images/computer.png";
		
	}else if(strpos($category, "Printing")){
		
		return "https://hirekoro.com/images/printing.png";
		
	}else{
		
		return "https://hirekoro.com/images/other.png";
		
	}
	
	
	*/
	
}



function CreateHirekoroVSuserAGG($UID,$CurrentTime,$conn){
	
	
 $ID = "Hirekoro-".$UID; 	
	
$sql = "SELECT id FROM aggrements WHERE id = ?";
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$ID);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$Exist = $result->fetch_assoc();

        if($Exist["id"]){
			return;
		}		
	
	
	 
$OfferID = uniqid().uniqid();
$AdID = "Hirekoro";
$bloccked = "blocked";
$price = 0;

$sql = "INSERT INTO offers (id,AdID,posterID,postedTime,description,price)
VALUES (?,?,?,?,?,?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param('sssssi',$OfferID,$AdID,$UID,$CurrentTime,$bloccked,$price);
$stmt->execute(); 

 
        $sql = "INSERT INTO aggrements (id,OfferID,postedTime,updatedTime,boldmessagefor)
         VALUES (?,?,?,?,'both')";
        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('ssss',$ID,$OfferID,$CurrentTime,$CurrentTime);
		$stmt->execute();	   	  
		
	    $id = uniqid().uniqid();
		$sql = "INSERT INTO messages (id,aggrementID,senderID,reciverID ,message,postedTime)
        VALUES (?,?,'Hirekoro','Hirekoro','AdminM3',?)";
        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('sss',$id,$ID,$CurrentTime);
		$stmt->execute();			
		
		$Message = new StdClass;
		$Message->aggID = $ID;  
		$Message->id = $id;  
        $Message->postedTime = str_replace("-","/",$CurrentTime);
        $Message->message = "AdminM3";  
		$Message->senderID = "Hirekoro";  
		$Message->Images = [];    
	    
		SendRealtimeNoti($Message,$UID);
		
	
	
}


function UserWriteAccessOffer($offerid,$uid,$conn){
	 
	$sql = "SELECT offers.posterID AS 'offerposterID',mainads.posterID AS 'adposterID' 
	FROM offers INNER JOIN mainads ON mainads.id = offers.AdID 
    WHERE offers.id = ?";
      $stmt = $conn->prepare($sql);
	  $stmt->bind_param('s',$offerid);
	  $stmt->execute();
	  $result = $stmt->get_result();  
	  $returned = $result->fetch_assoc();

 
	  if($returned["offerposterID"] == $uid){
		  	return true;	  
	  }
	  
	  if($returned["adposterID"] == $uid){
		 return true;	  
	  }
	
	  $usercheck = AdminCheck($uid,$conn); 
	
	  if($usercheck == true){
		  return true;
	  }
	  
	  
	
}



function UserWriteAccessAGG($aggID,$uid,$conn){
	 
	$sql = "SELECT offers.posterID AS 'offerposterID',mainads.posterID AS 'adposterID' 
	FROM aggrements INNER JOIN offers ON offers.id = aggrements.OfferID
    INNER JOIN mainads ON mainads.id = offers.AdID	
    WHERE aggrements.id = ?";
      $stmt = $conn->prepare($sql);
	  $stmt->bind_param('s',$offerid);
	  $stmt->execute();
	  $result = $stmt->get_result();  
	  $returned = $result->fetch_assoc();

 
	  if($returned["offerposterID"] === $uid){
		  	return true;	  
	  }
	  
	  if($returned["adposterID"] === $uid){
		 return true;	  
	  }
	
	  $usercheck = AdminCheck($uid,$conn); 
	
	  if($usercheck === true){
		  return true;
	  }
 
	
}

function GetAggID_FROM_OfferID($offerID,$conn){
	
	$sql = "SELECT id FROM aggrements  
	WHERE OfferID = ?";
      $stmt = $conn->prepare($sql);
	  $stmt->bind_param('s',$offerID);
	  $stmt->execute();
	  $result = $stmt->get_result();  
	  $returned = $result->fetch_assoc();
	
	  return $returned["id"];
	
}




function CheckusersPhoneVerified($uid,$conn){
	
	
	$sql = "SELECT * FROM verifiedphones INNER JOIN users ON users.phone = verifiedphones.phone WHERE users.uid = ?";
		 
         $stmt = $conn->prepare($sql);
         $stmt->bind_param('s',$uid);
         $stmt->execute(); 
	     $result = $stmt->get_result();  
	     $returned = $result->fetch_assoc();
	   
	     return $returned;
}


function Get_users_All_serviceCATEGORIES($uid,$conn){
	
	$arr = [];
	
		$sql = "SELECT category FROM services 
       WHERE posterID = ? GROUP BY category";
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$uid); 
		$stmt->execute(); 
		$result = $stmt->get_result();  		
		while ($row = $result->fetch_assoc()) {
              		  
              array_push($arr,$row['category']);
		
		}	
		
	
    return $arr;
	
	
}


function Insert_NewPassToken_OR_Update($phone,$CurrentTime,$six_digit_random_number,$conn){
	 	
         $attempt = 0;		 
			 
			  $sql = "INSERT INTO passchangeTokens (phone,updatedTime,token,attemps)
         VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE    
         phone = ?, updatedTime = ?,token = ? ,attemps = ?";
		 
         $stmt = $conn->prepare($sql);
         $stmt->bind_param('sssisssi',$phone,$CurrentTime,$six_digit_random_number,$attempt,$phone,$CurrentTime,$six_digit_random_number,$attempt);
         $stmt->execute(); 
	
}
 
  
 
   
?>