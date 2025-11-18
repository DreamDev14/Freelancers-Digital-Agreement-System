 var MaxThumbs = 20;
 
 
if(sessionStorage.getItem("mysecrets")){
	
	 var mydata = JSON.parse(sessionStorage.getItem("mysecrets"));
	 
	 if(document.getElementById("myusername") && mydata.name){
		  
		 document.getElementById("myusername").innerHTML = mydata.name;		 
		 document.getElementById("myusername").href = "../LoginPage/profile.html?id="+mydata.uid;
	 }
	  
	   
	
}

 

if(typeof(Storage) !== "undefined" && localStorage.getItem("lang") == "BANGLA"){
	   
    //For Bangla Translation
	
	var LanguageState = "BANGLA";
	
	var bookedYellowCorner = "বুকড";
	 
	var JOBCOL_Comment_STR = "কমেন্টস";
	var  JOBCOL_Applicants_STR = "এপ্লিকেন্টস";
	 
	  var searchTaskb = document.getElementById("searchTaskb");
	 if(searchTaskb){
		 searchTaskb.innerHTML = "কাজ";
	 }
	 
	  var searchServiceb = document.getElementById("searchServiceb");
	 if(searchServiceb){
		 searchServiceb.innerHTML = "সার্ভিস";
	 }
	 
	 var searchdesktop = document.getElementById("searchdesktop");
	 if(searchdesktop){
		 searchdesktop.placeholder = "সার্চ করুন...   ";
	 }
	 
	 var notilab1 = document.getElementById("notilab1");
	 if(notilab1){
		 notilab1.innerHTML = "<i  class='fas fa-bell fa-fw'></i>  নোটিফিকেশন ";
	 }
	 
	 var notilab2 = document.getElementById("notilab2");
	 if(notilab2){
		 notilab2.innerHTML = "সকল নোটিফিকেশন";
		 notilab2.href = "listviewNotifications.html";
	 }
	 
	  
	 var messenglab1 = document.getElementById("messenglab1");
	 if(messenglab1){
		 messenglab1.innerHTML = "<i  class='fas fa-envelope fa-fw'></i>  মেসেন্জার";
	 }
	 
	 var messenglab2 = document.getElementById("messenglab2");
	 if(messenglab2){
		 messenglab2.innerHTML = "সকল মেসেজ";
		  messenglab2.href = "listviewMessages.html";
		   
	 }
	 
	 var exampleModalLabel = document.getElementById("exampleModalLabel");
	 if(exampleModalLabel){
		 exampleModalLabel.innerHTML = "আপনি কি চলে যাচ্ছেন ? আবার আসবেনতো ?";  
	 }
	 
	 var exampleModalLabel2 = document.getElementById("exampleModalLabel2");
	 if(exampleModalLabel2){
		 exampleModalLabel2.innerHTML = "আপনি যদি চলে যেতে তাহলে চান  (লগ আউট)  এ ক্লিক করুন | আবার আসবেন কিন্তু ! <i class='fas fa-laugh-wink text-warning h3'></i>"; 
	 }
	 
	 var exampleModalLabel3 = document.getElementById("exampleModalLabel3");
	 if(exampleModalLabel3){
		 exampleModalLabel3.innerHTML = "না"; 
	 }
	 
	 var exampleModalLabel4 = document.getElementById("exampleModalLabel4");
	 if(exampleModalLabel4){
		 exampleModalLabel4.innerHTML = "লগ আউট "; 
	 }
	 
	  var CommentRules = document.getElementById("CommentRules");
	 if(CommentRules){
		 CommentRules.innerHTML = "<p class='text-danger'>কমেন্ট করার আগে</p>"+
		 "<ol type='1'>"+
		 "<li>বাজেট একটি সাধারণ ধারণা মাত্র যেটি বারানো কমানো যাবে, বাজেট পছন্দ না হলে ক্লায়েন্টকে  <b class='text-danger'>তিরস্কার করবেন না </b> , আপনার এপ্লিকেশন এর মাধ্যমে আপনার সার্ভিস চার্জ অফার করুন এবং ক্লায়েন্টকে বোঝান কেন তিনি আপনার সার্ভিসটি কিনবেন  </li>"+
		 "<li>আপনি একজন প্রফেশনাল , সেভাবে লিখুন </li>"+
		 "<li>ফোন,ইমেইল ইত্যাদি তথ্য লিখলে আপনার একাউন্ট বন্ধ করে দেয়া হবে </li>"+
		 "<li>আপনি এখানে এসেছেন ক্লায়েন্টদের সার্ভিস দিতে এবং উপার্জন করতে যুদ্ধ করতে নয় </li>"+
		 "</ol>"; 
	 }
	 
	 
	 var AccountDropD = document.getElementById("AccountDropD");
	 if(AccountDropD){
		 AccountDropD.innerHTML = "<a id='myprofilebutton' class='dropdown-item' href='#'> <i class='fas fa-user fa-sm fa-fw mr-2'></i> প্রোফাইল </a> <div class='dropdown-divider'></div><a class='dropdown-item' href='mysettings.html'> <i class='fas fa-cog fa-sm fa-fw mr-2 text-gray-400'></i> সেটিংস </a> <div class='dropdown-divider'></div><a id='Myservices' class='dropdown-item'> <i class='fas fa-cogs fa-sm fa-fw mr-2 text-gray-400'></i> আমার সার্ভিস লিস্ট </a> <div class='dropdown-divider'></div><a class='dropdown-item' href='myclientbookinglist.html'> <i class='fas fa-book fa-sm fa-fw mr-2 text-gray-400'></i> ক্লায়েন্ট বুকিং লিস্ট </a> <div class='dropdown-divider'></div><a class='dropdown-item' href='myearnings.html'> <i class='fas fa-money-bill-wave-alt fa-sm fa-fw mr-2 text-gray-400'></i> আমার উপার্জন </a> <div class='dropdown-divider'></div><a class='dropdown-item' href='#' data-toggle='modal' data-target='#logoutModal'> <i class='fas fa-sign-out-alt fa-sm fa-fw mr-2 text-gray-400'></i> লগ আউট </a> ";
	 }
	 
	 
	    var CommentRules2 = document.getElementById("CommentRules2");
	 if(CommentRules2){
		 CommentRules2.innerHTML = "<p class='text-danger'>এখন কি করতে হবে?</p>"+
		 "<ol type='1'>"+
		 "<li>ক্লায়েন্টকে এগ্রিমেন্ট করতে হবে </li>"+
		 "<li>সার্ভিস চার্জ দিতে হবে </li>"+
		 "<li>সার্ভিস প্রোভাইডারকে কাজ করে দিতে হবে </li>"+
		 "<li>ক্লায়েন্টকে পেমেন্ট রিলিজ করে দিতে হবে </li>"+
		 "</ol>"; 
	 }
	 
	  
 }else{
	   
	 	 //For English Translation
	
    var LanguageState = "ENGLISH";	
	
	var bookedYellowCorner = "BOOKED";
		 
	var JOBCOL_Comment_STR = "comments";
	var  JOBCOL_Applicants_STR = "applicants";
	 
	 var searchTaskb = document.getElementById("searchTaskb");
	 if(searchTaskb){
		 searchTaskb.innerHTML = "Jobs";
	 }
	 
	  var searchServiceb = document.getElementById("searchServiceb");
	 if(searchServiceb){
		 searchServiceb.innerHTML = "Services";
	 }
	 
	   var searchdesktop = document.getElementById("searchdesktop");
	 if(searchdesktop){
		 searchdesktop.placeholder = "Search...";
	 }
	 
	   var notilab1 = document.getElementById("notilab1");
	 if(notilab1){
		 notilab1.innerHTML = "<i  class='fas fa-bell fa-fw'></i>  NOTIFICATIONS";
	 }
	 
	  var notilab2 = document.getElementById("notilab2");
	 if(notilab2){
		 notilab2.innerHTML = "ALL NOTIFICATIONS";
		 notilab2.href = "listviewNotifications.html";
	 }
	 
	   var messenglab1 = document.getElementById("messenglab1");
	 if(messenglab1){
		 messenglab1.innerHTML = "<i  class='fas fa-envelope fa-fw'></i>  MESSENGER";
	 }
	 
	  var messenglab2 = document.getElementById("messenglab2");
	 if(messenglab2){
		 messenglab2.innerHTML = "ALL MESSAGES";
		 messenglab2.href = "listviewMessages.html";
		  
	 }
	 
	 
	 	 var exampleModalLabel = document.getElementById("exampleModalLabel");
	 if(exampleModalLabel){
		 exampleModalLabel.innerHTML = "Leaving so soon? Are you planning to comeback?";  
	 }
	 
	 var exampleModalLabel2 = document.getElementById("exampleModalLabel2");
	 if(exampleModalLabel2){
		 exampleModalLabel2.innerHTML = "Click the (LOGOUT) button to leave , Comeback soon okay? <i class='fas fa-laugh-wink text-warning h3'></i>"; 
	 }
	 
	 var exampleModalLabel3 = document.getElementById("exampleModalLabel3");
	 if(exampleModalLabel3){
		 exampleModalLabel3.innerHTML = "NO"; 
	 }
	 
	 var exampleModalLabel4 = document.getElementById("exampleModalLabel4");
	 if(exampleModalLabel4){
		 exampleModalLabel4.innerHTML = "LOGOUT"; 
	 }
	 
	 
	 
	 	 var AccountDropD = document.getElementById("AccountDropD");
	 if(AccountDropD){
		 AccountDropD.innerHTML = "<a id='myprofilebutton' class='dropdown-item' href='#'> <i class='fas fa-user fa-sm fa-fw mr-2'></i> PROFILE </a> <div class='dropdown-divider'></div><a class='dropdown-item' href='mysettings.html'> <i class='fas fa-cog fa-sm fa-fw mr-2 text-gray-400'></i> SETTINGS </a> <div class='dropdown-divider'></div><a id='Myservices' class='dropdown-item'> <i class='fas fa-cogs fa-sm fa-fw mr-2 text-gray-400'></i> MY SERVICES </a> <div class='dropdown-divider'></div><a class='dropdown-item' href='myclientbookinglist.html'> <i class='fas fa-book fa-sm fa-fw mr-2 text-gray-400'></i> CLIENT'S BOOKINGS </a> <div class='dropdown-divider'></div><a class='dropdown-item' href='myearnings.html'> <i class='fas fa-money-bill-wave-alt fa-sm fa-fw mr-2 text-gray-400'></i> MY EARNINGS </a> <div class='dropdown-divider'></div><a class='dropdown-item' href='#' data-toggle='modal' data-target='#logoutModal'> <i class='fas fa-sign-out-alt fa-sm fa-fw mr-2 text-gray-400'></i> LOG OUT </a> ";
	 }
	 
	  var CommentRules = document.getElementById("CommentRules");
	 if(CommentRules){
		 CommentRules.innerHTML = "<p class='text-danger'>BEFORE YOU COMMENT</p>"+
		 "<ol type='1'>"+
		 "<li>Budget is just an estimate which can be increased or decreased , <b class='text-danger'>DO NOT INSULT</b> the client , offer your price on your application and show them why they should buy your service</li>"+
		 "<li>Think professionally before you comment</li>"+
		 "<li>No sharing phone numbers,emails etc. It will get you banned!</li>"+
		 "<li>You are here to satisfy the client's needs and earn money not to start a war</li>"+
		 "</ol>"; 
	 }
	 
	 
	   var CommentRules2 = document.getElementById("CommentRules2");
	 if(CommentRules2){
		 CommentRules2.innerHTML = "<p class='text-danger'>WHAT NOW?</p>"+
		 "<ol type='1'>"+
		 "<li>Client must Create an agreement</li>"+
		 "<li>Pay the Service charge</li>"+
		 "<li>Service provider must complete the job</li>"+
		 "<li>Client must release the payment</li>"+
		 "</ol>"; 
	 }
	 
 }




var HirekoroCSnumber = "01305843309";
var MILI_SEC_50 = 50;
var MILI_SEC_100 = 100;
var MILI_SEC_200 = 200;
var HirekoroProimg = "../img/prohirekoro.png";
var servicePrice_BG_CSS = "background: #00b300;  background: -webkit-linear-gradient(to right, #00b300, #0f9b0f);background: linear-gradient(to right, #00b300, #0f9b0f);";


var min_aboutme_lenth = 200;

var CurrentYear = 0;

var CurrentUser = null;

suggestedKey = null;




var HOW_TO_PAY_HIREKORO = "আমাদের সার্ভিস প্রোভাইডারদের দারা কাজ করানোর জন্য কাজ এর পূর্বে পেমেন্ট করাটা প্রয়োজন  , তাতে আমাদের সার্ভিস প্রোভাইডার কমিউনিটি নির্ভয় ও নিশ্চিতে আপনার কাজটি করে দিতে পারবে | ভয় নেই আপনার টাকা তারা তখনই ওটাতে পারবেন যখন আপনি টাকাটি রিলিজ করে সার্ভিস ফিডব্যাক প্রদান করবেন | আপনার পছন্দ মতো কাজ না করা পর্যন্ত আপনি অবস্যই টাকা রিলিজ করবেন না ! আমাদের কমুনিটির টার্গেট কাস্টমার স্যাটিসফেকশন !"+
								 "<br><br>1. আপনার এগ্রিমেন্ট পেজ এ যেয়ে 'পেমেন্ট করুন' বাটন এ ক্লিক করুন তাতে আপনি  'Hirekoro payment gateway' তে চলে যাবেন "+
								 "<img style='width:100%;' src='../img/clientpaybutton.PNG'><br><br>2. আপনার পছন্দের পেমেন্ট অপশনটি দিয়ে পেমেন্ট করেদিন (ex. VISA/MasterCard/DBBL/Nexus/Rocket/Bkash etc)| পেমেন্ট একসেপ্ট হওয়ার সাথে সাথে আপনার সার্ভিস এগ্রিমেন্ট পেজ এর পেমেন্ট অপশনটি সবুজ দেখাবে"+
								 "<img style='width:100%;' src='../img/payoptions.PNG'><br><br><img style='width:100%;' src='../img/paygreenmark.PNG'>";
								 
var WHAT_HAPPEN_IF_AGG = "এগ্রিমেন্ট হচ্ছে আমাদের একটি আধুনিক অনলাইন সার্ভিস যেটি হচ্ছি অনলাইন চুক্তি পত্র | এর মাধ্যমে ক্লায়েন্ট এবং সার্ভিস প্রোভাইডাররা নিশ্চিন্তে টাকা লেনদেন এবং সার্ভিস আদান প্রদান  এবং একে অপরকে ফিডব্যাক দেয়ার মাধ্যমে সার্ভিস প্রোভাইডারদের দক্ষতা যাচাই করতে পারবেন |<br><br><img style='width:100%;' src='../img/aggdemo1.PNG'><br><br><img style='width:100%;' src='../img/aggdemo2.PNG'><img style='width:100%;' src='../img/aggdemo3.PNG'>"+
					             "আমাদের সার্ভিস প্রোভাইডারদের দারা কাজ করানোর জন্য কাজ এর পূর্বে পেমেন্ট করাটা প্রয়োজন  , তাতে আমাদের সার্ভিস প্রোভাইডার কমিউনিটি নির্ভয় ও নিশ্চিতে আপনার কাজটি করে দিতে পারবে | ভয় নেই আপনার টাকা তারা তখনই ওটাতে পারবেন যখন আপনি টাকাটি রিলিজ করে সার্ভিস ফিডব্যাক প্রদান করবেন | আপনার পছন্দ মতো কাজ না করা পর্যন্ত আপনি অবস্যই টাকা রিলিজ করবেন না ! আমাদের কমুনিটির টার্গেট কাস্টমার স্যাটিসফেকশন !"+
								 "<br><br>1. আপনার এগ্রিমেন্ট পেজ এ যেয়ে 'পেমেন্ট করুন' বাটন এ ক্লিক করুন তাতে আপনি  'Hirekoro payment gateway' তে চলে যাবেন "+
								 "<img style='width:100%;' src='../img/clientpaybutton.PNG'><br><br>2. আপনার পছন্দের পেমেন্ট অপশনটি দিয়ে পেমেন্ট করেদিন (ex. VISA/MasterCard/DBBL/Nexus/Rocket/Bkash etc)| পেমেন্ট একসেপ্ট হওয়ার সাথে সাথে আপনার সার্ভিস এগ্রিমেন্ট পেজ এর পেমেন্ট অপশনটি সবুজ দেখাবে"+
								 "<img style='width:100%;' src='../img/payoptions.PNG'><br><br><img style='width:100%;' src='../img/paygreenmark.PNG'>";
								 
var POST_A_SERVICE_TIPS = "আপনি কি কোনো ৫০০ টাকা এর সার্ভিস দিচ্ছেন ? আপনি যদি আপনার সার্ভিস চার্জ ৫০০ টাকা দিয়ে থাকেন তাহলে তা প্রোমোট করা হবে আমাদের বিভিন্ন <b>রেকোমেন্ডেড সার্ভিসেস</b> অপশনস এ  এবং এক্সট্রা ৫০০ টাকা ক্যাটাগরিতে চলে আসবে | অর্থাৎ আপনি ২টি ক্যাটাগরি আপনার এডটি ভিসিবল করতে পারবেন | ";


var SERVICE_BOOK_TIPS = "<b>সার্ভিসটি বুক করলে তা আপনার 'আমার বুকিং লিস্ট' এ চলে আসবে |</b> আপনি তখন আপনার পছন্দের সার্ভিস গুলো রেখে দিতে পারবেন | সার্ভিস প্রোভাইডারদের সাথে কমেন্ট এর মাধ্যমে আলোচনা করতে পারবেন এবং প্রয়োজন এ <b>এগ্রিমেন্ট/চুক্তি </b>করতে পারবেন | "+
								 "<br><br><img style='width:100%;' src='../img/bookinglistdemo.PNG'><br><br><b>এগ্রিমেন্ট হচ্ছে আমাদের একটি আধুনিক অনলাইন সার্ভিস যেটি হচ্ছি অনলাইন চুক্তি পত্র | </b>এর মাধ্যমে ক্লায়েন্ট এবং সার্ভিস প্রোভাইডাররা নিশ্চিন্তে টাকা লেনদেন এবং সার্ভিস আদান প্রদান  এবং একে অপরকে ফিডব্যাক দেয়ার মাধ্যমে সার্ভিস প্রোভাইডারদের দক্ষতা যাচাই করতে পারবেন | <br><br><img style='width:100%;' src='../img/agreementcreated.PNG'>";								 

function SaveComment(str){
	
 
	
	 var ComText = document.getElementById("comdetails");
	 var Comment = ComText.value
	 var AdID = ComText.name; 	 
	 var commentcon = document.getElementById("commentcon");
	 
	 var newComOB = {  id : uniqid() , posterID : { proimg : CurrentUser.photoURL,
	                                                   uid : UserID ,
                                                       name :  document.getElementById("navMyname").innerHTML
												  } ,
	 	               comment : Comment, 
					   postedTime : new Date()
		            }
					 	    
								 if(!newComOB.posterID.name){
								      window.location.href = "../home2/mysettings.html?update=name";
									  return;
								 }
							 
					
	  							   	 						   
	commentcon.innerHTML = commentcon.innerHTML + CommentUIBasic(newComOB); 		 
	ComText.value = "";
	
	                var Request = new FormData();
					Request.append('UID_post',Email); 
					
					if(str == "SaveCommentOffer"){
						Request.append('adposterID_post',adposterID);
						Request.append('offerposterid_post',OfferPosterID);
						 
					}
					
					Request.append('AdID_post',AdID);
					Request.append('Comment_post',Comment);
					Request.append('What_to_do_Post',str);
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST','../server.php', true);
					xhr.send(Request);
					xhr.onreadystatechange = function() {
                   if (this.readyState == 4 && this.status == 200) {

                        var data = JSON.parse(this.responseText); 						
					  
					   if(data.id){  
					     
						 ImageSavedCount = 0;
						 
						 var FileCon = document.getElementById("ImContainer"+newComOB.id);
						 	
		                 for(var count = 0 ; count < FileAr.length ; count++){							 
						 
						 
						    var UrlName = CurrentYear+"/"+data.id + uniqid() + FileAr[count].name;
							
							FileCon.innerHTML = FileCon.innerHTML + "<a id='"+UrlName+"'><img style='width:100px;' src='../img/imgloading.gif'></a>";
							 
							
						    SaveImageAd(UrlName,FileAr[count].name,FileAr[count].name);
							var SaveMainAdstoRef = temporarybucket.ref(UrlName);
							SaveMainAdstoRef.put(FileAr[count]).then(function(snapshot) {
 
								 
								var alink = document.getElementById(snapshot.metadata.fullPath);
								alink.href = snapshot.downloadURL;
								alink.setAttribute('target', '_blank');
								
								if(snapshot.metadata.contentType.includes("image")){
									alink.innerHTML = "<img class='border' style='height:80px;margin:8px;' src='"+snapshot.downloadURL+"'>";
								}else{
									alink.innerHTML = "View File";
									alink.style.padding = "10px";
									
								}
								ImageSavedCount++;	  						
								if(ImageSavedCount==FileAr.length){ 					 
                                     FileAr = [];	 							 
									
						        }							
								 
							
								
								
							});
						 
						 }
						 
						
						 
					   }else{
						   
						 document.getElementById(newComOB.id).style.color = 'red';
						  ComText.value = Comment;
				     
				       }
					   
					     TurnOnNoti();
					      
                       }       
                    };  
					
					
					
					
	 
	
	
}

function SendAReport(message,type,typeID){
	
	     var ImageNameForm = new FormData();        
        ImageNameForm.append('UID_post',UserID); 
        ImageNameForm.append('message_post',message);
		ImageNameForm.append('type_post',type);
		ImageNameForm.append('typeID_post',typeID);
		ImageNameForm.append('What_to_do_Post','SendAReport');
		var xhr1 = new XMLHttpRequest();
		xhr1.open('POST','../server.php', true);
		xhr1.send(ImageNameForm); 
		xhr1.onreadystatechange = function() {
			 if (this.readyState == 4 && this.status == 200) {
			
			     //console.log(this.responseText);
			 }
		};  	
	
}


function UploadClick(s){
	 
	   var SenderButton = document.getElementById(s);
	   $(SenderButton).click(); 
	
	}
	
 function SaveImageAd(url,name,type){
	  
					 var ImageNameForm = new FormData();        
                     ImageNameForm.append('UID_post',UserID);
				     ImageNameForm.append('URL_post',url); 
					 ImageNameForm.append('NameFile_post',name); 
					 ImageNameForm.append('Type_post',type); 
					 ImageNameForm.append('What_to_do_Post','InsertImageOnDatabase');
				     var xhr1 = new XMLHttpRequest();
					 xhr1.open('POST','../server.php', true);
					 xhr1.send(ImageNameForm);	                					 
					
				}	
	
	
	
function uploadFilesToServer(arr,id,successLink){
	 
	    ImageSavedCount = 0;
	
		for(var count = 0 ; count < arr.length ; count++){
					
					
					  
					 var UrlName = CurrentYear+"/"+id + uniqid() + arr[count].name;
					 SaveImageAd(UrlName,arr[count].name,arr[count].name);
					 var SaveMainAdstoRef = temporarybucket.ref(UrlName);		
                     SaveMainAdstoRef.put(arr[count]).then(function(snapshot) {
						   
					       
						 ImageSavedCount++;	 
						 if(ImageSavedCount==arr.length){ 
						 
						     window.location.href = successLink;
						 }
						
						 
					 });
					 
				 					
				   
				}
	 
	
	
}	
 

function uploadFilesWorksamples(arr,id,successLink){
	 
	    ImageSavedCount = 0;
	
		for(var count = 0 ; count < arr.length ; count++){
					 
		         var MyFile = arr[count].FileData; 		    
			     var NEWURL = id + "_"+arr[count].id;
			     var SaveMainAdstoRef = firebase.storage().ref(NEWURL);		
                     SaveMainAdstoRef.put(MyFile).then(function(snapshot) {
						 
				 var newURL = snapshot.metadata.fullPath;
						    
							  
			         var ImageNameForm = new FormData();        
                     ImageNameForm.append('Uniq_ID',id);
				     ImageNameForm.append('URL_post',newURL);
					 ImageNameForm.append('What_to_do_Post','UpdateWorkSampleIMG');
				     var xhr1 = new XMLHttpRequest();
					 xhr1.open('POST', '../server.php', true);
					 xhr1.send(ImageNameForm);
					 xhr1.onreadystatechange = function() { 						
                    if (this.readyState == 4 && this.status == 200) {
						 
						    if(this.responseText.includes("UPLOADED")){
							     
						 ImageSavedCount++;	 
						 if(ImageSavedCount==arr.length){ 						 
						     window.location.href = successLink;
						 }
								 
								 
								 
							  }              
			
                           }
                     };  
					 
					    
					 
					 
					 
					 
					    
						 
					 }); 
					 
				 					
				   
				}
	 
	
	
}	




	
	
	function UploadClick2(inputag,FileAr){
	
	 var UploadedFileLimit = 6;
	  
	    document.getElementById(inputag).onchange = function (e){
		 
	    var FileLimit = e.target.files.length;
	
	    if( FileLimit > UploadedFileLimit){
	  
	     FileLimit = UploadedFileLimit;
	  
	    }
		
	    var count = 0;
	    for(count; count < FileLimit ; count ++){
		   
			FileAr.push(e.target.files[count]);		  
	     }
       
	    
	   
	    }
		
		 
	
	}


function UploadClickWithDeleteThumb(inputag,con){
	
	    var UploadedFileLimit = 8;
	   
	    var con = document.getElementById(con); 
		
	
	    
	    document.getElementById(inputag).onchange = function (e){
		 
	    var FileLimit = e.target.files.length;
	
	    if( FileLimit > UploadedFileLimit){
	  
	     FileLimit = UploadedFileLimit;
	  
	    }
		
		
	    con.innerHTML = "";
		FileAr = [];
	 
		
	    var count = 0;
	    for(count; count < FileLimit ; count ++){		
            
            var newid = uniqid();	
            e.target.files[count].newid = newid;			
			FileAr.push(e.target.files[count]);
 	
            var url = URL.createObjectURL(e.target.files[count]);
			con.innerHTML = con.innerHTML + "<div id='element_"+newid+"' style='margin:10px;position:relative;width:100px;'>"+
			"<img src='"+url+"' class='img-thumbnail' width='150'>"+
			"<i id='"+newid+"' class='fas fa-times-circle text-danger bg-white' style='position:absolute;top:0;right:0;font-size:large;margin:5px;'></i></div>"+
			"";
	         RemoveImage(newid);
			 
		 }
       
	    	//console.log(FileAr);
	   
	    }
		
		
	
		
		
		
		function RemoveImage(id){
			
			setTimeout(function () {
           
	    document.getElementById(id).onclick = function(){
					 
		var FileID = this.id;			   
		
		removeElement("element_"+FileID);
		
		for( var i = 0; i < FileAr.length; i++){ 
           if (FileAr[i].newid === FileID) {
             FileAr.splice(i, 1); 
           }
        }
		  
		  
		  //console.log(FileAr);
	
  
      } 
		   
		   
            }, MILI_SEC_100);
			
   
			
			
			
		}
		 
	
	}
	
	 
	
function SampleImageGenerator(MainID,con,preimageArr){
		
	var con = document.getElementById(con);	
	var worksamples = ["worksample1","worksample2","worksample3","worksample4","worksample5","worksample6","worksample7","worksample8"]; 
	
    for(var c=0; c < worksamples.length;c++){
		
		
     var SampleID = worksamples[c]; 
	  
		
		 if(c == 0){			 
		
			 
			 var st = "<div id='"+SampleID+"' style='margin:5px;position:relative;width:130px;height:130px;overflow:hidden;cursor: pointer;'>"+
			          "<img id='"+SampleID+"_image' src='../home2/img/uploadimg.png' class='img-thumbnail' height='150'>"+
					  "<input id='"+SampleID+"_Uploader' style='display:none;' type='file' class='form-control-file border' name='file'>";
					  
		 }else{
			 		
             var st = "<div id='"+SampleID+"' style='margin:5px;position:relative;width:100px;height:100px;overflow:hidden;cursor: pointer;'>"+
			          "<img id='"+SampleID+"_image' src='../home2/img/uploadimg.png' class='img-thumbnail' height='100'>"+
					  "<input id='"+SampleID+"_Uploader' style='display:none;' type='file' class='form-control-file border' name='file'>";
					  
		  }		  
		  
		  con.innerHTML = con.innerHTML + st;  
		   
		
	}	
	
	
    	
    for(var c=0; c < worksamples.length;c++){		
		
       var SampleID = worksamples[c]; 
	   
	   for(var i=0;i<preimageArr.length;i++){
		   
		   if(preimageArr[i].includes(SampleID)){
			   document.getElementById(SampleID+"_image").src = GetSMALLimg(preimageArr[i]);
		   }
		   
	   }
	   
	   document.getElementById(SampleID).onclick = function(){
		     document.getElementById(this.id+"_Uploader").click();   
	   }
	   
	   document.getElementById(SampleID+"_Uploader").onchange = function(e){
		   
		   
		   LoaderGet("Uploading image...");
		   
		  var MyFile = e.target.files[0];
		  var NewURL = URL.createObjectURL(MyFile);
		  
		  document.getElementById(this.id.split("_")[0]+"_image").src = NewURL;
		  
		  if(MainID){
			   
			     var NEWURL = MainID + "_"+this.id.split("_")[0];
			     var SaveMainAdstoRef = firebase.storage().ref(NEWURL);		
                     SaveMainAdstoRef.put(MyFile).then(function(snapshot) {
						 
				 var newURL = snapshot.metadata.fullPath;
						    
							  
			         var ImageNameForm = new FormData();        
                     ImageNameForm.append('Uniq_ID',MainID);
				     ImageNameForm.append('URL_post',newURL);
					 ImageNameForm.append('What_to_do_Post','UpdateWorkSampleIMG');
				     var xhr1 = new XMLHttpRequest();
					 xhr1.open('POST', '../server.php', true);
					 xhr1.send(ImageNameForm);
					 Loaderoff();	
					    
						 
					 }); 
			  
		  }else{
			  
			  for( var i = 0; i < FileArr.length; i++){ 
                 if ( FileArr[i].id === this.id.split("_")[0]) {
                      FileArr.splice(i, 1); 
                    }
               }
			  
			  FileArr.push({id:this.id.split("_")[0],FileData:MyFile}); 
			  
			  
			  Loaderoff();
			  
			  
		  }
		   
	   }
		
		 
		   
		
	}	
	
 
}
	
	/*
	
	  <button id='FileUpB' class='ButtonMax bg-gradient-info' onclick=UploadClick('fileC')>Upload Images</button> 	
 <input id='fileC' style='display:none;' type="file" class="form-control-file border" name="file" multiple>	
 
 */



function removeElement(id) {
    var elem = document.getElementById(id);
    return elem.parentNode.removeChild(elem);
}


function ThumbnailWithDELETE(src){
	
	
	var str =  "<div id='element"+src+"' style='margin:15px;position:relative;width:150px;'>"+
   "<img src='"+src+"' class='img-thumbnail' width='150'>"+
   "<i id='delete"+src+"' class='fas fa-times-circle text-warning' style='position:absolute;top:0;right:0;'>X</i></div>";
     
	return str;
	 
	
}

function CommonLoggeIn(user){   
	
	                document.getElementById("navMyimg").className = "img-profile rounded-circle border";
				
	                CurrentUser = user; 
                    Email = user.email; 
					
				
					 
		            var Request = new FormData(); 
                    Request.append('UID_post',Email); 					
					Request.append('Email_post',Email); 
					Request.append('What_to_do_Post','GetHomePage');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', '../server.php', true);
					xhr.send(Request);		
					xhr.onreadystatechange = function() { 
						
                    if (this.readyState == 4 && this.status == 200) {
						
						
						 
		                       var data = JSON.parse(this.responseText); 
							   UserData = data.LoggedUser;
					           UserID = data.LoggedUser.uid;
							   CurrentYear = data.LoggedUser.CurrentYear;
		     var preURL = user.photoURL;
			 
			 

             if(preURL != UserID + "pRoFiLe_uSer_iMaGe.jpg"){			 
				  
				if(preURL != "pRoFiLe_uSer_iMaGe_blankuser.png"){
					
				   var ImageRef = firebase.storage().ref("pRoFiLe_uSer_iMaGe_blankuser.png");	  
                   ImageRef.getDownloadURL().then(function(url){ 
				    
				            user.updateProfile({
                              photoURL: "pRoFiLe_uSer_iMaGe_blankuser.png"	     
                            }).then(function() {	
							        document.getElementById("navMyimg").src = GetSMALLimg("pRoFiLe_uSer_iMaGe_blankuser.png");    	   		  
				            });
				      
				   }).catch(function(error){

                     var demopic = "../img/pRoFiLe_uSer_iMaGe_blankuser.png"; 
                     fetch(demopic)
                     .then(res => res.blob())  
                     .then(blob => {
    
                     var newRef = firebase.storage().ref("pRoFiLe_uSer_iMaGe_blankuser.png");		
                     newRef.put(blob).then(function(snapshot) {
					       user.updateProfile({
                              photoURL: "pRoFiLe_uSer_iMaGe_blankuser.png"	     
                            }).then(function() {	
							        document.getElementById("navMyimg").src = GetSMALLimg("pRoFiLe_uSer_iMaGe_blankuser.png");    	   		  
				            });
                       			   
					     }); 
		 
                      });   					   
		                
						 
  
                   });	
				   
				   
				     var ImageNameForm = new FormData();        
                     ImageNameForm.append('UID_post',Email);
				     ImageNameForm.append('URL_post',"pRoFiLe_uSer_iMaGe_blankuser.png");
					 ImageNameForm.append('What_to_do_Post','UpdateProPic');
				     var xhr1 = new XMLHttpRequest();
					 xhr1.open('POST', '../server.php', true);
					 xhr1.send(ImageNameForm); 
					
					
					
					DeleteUnusedIMAGE(preURL);
					
				} 
						
               
			
			
			
			 }

  
							   document.getElementById("navMyimg").src = GetSMALLimg(user.photoURL); 
							   document.getElementById("Myservices").href = "allserviceslist.html?keyword="+UserData.uid;
							   document.getElementById("myprofilebutton").href = "profile.html?id="+UserData.uid;
							   document.getElementById("navMyname").innerHTML = UserData.name;
							   
							   
						 
							   noticounter.style.display = "none";
							   msgcounter.style.display = "none"; 
							   
							   if(data.RedAlert.NotificationsCount > 0){
							       noticounter.style.display = "block";
								   noticounter.innerHTML = data.RedAlert.NotificationsCount; 
							   }
							   
							   if(data.RedAlert.MessageCount > 0){
							       msgcounter.style.display = "block";
								   msgcounter.innerHTML = data.RedAlert.MessageCount;
							   }
							   
							 
							   
							   GetRealTime();
							   
				
							   
			
                           }
                       };  
	
	
	
 
                 
	
}

 
 
 function DeleteUnusedIMAGE(str){
	 
	 if(str){
		 
		           var ImageRef = firebase.storage().ref(str);	  
                   ImageRef.getDownloadURL().then(function(url){ 
				     
						    ImageRef.delete().then(function() {
								 
								
							});
				   
                   });	
				   
				   
				   var ImageRef2 = firebase.storage().ref("thumb_"+str);	  
                   ImageRef2.getDownloadURL().then(function(url){ 
				     
						    ImageRef2.delete().then(function() {
								 
								
							});
				   
                   });	
		 
		 
		 
	 }
	  
 }
 




function CreateAlertMessage(messageTitle,messageBody){
	
	$(document.getElementById("messageclicker")).click(); 
	document.getElementById("modalmessagetitle").innerHTML = messageTitle;
	document.getElementById("modalmessagebody").innerHTML = messageBody;
	 
	
}

   
   
   function InsertRecommendedHorizontalServices(s){
	   
	    
	   var con = document.getElementById(s);
	   if(!con){
		   
		   return;
	   }
	    con.innerHTML = "";
	   
	                var Request = new FormData();
					Request.append('UID_post',UserID);  
					if(suggestedKey){
						Request.append('suggestedKey',suggestedKey);
					}
					Request.append('What_to_do_Post','InsertRecommendedHorizontalServices');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', '../server.php', true);
					xhr.send(Request);		
					xhr.onreadystatechange = function() { 
						
                    if (this.readyState == 4 && this.status == 200) {
						 
					            var data = JSON.parse(this.responseText);   //console.log(data);  
						        
								for(var c=0;c<data.length;c++){
									
									  
									 
									con.innerHTML = con.innerHTML + ServicesThumbnailUI_SMALL(data[c]); 
									
								}
								
								 
					     
			
                           }
                       };  
	   
	    
	   
	   
   }
   
   
   function ServicesThumbnailUI(ob){
	   
	   var IMG_ID = uniqid();
	   
	   var id = ob.id;
	   var title = ob.title;
	   var price = ob.price; 
	   var imglink = Service_Thumb_With_Error_Control(IMG_ID,ob.Images[0]);
	   
	   //console.log(imglink);
	   
	   
	   
	   	   var x = "<div id='cover_"+id+"' class='col-lg-5' style='display:inline-block;padding:10px;'><div class='bg-white shadow'>"     
   +"<a href='servicefullview.html?id="+id+"' style='color: inherit;' class='text-decoration-none'><div id = '"+IMG_ID+"' style='position:relative;height:190px;width:100%;' class='border border-primary'>"  
   +"<p class='font-weight-bolder' style='padding:2px 15px 2px 15px;color:white;position:absolute;bottom:0;left:0;font-size:x-large;"+servicePrice_BG_CSS+"'>"+price+"৳</p>"
    +"<p id='"+id+"stars' class='small bg-light border border-primary border-top-0 border-right-0' style='padding:5px;position:absolute;top:0;right:0;'></p>"
   +"</div>"
   +"<p class='font-weight-bolder border border-top-0 border-primary' style='width:100%;padding:10px;white-space: nowrap;text-overflow: ellipsis;overflow: hidden;'>"+title+"</p>" 
   +"</a></div></div>";
   
   	setTimeout(function(){ 
	    StarMarker(id+"stars",ob.stars);
		document.getElementById(IMG_ID).style.background =  "url("+imglink+") no-repeat top";
	}, MILI_SEC_100);	
	  
	   return x;
	   
   }
    
   
       function ServicesThumbnailUI_SMALL_MD_BOOT(ob){
		    
	   
	   var id = ob.id;
	   var title = ob.title;
	   var price = ob.price; 
	   var imglink = "https://firebasestorage.googleapis.com/v0/b/hirekoro-beta-asisx/o/thumb_"+ob.Images[0]+"?alt=media";
	    
	   
	   	   var x = "<div id='cover_"+id+"' class='col-lg-3 mb-4 grow' style='position:relative;display:inline-block;padding:10px;position:relative;'><div class='bg-white position-relative card'>"     
   +"<a href='servicefullview.html?id="+id+"' style='color: inherit;' class='text-decoration-none'><div class='bg-light' style='background:url("+imglink+") no-repeat top;background-size:auto 190px;position:relative;height:190px;width:100%;'>"  
    +"<p class='font-weight-bolder' style='padding:2px 15px 2px 15px;color:white;position:absolute;bottom:0;left:0;font-size:x-large;background: #000000;"+servicePrice_BG_CSS+"'>"+price+"৳</p>"	
   +"</div>"
    +"<div id='"+id+"stars' class='h5 mt-2 ml-3 text-left' ></div>"
   +"<p class='font-weight-bold mt-1 pl-3 pr-3 text-left' style='height:70px;overflow: hidden;'>"+title+"</p>"   
   +"</a></div></div>";
   
   	setTimeout(function(){ 
	    StarMarker(id+"stars",ob.stars); 
	}, MILI_SEC_100);	
	  
	   return x;
	   
   }
   
     function ServicesThumbnailUI_SMALL_MD_BOOT_HOME(ob){
		    
	   
	   var id = ob.id;
	   var title = ob.title;
	   var price = ob.price; 
	   var imglink = "https://firebasestorage.googleapis.com/v0/b/hirekoro-beta-asisx/o/thumb_"+ob.Images[0]+"?alt=media";
	    
	   
	   	   var x = "<div id='cover_"+id+"' class='col-lg-3 mb-4 grow' style='position:relative;display:inline-block;padding:10px;position:relative;'><div class='bg-white position-relative card'>"     
   +"<a href='../LoginPage/servicefullview.html?id="+id+"' style='color: inherit;' class='text-decoration-none'><div class='bg-light' style='background:url("+imglink+") no-repeat top;background-size:auto 190px;position:relative;height:190px;width:100%;'>"  
    +"<p class='font-weight-bolder' style='padding:2px 15px 2px 15px;color:white;position:absolute;bottom:0;left:0;font-size:x-large;background: #000000;"+servicePrice_BG_CSS+"'>"+price+"৳</p>"	
   +"</div>"
    +"<div id='"+id+"stars' class='h5 mt-2 ml-3 text-left' ></div>"
   +"<p class='font-weight-bold mt-1 pl-3 pr-3 text-left' style='height:70px;overflow: hidden;'>"+title+"</p>"   
   +"</a></div></div>";
   
   	setTimeout(function(){ 
	    StarMarker(id+"stars",ob.stars); 
	}, MILI_SEC_100);	
	  
	   return x;
	   
   }
   
       function ServicesThumbnailUI_SMALL_MD_BOOT_Slider(ob){
		    
	   
	   var id = ob.id;
	   var title = ob.title;
	   var price = ob.price; 
	   var imglink = "https://firebasestorage.googleapis.com/v0/b/hirekoro-beta-asisx/o/thumb_"+ob.Images[0]+"?alt=media";
	    
	   
	var x = "<div id='cover_"+id+"' class='col-lg-8 mb-4' style='position:relative;display:inline-block;padding:10px;position:relative;'><div class='bg-white position-relative card'>"     
   +"<a href='servicefullview.html?id="+id+"' style='color: inherit;' class='text-decoration-none'><div class='bg-light' style='background:url("+imglink+") no-repeat top;background-size:auto 190px;position:relative;height:190px;width:100%;'>"  
    +"<p class='font-weight-bolder' style='padding:2px 15px 2px 15px;color:white;position:absolute;bottom:0;left:0;font-size:x-large;background: #000000;"+servicePrice_BG_CSS+"'>"+price+"৳</p>"	
   +"</div>"
    +"<div id='"+id+"stars' class='h5 mt-2 ml-3 text-left' ></div>"
   +"<p class='font-weight-bold mt-1 pl-3 pr-3 text-left' style='height:70px;overflow: hidden;'>"+title+"</p>"   
   +"</a></div></div>";
   
   	setTimeout(function(){ 
	    StarMarker(id+"stars",ob.stars); 
	}, MILI_SEC_100);	
	  
	   return x;
	   
   }
   
   
   
          function ServicesThumbnailUI_SMALL_MD_BOOT_BOOKED(ob){
		    
	   
		   var id = ob.offerID;
	   var title = ob.title;
	   var price = ob.price; 
	   var imglink = "https://firebasestorage.googleapis.com/v0/b/hirekoro-beta-asisx/o/thumb_"+ob.Images[0]+"?alt=media";
	    
	   
	var x = "<div id='cover_"+id+"' class='col-lg-3 mb-4' style='position:relative;display:inline-block;padding:10px;position:relative;'><div class='bg-white position-relative card'>"     
   +"<a href='offerfullview.html?id="+id+"' style='color: inherit;' class='text-decoration-none'><div class='bg-light' style='background:url("+imglink+") no-repeat top;background-size:auto 190px;position:relative;height:190px;width:100%;'>"  
    +"<p class='font-weight-bolder' style='padding:2px 15px 2px 15px;color:white;position:absolute;bottom:0;left:0;font-size:x-large;background: #000000;"+servicePrice_BG_CSS+"'>"+price+"৳</p>"
	 +"<p  class='medium bg-warning text-white' style='padding:10px;position:absolute;top:0;right:0;'>"+bookedYellowCorner+"</p>"
   +"</div>"
       +"<div id='"+id+"stars' class='h5 mt-2 ml-3 text-left' ></div>"
   +"<p class='font-weight-bold mt-1 pl-3 pr-3 text-left' style='height:70px;overflow: hidden;'>"+title+"</p>"   
   +"</a></div></div>";
   
 
	  
	   return x;
	   
	  
	   
	   
	   
	   
   }
   
   
   
      function ServicesThumbnailUI_SMALL(ob){
		  
	   var IMG_ID = uniqid();  
	   
	   var id = ob.id;
	   var title = ob.title;
	   var price = ob.price; 
	    var imglink = Service_Thumb_With_Error_Control(IMG_ID,ob.Images[0]); 
	    
	   
	   	   var x = "<div id='cover_"+id+"' class='col-lg-3' style='position:relative;display:inline-block;padding:10px;position:relative;'><div class='bg-white shadow position-relative'>"     
   +"<a href='servicefullview.html?id="+id+"' style='color: inherit;' class='text-decoration-none'><div id = '"+IMG_ID+"' style='position:relative;height:190px;width:100%;' class='border border-primary'>"  
    +"<p class='font-weight-bolder' style='padding:2px 15px 2px 15px;color:white;position:absolute;bottom:0;left:0;font-size:x-large;background: #000000;"+servicePrice_BG_CSS+"'>"+price+"৳</p>"
	 +"<p id='"+id+"stars' class='small bg-light border border-primary border-top-0 border-right-0' style='padding:5px;position:absolute;top:0;right:0;'></p>"
   +"</div>"
   +"<p class='font-weight-bolder border border-top-0 border-primary' style='width:100%;padding:10px;white-space: nowrap;text-overflow: ellipsis;overflow: hidden;'>"+title+"</p>"   
   +"</a></div></div>";
   
   	setTimeout(function(){ 
	    StarMarker(id+"stars",ob.stars);
		document.getElementById(IMG_ID).style.background =  "url("+imglink+") no-repeat top";
	}, MILI_SEC_100);	
	  
	   return x;
	   
   }
   
   
     function ServicesThumbnailUI_HOME(ob){
	   
	    var IMG_ID = uniqid();
	   
	   var id = ob.id;
	   var title = ob.title;
	   var price = ob.price; 
	    var imglink = Service_Thumb_With_Error_Control(IMG_ID,ob.Images[0]);
	 
	   
	   	   var x = "<div id='cover_"+id+"' class='col-lg-3' style='position:relative;display:inline-block;padding:10px;position:relative;'><div class='bg-white shadow position-relative'>"     
   +"<a href='/LoginPage/servicefullview.html?id="+id+"' style='color: inherit;' class='text-decoration-none'><div id = '"+IMG_ID+"' style='position:relative;height:190px;width:100%;' class='border border-primary'>"  
    +"<p class='font-weight-bolder' style='padding:2px 15px 2px 15px;color:white;position:absolute;bottom:0;left:0;font-size:x-large;"+servicePrice_BG_CSS+"'>"+price+"৳</p>"
	 +"<p id='"+id+"stars' class='small bg-light border border-primary border-top-0 border-right-0' style='padding:5px;position:absolute;top:0;right:0;'></p>"
   +"</div>"
   +"<p class='font-weight-bolder border border-top-0 border-primary' style='width:100%;padding:10px;white-space: nowrap;text-overflow: ellipsis;overflow: hidden;'>"+title+"</p>"   
   +"</a></div></div>";
   
   	setTimeout(function(){ 
	    StarMarker(id+"stars",ob.stars);
		document.getElementById(IMG_ID).style.background =  "url("+imglink+") no-repeat top";
	}, MILI_SEC_100);	
	  
	   return x;
	   
   }
   
   
   
     function ServicesThumbnailUIBooked(ob){
		 
		  var IMG_ID = uniqid();  
	   
	   var id = ob.offerID;
	   var title = ob.title;
	   var price = ob.price; 
	   var imglink = Service_Thumb_With_Error_Control(IMG_ID,ob.Images[0]);
	    
	   	   var x = "<div id='cover_"+id+"' class='col-lg-3' style='display:inline-block;padding:10px;position:relative;'><div class='bg-white shadow position-relative'>"     
   +"<a href='offerfullview.html?id="+id+"' style='color: inherit;' class='text-decoration-none'><div id = '"+IMG_ID+"' style='position:relative;height:190px;width:100%;' class='border border-primary'>" 
      +"<p class='font-weight-bolder' style='padding:2px 15px 2px 15px;color:white;position:absolute;bottom:0;left:0;font-size:x-large;"+servicePrice_BG_CSS+"'>"+price+"৳</p>"
   +"</div>"
   +"<p class='font-weight-bolder border border-top-0 border-primary' style='width:100%;padding:10px;white-space: nowrap;text-overflow: ellipsis;overflow: hidden;'>"+title+"</p>" 
   +"<p class='font-weight-bolder bg-gradient-warning text-white' style='padding:2px 15px 2px 15px;position:absolute;top:0;right:0;font-size:large;'>Booked</p>"
   +"</a></div></div>";    
   
 
   
   
   	setTimeout(function(){  
	   document.getElementById(IMG_ID).style.background =  "url("+imglink+") no-repeat top";
	   
	     if(GetLinkVariables().id == ob.id){
	 
	   document.getElementById("cover_"+id).className = "col-lg-3 bg-gradient-warning shadow";
	     
   }
	   
	}, MILI_SEC_100);
   
	  
	   return x;
	   
   }
   
   
   
   function FeedbackUIBasic(proimg,comment,name){
 
       var ProIm_ID = uniqid();
	   
	   
	                          var x =  "<div style='padding:20px;'>"
								 +"<div class='d-flex align-items-center'>"
								 +" <div class='dropdown-list-image mr-3'>"
								 +"<img id='"+ProIm_ID+"' class='rounded-circle' style='width:60px;' src='"+GetSMALLimgError_control(ProIm_ID,proimg)+"' alt='"+name+"'>"
								 +" </div>"
								 +" <div class='font-weight-bold'>"
								 +"<div class='text-truncate'>"+name+"</div>"
								 +"<div class='medium text-gray-500'>"+comment+"<br></div>"
								 +"</div>"
								 +"</div>"
								 +"</div>";
	   
	   return x;
	   
   }
   
   
      function FeedbackUIBasicProfile(ob){
 
       var comment = ob.comment;
       var ProIm_ID = "feed"+uniqid();
	   var name = ob.writerID.name;
	   var proimg = ob.writerID.proimg;
	   var scoreID = "score"+uniqid();
	   
	   
	                          var x =  "<div style='padding:20px;'>"
								 +"<div class='d-flex align-items-center'>"
								 +" <div class='dropdown-list-image mr-3'>"
								 +"<img id='"+ProIm_ID+"' class='rounded-circle' style='width:60px;' src='"+GetSMALLimgError_control(ProIm_ID,proimg)+"' alt='"+name+"'>"
								 +" </div>"
								 +" <div class='font-weight-bold'>"
								 +"<div class='text-truncate'>"+name+"</div>"
								 +"<div class='medium text-gray-500'>"+comment+"<div id='"+scoreID+"'></div></div>"
								 +"</div>"
								 +"</div>"
								 +"</div>";
								 
								
    setTimeout(function(){  
		// console.log(ob);
		  StarMarker(scoreID,ob.score);	
		
	}, MILI_SEC_100);							 
	   
	   return x;
	   
   }
   
   
      function FeedbackUIBasicProfile_mdboot(ob){
 
       var comment = ob.comment;
       var ProIm_ID = "feed"+uniqid();
	   var name = ob.writerID.name;
	   var proimg = ob.writerID.proimg;
	   var scoreID = "score"+uniqid();
	   
	    
	   
	                          var x =  "<div class='media d-block d-md-flex mb-4'>"
							      +"<img id='"+ProIm_ID+"' class='d-flex rounded-circle avatar z-depth-1-half mb-3 mx-auto' style='width:70px;' src='"+GetSMALLimgError_control(ProIm_ID,proimg)+"' alt='"+name+"'>" 
								 +"<div class='media-body text-center text-md-left ml-md-3 ml-0'>"
								 +"<a href='profile.html?id="+ob.writerID.uid+"' class='mt-0 font-weight-bold blue-text h5'>"+name+"</a><br>"
								 +comment
								 +"<div id='"+scoreID+"'></div>" 
								 +"</div>";
								 
								
    setTimeout(function(){  
		// console.log(ob);
		  StarMarker(scoreID,ob.score);	
		
	}, MILI_SEC_200);							 
	   
	   return x;
	   
   }
   
   
   
   
   
   
   
     function CommentUIBasic(comOb){
 
        var ProIm_ID = uniqid();
        var id = comOb.id;
		var proimg = GetSMALLimgError_control(ProIm_ID,comOb.posterID.proimg);
		var uid = comOb.posterID.uid;
		var comment = comOb.comment;
		var name = comOb.posterID.name;
		var postedTime = timeDifference(new Date(),new Date(comOb.postedTime));		
	   
	                          var x =  "<div id='cover_"+id+"' style='padding:20px;'>"
								 +"<div class='d-flex align-items-center'>"
								 +"<div class='dropdown-list-image mr-3'>"
								 +"<img id='"+ProIm_ID+"' class='rounded-circle' style='width:60px;' src='"+proimg+"' alt='"+name+"'>"
								 +"</div>"
								 +" <div >"
								 +"<a href='profile.html?id="+uid+"'><div class='text-truncate text-primary font-weight-bold'>"+name+"</div></a>"
								 +"<div class='medium text-gray-800'>"+comment
								 +"<br><div id='ImContainer"+id+"'></div><i style='font-size:small;'>"+postedTime+"</i></div>"
								 +"</div>"
								 +"</div>"
								 +"</div> <hr class='sidebar-divider'>";
								 
	if(comOb.Images && comOb.Images.length > 0){
		
	setTimeout(function(){ 
	GetTemporaryFiles_Server(comOb.Images,"ImContainer"+id);
								   //console.log(id);
	}, MILI_SEC_100);	
		
		
	}						 
							 
								  
	   
	   return x;
	   
   }
   
   
  function GetLinkVariables(){

//var keyword = decodeURIComponent(getQueryVariable('keyword'));
//var id = decodeURIComponent(getQueryVariable('id'));

var keyword = getQueryVariable('keyword');
var id = getQueryVariable('id');
var update = getQueryVariable('update');
var social = getQueryVariable('social');
 
function getQueryVariable(variable)
{
	
       var query = window.location.search.substring(1);   
       var vars = query.split("&");
       for (var i=0;i<vars.length;i++) {
               var pair = vars[i].split("=");
               if(pair[0] == variable){return pair[1];}
       }
       return(null);
}
  
      //console.log(keyword);
    return { id : id , keyword : keyword , update : update , social : social }

} 
   
   
   function SignoutAndGoback(){
   
         firebase.auth().signOut();
		                            
         window.location.href = "../index.html";
   
   }
   
   
    function GetRealTime(){
		  
	 
	 var GetReciver = firebase.database().ref().child(UserID);
	 GetReciver.set({reciverID:UserID});
	 
         GetReciver.on('value', function(snapshot) {
		 //GetReciver.update({reciverID:UserID});  
			 
	    var nData = snapshot.val();  
	 	if(reciverID_FirstRun == true){
			 
			 
			 //console.log(nData);
			 
			  if(nData && nData.notification){ 
			  
			        var x = 0;  
                    x = parseInt(noticounter.innerHTML) + 1;	
                    noticounter.innerHTML = x;
					noticounter.style.display = "block";
			  
			   } 
 
			   if(nData && nData.message){
				   
				   var adcontainer = document.getElementById("adcontainer");				   
				   if(nData.aggID && adcontainer && adcontainer.name == nData.aggID){
					   
					  adcontainer.innerHTML = adcontainer.innerHTML + OtherMessageUI(nData);
					  $("html, body").animate({ scrollTop: $(document).height() }, 2000);
					   
				   }else{
					   
					var x = 0;  
                    x = parseInt(noticounter.innerHTML) + 1;
                    msgcounter.innerHTML = x;
					msgcounter.style.display = "block";
					   
				   }  
				    
			   }
			   
			   
			    if(nData && nData.FileContainerID){
				   
				   var FileContainerID = document.getElementById("adcontainer");
				   GetTemporaryFiles_Server(nData.Images,nData.FileContainerID);
				    
			   }
			   
			 
			   
			   
		      //GetReciver.set({reciverID:UserID});
		   }  
		   
		 

          	    
					 
	      reciverID_FirstRun = true;	  
          GetReciver.onDisconnect().remove();  }); 
	
	
   
   }
   
   
   /*
   
        con.innerHTML = "<div class='d-flex justify-content-center mt-4 mb-4'><div class='spinner-grow text-primary' role='status'>"
	 +"<span class='sr-only'>Loading...</span></div></div>";
   
   */
   
   
   function NotificationICONClicked(){   
   
      noticounter.style.display = "none";
	  noticounter.innerHTML = "0";
	   
	  
   
     var con = document.getElementById("notismalldiv");
      con.innerHTML = "<div class='d-flex justify-content-center mt-4 mb-4'><div class='spinner-grow text-primary' role='status'>"
	 +"<span class='sr-only'>Loading...</span></div></div>";
	 
                    var Request = new FormData();
					Request.append('UID_post',Email); 
					Request.append('What_to_do_Post','Get5Notifications');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', '../server.php', true);
					xhr.send(Request);		
					xhr.onreadystatechange = function() { 
						
                    if (this.readyState == 4 && this.status == 200) {
						 
						if(!this.responseText){							
							return;
						}else{
						 
		                       var data = JSON.parse(this.responseText);    
					           if(data.length <= 0){
								   	 con.innerHTML="<h3 style='padding:30px;text-align:center;'>You have no Notifications</h3>";
							   }else{
								   
								     con.innerHTML = "";
								     
									 for(var c=0;c<data.length;c++){
	 
	                                     //console.log(data[c]);
										   
										     con.innerHTML = con.innerHTML + NotiUIstring(data[c]);
	 
	                                    }
									 
									  
							   }
			
                           }
						
					     
			
                           }
                       };  
  
  
  
  
   
   
       function NotiUIstring(ob){

      var ProIm_ID = uniqid();

      var title = notiString(ob);  
	  	   if(ob.posterID.uid == "Hirekoro"){
		   
	      var ImageLink = HirekoroProimg;	
         var Name = "Hirekoro";	
		  
	  }else{
		  
         var ImageLink = GetSMALLimgError_control(ProIm_ID,ob.posterID.proimg);
		 var Name = ob.posterID.name.split(" ")[0];		 
	  }
	  
	  
    
      
     if(!ob.readunread){
	    var G ="font-weight-bold";
	 }else{
	    var G ="";
	 }	
	    
		
	  var NotiUIstring = "<a class='d-flex align-items-center' href='"+NotiLinkBuilder(ob)+"'>"
                  +"<div class='mr-3'>"
                    +"<div class='icon-circle'>"
                      +"<img id='"+ProIm_ID+"' style='width:40px;' class='rounded-circle' src='"+ImageLink+"' alt='"+title+"'>"
                    +"</div>"
                  +"</div>"
                  +"<div>"
                    +"<div class='small text-gray-800'><b>"+Name+"</b> | "+timeDifference(new Date(), new Date(ob.postedTime))+"</div>"
                    +title
                  +"</div>"
                +"</a>";	
		
	 
   
        return NotiUIstring;
		
   
   
	   }
	   
	   
	     TurnOnNoti();	
	   
	    
   
   }
   
   
   
   
   function notiString(BB){
	
 //console.log(BB);
	
	if(BB.type == "newcomment"){
		 
		if(LanguageState == "BANGLA"){
			
				x = "একটি এড এ কমেন্ট করেছেন যেখানে আপনিও আছেন ";
			
		}else{
			
			x = "has commented on an ad you are in";
			
		}
		
		
	}else if(BB.type == "newoffer"){
		
		
		
		if(LanguageState == "BANGLA"){
			
				x = "আপনাকে একটি জব এর আবেদন  পাঠিয়েছেন ";
			
		}else{
			
			x = "has sent a job application";
			
		}
		
	}
	else if(BB.type == "newaggrement"){
		
		
		
		if(LanguageState == "BANGLA"){
			
				x = "অভিনন্দন আপনাকে ! নতুন একটি এগ্রিমেন্ট তৈরি হয়েছে ";
			
		}else{
			
			x = "Congratulations! new agreement created";
			
		}
		
	}
	else if(BB.type == "newaggrement2"){
		
		
		
			if(LanguageState == "BANGLA"){
			
				x = "নতুন একটি এগ্রিমেন্ট তৈরি হয়েছে !";
			
		}else{
			
			x = "New agreement has been created";
			
		}
		
		
	} 
	else if(BB.type == "newfeedback1"){
		
	
		
			if(LanguageState == "BANGLA"){
			
					x = "আপনার কাজটি শেষ করে একটি ফিডব্যাক দিয়েছেন এবং পেমেন্ট রিলিজ এর জন্য আবেদন করেছেন ";
			
		}else{
			
			x = "has completed the job and requested for payment release";
			
		}
		
		
	}else if(BB.type == "newfeedback2"){
		

		
			if(LanguageState == "BANGLA"){
			
						x = "আপনার কাজ এর ফিডব্যাক দিয়েছেন এবং আপনার পেমেন্ট রিলিজ করেছেন , অভিনন্দন আপনাকে !";
			
		}else{
			
			x = "has released the payment and gave a feedback";
			
		}
		
	}else if(BB.type == "paymentdone"){
		
	
		
		
			if(LanguageState == "BANGLA"){
			
					x = "আপনার এগ্রিমেন্ট এ টাকা জমা হয়েছে !";
			
		}else{
			
			x = "new payment received on agreement";
			
		}
		
		
	}else if(BB.type == "newservicebooked"){
		 
			if(LanguageState == "BANGLA"){
			
					x = "আপনার একটি সার্ভিস বুক করেছেন ";
			
		}else{
			
			x = "has booked your service";
			
		}
		
	} 
	else if(BB.type == "newcommentoffer"){
		
		
		
			if(LanguageState == "BANGLA"){
			
				x = "আপনার একটি বুকড সার্ভিস এ কমেন্ট করেছেন  ";
			
		}else{
			
			x = "has commented on your booked service";
			
		}
		
	}  
    else if(BB.type == "offerpriceupdate"){
		
		
		
			if(LanguageState == "BANGLA"){
			
			x = "এগ্রিমেন্ট এর সার্ভিস চার্জ আপডেট  করেছেন  !";
			
		}else{
			
			x = "has updated the service charge";
			
		}
		
		
	}   	
	else{
		return;
		
	}
	
 
 
    return x;
	
	
	//newservicebooked , 
	
}


   
   function NotiLinkBuilder(BB){
	
 //console.log(BB);
	
	if(BB.type == "newcomment"){
		
		x = "jobadfullview.html?id="+BB.typeID+"&scroll="+BB.id;
		
	}else if(BB.type == "newoffer"){
		
		x = "jobadfullview.html?id="+BB.typeID;
		
	}else if(BB.type == "newcommentoffer"){
		
		x = "offerfullview.html?id="+BB.typeID;
		
	}
	else if(BB.type == "newaggrement" || BB.type == "newaggrement2"){
		
		x = "Myagreementlist.html";
	}
    else if(BB.type == "offerpriceupdate"){
		
		x = "agreementfullview.html?id="+BB.typeID;
	} 	
	else if(BB.type == "newfeedback1" || BB.type == "newfeedback2" || BB.type == "paymentdone"){
		
		x = "agreementfullview.html?id="+BB.typeID;
		
	}	
	else if(BB.type == "newaccount"){
		
		x = "HirekoroDocs.html";
		
	}
	else if(BB.type == "newservicebooked"){
		
		x = "myclientbookinglist.html";
	}  
	
 
 
    return x;
	 
	
}


   
   
   
   
   
   
   function MessangerICONClicked(){
    
   
    var con = document.getElementById("msgsmalldiv");
     con.innerHTML = "<div class='d-flex justify-content-center mt-4 mb-4'><div class='spinner-grow text-primary' role='status'>"
	 +"<span class='sr-only'>Loading...</span></div></div>";
   
   msgcounter.style.display = "none";
   msgcounter.innerHTML = "0";
  
   
    
	 
                    var Request = new FormData();
					Request.append('UID_post',Email); 
					Request.append('What_to_do_Post','Get5Messages');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', '../server.php', true);
					xhr.send(Request);		
					xhr.onreadystatechange = function() { 
						
                    if (this.readyState == 4 && this.status == 200) {
						 
						if(!this.responseText){							
							return;
						}else{
						 
		                       var data = JSON.parse(this.responseText);   //console.log(data);
					           if(data.length <= 0){
								   	 con.innerHTML="<h3 style='padding:30px;text-align:center;'>You have no Messages</h3>";
							   }else{
								        con.innerHTML = "";
								     
									    for(var c=0;c<data.length;c++){
	 
	                                     //console.log(data[c]);//con.innerHTML = con.innerHTML + NotiUIstring("this is noti 1");
										   
										     con.innerHTML = con.innerHTML + NotiUIstring(data[c]);
	 
	                                    }
									 
									  
							   }
			
                           }
						
					     
			
                           }
                       };  
  
  
  
  
   
   
       function NotiUIstring(ob){

      var aggID = ob.aggID;
	  var ProIm_ID = uniqid();
	  
    
     if(ob.boldmessagefor == UserID || ob.boldmessagefor == "both"){
	    var G ="font-weight-bold";
	 }else{
	    var G ="";
	 }	
	 
	  var title = AdminPreMessages(ob.message);
	  var postedTime = timeDifference(new Date(), new Date(ob.postedTime));
	  var TimeDifference = timeDifference(new Date(), new Date(ob.senderID.lastonline));
	  var statusIndicator = "status-indicator grey"; 
	  if(TimeDifference.includes("seconds")){
		  statusIndicator = "status-indicator bg-success";
	  }else if(TimeDifference.includes("minutes")){
		  var myint = parseInt(TimeDifference.split(" ")[0])
		  if(myint < 15){
			 statusIndicator = "status-indicator bg-success"; 
		  }
		  
	  }
	 
	  
	 
	  if(ob.senderID.uid == "Hirekoro"){
		  
		 var Name = ob.senderID.name;
         var ImageLink = HirekoroProimg;
		  
	  }else{ 

         var Name = ob.senderID.name.split(" ")[0];
		 var ImageLink = GetSMALLimgError_control(ProIm_ID,ob.senderID.proimg);
	  
	  }
	 
	 
	 
	 
	 
	   var NotiUIstring = "<a style='max-width:300px;overflow:hidden;'  class='d-flex align-items-center' href='messagesfullview.html?id="+aggID+"'>"
                  +"<div class='dropdown-list-image mr-3 position-relative'>"
                     +"<img id='"+ProIm_ID+"' style='width:40px;' class='rounded-circle' src='"+ImageLink+"' >"
                    +"<div class='"+statusIndicator+"'></div>"
                  +"</div>"
                  +"<div class='"+G+"'>"
                    +"<div class='text-truncate small'>"+title+"</div>"
	                    +"<div class='small'><b>"+Name+"</b> | "+postedTime+"</div>"
                  +"</div>"
                +"</a>";
	  
   
        return NotiUIstring;
		
   
   
	   }
	   
	   
	    TurnOnNoti();	
   
   
   }
   
   
   function timeDifference(current, previous) {

    var msPerMinute = 60 * 1000;
    var msPerHour = msPerMinute * 60;
    var msPerDay = msPerHour * 24;
    var msPerMonth = msPerDay * 30;
    var msPerYear = msPerDay * 365;

    var elapsed = current - previous;

    if (elapsed < msPerMinute) {
         return Math.round(elapsed/1000) + ' seconds ago';   
    }

    else if (elapsed < msPerHour) {
         return Math.round(elapsed/msPerMinute) + ' minutes ago';   
    }

    else if (elapsed < msPerDay ) {
         return Math.round(elapsed/msPerHour ) + ' hours ago';   
    }

    else if (elapsed < msPerMonth) {
        return ' ' + Math.round(elapsed/msPerDay) + ' days ago';   
    }

    else if (elapsed < msPerYear) {
        return ' ' + Math.round(elapsed/msPerMonth) + ' months ago';   
    }

    else {
        return ' ' + Math.round(elapsed/msPerYear ) + ' years ago';   
    }
}


   function timeDifference2(current, previous) {

    var msPerMinute = 60 * 1000;
    var msPerHour = msPerMinute * 60;
    var msPerDay = msPerHour * 24;
    var msPerMonth = msPerDay * 30;
    var msPerYear = msPerDay * 365;

    var elapsed = current - previous;

    if (elapsed < msPerMinute) {
         return Math.round(elapsed/1000) + ' seconds';   
    }

    else if (elapsed < msPerHour) {
         return Math.round(elapsed/msPerMinute) + ' minutes';   
    }

    else if (elapsed < msPerDay ) {
         return Math.round(elapsed/msPerHour ) + ' hours';   
    }

    else if (elapsed < msPerMonth) {
        return ' ' + Math.round(elapsed/msPerDay) + ' days';   
    }

    else if (elapsed < msPerYear) {
        return ' ' + Math.round(elapsed/msPerMonth) + ' months';   
    }

    else {
        return ' ' + Math.round(elapsed/msPerYear ) + ' years';   
    }
}




	function GetSMALLimg(str){	
	
	 //console.log(str);
	if(str && str.includes("/")){
		str = str.replace("/", "%2F");
	}
	
	if(str && str.includes(" ")){
		str = str.replace(" ", "%20"); 
	}
	 
	return "https://firebasestorage.googleapis.com/v0/b/hirekoro-beta-asisx/o/"+str+"?alt=media";
    }
	
	
	
	function GetSMALLimg2(str){	
	
	 //console.log(str);
	if(str && str.includes("/")){
		str = str.replace("/", "%2F");
	}
	
	if(str && str.includes(" ")){
		str = str.replace(" ", "%20"); 
	}
	 
	return "https://firebasestorage.googleapis.com/v0/b/hirekoro-beta-asisx/o/thumb_"+str+"?alt=media";
    }
	
	
    function GetTemporaryIMG_thumb(str){	
	
	 if(str && str.split("/")[1]){
		 str = str.split("/")[0] + "/thumb_"+str.split("/")[1];
	 }
	
	 //console.log(str);
	if(str && str.includes("/")){
		str = str.replace("/", "%2F");
	}
	
	if(str && str.includes(" ")){
		str = str.replace(" ", "%20"); 
	}
	 
	return "https://firebasestorage.googleapis.com/v0/b/hirekoro-beta-temporarybucket/o/"+str+"?alt=media";
    }
	
	   function GetTemporaryIMG(str){	
	
	 //console.log(str);
	if(str && str.includes("/")){
		str = str.replace("/", "%2F");
	}
	
	if(str && str.includes(" ")){
		str = str.replace(" ", "%20"); 
	}
	 
	return "https://firebasestorage.googleapis.com/v0/b/hirekoro-beta-temporarybucket/o/"+str+"?alt=media";
    }
	
	
	
	function GetSMALLimgError_control(el,str){	 
   
      
                  if(str){
   
		           var ImageRef = firebase.storage().ref(str);	  
                   ImageRef.getDownloadURL().then(function(url) { 
				   }).catch(function(error) {					      
		               document.getElementById(el).src = "../img/pRoFiLe_uSer_iMaGe_blankuser.png";
  
                   });	
				   
				  }else{
					  
					  setTimeout(function(){ 
					  document.getElementById(el).src = "../img/pRoFiLe_uSer_iMaGe_blankuser.png";
	     
	                  }, MILI_SEC_100);
					  
				  }
  
	
	   return "https://firebasestorage.googleapis.com/v0/b/hirekoro-beta-asisx/o/"+str+"?alt=media";
	
	
    }
	
	
	 
	
	function Service_Thumb_With_Error_Control(el,str){	 
	
	    var THUMB_STR = "thumb_"+str;
   
                 if(str){
					 
					
   
		           var ImageRef_THUMB = firebase.storage().ref(THUMB_STR);	  
                   ImageRef_THUMB.getDownloadURL().then(function(url_THUMB){ 
				         document.getElementById(el).style.backgroundSize =  "auto 190px";
				   }).catch(function(error){	 
                   var ImageRef = firebase.storage().ref(str);	  
                   ImageRef.getDownloadURL().then(function(url){ 
				    
						 document.getElementById(el).style.background =  "url("+url+") no-repeat top";
						 document.getElementById(el).style.backgroundSize =  "auto 190px";
						  
						 
				   }).catch(function(error){					      
		                 
						 document.getElementById(el).style.background =  "url(../img/broken_IMG.png) no-repeat top";
						 document.getElementById(el).style.backgroundSize =  "auto 190px";
  
                   });	
				   
		                
  
                   });	
				   
				   
				  }
   
      
	  
	   return "https://firebasestorage.googleapis.com/v0/b/hirekoro-beta-asisx/o/"+THUMB_STR+"?alt=media";
	 
	
    }
	

 
	
	
	 
	
 
function GetBIGimg(str){	
	 
	 	if(!str){
		return;
	}
	 
	if(str.includes("/")){
		str = str.replace("/", "%2F");
	}
	
	if(str.includes(" ")){
		str = str.replace(" ", "%20"); 
	}
	
	
	return "https://firebasestorage.googleapis.com/v0/b/hirekoro-beta-asisx/o/"+str+"?alt=media";
  }
  
  
   
function GetTemporaryFiles_Server(FilesArray,ImageContainerTag){
	
	ImageContainerTag = document.getElementById(ImageContainerTag); 
	ImageContainerTag.innerHTML = "<div id='IMG_Contain'></div><div id='File_Contain'></div>"; 
	 
	
   var FileCount = 0;	   
   var id = "Img"+uniqid();
   
   for(var count = 0 ; count < FilesArray.length ; count++){	   
				
    var Orinal_URL = FilesArray[count].url; 
	
	var forestRef = temporarybucket.ref(Orinal_URL);
	
    forestRef.getMetadata().then(function(metadata) {
		
		  FileCount = FileCount + 1;  
		  
	 if(metadata.contentType.includes("image")){
	 
    var im = document.createElement("IMG");   
	im.style.height = "65px";  
	im.className = "border";
    im.style.margin = "8px"; 	
	im.src = GetTemporaryIMG_thumb(metadata.fullPath); 	 
	
	 document.getElementById("IMG_Contain").innerHTML = document.getElementById("IMG_Contain").innerHTML + 
	"<a href='"+metadata.downloadURLs[0]+"' class='"+id+"'>"
	+im.outerHTML+"</a>";
		  
		 
	 }else{
		  
    document.getElementById("File_Contain").innerHTML = document.getElementById("File_Contain").innerHTML + 
	"<a href='"+metadata.downloadURLs[0]+"' target='blank'>"
	+metadata.type+"."+metadata.contentType.split("/")[1]+"</a><br>";  
		 
	 } 
		  
		  
		  
		  
		 
		 if(FileCount == count){
			 
   var GetClassOBJ = document.getElementsByClassName(id);
   
   if(GetClassOBJ){
	   
    var mySmartPhoto = new SmartPhoto("."+id,{
    resizeStyle: 'fit'
    }); 
	
	   
   } 
			 
			 
		 }
 
    });
	

	   	
   }
    
	 
}	
  
   

function Verify_Image(id,str){
	
	  var Orinal_URL = str;
	
	
	
	  if(str && str.split("/")[1]){
		 str = str.split("/")[0] + "/thumb_"+str.split("/")[1];
	  }
	   
	 
	  var temporary_thumbnail = temporarybucket.ref(str);	  
      temporary_thumbnail.getDownloadURL().then(function(url){ 
	  
      var alink = document.getElementById(id); 
	  alink.href = GetTemporaryIMG(Orinal_URL);
	  alink.className = "bg-white";
	  alink.setAttribute('target', '_blank');
	  alink.innerHTML = "<img class='border' style='height:80px;margin:8px;' src='"+url+"'>"; 
 
		  		   
	  }).catch(function(error) {
		  
		  var alink = document.getElementById(id); 
		  alink.className = "text-info";
	      alink.href = GetTemporaryIMG(Orinal_URL); 
	      alink.setAttribute('target', '_blank'); 		  
		  alink.innerHTML = "View File"; 
		  alink.style.padding = "10px"; 
		  
		  CheckPermaImages(alink,Orinal_URL);
		   
	  });	
	
	 		
	
}
 
 
 function CheckPermaImages(alink,str){
	 
	 
	  var ImageRef = firebase.storage().ref(str);		  
      ImageRef.getDownloadURL().then(function(url){ 
	   
	  alink.href = url;
	  alink.className = "bg-white";
	  alink.style.padding = "0px";
	  alink.setAttribute('target', '_blank');
	  alink.innerHTML = "<img class='border' style='height:80px;margin:8px;' src='"+url+"'>"; 
  
	 
		   
	  });	
	 
	 
	 
 }
 
  
 
   
  
  
   /*



 function ServiceFullImageView(FilesArray,ImageContainerTag){
	
	ImageContainerTag = document.getElementById(ImageContainerTag); 
	ImageContainerTag.innerHTML = ""; 
	 
	var newclassthis = uniqid();
	 
   for(var count = 0 ; count < FilesArray.length ; count++){	   
				
     var url = FilesArray[count]; 
	  
		  
    var im = document.createElement("IMG"); 
    im.className = "border";	
	im.style.height = "80px";  
    im.style.margin = "8px"; 	
	im.src = GetSMALLimg(url); 	 
	
	
	
	if(count == 0){
	 	   
       ImageContainerTag.innerHTML = ImageContainerTag.innerHTML 
	   + "<div class='thumbnail'><a href='"+im.src+"' class='"+newclassthis+"'>"
	   +"<img src='"+im.src+"' ></a></div><br>";
	   continue;
	   
	}
	
    ImageContainerTag.innerHTML = ImageContainerTag.innerHTML +
	"<a href='"+im.src+"' class='"+newclassthis+"'>"
	+im.outerHTML+"</a>";

	   	
   }
   
   var GetClassOBJ = document.getElementsByClassName(newclassthis);
   
   if(GetClassOBJ){
	   
    var mySmartPhoto = new SmartPhoto("."+newclassthis,{
    resizeStyle: 'fit'
    }); 
	
	   
   } 
   
	 
}	
 

*/










 function ServiceFullImageView(FilesArray,ImageContainerTag){
	
	ImageContainerTag = document.getElementById(ImageContainerTag); 
	ImageContainerTag.innerHTML = ""; 
	 
	var newclassthis = uniqid();
	 
   for(var count = 0 ; count < FilesArray.length ; count++){	   
				
     var url = FilesArray[count]; 
	  
		  
    var im = document.createElement("IMG"); 
    im.className = "border";	
	im.style.height = "80px";  
    im.style.margin = "8px"; 	
	im.src = GetSMALLimg2(url); 	 
	
	
	
	if(count == 0){
	 	   
       ImageContainerTag.innerHTML = ImageContainerTag.innerHTML 
	   + "<div class='thumbnail'><a href='"+GetSMALLimg(url)+"' class='"+newclassthis+"'>"
	   +"<img src='"+GetSMALLimg2(url)+"' ></a></div><br>";
	   continue;
	   
	}
	
    ImageContainerTag.innerHTML = ImageContainerTag.innerHTML +
	"<a href='"+GetSMALLimg(url)+"' class='"+newclassthis+"'>"
	+im.outerHTML+"</a>";

	   	
   }
   
   var GetClassOBJ = document.getElementsByClassName(newclassthis);
   
   if(GetClassOBJ){
	   
    var mySmartPhoto = new SmartPhoto("."+newclassthis,{
    resizeStyle: 'fit'
    }); 
	
	   
   } 
   
	 
}	
 



 


function StarMarker(con,score){
	
	con = document.getElementById(con); 
	//con.innerHTML = "("+score+") ";
	con.innerHTML = "";
	                          for (var i = 1 ; i <= 5;i++){
		  
		                            if(i <= score){
			                        var x = document.createElement("I");
			                        x.className = "fas fa-star text-warning"; 
			                        con.innerHTML = con.innerHTML + x.outerHTML; 
		                           }
								   /*
								   else if(i > score && i <= Math.ceil(score)){
			                        var x = document.createElement("I"); 
			                        x.className = "fas fa-star-half";
			                        con.innerHTML = con.innerHTML + x.outerHTML; 			  
		                           }	

								   */
								   else{
			                        var x = document.createElement("I");
			                        x.className = "fas fa-star text-gray-800";
			                        con.innerHTML = con.innerHTML + x.outerHTML; 			  
		                           }
		  
		  
	                              }  	
	
	
	
}


function applicantsListUI(OfferOB){
	
	   var ProIm_ID = uniqid();
	
	   var proimg = GetSMALLimgError_control(ProIm_ID,OfferOB.posterID.proimg);
	   var name = OfferOB.posterID.name;
	   var comment = "<div id='Rating"+OfferOB.id+"' class='font-weight-bold' ></div>"+
	   "<div>এ পর্যন্ত সার্ভিস দিয়েছেন  : " +OfferOB.posterID.jobsdone+"</div>"+
	   "<div class='applicantsprice' ><i class='text-center text-white bg-gradient-primary' style='padding : 2px 10px 2px 10px;'>"+OfferOB.price+"৳</i> সার্ভিস চার্জ এ কাজটি করে দিতে পারবে </div>"; 
	 
	   var x =  "<div style='padding:15px' class='position-relative'> <a name='"+OfferOB.id+"' class='clickallow'>"
	                             +"<div class='d-flex align-items-center'>"
								 +" <div class='dropdown-list-image mr-3'>"
								 +"<img id='"+ProIm_ID+"' class='rounded-circle border' style='width:60px;' src='"+proimg+"' alt='"+name+"'>"
								 +" </div>"
								 +" <div >"
								 +"<div class='text-truncate'>"+name+"</div>"
								 +"<div class='medium text-gray-800'>"+comment+"</div>"
								 +"</div>"
								 +"</div></a>"
								 +"</div> <hr class='sidebar-divider'>";
	   
	   return x;
	
	
}


function JobColumnCardUI(OB){
	
	var id = OB.id;
	var title = OB.title;
	var Budget = OB.budget;
    var commentCount = OB.commentNumber;
	var applicationCount = OB.ApplicationNumber;
	
	var str =   "<div class='col-xl-3 col-md-6 mb-2 grow'>"
              +"<a class='card h-100 py-2 text-decoration-none bg-success' href='jobadfullview.html?id="+id+"'>"
               + "<div class='card-body bg-white'>"
                +  "<div class='row no-gutters align-items-center'>"
                 +   "<div class='col mr-2'>"
                  +    "<div class='text-xl-3 font-weight-bold text-uppercase mb-2 text-body'>"+title+"</div>"
                   +   "<div class='h5 mb-0 font-weight-bold text-success'>"+Budget+"৳</div>"
				   +   "<p class='mt-1 text-body'>"+commentCount+" "+JOBCOL_Comment_STR+" | "+applicationCount+" "+JOBCOL_Applicants_STR+"</p>"
                    +"</div>"
                    +"<div class='col-auto'>"
                     + "<i class='fas fa-users fa-2x text-success'></i>"
                    +"</div>"
                  +"</div>"
                +"</div>"
              +"</a>"
            +"</div>";
	
	
	return str;
	
}
 
function JobColumnCardUI_HOME(OB){
	
	var id = OB.id;
	var title = OB.title;
	var Budget = OB.budget;
    var commentCount = OB.commentNumber;
	var applicationCount = OB.ApplicationNumber;
	
	var str =   "<div class='col-xl-3 col-md-6 mb-2 grow'>"
              +"<a class='card h-100 py-2 text-decoration-none bg-success' href='../LoginPage/jobadfullview.html?id="+id+"'>"
               + "<div class='card-body bg-white'>"
                +  "<div class='row no-gutters align-items-center'>"
                 +   "<div class='col mr-2'>"
                  +    "<div class='text-xl-3 font-weight-bold text-uppercase mb-2 text-body'>"+title+"</div>"
                   +   "<div class='h5 mb-0 font-weight-bold text-success'>"+Budget+"৳</div>"
				   +   "<p class='mt-1 text-body'>"+commentCount+" "+JOBCOL_Comment_STR+" | "+applicationCount+" "+JOBCOL_Applicants_STR+"</p>"
                    +"</div>"
                    +"<div class='col-auto'>"
                     + "<i class='fas fa-users fa-2x text-success'></i>"
                    +"</div>"
                  +"</div>"
                +"</div>"
              +"</a>"
            +"</div>";
	
	
	return str;
	
}

function NotificationListColumnUI(ob){
	
	  var id = ob.id;
	  var title = notiString(ob);
	  
	  var ProIm_ID = uniqid();
	 
	  
	   if(ob.posterID.uid == "Hirekoro"){
		   
	     var ImageLink = HirekoroProimg;	
         var Name = "Hirekoro";	
		  
	  }else{
		  
         var ImageLink = GetSMALLimgError_control(ProIm_ID,ob.posterID.proimg);
		 var Name = ob.posterID.name.split(" ")[0];			 
	  }
	  
	  
    
	 var TimeDifference = timeDifference(new Date(), new Date(ob.postedTime)); 
      
     if(!ob.readunread){
	    var G ="font-weight-bold";
	 }else{
	    var G ="";
	 }	
	 
	 
	     var x = "<a class='text-gray-800 "+G+"' href='"+NotiLinkBuilder(ob)+"'><div class='media border p-3'>"
    +"<img id='"+ProIm_ID+"'  src='"+ImageLink+"' alt='"+Name+"' class='mr-3 mt-3 rounded-circle' style='width:60px;'>"
    +"<div class='media-body'>"
     +"<h4>"+Name+" <small><i>| "+TimeDifference+"</i></small></h4>"
      +"<p>"+title+"</p> "     
   +" </div>"
   +"</div></a>"
	 
 
   
        return x;
		
    
}





function NotificationListColumnUI_MDBOOT(ob){
	
	  var id = ob.id;
	  var title = notiString(ob);
	  
	  var ProIm_ID = uniqid();
	 
	  
	   if(ob.posterID.uid == "Hirekoro"){
		   
	     var ImageLink = HirekoroProimg;	
         var Name = "Hirekoro";	
		  
	  }else{
		  
         var ImageLink = GetSMALLimgError_control(ProIm_ID,ob.posterID.proimg);
		 var Name = ob.posterID.name.split(" ")[0];			 
	  }
	  
	  
    
	 var TimeDifference = timeDifference(new Date(), new Date(ob.postedTime)); 
      
     if(!ob.readunread){
	    var G ="font-weight-bold";
	 }else{
	    var G ="";
	 }	
	  
   
   	            var x = "<a style='min-height:110px;' class='d-flex align-items-center pt-2 pb-2 pl-4 border border-bottom-0' href='"+NotiLinkBuilder(ob)+"'>"
                  +"<div class='mr-3'>"
                    +"<div class='icon-circle'>"
                      +"<img id='"+ProIm_ID+"' style='width:40px;' class='rounded-circle' src='"+ImageLink+"' alt='"+title+"'>"
                    +"</div>"
                  +"</div>"
                  +"<div>"
                    +"<div class='small text-gray-800'><b>"+Name+"</b> | "+TimeDifference+"</div>"
                    +title
                  +"</div>"
                +"</a>";	
	 
 
   
        return x;
		
    
}









 function MessageListColumnUI(ob){

    
	 var aggID = ob.aggID;
	 var ProIm_ID = uniqid();
	
     if(ob.reciverID == UserID || ob.reciverID == "both"){
	    var G ="font-weight-bold";
	 }else{
	    var G ="";
	 }	
	 
	 
	 
	 var title = AdminPreMessages(ob.message);
	 title = title.substring(0, 101)+"...";
	 
 
	   if(ob.senderID.uid == "Hirekoro"){
		   
	      var ImageLink = HirekoroProimg;	
         var Name = "Hirekoro";	
		  
	  }else{
		  
         var ImageLink =  GetSMALLimgError_control(ProIm_ID,ob.senderID.proimg);
		 var Name = ob.senderID.name.split(" ")[0];		 
	  }
	 
	 var id = ob.aggrementID; 
	 var TimeDifference = timeDifference(new Date(), new Date(ob.postedTime)); 
	  
 
	 
	 
	    var x = "<a href='messagesfullview.html?id="+aggID+"' class='text-gray-800 "+G+"'><div class='media border p-3'>"
    +"<img id='"+ProIm_ID+"' src='"+ImageLink+"' alt='"+Name+"' class='mr-3 mt-3 rounded-circle' style='width:60px;'>"
    +"<div class='media-body'>"
     +"<h4>"+Name+" <small><i>| "+TimeDifference+"</i></small></h4>"
      +"<p>"+title+"</p> "     
   +" </div>"
   +"</div></a>"
	  
	  
   
   
        return x;
	 
	 
	  
   
   
	   }
	   
	   
	   
	    function MessageListColumnUI_MDBOOT(ob){

    
	 var aggID = ob.aggID;
	 var ProIm_ID = uniqid();
	
     if(ob.reciverID == UserID || ob.reciverID == "both"){
	    var G ="font-weight-bold";
	 }else{
	    var G ="";
	 }	
	 
	 
	 
	 var title = AdminPreMessages(ob.message);
	 title = title.substring(0, 101)+"...";
	 
 
	   if(ob.senderID.uid == "Hirekoro"){
		   
	      var ImageLink = HirekoroProimg;	
         var Name = "Hirekoro";	
		  
	  }else{
		  
         var ImageLink =  GetSMALLimgError_control(ProIm_ID,ob.senderID.proimg);
		 var Name = ob.senderID.name.split(" ")[0];		 
	  }
	 
	 var id = ob.aggrementID; 
	 var TimeDifference = timeDifference(new Date(), new Date(ob.postedTime)); 
	  
  
	  
	   var x = "<a style='min-height:110px;' class='d-flex align-items-center pt-2 pb-2 pl-4 border border-bottom-0 "+G+"' href='messagesfullview.html?id="+aggID+"'>"
                  +"<div class='mr-3'>"
                    +"<div class='icon-circle'>"
                      +"<img id='"+ProIm_ID+"' style='width:40px;' class='rounded-circle' src='"+ImageLink+"' alt='"+title+"'>"
                    +"</div>"
                  +"</div>"
                  +"<div>"
                    +"<div class='small text-gray-800'><b>"+Name+"</b> | "+TimeDifference+"</div>"
                    +title
                  +"</div>"
                +"</a>";	
   
   
        return x;
	 
	 
	  
   
   
	   }






 function MyMessageUI(MsgObj){
	 
   var postedTime = timeDifference(new Date(), new Date(MsgObj.postedTime));

   var message = "You : "+ MsgObj.message;    

   var str = "<div id='"+MsgObj.id+"' class='border rounded-lg text-white bg-primary' style='margin-bottom:15px;padding:20px;margin-right:15%;'>"
   +message+"<div id='ImageContainer"+MsgObj.id+"' class='ImageContainer'>"
   +"</div>"
   +"<i class='timedef'>"+postedTime+"</i>"
   +"</div>"
   +""; 
   
   
   								 
	if(MsgObj.Images && MsgObj.Images.length > 0){
		
		setTimeout(function(){ 
	GetTemporaryFiles_Server(MsgObj.Images,"ImageContainer"+MsgObj.id);								   
	}, MILI_SEC_100);	
		
		
	}	
   
   return str;
   	
} 



 function OtherMessageUI(MsgObj){
	 
   var postedTime = timeDifference(new Date(), new Date(MsgObj.postedTime));	
   var ProIm_ID = uniqid();
   var message = MsgObj.senderID.name +" : "+ MsgObj.message;
   var Proimg =  "";
   
   if(MsgObj.senderID.uid == "Hirekoro"){
	   
	  message = MsgObj.senderID.name +" : "+ AdminPreMessages(MsgObj.message);
	  Proimg = HirekoroProimg;
	  
   }else{
	   
	   
	     Proimg =  GetSMALLimgError_control(ProIm_ID,MsgObj.senderID.proimg);
	   
   }

   var str = "<div class='position-relative bg-white border rounded-lg' style='margin-bottom:15px;padding:20px;margin-left:15%;'>"
   +message+"<div id='ImageContainer"+MsgObj.id+"' class='ImageContainer'></div><i class='timedef'>"+postedTime+"</i>"
   +"<img id='"+ProIm_ID+"' class='border' src='"+Proimg+"' style='width:30px;height:30px;border-radius:50%;top:0;right:0;position:absolute;margin:-10px -10px 0px 0px; '>"
   +"</div>" 
   +"";
	 
   	if(MsgObj.Images && MsgObj.Images.length > 0){
		
		setTimeout(function(){ 
	GetTemporaryFiles_Server(MsgObj.Images,"ImageContainer"+MsgObj.id);								   
	}, MILI_SEC_100);	
		
		
	}	 
	 
	 
   return str;
   	
} 

  


function AdminPreMessages(str){
	
		var messege = str;
		
		switch(messege){		

		
	case "AdminM1"      : 
     
			if(LanguageState == "BANGLA"){
		
       messege = "নতুন এগ্রিমেন্ট তৈরি হয়েছে আপনারা এখন একে অপরকে মেসেজ পাঠাতে পারবেন , কাজ এর অগ্রগতি জানতে পারবেন , কিন্তু এগ্রিমেন্ট এখনো একটিভ নয় ! এগ্রিমেন্ট একটিভ করতে ক্লায়েন্টকে পেমেন্ট করতে হবে | অবস্যই পেমেন্ট করার সময় Hirekoro এর নিরাপদ অনলাইন পেমেন্ট গেটওয়ে ব্যবহার করবেন , যা আপনি আপনার এগ্রিমেন্ট পেজ এ পাবেন | আমাদের পেমেন্ট গেটওয়ে এর বাইরে পেমেন্ট হলে আপনার টাকার সিকিউরিটি থাকবে না এবং তার দায়ভার Hirekoro নিবে না | টাকা জমা হলে এবং এগ্রিমেন্ট একটিভ হলে আপনি Hirekoro এর পক্ষ থেকে পাবেন মানি ব্যাক গ্যারান্টি | আপনার যেকোনো প্রয়োজনে কল করুন : "+HirekoroCSnumber+" ধন্যবাদ | ";
		
	}else{
		
		messege = "New agreement has been created. Now both of you can send messages in realtime, know progress of the agreement but the agreement is still not active. To activate the agreement client must complete the payment. Payment must be paid through Hirekoro's secured payment gateway , which you will find at the agreement page. Any payment maid outside of our payment gateway will be insecure and Hirekoro will not take any responsibility and you will also lose your moneyback guarentee. For any queries you can always call :"+HirekoroCSnumber+". Thank you";
		
	}
		
		
	break;
	case "AdminM2"      : 
    
		if(LanguageState == "BANGLA"){
		
     messege = "নতুন এগ্রিমেন্ট তৈরি হয়েছে আপনারা এখন একে অপরকে মেসেজ পাঠাতে পারবেন , কাজ এর অগ্রগতি জানতে পারবেন , কিন্তু এগ্রিমেন্ট এখনো একটিভ নয় ! এগ্রিমেন্ট একটিভ করতে ক্লায়েন্টকে পেমেন্ট করতে হবে | অবস্যই পেমেন্ট করার সময় Hirekoro এর নিরাপদ অনলাইন পেমেন্ট গেটওয়ে ব্যবহার করবেন , যা আপনি আপনার এগ্রিমেন্ট পেজ এ পাবেন | আমাদের পেমেন্ট গেটওয়ে এর বাইরে পেমেন্ট হলে আপনার টাকার সিকিউরিটি থাকবে না এবং তার দায়ভার Hirekoro নিবে না | টাকা জমা হলে এবং এগ্রিমেন্ট একটিভ হলে আপনি Hirekoro এর পক্ষ থেকে পাবেন মানি ব্যাক গ্যারান্টি | আপনার যেকোনো প্রয়োজনে কল করুন : "+HirekoroCSnumber+" ধন্যবাদ | ";
		
	}else{
		
		messege = "New agreement has been created. Now both of you can send messages in realtime, know progress of the agreement but the agreement is still not active. To activate the agreement client must complete the payment. Payment must be paid through Hirekoro's secured payment gateway , which you will find at the agreement page. Any payment maid outside of our payment gateway will be insecure and Hirekoro will not take any responsibility and you will also lose your moneyback guarentee. For any queries you can always call :"+HirekoroCSnumber+". Thank you";
		
		
		
	}
		
		
		
		
	break;
	case "AdminM3"      : 
	
	if(LanguageState == "BANGLA"){
		
		    messege = "Hirekoro.com এ স্বাগতম আপনাকে ! Hirekoro আপডেট করা হয়েছে থাকসে নতুন কিছু রেকুয়েস্টেড ফিচারস !"+
                  "আপনার যেকোনো ধরণের কাজ এড হিসেবে পোস্ট করতে পারবেন এবং সার্ভিস প্রোভাইডারদের এপ্লিকেশন ও সার্ভিস চার্জ দেখে পছন্দের বেক্তিকে Hire করতে পারবেন |"+
                  "আপনার যেকোনো ধরণের সার্ভিস ক্লায়েন্টদের কাছে পৌছে দিতে আপনি সার্ভিস এড পোস্ট করতে পারেন , আপনার পছন্দের প্রাইস সিলেক্ট করে ! ক্লায়েন্টরা যদি আপনার সার্ভিস পছন্দ করে থাকেন তাহলে তারা আপনার সার্ভিসটি বুক করতে পারবেন এবং আপনার সাথে কমেন্ট এ যোগাযোগ করতে পারবেন ! আপনার সার্ভিস সেল করতে হলে অবস্যই একটি এগ্রিমেন্ট করতে হবে যার মাধ্যমে আপনি নিরাপদে টাকা লেনদেন এবং ফিডব্যাক আদান প্রদান করতে পারবেন | "+
                  "[ আপনার যেকোনো প্রয়োজনে কল করুন : "+HirekoroCSnumber+" ধন্যবাদ !]";
		
	}else{
		
		
		messege = "Welcome to Hirekoro.com! Hirekoro was recently updated. On this update we made some changes on our design and added some requested features. You can post your any type of task/job as an ad to hire professional service providers/freelancers. Now you can also post your service ads by selecting a fixed price and make it visible to the clients. If any client likes your service or wants to hire you they can book your service , create agreement with you and pay your service charge via Hirekoro's payment gateway. For any queries you can always call :"+HirekoroCSnumber+" Thank you !]";
		
		
		
	}
	
    
				  
				  
	break;
	case "AdminM4"      : 
        messege = "This is the 4th messege";
	break;
	case "AdminM5"      : 
        messege = "This is the 5th messege";
	break;
	
	
		}
		
		
		return messege;
	
 
}


  
function SaveMessage(){
	 
	 var ComText = document.getElementById("comdetails");
	 var Comment = ComText.value
	 var AgreementID = ComText.name; 
     
	 if(!AgreementID || AgreementID == ""){
		 return;
	 }

	 
	 var commentcon = document.getElementById("adcontainer");
	 
	  var newComOB = {  id : uniqid() , senderID : { proimg : CurrentUser.photoURL ,
	                                                   uid : UserID ,
                                                     	 name : "You"
												  } ,
	 	               message : Comment, 
					   postedTime : new Date()
		            }
	 
	  
	  							   	 						   
	commentcon.innerHTML = commentcon.innerHTML + MyMessageUI(newComOB); 		 
	ComText.value = "";
	$("html, body").animate({ scrollTop: $(document).height() }, 2000);
	
	                var Request = new FormData();
					Request.append('UID_post',Email); 
					Request.append('MsgID_Post',newComOB.id);
					Request.append('aggrementID_Post',AgreementID);
					Request.append('reciverID_Post',secUSER);
					Request.append('message_Post',Comment);
					Request.append('What_to_do_Post','SendaMessage');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST','../server.php', true);
					xhr.send(Request);
					xhr.onreadystatechange = function() {
                   if (this.readyState == 4 && this.status == 200) {

						 ImageSavedCount = 0;
						 
						  var FileCon = document.getElementById("ImageContainer"+newComOB.id);
	
		                 for(var count = 0 ; count < FileAr.length ; count++){							 
						
						 
						    var UrlName = CurrentYear+"/"+newComOB.id + uniqid() + FileAr[count].name;
							
							FileCon.innerHTML = FileCon.innerHTML + "<a id='"+UrlName+"'><img style='width:100px;' src='../img/imgloading.gif'></a>";
							
						    SaveImageAd(UrlName,FileAr[count].name,FileAr[count].name);
							var SaveMainAdstoRef = temporarybucket.ref(UrlName);
							SaveMainAdstoRef.put(FileAr[count]).then(function(snapshot) {
								
							    var alink = document.getElementById(snapshot.metadata.fullPath);
								alink.href = snapshot.downloadURL;
								alink.setAttribute('target', '_blank');
								
								if(snapshot.metadata.contentType.includes("image")){
									alink.innerHTML = "<img class='border' style='height:80px;margin:8px;' src='"+snapshot.downloadURL+"'>";
								}else{
									alink.className ="text-info";
									alink.innerHTML = "View File";
									alink.style.padding = "10px";
									
									
								}
								
                                
								ImageSavedCount++;	  						
								if(ImageSavedCount==FileAr.length){ 					 
                                     FileAr = [];	
                                     ImageUploadNotification(newComOB.id,secUSER);									 
									
						        }
								
								
							});
						 
						 }
						 
						
						 
					  
					      
                       }       
                    };  
					
					
					
					
		
    function ImageUploadNotification(id,reciverID){
		
		            var Request = new FormData();
					Request.append('UID_post',Email);
					Request.append('MsgID_Post',id); 
					Request.append('reciverID_Post',reciverID); 
					Request.append('What_to_do_Post','SendaMessageFIleUploadNotification');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST','../server.php', true);
					xhr.send(Request);
		
		 
		
	} 		
					
	 
	
	
}



function AggColumnCardUI(OB){
	
	var id = OB.id;
	var title = "";
	var Budget = OB.price; 
	var postedTime = timeDifference(new Date(),new Date(OB.postedTime));	
	
	if(OB.servicetitle){
		title = OB.servicetitle;
	}else{
		title = OB.mainadstitle;		
	}
	
	var str =   "<div class='col-xl-3 col-md-6 mb-4'>"
              +"<a id='cover_"+id+"' class='card shadow h-100 py-2 grow' href='agreementfullview.html?id="+id+"'>"
               + "<div class='card-body'>"
                +  "<div class='row no-gutters align-items-center'>"
                 +   "<div class='col mr-2'>"
                  +    "<div class='text-xl-3 font-weight-bold text-body text-uppercase mb-2'>"+title+"</div>"
                   +   "<div class='h5 mb-0 font-weight-bold text-success'>"+Budget+"৳</div>" 
				      +   "<div class='mt-2 text-body'>"+postedTime+"</div>" 
                    +"</div>"
                    +"<div class='col-auto'>"
                     + "<i class='fas fa-handshake fa-2x text-primary'></i>"
                    +"</div>"
                  +"</div>"
                +"</div>"
              +"</a>"
            +"</div>";
	
	 
	
	
	return str;
	
}



function ButtonLoadingON(el){
	
	  el.disabled = true;
	   el.innerHTML = "<span class='spinner-border spinner-border-sm mr-2' role='status' aria-hidden='true'></span>Loading...";
	 
}

function ButtonLoadingOFF(el,Vv){
	
	 el.disabled = false;
	 el.innerHTML = Vv;
	 
}






function SearchRedirect(tag,type){
	
	var inputF = document.getElementById(tag);
	
	if(type == "JOB"){
		
		window.location.href = "alljoblistview.html?keyword="+inputF.value;
		
	}else{
		
		window.location.href = "allserviceslist.html?keyword="+inputF.value;
		
	}
	
}

function SearchRedirect2(tag,type){
	
	var inputF = document.getElementById(tag);
	
	console.log(inputF);
	
	return;
	
	if(type == "JOB"){
		
		window.location.href = "../LoginPage/alljoblistview.html?keyword="+inputF.value;
		
	}else{
		
		window.location.href = "../LoginPage/allserviceslist.html?keyword="+inputF.value;
		
	}
	
}

 
function SearchRedirect2(tag){
	
	var inputF = document.getElementById(tag);
	
	if(GetLinkVariables().id == "job"){
		
		window.location.href = "SearchJobs&Services.html?id=job&keyword="+inputF.value;
		
	}else{
		
		window.location.href = "SearchJobs&Services.html?id=s&keyword="+inputF.value;
		
	}
	
} 
 

function TurnOnNoti(){
	
	
		
messaging.requestPermission().then(function() {
messaging.getToken().then(function(currentToken){
  if (currentToken) {	

                    var UpdateToken = new FormData();
					UpdateToken.append('UID_post', UserID);
					UpdateToken.append('TOKEN_post', currentToken);
					UpdateToken.append('What_to_do_Post', 'UpdateUserToken');
					var xhr = new XMLHttpRequest();
					xhr.open('POST','../server.php', true);
					xhr.send(UpdateToken);
	//console.log(currentToken);
				
					
  }

});
    
	
	

});
		


}



function ZeroResultsFound(){
	
	
	var str = "<br><p class='h2 p-3'>0 Results Found...</p>";
	
	
	return str
	
}



function LoaderGet(str){
	
	var loadermain = document.getElementById("loadermain");
	loadermain.style.display = "block";
 
		
		loadermain.innerHTML = "<img src='../img/gearbig.png' alt='gear' class='big'>"
		+"<img src='../img/gearsmall.png' alt='gear' class='small'> "
		+"<h4 id='loadertitle' style='margin-top:20px;'>"+str+"</h4>";
		 
	 
	
	
	
}



function Loaderoff(){
	
	var loadermain = document.getElementById("loadermain"); 
		loadermain.style.display = "none";  
	
	
	
	
}


function RedirectAfterAccountCreated(){
	
	var id = GetLinkVariables().id;
	var keyword = GetLinkVariables().keyword;
	
	if(keyword){
		
		if(keyword == "job"){
			
			return "../home2/jobadfullview.html?id="+id;
			
		}else if(keyword == "postanad"){
			
			return "../home2/postajob.html";                                                              
			
		}else if(keyword == "profile"){
			
			return "../home2/profile.html?id="+id;                                                              
			
		}else{
			
			return "../home2/servicefullview.html?id="+id;
			
		}
		
		 
	}
	
	
}


 




function CreateHirekoroCatelog(callback){
	 
	
	                 var ImageNameForm = new FormData();       
					 ImageNameForm.append('What_to_do_Post','GetCatelog');
				     var xhr1 = new XMLHttpRequest();
					 xhr1.open('POST', '../server.php', true);
					 xhr1.send(ImageNameForm); 
					 xhr1.onreadystatechange = function() { 
						
                    if (this.readyState == 4 && this.status == 200) {  
					    
					          var data = JSON.parse(this.responseText).join('\n');
							   
							    
                              window.URL = window.webkitURL || window.URL;
	                          var contentType = 'text/csv';
	                          var csvFile = new Blob([data], {type: contentType});
							  
			    var UrlName = "Hirekorocatelog.csv";					  
                var SaveMainAdstoRef = firebase.storage().ref(UrlName);  			 
                SaveMainAdstoRef.put(csvFile).then(function(snapshot1){ 					
					 	callback(snapshot1);	
				 });  
							  
							  
							  
                              						  
						
						}
						 
                    }; 
	
	
	
	
	
	

	
}
    function DeleteButtonCreator(con,message,callback){
		
		con = document.getElementById(con);
		
		con.innerHTML = "<div id='DeleterAfter'><b> "+message+" </b> <br> "+
							"<div id='DeleterAfterYES' class='btn btn-primary btn-sm mt-3 mb-3 mr-3 ml-3 mouseClick'>YES</div> <div  id='DeleterAfterNO' class='btn btn-danger btn-sm mt-3 mb-3 mr-3 ml-3 mouseClick'>No</div></div> <div id='deleteButton' class='btn btn-danger btn-circle btn-sm mt-3 mouseClick visible'>DELETE</div>";
		
		
		document.getElementById("DeleterAfter").style.display = "none";
	    document.getElementById("deleteButton").onclick = function(){
			 this.className = "btn btn-danger btn-circle btn-sm mt-3 mouseClick invisible";
			 document.getElementById("DeleterAfter").style.display = "block";
					 
	    }
		document.getElementById("DeleterAfterNO").onclick = function(){
			  document.getElementById("DeleterAfter").style.display = "none";
			  document.getElementById("deleteButton").className = "btn btn-danger btn-circle btn-sm mt-3 mouseClick visible";					 
	    } 
		document.getElementById("DeleterAfterYES").onclick = function(){ 		

                  callback();
                     		
	    }
		
		
	}
	
	
	
	  function DeleteButtonTXT(con,message,buttontxt,callback){
		
		con = document.getElementById(con);
		
		con.innerHTML = "<div id='DeleterAfter'><b> "+message+" </b> <br> "+
							"<div id='DeleterAfterYES' class='btn btn-primary btn-sm mt-3 mb-3 mr-3 ml-3 mouseClick'>YES</div> <div  id='DeleterAfterNO' class='btn btn-danger btn-sm mt-3 mb-3 mr-3 ml-3 mouseClick'>No</div></div> <div id='deleteButton' class='text-left text-danger font-weight-bold visible mouseClick'>"+buttontxt+"</div>";
		
		
		document.getElementById("DeleterAfter").style.display = "none";
	    document.getElementById("deleteButton").onclick = function(){
			 this.className = "text-left text-danger font-weight-bold invisible mouseClick";
			 document.getElementById("DeleterAfter").style.display = "block";
					 
	    }
		document.getElementById("DeleterAfterNO").onclick = function(){
			  document.getElementById("DeleterAfter").style.display = "none";
			  document.getElementById("deleteButton").className = "text-left text-danger font-weight-bold visible mouseClick";					 
	    } 
		document.getElementById("DeleterAfterYES").onclick = function(){ 		

                  callback();
                     		
	    }
		
		
	}

 
	function DeleteJobAd(AdID){
		
		
		             var ImageNameForm = new FormData(); 
					 ImageNameForm.append('AdID_post',AdID); 	 
					 ImageNameForm.append('What_to_do_Post','User_Delete_job_ad');
				     var xhr1 = new XMLHttpRequest();
					 xhr1.open('POST', '../server.php', true);
					 xhr1.send(ImageNameForm); 
					 xhr1.onreadystatechange = function() { 
						
                    if (this.readyState == 4 && this.status == 200) {  
					    
					       	  
							  window.location.replace("../home2/Myjoblistview.html");
                              						  
						
						}
						 
                    }; 
		
		
	} 


	function DeleteServiceAd(AdID){
		
		
		             var ImageNameForm = new FormData(); 
					 ImageNameForm.append('AdID_post',AdID);  
					 ImageNameForm.append('What_to_do_Post','User_Delete_Service_ad');
				     var xhr1 = new XMLHttpRequest();
					 xhr1.open('POST', '../server.php', true);
					 xhr1.send(ImageNameForm); 
					 xhr1.onreadystatechange = function() { 
						
                    if (this.readyState == 4 && this.status == 200) {  
					    
					       	  
							  window.location.replace("../home2/allserviceslist.html?keyword="+UserID);
                              						  
						
						}
						 
                    }; 
		
		
	} 
	
	
	 
	
	 
	
	
function CheckPhoneVerification(identifier,callback){
	
	                 var ImageNameForm = new FormData(); 
					 ImageNameForm.append('emailmy',identifier); 
					 ImageNameForm.append('What_to_do_Post','CheckPhoneVerifyeer');
				     var xhr1 = new XMLHttpRequest();
					 xhr1.open('POST', '../server.php', true);
					 xhr1.send(ImageNameForm); 
					 xhr1.onreadystatechange = function() {  
					 
                    if (this.readyState == 4 && this.status == 200) {  
					    
					       	   if(this.responseText.includes("Phone was verified")){
								   
								   callback(true);
								   
							   }else{
								   
								    callback(false);
								   
							   }
                              						  
						
						}
						 
                    }; 
	
	
}
	
	
	
	
	function encodeHTML(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
}






//Langsup

 
 
 

 
 
 
  
 function CreateNot_LOGGED_IN_Menu(LocaLink){
	 
 var CreateNot_LOGGED_IN_Menu = document.getElementById("CreateNot_LOGGED_IN_Menu");
 
 if(!LocaLink){
	 LocaLink = "";
 }
 
  
	  
	  var H = "HOME";
	  var A = "POST AN AD";
	  var FS = "FIND SERVICES";
	  var FJ = "FIND JOBS";
	  var C = "CREATE ACCOUNT";
	  var L = "SIGN IN"; 
	   

    CreateNot_LOGGED_IN_Menu.innerHTML = "" +
"<li><a href='../index.html' class='black-text waves-effect' style='padding-left:50px;'><i style='width:30px;' class='text-left fas fa-fw fa-home'></i> "+H+" </a></li>" +
" <li> <a href='"+LocaLink+"postajob.html' class='black-text waves-effect' style='padding-left:50px;'><i style='width:30px;' class='text-left fas fa-fw fa-edit'></i> "+A+" </a> </li>" +
"<li><a class='collapsible-header black-text waves-effect arrow-r' style='padding-left:50px;'><i style='width:30px;' class='text-left fas fa-fw fa-cogs'></i> "+ FS +
" <i class='fas fa-angle-down rotate-icon'></i></a>" +
" <div class='collapsible-body'>" +
"   <ul class='list-unstyled'>" + 
"<li> <a class='waves-effect' href='"+LocaLink+"allserviceslist.html?keyword=Graphics' >Graphics & Design</a> </li>" +
"<li> <a class='waves-effect' href='"+LocaLink+"allserviceslist.html?keyword=Web Developer'>Web</a> </li>" +
"<li> <a class='waves-effect' href='"+LocaLink+"allserviceslist.html?keyword=Video'>Video & Animation</a> </li>" +
"<li> <a class='waves-effect' href='"+LocaLink+"allserviceslist.html?keyword=Photography'>Photography</a>  </li>" +
"<li> <a class='waves-effect' href='allserviceslist.html?keyword=Digital Marketing'>Digital</a> </li>" +
"<li> <a class='waves-effect' href='"+LocaLink+"allserviceslist.html?keyword=Writing'>Writing & Translation</a> </li>" +
"<li> <a class='waves-effect' href='"+LocaLink+"allserviceslist.html?keyword=Computer'>Computer and Mobile</a> </li>" +
"<li> <a class='waves-effect' href='"+LocaLink+"allserviceslist.html?keyword=Printing'>Printing and Digital Media</a> </li>" +
"<li> <a class='waves-effect' href='"+LocaLink+"allserviceslist.html?keyword=Other'>Other</a>  </li>" +
" </ul>  </div></li> <br> <hr class='sidebar-divider my-0'> <br>" +
"  <li> <a href='"+LocaLink+"alljoblistview.html' class='black-text waves-effect' style='padding-left:50px;'><i style='width:30px;' class='text-left fas fa-fw fa-search'></i> "+FJ+"</a> </li>" +
"<li>  <a href='"+LocaLink+"Createacc.html' class='black-text waves-effect' style='padding-left:50px;'><i style='width:30px;' class='text-left fas fa-user'></i>  "+C+" </a>  </li>" +
"<li>   <a href='"+LocaLink+"index.html' class='black-text waves-effect' style='padding-left:50px;'><i style='width:30px;' class='text-left fas fa-sign-in-alt'></i> "+L+"  </li>" + 
"" +
"" +
"" +
"";
 
	 
 }
 
 
 
  function Create_LOGGED_IN_Menu(){
	 
 var CreateNot_LOGGED_IN_Menu = document.getElementById("CreateNot_LOGGED_IN_Menu");
 
  if(LanguageState == "BANGLA"){
	  
	  var H = "হোম";
	  var A = "এড পোস্ট করুন";
	  var FS = "সার্ভিস খুজুন";
	  var FJ = "কাজ খুজুন";
	  var Myb = "আমার বুকিং লিস্ট";
	  var MyJ = "আমার এড লিস্ট";
	  var MyA = "আমার এগ্রিমেন্ট লিস্ট";
	  
  }else{
	  
	  var H = "HOME";
	  var A = "POST AN AD";
	  var FS = "FIND SERVICES";
	  var FJ = "FIND JOBS";
	  var Myb = "MY BOOKINGS";
	  var MyJ = "My ADS";
	  var MyA = "MY AGREEMENTS";
	  
	  
  }

    CreateNot_LOGGED_IN_Menu.innerHTML = "" +
"<li><a href='../home2/index.html' class='black-text waves-effect' style='padding-left:50px;'><i style='width:30px;' class='text-left fas fa-fw fa-home'></i> "+H+" </a></li>" +
" <li> <a href='postajob.html' class='black-text waves-effect' style='padding-left:50px;'><i style='width:30px;' class='text-left fas fa-fw fa-edit'></i> "+A+" </a> </li>" +
"<li><a class='collapsible-header black-text waves-effect arrow-r' style='padding-left:50px;'><i style='width:30px;' class='text-left fas fa-fw fa-cogs'></i> "+ FS +
" <i class='fas fa-angle-down rotate-icon'></i></a>" +
" <div class='collapsible-body'>" +
"   <ul class='list-unstyled'>" +
" <li><a class='waves-effect' href='allserviceslist.html?keyword=500' >500৳  Services</a></li>" +
"<li> <a class='waves-effect' href='allserviceslist.html?keyword=Graphics & Design' >Graphics & Design</a> </li>" +
"<li> <a class='waves-effect' href='allserviceslist.html?keyword=Web Developer'>Web Developer</a> </li>" +
"<li> <a class='waves-effect' href='allserviceslist.html?keyword=Video & Animation'>Video & Animation</a> </li>" +
"<li> <a class='waves-effect' href='allserviceslist.html?keyword=Photography'>Photography</a>  </li>" +
"<li> <a class='waves-effect' href='allserviceslist.html?keyword=Digital Marketing'>Digital Marketing</a> </li>" +
"<li> <a class='waves-effect' href='allserviceslist.html?keyword=Writing & Translation'>Writing & Translation</a> </li>" +
"<li> <a class='waves-effect' href='allserviceslist.html?keyword=Computer and Mobile'>Computer and Mobile</a> </li>" +
"<li> <a class='waves-effect' href='allserviceslist.html?keyword=Printing and Digital Media'>Printing and Digital Media</a> </li>" +
"<li> <a class='waves-effect' href='allserviceslist.html?keyword=Other'>Other</a>  </li>" +
" </ul>  </div></li> " +
"  <li> <a href='alljoblistview.html' class='black-text waves-effect' style='padding-left:50px;'><i style='width:30px;' class='text-left fas fa-fw fa-search'></i> "+FJ+"</a> </li> <br> <hr class='sidebar-divider my-0'> <br>" +
"<li>  <a href='Myjoblistview.html' class='black-text waves-effect' style='padding-left:50px;'><i style='width:30px;' class='text-left fas fa-ad'></i>  "+MyJ+" </a>  </li>" +
"<li>  <a href='Mybookinglist.html' class='black-text waves-effect' style='padding-left:50px;'><i style='width:30px;' class='text-left fas fa-book'></i>  "+Myb+" </a>  </li>" +
"<li>   <a href='Myagreementlist.html' class='black-text waves-effect' style='padding-left:50px;'><i style='width:30px;' class='text-left fas fa-handshake'></i> "+MyA+"  </li>";
 
	 
 }
 
 
 
 
 function CreateFooter(){

	 var CreateFooter = document.getElementById("CreateFooter");
	 
 
	  
	  var H1 = "We are providing you with secure online agreement system to get your job done and keep your money safe";
	  var A = "Important Links";
	  var FS = "Policy and Terms";
	  var FJ = "Refund Policy";
	  var C = "Contact us";
	  var L = "About us"; 
	  
	  
      var H2 = "Get your task done with an agreement";
	   var H3 = "POST YOUR AD ";
	    var H4 = "Select Language "; 
	   
	 
	 CreateFooter.innerHTML = "<div class='container text-center text-md-left'>"+
	 "<div class='row'>"+
	 "<div class='col-md-7 mx-auto'>"+ 
	 "<p class='ml-4 mr-4'><br> <br>"+H1+ "</p>"+
	 "</div>"+
	 "<hr class='clearfix w-100 d-md-none'>"+
	 "<div class='col-md-5 mx-auto'>"+
	 " <h5 class='font-weight-bold text-uppercase mt-3 mb-4'>"+A+"</h5>"+
	 " <ul class='list-unstyled'>"+
	 "<li> <a href='../privacy.html?id=policy''>"+FS+"</a></li>"+
	 "<li> <a href='../terms.html?id=refund'>"+FJ+"</a> </li>"+
	 "<li> <a href='../contactus.html?id=contactus'>"+C+"</a> </li>"+
	 "<li> <a href='../aboutus.html?id=aboutus'>"+L+" </a> </li>"+
	 " </ul> </div> </div> </div> <hr>"+
	 " <ul class='list-unstyled list-inline text-center py-2'>"+
	 " <li class='list-inline-item'>"+
	 "<h5 class='mb-1'>"+H2+"</h5>"+
	 "</li>"+
	 " <li class='list-inline-item'>"+
	 " <a href='../LoginPage/postajob.html' class='btn btn-danger btn-rounded'> "+H3+" </a>"+
	 " </li>  </ul>"+
	 "  <hr> "+
	 " <ul class='list-unstyled list-inline text-center py-2'>"+
	 " <li class='list-inline-item'>"+
	 "<h6 class='mb-1'>"+H4+"</h6> </li>"+
	 "   <li class='list-inline-item'>"+
	 " <button id='languageSelect' class='btn btn-white btn-rounded btn-sm'>ENGLISH</button> </li>  </ul>"+
	 " <div class='footer-copyright text-center py-3'>© 2019 Copyright:"+
	 "<a href=''> Myproject.com</a>"+
	 " </div>";
	 
	 
	
	 
	  
var languageSelect = document.getElementById("languageSelect");
 
 
if(languageSelect){
	 
if(LanguageState != "BANGLA"){
	   
	 languageSelect.innerHTML = "বাংলা";
	  
 }else{
	  
	 languageSelect.innerHTML = "ENGLISH";
	 
	 
 }
 
 languageSelect.onclick = function(){
	  
	 if(languageSelect.innerHTML.toUpperCase().includes("ENGLISH")){
		  
		 localStorage.setItem("lang", "ENGLISH"); 
		 
	 }else{ 
		  localStorage.setItem("lang", "BANGLA"); 
	 }
	  
	   location.reload();
	 
 }
 	 
	 
 }
 
 
 
	 
	 
	 
	 
 }
 


 


function PaginationCreator(LinkArr,CurrP){
	
	var PageDiv = document.getElementById("paginationDiv");
	var MaxPage = 5;
	
	if(!PageDiv){
		return;
	}
	
	 
		
	    var Nex = "Next";
		var prev = "Previous";
	 
	
	PageDiv.className = "pt-4 pb-4";
	PageDiv.innerHTML = "<nav aria-label='Page navigation example'>"+
	"<ul id='PaginationCon' class='pagination pg-blue justify-content-center'>"+
	"  <li  class='page-item'>"+
	"<a id='PG_PREVIOUS' class='page-link' tabindex='-1'>"+prev+"</a>"+
	"</li>"+
	" <li id='PG_ONE' class='page-item'><a class='page-link'>1</a></li>"+
	"<li id='PG_TWO' class='page-item'><a class='page-link'>2</a></li>"+
	" <li id='PG_THREE' class='page-item'><a class='page-link'>3</a></li>"+
    " <li id='PG_FOUR' class='page-item'><a class='page-link'>4</a></li>"+
    " <li id='PG_FIVE' class='page-item'><a class='page-link'>5</a></li>"+	
	"    <li class='page-item'>"+
	" <a id='PG_NEXT' class='page-link'>"+Nex+"</a>"+
	"</li>"+
	" </ul>"+
	"</nav>";
	 
	 
		 
		  document.getElementById("PaginationCon").innerHTML = "<li  class='page-item disabled'>"+
	"<a id='PG_PREVIOUS' class='page-link disabled' tabindex='-1'>"+prev+"</a>"+
	"</li>";
	 
	
	     if(LinkArr[CurrP-2]){
			  
			 document.getElementById("PaginationCon").innerHTML  = "<li  class='page-item'>"+
	         "<a class='page-link' href='"+LinkArr[CurrP-2].Thislink+"' tabindex='-1'>"+prev+"</a>"+
	         "</li>"; 
		  
		 }else{
			 
			  document.getElementById("PaginationCon").innerHTML  = "<li  class='page-item disabled'>"+
	         "<a class='page-link' tabindex='-1'>"+prev+"</a>"+
	         "</li>"; 
			 
			 
		 }
	
		 
		 var PagingArra = doPaging(CurrP,MaxPage,LinkArr.length);
		 
		 
		 
		  
		 for(var i=0;i<PagingArra.length;i++){
					 
		       for(var c=0;c<LinkArr.length;c++){
				   
				    
			       if(LinkArr[c].id == PagingArra[i]){
					    
				   if(LinkArr[c].id == CurrP){
					   
					    document.getElementById("PaginationCon").innerHTML = document.getElementById("PaginationCon").innerHTML + "<li class='page-item active'><a href='"+LinkArr[c].Thislink+"' class='page-link'>"+LinkArr[c].id+"</a></li>";
					   
					   continue;
				   }	   
				
				  document.getElementById("PaginationCon").innerHTML = document.getElementById("PaginationCon").innerHTML + "<li class='page-item'><a href='"+LinkArr[c].Thislink+"' class='page-link'>"+LinkArr[c].id+"</a></li>";
				
			       } 
			 
		      }
		 
		  }
		  
		   
		 
		  if(LinkArr[CurrP]){
			  
			 document.getElementById("PaginationCon").innerHTML  = document.getElementById("PaginationCon").innerHTML + "<li  class='page-item'>"+
	         "<a class='page-link' href='"+LinkArr[CurrP].Thislink+"' tabindex='-1'>"+Nex+"</a>"+
	         "</li>"; 
		  
		 }else{
			 
			  document.getElementById("PaginationCon").innerHTML  = document.getElementById("PaginationCon").innerHTML + "<li  class='page-item disabled'>"+
	         "<a class='page-link' tabindex='-1'>"+Nex+"</a>"+
	         "</li>"; 
			 
			 
		 }
	 
	
	
}













function getAllUrlParams(url) {

  // get query string from url (optional) or window
  var queryString = url ? url.split('?')[1] : window.location.search.slice(1);

  // we'll store the parameters here
  var obj = {};

  // if query string exists
  if (queryString) {

    // stuff after # is not part of query string, so get rid of it
    queryString = queryString.split('#')[0];

    // split our query string into its component parts
    var arr = queryString.split('&');

    for (var i = 0; i < arr.length; i++) {
      // separate the keys and the values
      var a = arr[i].split('=');

      // set parameter name and value (use 'true' if empty)
      var paramName = a[0];
      var paramValue = typeof (a[1]) === 'undefined' ? true : a[1];

      // (optional) keep case consistent
      paramName = paramName.toLowerCase();
      if (typeof paramValue === 'string') paramValue = paramValue.toLowerCase();

      // if the paramName ends with square brackets, e.g. colors[] or colors[2]
      if (paramName.match(/\[(\d+)?\]$/)) {

        // create key if it doesn't exist
        var key = paramName.replace(/\[(\d+)?\]/, '');
        if (!obj[key]) obj[key] = [];

        // if it's an indexed array e.g. colors[2]
        if (paramName.match(/\[\d+\]$/)) {
          // get the index value and add the entry at the appropriate position
          var index = /\[(\d+)\]/.exec(paramName)[1];
          obj[key][index] = paramValue;
        } else {
          // otherwise add the value to the end of the array
          obj[key].push(paramValue);
        }
      } else {
        // we're dealing with a string
        if (!obj[paramName]) {
          // if it doesn't exist, create property
          obj[paramName] = paramValue;
        } else if (obj[paramName] && typeof obj[paramName] === 'string'){
          // if property does exist and it's a string, convert it to an array
          obj[paramName] = [obj[paramName]];
          obj[paramName].push(paramValue);
        } else {
          // otherwise add the property
          obj[paramName].push(paramValue);
        }
      }
    }
  }

  return obj;
}


function doPaging(currentPageInput,MaxN,TotalP) {

    let currentPage = currentPageInput, // input
        range       = MaxN,  // amount of links displayed 
        totalPages  = TotalP, // determined by amount of items, hardcoded for readability 
        start       = 1;  // default

    let paging = [];      // output variable

    // Don't use negative values, force start at 1
    if (currentPage < (range / 2) + 1 ) {
        start = 1;

    // Don't go beyond the last page 
    } else if (currentPage >= (totalPages - (range / 2) )) {
        start = Math.floor(totalPages - range + 1);

    } else {
        start = (currentPage - Math.floor(range / 2));
    }

    for (let i = start; i <= ((start + range) - 1); i++) {
      
            paging.push(i); 
			
    }
    return paging;
}
 


