<?php
 
include('config.php');

 

 
  if(! empty($_POST['What_to_do_Post'])){
$WhatToDo =   $_POST['What_to_do_Post']; 
} 



if($WhatToDo == "newuserCreate2"){        

if(! empty($_POST['NAME_post'])){
$NAME =   $_POST['NAME_post']; 
}

if(! empty($_POST['EMAIL_post'])){
$EMAIL =   $_POST['EMAIL_post']; 
}

if(! empty($_POST['PHONE_post'])){
$PHONE =   $_POST['PHONE_post'];  
} 

if(! empty($_POST['PASS_post'])){
$PASS =   md5($_POST['PASS_post']);   
} 





	$DoesPhoneExists = DoesUserExist($PHONE,$conn);
	
	if($DoesPhoneExists){
		  echo "UserEXISTS";  $conn->close();  exit();
	}
 
  
$UID = uniqid().uniqid();

	$sql = "INSERT INTO users (uid,name,email,password,phone,aboutme,location,userstate,score)
VALUES (?,?,?,?,?,'No data','No data','NotVerified','0')";
        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('sssss',$UID,$NAME,$EMAIL,$PASS,$PHONE);
		$Executed = $stmt->execute();
		
        if($Executed) {	
		 
	
		
          $conn->close(); 
          echo "UserCreated"; exit();


        }	
 	
}







if($WhatToDo == "PerformLogin"){        
  

if(! empty($_POST['PHONE_post'])){
$PHONE =   $_POST['PHONE_post'];  
} 

if(! empty($_POST['PASS_post'])){
$PASS =   md5($_POST['PASS_post']);   
} 

 
         $sql = "SELECT * FROM users WHERE password = ? AND phone = ?";		 
         $stmt = $conn->prepare($sql);
         $stmt->bind_param('ss',$PASS,$PHONE);
         $stmt->execute(); 
	     $result = $stmt->get_result();  
	     $returned = $result->fetch_assoc();
		 
		 	 if($returned && $returned["password"]){				 
				 
				  
				   echo json_encode($returned);
				 
			 }else{
				 
				 echo "Phone or password might be wrong!";
				 
				 
			 }
 
 	
}


 
 
 
 
 

if($WhatToDo == "Postajobad"){
	

 
if(! empty($_POST['UID_post'])){
$UID =   $_POST['UID_post']; 
} 	
 
if(! empty($_POST['TITLE_post'])){
$TITLE =   $_POST['TITLE_post']; 
} 

if(! empty($_POST['DESCRIPTION_post'])){
$DESCRIPTION =   $_POST['DESCRIPTION_post']; 
}   

if(! empty($_POST['BUDGET_post'])){
$BUDGET = intval($_POST['BUDGET_post']);   
} 
 
if(! empty($_POST['ADDRESS_post'])){
$ADDRESS =   $_POST['ADDRESS_post']; 
}
 
$AdID = uniqid().uniqid();
 
 
	
$sql = "INSERT INTO jobads (jobid,title,posterid,description,location,budget)
VALUES (?,?,?,?,?,?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param('sssssi',$AdID,$TITLE,$UID,$DESCRIPTION,$ADDRESS,$BUDGET);
$Executed = $stmt->execute();		
	

$sql = "SELECT * FROM jobads WHERE jobid = ?";	 
  
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$AdID);
		$stmt->execute(); 
		$result = $stmt->get_result(); 
		$Returned = $result->fetch_assoc(); 	 
		echo json_encode($Returned);
		 
}


 
 

if($WhatToDo == "Postajobservice"){
	

 
if(! empty($_POST['UID_post'])){
$UID =   $_POST['UID_post']; 
} 	
 
if(! empty($_POST['TITLE_post'])){
$TITLE =   $_POST['TITLE_post']; 
} 

if(! empty($_POST['DESCRIPTION_post'])){
$DESCRIPTION =   $_POST['DESCRIPTION_post']; 
}   

if(! empty($_POST['BUDGET_post'])){
$BUDGET = intval($_POST['BUDGET_post']);   
} 
 
if(! empty($_POST['ADDRESS_post'])){
$ADDRESS =   $_POST['ADDRESS_post']; 
}

if(! empty($_POST['Catergory_post'])){
$Catergory_post =   $_POST['Catergory_post']; 
}
 
$AdID = uniqid().uniqid();
 
 
	
$sql = "INSERT INTO services (serviceid,posterid,category,title,description,location,price)
VALUES (?,?,?,?,?,?,?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param('ssssssi',$AdID,$UID,$Catergory_post,$TITLE,$DESCRIPTION,$ADDRESS,$BUDGET);
$Executed = $stmt->execute();		
	

$sql = "SELECT * FROM services WHERE serviceid = ?";	 
  
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$AdID);
		$stmt->execute(); 
		$result = $stmt->get_result(); 
		$Returned = $result->fetch_assoc(); 	 
		echo json_encode($Returned);
		 
}



 
if($WhatToDo == "alljoblistviewNEW"){ 


if(! empty($_POST['Keyword_post'])){
$Keyword_post = "%".$_POST['Keyword_post']."%"; 
$sql = "SELECT * FROM jobads WHERE LOWER(title) LIKE LOWER(?)";

        $stmt = $conn->prepare($sql);  
        $stmt->bind_param('s',$Keyword_post);	
}else{
	
	$sql = "SELECT * FROM jobads";
        $stmt = $conn->prepare($sql);   	
	 
}

$Returned = [];

	
        $stmt->execute();
	    $result = $stmt->get_result();   
	     while ($row = $result->fetch_assoc()) { 
		  
             array_push($Returned,$row);
		
		}	 
		echo json_encode($Returned);

 
} 




if($WhatToDo == "MyAgreementsOnly"){ 

 
 $Returned = [];
 
if(! empty($_POST['UID_post'])){
$UID =   $_POST['UID_post']; 
} 	
 
$sql = "SELECT * FROM `applications`
INNER JOIN jobads on applications.commonid = jobads.jobid
WHERE jobads.posterid = ?";

        $stmt = $conn->prepare($sql);  
        $stmt->bind_param('s',$UID);	 
        $stmt = $conn->prepare($sql);  
		
	    while ($row = $result->fetch_assoc()) { 
		  
		     $row['id'] = $row['jobid'];
             array_push($Returned,$row);
		
		}	 
		
		
		$sql = "SELECT * FROM `applications`
INNER JOIN applications on applications.commonid = services.serviceid
WHERE services.posterid = ?";

        $stmt = $conn->prepare($sql);  
        $stmt->bind_param('s',$UID);	 
        $stmt = $conn->prepare($sql);  
		
	    while ($row = $result->fetch_assoc()) { 
		  
		     $row['id'] = $row['serviceid'];
             array_push($Returned,$row);
		
		}	
		

		
	 
}

 


if($WhatToDo == "allservicelistviewNEW"){ 
 

if(! empty($_POST['Keyword_post'])){
$Keyword_post = "%".$_POST['Keyword_post']."%"; 

$sql = "SELECT * FROM services WHERE LOWER(title) LIKE LOWER(?) OR LOWER(category) LIKE LOWER(?)";

        $stmt = $conn->prepare($sql);  
        $stmt->bind_param('ss',$Keyword_post,$Keyword_post);	
}else{
	
	$sql = "SELECT * FROM services";
        $stmt = $conn->prepare($sql);   	
	 
}



$Returned = [];

$sql = "SELECT * FROM services";
    
        $stmt->execute();
	    $result = $stmt->get_result();   
	     while ($row = $result->fetch_assoc()) { 
		  
             array_push($Returned,$row);
		
		}	 
		echo json_encode($Returned);

 
} 

 
 if($WhatToDo == "jobadfullview"){ 
  
  
  if(! empty($_POST['Job_ID'])){
$Job_ID =   $_POST['Job_ID']; 
} 

$sql = "SELECT * FROM jobads WHERE jobid = ?";	 
  
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$Job_ID);
		$stmt->execute(); 
		$result = $stmt->get_result(); 
		$Returned = $result->fetch_assoc(); 	
          
		$Returned["posterid"] = GetUserByUID($Returned["posterid"],$conn);  
		$Returned["comments"] = GetCommentsByCommonID($Job_ID,$conn); 
		$Returned["applications"] = GetApplicationsByCommonID($Job_ID,$conn);
		
		
		
		echo json_encode($Returned);

 
} 
 
 
 
 
 
 
 
 
 if($WhatToDo == "serviceadfullview"){ 
  
  
  if(! empty($_POST['ServiceID'])){
$ServiceID =   $_POST['ServiceID']; 
} 

$sql = "SELECT * FROM services WHERE serviceid = ?";	 
  
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$ServiceID);
		$stmt->execute(); 
		$result = $stmt->get_result(); 
		$Returned = $result->fetch_assoc(); 	
          
		$Returned["posterid"] = GetUserByUID($Returned["posterid"],$conn);   
		
		echo json_encode($Returned);

 
} 
 
 
 
 
 
 
 
 
 
 if($WhatToDo == "SAVECOMMENT"){
	

 
if(! empty($_POST['UID_post'])){
$UID =   $_POST['UID_post']; 
} 	
 
if(! empty($_POST['COMMENT_post'])){
$COMMENT_post =   $_POST['COMMENT_post']; 
} 

if(! empty($_POST['CommonID'])){
$CommonID =   $_POST['CommonID']; 
}   
 
 
$CommentID = uniqid().uniqid();
 
 
	
$sql = "INSERT INTO comments (commentid,commonid,posterid,comment,postedtime)
VALUES (?,?,?,?,?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param('sssss',$CommentID,$CommonID,$UID,$COMMENT_post,$CurrentTime);
$Executed = $stmt->execute();		
	
   echo "SavedComment";
		 
}




 if($WhatToDo == "AcceptApplication"){
	  
if(! empty($_POST['applicationid'])){
$applicationid =   $_POST['applicationid']; 
}   
  
$sql = "SELECT * FROM applications WHERE applicationid = ?";	 
  
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$applicationid);
		$stmt->execute(); 
		$result = $stmt->get_result(); 
		$Returned = $result->fetch_assoc();


        if($Returned["posterid"]){
			  
		      $sql = "UPDATE applications SET state = 'acpted' WHERE applicationid = ?";
		  $stmt = $conn->prepare($sql);
		  $stmt->bind_param('s',$applicationid);
		  $stmt->execute(); 
		    
			
			echo "gotaccepted";
			
		}		
		 
}



 if($WhatToDo == "SaveFeedBack"){
	  
if(! empty($_POST['applicationid'])){
$applicationid =   $_POST['applicationid']; 
}   

if(! empty($_POST['score_post'])){
$score_post =   $_POST['score_post']; 
}   

if(! empty($_POST['UID_Score'])){
$UID_Score =   $_POST['UID_Score']; 
}   
 
 
  
$sql1 = "SELECT * FROM applications WHERE applicationid = ?";	 
  
		$stmt = $conn->prepare($sql1);
	    $stmt->bind_param('s',$applicationid);
		$stmt->execute(); 
		$result = $stmt->get_result(); 
		$Returned = $result->fetch_assoc();
		
		
	
		
		
		if($Returned["state"] == "feed1"){
			
	      $sql2 = "UPDATE applications SET state = 'feed2' WHERE applicationid = '$applicationid'"; 
		  $stmt = $conn->prepare($sql2);
		  $stmt->execute(); 
		   
		   
			
		}else if($Returned["state"] == "paid"){
			
		   $sql2 = "UPDATE applications SET state = 'feed1' WHERE applicationid = '$applicationid'"; 
		  $stmt = $conn->prepare($sql2);
		  $stmt->execute(); 	
		  
		  

			
			
		}
		 
			  
			  
	    $sql4 = "SELECT * FROM users WHERE uid = ?";	 
  
		$stmt = $conn->prepare($sql4);
	    $stmt->bind_param('s',$UID_Score);
		$stmt->execute(); 
		$result = $stmt->get_result(); 
		$usertoUpdate = $result->fetch_assoc();
		
		$score_post = $score_post + $usertoUpdate["score"];
		
		 $sql5 = "UPDATE users SET score = '$score_post' WHERE uid = '$UID_Score'"; 
		  $stmt = $conn->prepare($sql5);
		  $stmt->execute(); 
 

        echo "feedbacksaved";
		 
}





 if($WhatToDo == "GetAgreeementFull"){
	  
if(! empty($_POST['applicationid'])){
$applicationid =   $_POST['applicationid']; 
}   
  
$sql = "SELECT * FROM applications WHERE applicationid = ?";	 
  
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$applicationid);
		$stmt->execute(); 
		$result = $stmt->get_result(); 
		$agreementinfo = $result->fetch_assoc();
		 
		$agreementinfo["posterid"] = GetUserByUID($agreementinfo["posterid"] ,$conn);		 
		
		$sql = "SELECT * FROM jobads WHERE jobid = ?";	   
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$agreementinfo["commonid"]);
		$stmt->execute(); 
		$result = $stmt->get_result(); 
		$jobadinfo = $result->fetch_assoc();
		
		$agreementinfo["jobads"] = null;
		
		if($jobadinfo){
			
			$jobadinfo["posterid"] = GetUserByUID($jobadinfo["posterid"] ,$conn);
			$agreementinfo["jobads"] = $jobadinfo;
			
		}
		

		$sql = "SELECT * FROM services WHERE serviceid = ?";	 
  
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$agreementinfo["commonid"]);
		$stmt->execute(); 
		$result = $stmt->get_result(); 
		$serviceinfo = $result->fetch_assoc();
		
	    $agreementinfo["service"] = null;
		
		if($serviceinfo){
			
			$serviceinfo["posterid"] = GetUserByUID($serviceinfo["posterid"] ,$conn);
			$agreementinfo["service"] = $serviceinfo;
			
		}
		
		$agreementinfo["comments"] = GetCommentsByCommonID($applicationid,$conn); 

        echo json_encode($agreementinfo);
		 
}
 
 
 
 
  if($WhatToDo == "PostOfferOnJOB"){
	

 
if(! empty($_POST['UID_post'])){
$UID =   $_POST['UID_post']; 
} 	
 
 
if(! empty($_POST['DESCRIPTION_post'])){
$DESCRIPTION_post =   $_POST['DESCRIPTION_post']; 
} 

if(! empty($_POST['PRICE_post'])){
$PRICE_post =   $_POST['PRICE_post']; 
}   
 
 
 if(! empty($_POST['Job_ID'])){
$CommonID =   $_POST['Job_ID']; 
}   
 
  
$applicationid = uniqid().uniqid();
$state = "applied"; 



$sql = "SELECT * FROM applications WHERE commonid = ? AND posterid = ?";	 
  
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('ss',$CommonID,$UID);
		$stmt->execute(); 
		$result = $stmt->get_result(); 
		$Returned = $result->fetch_assoc();


        if($Returned["posterid"]){
			
			echo "alreadyapplied";
			
			exit();
			
		}		
          
		 

 
	
$sql = "INSERT INTO applications (applicationid,commonid,price,posterid,description,state)
VALUES (?,?,?,?,?,?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param('ssssss',$applicationid,$CommonID,$PRICE_post,$UID,$DESCRIPTION_post,$state);
$Executed = $stmt->execute();		
	
   echo "OfferPosted";
		 
}
 
 
   if($WhatToDo == "ServiceAgreementCreate"){
	

 
if(! empty($_POST['UID_post'])){
$UID =   $_POST['UID_post']; 
} 	
 
 
if(! empty($_POST['DESCRIPTION_post'])){
$DESCRIPTION_post =   $_POST['DESCRIPTION_post']; 
} 

if(! empty($_POST['PRICE_post'])){
$PRICE_post =   $_POST['PRICE_post']; 
}   
 
 
 if(! empty($_POST['CommonID'])){
$CommonID =   $_POST['CommonID']; 
}   
 
  
$applicationid =  "AGREE".unique_code(10);
$state = "acpted"; 
 
	
$sql = "INSERT INTO applications (applicationid,commonid,price,posterid,description,state)
VALUES (?,?,?,?,?,?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param('ssssss',$applicationid,$CommonID,$PRICE_post,$UID,$DESCRIPTION_post,$state);
$Executed = $stmt->execute();		
	
   echo "OfferPosted_".$applicationid;
		 
}
 
 
 
 
   if($WhatToDo == "profileview"){
		 
	   
	    if(! empty($_POST['2ndUser_post'])){
            $Pro_UID =   $_POST['2ndUser_post']; 
        }
 
        		
	    
$sql = "SELECT * FROM users 
WHERE users.uid = ?";

$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$Pro_UID);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$Profile = $result->fetch_assoc();
		 
		
		$Profile["myjobads"] = [];
		
		 $sql = "SELECT * FROM jobads WHERE posterid = ?";
	 
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$Pro_UID);
		$stmt->execute();
		$result = $stmt->get_result();
		
		while ($row = $result->fetch_assoc()) {			
			 
            array_push($Profile["myjobads"],$row); 
		
		}	
		
		$Profile["myservicebads"] = [];
		$Profile["myaggs"] = [];
		
		 $sql = "SELECT * FROM services WHERE posterid = ?";
	 
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$Pro_UID);
		$stmt->execute();
		$result = $stmt->get_result();
		
		while ($row = $result->fetch_assoc()) {			
			 
            array_push($Profile["myservicebads"],$row); 
		
		}	
	 
	 
	 
	 
	 $sql = "SELECT * FROM `applications`
INNER JOIN jobads on applications.commonid = jobads.jobid
WHERE (jobads.posterid = ? OR applications.posterid = ?) AND applications.state != 'applied'";
 
        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('ss',$Pro_UID,$Pro_UID);
		$stmt->execute();
		$result = $stmt->get_result();
		
	    while ($row = $result->fetch_assoc()) { 
		   
             array_push($Profile["myaggs"],$row);
		
		}	 
		
		
		$sql = "SELECT * FROM `applications`
INNER JOIN services on applications.commonid = services.serviceid
WHERE services.posterid = ? OR applications.posterid = ?";

        $stmt = $conn->prepare($sql);
	    $stmt->bind_param('ss',$Pro_UID,$Pro_UID);
		$stmt->execute();
		$result = $stmt->get_result();
		
	    while ($row = $result->fetch_assoc()) { 
		   
             array_push($Profile["myaggs"],$row);
		
		}	
		
		
		

		 
	
        echo json_encode($Profile);

   }



 if($WhatToDo == "AdminPanel"){
		 
		 $applications = [];
	   
 $sql = "SELECT * FROM applications";

$stmt = $conn->prepare($sql); 
		$stmt->execute();
			$result = $stmt->get_result();
		
		while ($row = $result->fetch_assoc()) {			
			 
            array_push($applications,$row); 
		
		}	
	   
		 
	   echo json_encode($applications);
     

}


if($WhatToDo == "StateChangeAGG"){
		  
		  
 $state =   $_POST['state_post']; 
 $applicationid =   $_POST['applicationid']; 
	   


   $sql = "UPDATE applications SET state = '$state' WHERE applicationid = '$applicationid'"; 
		  $stmt = $conn->prepare($sql);
		  $stmt->execute(); 
		  
		  
		  echo "DONEW";
     

}


if($WhatToDo == "savemybio"){
		  
		  
 $userid =   $_POST['2ndUser_post']; 
 $mybio =   $_POST['mybio']; 
	   


   $sql = "UPDATE users SET aboutme = '$mybio' WHERE uid = '$userid'"; 
		  $stmt = $conn->prepare($sql);
		  $stmt->execute(); 
		  
		  
		  echo "DONEW";
     

}

if($WhatToDo == "savemyverify"){
		  
		  
 $userid =   $_POST['2ndUser_post'];  
	   


   $sql = "UPDATE users SET userstate = 'verified' WHERE uid = '$userid'"; 
		  $stmt = $conn->prepare($sql);
		  $stmt->execute(); 
		  
		  
		  echo "DONEW";
     

}




$conn->close(); 		








function DoesUserExist($phone,$conn){
	
	    $sql = "SELECT uid FROM users WHERE phone = ?";
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$phone);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$User = $result->fetch_assoc();	



	
		
		return $User['uid'];
	
}


function GetUserByUID($UID,$conn){
	
	    $sql = "SELECT * FROM users WHERE uid = ?";
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('s',$UID);
		$stmt->execute();
		$result = $stmt->get_result(); 
		$User = $result->fetch_assoc();	



	
		
		return $User;
	
}



function GetCommentsByCommonID($commonid,$conn){
	 
		
		$Returned = [];

        $sql = "SELECT * FROM comments WHERE commonid = ? ORDER BY postedtime ASC";

        $stmt = $conn->prepare($sql);  
        $stmt->bind_param('s',$commonid);		
        $stmt->execute();
	    $result = $stmt->get_result();   
	     while ($row = $result->fetch_assoc()) { 
		  
		     $row['posterid'] = GetUserByUID($row['posterid'],$conn);
             array_push($Returned,$row);
		
		}	 
 
		return $Returned;
	
}


function GetApplicationsByCommonID($commonid,$conn){
	 
		
		$Returned = [];

        $sql = "SELECT * FROM applications WHERE commonid = ?";

        $stmt = $conn->prepare($sql);  
        $stmt->bind_param('s',$commonid);		
        $stmt->execute();
	    $result = $stmt->get_result();   
	     while ($row = $result->fetch_assoc()) { 
		  
		     $row['posterid'] = GetUserByUID($row['posterid'],$conn);
             array_push($Returned,$row);
		
		}	 
 
		return $Returned;
	
}


function unique_code($limit)
{
  return strtoupper(substr(base_convert(sha1(uniqid(mt_rand())), 16, 36), 0, $limit)) ;
}
 

 
  
?>