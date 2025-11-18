<?php
 
  
    header("Access-Control-Allow-Origin: https://secure.aamarpay.com");
  
    include('config.php');
	 

    if(!empty($_POST['pay_status']) && !empty($_POST['amount']) && !empty($_POST['opt_a'])
    && !empty($_POST['store_amount']) && !empty($_POST['mer_txnid']) 
	&& !empty($_POST['opt_b']) && !empty($_POST['opt_c'])){          

 
   $pay_status = $_POST['pay_status']; 
   $amount =  $_POST['amount'];
   $PayerID = $_POST['opt_a'];
   $PayingUser = GetUserByID_SMALL($PayerID,$conn);
   $OfferID = $_POST['opt_b']; 
   $aggID = $_POST['opt_c'];
   $AfterChargesPrice = $_POST['store_amount'];
   $mer_txnid = $_POST['mer_txnid'];
   $OfferOBJ = GetOnlyOfferByID($OfferID,$conn);
 
 
   if($pay_status == "Successful" && $amount && $PayingUser && $OfferOBJ){
	   
	    $sql = "INSERT INTO hgfpayments (id,afterchargesprice,uid,OfferID,amount,postedTime)
        VALUES (?,?,?,?,?,?)";	 
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('ssssss',$mer_txnid,$AfterChargesPrice,$PayerID,$OfferID,$amount,$CurrentTime);
		$stmt->execute();
 
		$paymentST = "PayeKore";			
		$sql = "UPDATE aggrements SET paymentstate = ? WHERE OfferID = ?";	 
		$stmt = $conn->prepare($sql);
	    $stmt->bind_param('ss',$paymentST,$OfferID);
		$stmt->execute();

       			
			
		
        CreateNotification($PayingUser['uid'],$OfferOBJ['poster']['uid'],'paymentdone',$aggID,$conn);
		
		$NewMs = "Payment received ".$amount."৳ ! Your agreement has been confirmed at Hirekoro.com";

       // SendSMSFunction($PayingUser['phone'],$NewMs);
		//SendSMSFunction($OfferOBJ['poster']['phone'],$NewMs);
		 $conn->close(); 
		 
	    header("Location: ../home2/agreementfullview.html?id=".$aggID);
        die();
	   
	   
   }else{
	   
	    
	     header("Location: ../home2/agreementfullview.html?id=".$aggID);
        die();
	    $conn->close(); 
	   
   }
  
	
  }else{
	   
	 
	     header("Location: ../home2/agreementfullview.html?id=".$aggID);
        die();
	   $conn->close(); 
	   
   }


  

?>