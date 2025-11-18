var TempJobData = null;
var TempHiremeData = null;

var HirekoroSCharge = 5;
var WithdrawalFee = 50;

var MIN_DAYS = 5;
var MAX_DAYS = 300;

var SuccessPayLink = "https://"+location.hostname+"/";
var GoogleMapToken = "AIzaSyBeislc6Zx_wz0wMg8aramUVQ4xuKOUBxo";          //console.log(SuccessPayLink);
var MaxBudgetAd = 100000;
var MinBudgetAd = 1;

var UploadedFileLimit = 5;



var GetReciver = null;
var MyAdOBJECTS = [];
var SearchAdOBJECTS = [];
var MyAggOBJECTS = [];
var NotificationOBJECTS = [];

var AllMessegeCache = [];

var jobCount = 0;
var messageCount = 0;
var notificationCount = 0;

var JobSearchNotification;
var MessagesNotification;
var NotificationCount;
var MessageBoard;
var SearchByTitle; 
var WritingTrigger; 
 

var reciverID_FirstRun = false;
var All_FirstRun = false;
var Writing = false;



var TempoJOBTitle = "";
var TempoJOBDescription = "";
var TempoOFFERDescription = "";


var CurrentState = "";  	
var Topbar = document.getElementById("Topbar");
var Bottombar = document.getElementById("Bottombar");
var bgImage = document.getElementById("bgImage");
var Container = document.getElementById("Container");
var footer = document.getElementById("footer");
var LeftBar = document.getElementById("LeftBar");
var MenuICON = document.getElementById("MenuICON");
var MenuButton = document.getElementById("MenuButton");
var MenuContents = document.getElementById("MenuContents");

var TransitionTime = 350;
var DisplayName = "";
var Email = "";
var Phone = "";
var PhotoURL = "";
var UserID = "";
var CurrentLocation = "";
var MessageToken = "";
var PreMainData;
var UserData; 
var allstatesOFFLINE = ["Home","Privacypolicy","TermsAndCon","Whyhirekoro","LoginMenuButton"];	


 
var JoinButton = document.createElement("DIV");
JoinButton.id = "JoinButton";

var SearchNotiBanner = document.getElementById("SearchNotiBanner"); 
SearchNotiBanner.onclick = function(){
	this.className = "AbPosition BOTTOM SearchNotiDefault SearchNotiOFF BGcolor";
	
	 if(this.name == "gotojobs"){
		 MainMenuSwitcher("SearchJobsButton",null,null);
	 }else if("gotonoti"){
		 MainMenuSwitcher("NotificationButton",null,null);
	 }
	
	 
	 
	
}
 


function OnlineMode(){

  
    MenuICON.style.color = "white";
    Topbar.style.marginTop = "0px";
    Container.style.padding = "50px 3px 160px 3px";
	Container.style.maxWidth = "900px";
	MenuContents.innerHTML = "";
	Container.onscroll = function (){}

}

OfflineMode();
function OfflineMode(){ 
   MenuICON.style.color = "white";
    Container.style.padding = "0px";
	MenuContents.innerHTML = "<div id='Home' onclick='OfflineStateChange(this)' class='MenuNavigation'><div id='NaviIcon' class='fa fa-home'></div><p class='NaviText' >Home</p></div>"+
	"<div id='Whyhirekoro' onclick='OfflineStateChange(this)' class='MenuNavigation'><div id='NaviIcon' class='fa fa-caret-right'></div><p class='NaviText' >Why Hirekoro?</p></div>"+	
	"<div id='Privacypolicy' onclick='OfflineStateChange(this)' class='MenuNavigation'><div id='NaviIcon' class='fa fa-caret-right'></div><p class='NaviText' >Privacy policy</p></div>"+
	"<div id='TermsAndCon' onclick='OfflineStateChange(this)' class='MenuNavigation'><div id='NaviIcon' class='fa fa-caret-right'></div><p class='NaviText' >Terms and Condition</p></div>"+
	"<div id='LoginMenuButton' onclick='OfflineStateChange(this)' class='MenuNavigation'><div id='NaviIcon' class='fa fa-sign-in'></div><p class='NaviText' >Login</p></div>";	
	Bottombar.innerHTML = "";
	Bottombar.innerHTML = "<p>Hirekoro saves you from fraud  <i  class = 'fa fa-thumbs-up'></i></p>";	
    Container.onscroll = function (){
    if(this.scrollTop + window.innerHeight >= this.scrollHeight){		
       Bottombar.style.marginBottom = "0px";
   }
   else{
      Bottombar.style.marginBottom = "-100%";
   }
   
   }
   
   }


function OpenCloseLeftBar(){

if(MenuICON.className.includes("fa-arrow-left")){
window.history.back();
return;
}

 if(LeftBar.style.marginLeft == "0px"){ 
LeftBar.style.marginLeft = "-250px"; 
LeftBar.style.boxShadow = "0px 0px 0px gray";
MenuICON.className = "fa fa-bars";
MenuButton.style.marginRight = "-45px";
MenuICON.style.color = "black";
if(UserData){
MenuICON.style.color = "white";
}

}
else{
LeftBar.style.marginLeft = "0px"; 
LeftBar.style.boxShadow = "2px 2px 2px gray"; 
MenuICON.className = "fa fa-arrow-circle-left";
MenuButton.style.marginRight = "0px";
MenuICON.style.color = "white";
	}	
	
	
}


	function GetSMALLimg(str){	
	
	
	 
	if(str.includes("/")){
		str = str.replace("/", "%2F"); 
	}
	
	if(str.includes(" ")){
		str = str.replace(" ", "%20"); 
	}

	
	return "https://firebasestorage.googleapis.com/v0/b/hirekoro-beta-asisx/o/"+str+"?alt=media";
    }
 
function GetBIGimg(str){	
	 
	if(str.includes("/")){
		str = str.replace("/", "%2F");
	}
	
	if(str.includes(" ")){
		str = str.replace(" ", "%20"); 
	}
	
	
	return "https://firebasestorage.googleapis.com/v0/b/hirekoro-beta-asisx/o/"+str+"?alt=media";
  }
  


 var LoginTEXT =  "<h3>Login</h3>"+
 "<p id='successM' style='margin:20px 0px 20px 0px;'></p> "+
 "<input id='Phonenum' class='LoginInput' style='margin:10px 0px 10px 0px;' placeholder='017xxxxxxxx'>"+
 "<input id='passwordm' class='LoginInput' type='password' style='margin:10px 0px 10px 0px;' placeholder='Password'>"+ 
 "<button id='LoginButtonSub' onclick=performSignin(this) class='ButtonMax BGcolorGreen' style='margin:20px 0px 20px 0px;'>LOGIN</button>"+ 
 "<p onclick=ForgotPass() style='text-align:right;'>Forgot password</p>"+ 
 "<p style='margin:40px 0px 0px 0px;' onclick=CreateAccount() >Create a new account</p>"; 

var HomeinnerHTML = "<div class='bgImage'><img style='width:250px;margin-top:50px;' src='images/BannerLogo/bannerlogo2.png'><h1 class='frontH1tag' >TRUST IS WHAT YOU NEED</h1></div>";

var TermsCon = "";
var Privacy  = '';
var FAQ = ''; 
var LoginHTML= "<div id ='LoginHTMLmainDiv' class='BGcolor' style='box-shadow:2px 2px 2px gray;border-radius:5%;color:white;padding:5% 5% 10% 5%;transition:0.15s;text-align:center;'>"+LoginTEXT+"</div>";
 
 var CreateACCText =  "<h3>Create an account</h3>"+
 "<p id='successM' style='margin:20px 0px 20px 0px;'></p> "+
 "<input id='newname' class='LoginInput' placeholder='Name' style='margin:10px 0px 10px 0px;'>"+
 "<input id='newpass' class='LoginInput' type='password' placeholder='Password' style='margin:10px 0px 10px 0px;'>"+ 
 "<input id='againpass' class='LoginInput' type='password' placeholder='Repeat Password' style='margin:10px 0px 10px 0px;'>"+ 
 "<input id='Phonenum' class='LoginInput' placeholder='Phone' style='margin:10px 0px 10px 0px;'>"+ 
  "<div id='recaptcha-container' style='height:80px;margin-top:20px;'></div>"+
 "<p style='margin:40px 0px 0px 0px;' onclick=ChangeToLogin() >Go back</p>"; 

 var ForgotPassText =  "<h3>Forgot Password</h3>"+
 "<p id='successM' style='margin:20px 0px 20px 0px;'></p> "+
 "<input id='Phonenum' type='number' class='LoginInput' style='margin:10px 0px 10px 0px;' placeholder='017xxxxxxxx'>"+
 "<input id='newpass' class='LoginInput' type='password' placeholder='Password' style='margin:10px 0px 10px 0px;'>"+ 
 "<input id='againpass' class='LoginInput' type='password' placeholder='Repeat Password' style='margin:10px 0px 10px 0px;'>"+ 
 "<div id='recaptcha-container' style='height:80px;margin-top:20px;'></div>"+ 
 "<p style='margin:40px 0px 0px 0px;' onclick=ChangeToLogin() >Go back</p>";  
 
  var VerifyPhoneText =  "<h3>PhoneCode</h3>"+
 "<p id='successM' style='margin:20px 0px 20px 0px;'></p>"+
 "<input id='newname'  type='hidden'>"+
 "<input id='newpass'  type='hidden'>"+ 
 "<input id='Phonenum' type='hidden'>"+ 
 "<input id='vericode' class='LoginInput' style='margin:40px 0px 10px 0px;' placeholder='12345'>"+ 
 "<button id='verifydone' class='ButtonMax BGcolorGreen' style='margin:20px 0px 20px 0px;'>DONE</button>"+    
 "<p id='resendcode' style='margin:40px 0px 0px 0px;'>Try again</p>";  


var footer = document.createElement("DIV"); 
    footer.innerHTML = "<div class='footarbox'><div id='Columns' class='Columns'><div class='fa fa-edit OfflineIcons BGcolor Centering'></div><h3 style='text-align:center'>POST AN AD</h3></div>"+
	"<div id='Columns' class='Columns'><i class='fa fa-handshake-o OfflineIcons BGcolor Centering'></i><h3 style='text-align:center'>MAKE AGREEMENT</h3></div>"+
	"<div id='Columns' class='Columns'><i class='fa fa-star OfflineIcons BGcolor Centering'></i><h3 style='text-align:center;padding-bottom:60px;'>PROVIDE FEEDBACK</h3></div></div>"; 
  
  
  
 function DisplayTopWorkersX(id){
	  
	   var Con = document.getElementById(id);
	  
	   var Request = new FormData();
	   Request.append('UID_post',UserID);
	   Request.append('Key_wordpost',""); 
       Request.append('What_to_do_Post','SearchPeopleByKey');
	   var xhr = new XMLHttpRequest();
	   xhr.open('POST', pslink+'server.php', true);
	   xhr.send(Request);
	   xhr.onreadystatechange = function() {
       LoaderOFF();
						
        if (this.readyState == 4 && this.status == 200) {
						
		 //console.log(this.responseText);
					
		 if(!this.responseText){  
					     
		    alert("ERROR");
						
	     }
	     else{
					
		  var data = JSON.parse(this.responseText);
	      console.log(data);
		  for(var count=0;count<data.length;count++){							   
				 var dd = HiremeColum(data[count],Con);
				 dd.style.width = "auto";
				 dd.style.height = "auto";
				 
								
		        }
						   
			   }
					  
			 }
        };  
	  
	  
 }
  
  
  
  
  
function OfflineStateChange(element,FromHistory){
 

   CurrentState = element.id;
 
  if(history.state && history.state.thisState == CurrentState){ 
   }else if(!history.state){
	   
      var aaaa = {thisState:CurrentState,id:null,scrollpos:0}
      history.replaceState(aaaa,null,null);    
	   
   }else{
	     
     var aaaa = {thisState:CurrentState,id:element.id,scrollpos:0}
     history.pushState(aaaa,null,null);       
   }
  
 


  if(LeftBar.style.marginLeft == "0px"){
    OpenCloseLeftBar();
  }

  

var ThisArray = [ {id:"Home",innerHTML:HomeinnerHTML},      
	  {id:"Privacypolicy", innerHTML:Privacy},
	  {id:"TermsAndCon",innerHTML:TermsCon},
	  {id:"Whyhirekoro",innerHTML:FAQ}, 
	  {id:"LoginMenuButton",innerHTML:LoginHTML}]; 
	  
 
		 
		   for(var count = 0 ;count<ThisArray.length;count++){
  
         if(ThisArray[count].id == CurrentState){          
		  
			  Container.innerHTML = ThisArray[count].innerHTML;
			 
			  var GetEl = document.getElementById(ThisArray[count].id);
	          if(GetEl){GetEl.style.fontWeight = "900";}	
	          if(CurrentState == "Home"){ 
			  Container.style.padding = "0px"; Container.appendChild(footer);
			  Container.style.maxWidth = "100%";  var targetDiv = Container.getElementsByClassName("bgImage")[0];
			  targetDiv.appendChild(JoinButton);
			  //DisplayTopWorkersX("homeTopWorker");
			  }			  
			  else{Container.style.padding = "50px 10px 200px 10px"; Container.style.maxWidth = "900px";}
	   }else{
	   
	         var GetEl = document.getElementById(ThisArray[count].id);
	         if(GetEl){GetEl.style.fontWeight = "lighter"; }
	   
	   }
 

  }
  
  
  
   
  $(Container).stop().animate({scrollTop:0}, 500); 
   
  if(navigator.onLine == false){
     
	
		                         LoaderOFF();
	                             JoinButton.innerHTML = "OFFLINE";
								 JoinButton.className = "JoinButton BGcolorRed";
								 JoinButton.onclick = function(){}

  }
  
  
}

 
 

function CreateAccount(){

    var LoginHTMLmainDiv = document.getElementById("LoginHTMLmainDiv");
	LoginHTMLmainDiv.style.paddingLeft = "110%";
 
    setTimeout(function(){ 
 
    LoginHTMLmainDiv.innerHTML = CreateACCText;
    LoginHTMLmainDiv.style.paddingLeft = "5%";
	 
 window.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container', {
  'size': 'normal',
  'callback': function(response) {  VerifyPhoneCodeNEW(window.recaptchaVerifier)
    // reCAPTCHA solved, allow signInWithPhoneNumber.
    // ...
  },
  'expired-callback': function() {
    // Response expired. Ask user to solve reCAPTCHA again.
    // ...
  }
});
	window.recaptchaVerifier.render(); 
	 
	
	}, TransitionTime);

}


function VerifyPhoneCodeNEW(appVerifier){

    LoaderOFF();
    
    var Phonenum = document.getElementById("Phonenum");
	var newpass = document.getElementById("newpass");
	var againpass = document.getElementById("againpass");
	var successM = document.getElementById("successM");
	    	successM.style.color = "white";   
	var CodeConfirm = null; 
	
	if(Phonenum.value.length != 11){	 
	  successM.innerHTML = "Invalid phone number";	
	  successM.style.color = "red";	   ResetRecaptcha(appVerifier);
	  return;
	}else if(newpass.value <= 6){	
	  successM.innerHTML = "password must be at least 6 characters";
	  successM.style.color = "red";     ResetRecaptcha(appVerifier);
	  return;
	}else if(newpass.value != againpass.value){	
	  successM.innerHTML = "passwords dont match";
	  successM.style.color = "red";      ResetRecaptcha(appVerifier);
	  return;
	}else if(newname.value.length < 6){
      successM.innerHTML = "Not a valid name write your full name";
	  successM.style.color = "red";       ResetRecaptcha(appVerifier);
	  return;
	} 
	 
	LoaderON();
	
	
	 
	newname = newname.value;
	Phonenum = Phonenum.value;
	newpass = newpass.value;
	
	var Request = new FormData();
	Request.append('Phone_post',Phonenum);
    Request.append('What_to_do_Post','CheckUserByPhone');  
	var xhr = new XMLHttpRequest();
	xhr.open('POST', pslink+'server.php', true);
	xhr.send(Request);
	xhr.onreadystatechange = function() {   LoaderOFF();
    if (this.readyState == 4 && this.status == 200) {
              //console.log(this.responseText);               
    if(this.responseText.includes("phone alread exists")){
	  successM.innerHTML = this.responseText;
	  successM.style.color = "red";    ResetRecaptcha(appVerifier);
	    return;                                                            
     }else{
							     
		 
    var LoginHTMLmainDiv = document.getElementById("LoginHTMLmainDiv");
	LoginHTMLmainDiv.style.paddingLeft = "110%";		
    sendverifycode();   
	 
    setTimeout(function(){ 
 
    LoginHTMLmainDiv.innerHTML =  VerifyPhoneText; 
    LoginHTMLmainDiv.style.paddingLeft = "5%";
	
	var vericode = document.getElementById("vericode");
	var verifydone = document.getElementById("verifydone");
	var resendcode = document.getElementById("resendcode");
    successM = document.getElementById("successM"); 
 
    vericode.focus();
    document.getElementById("Phonenum").value = Phonenum;
	document.getElementById("newpass").value = newpass; 
    document.getElementById("newname").value = newname;  	
	
	verifydone.onclick = function(){   LoaderON();
	
       		  CodeConfirm.confirm(vericode.value).then(function (result) {
   
                         successM.innerHTML = "Creating your new account..."; 
 
              }).catch(function (error) {
					 
					     successM.innerHTML = "Something went wrong";   LoaderOFF();
						 successM.style.color = "red";     ResetRecaptcha(appVerifier);
              });					  	     
	    
	}
	
	    resendcode.onclick = function(){
	      CreateAccount();
	    }
	 
	}, TransitionTime);
	
	
	                        
              }
         		  
         }
     };	

    
	function sendverifycode(){
	
	//console.log("Send");  
	  
	var phoneNumber = "+88"+Phonenum; //console.log(phoneNumber); //console.log(appVerifier);
	firebase.auth().signInWithPhoneNumber(phoneNumber, appVerifier)
    .then(function (confirmationResult) {
      //console.log(confirmationResult);
      CodeConfirm = confirmationResult;
	  
    }).catch(function (error) {
      //console.log(error);    ResetRecaptcha(appVerifier);
    });
	
	
	
	}
	
	
	


} 

 

function ResetRecaptcha(appVerifier){
	
	appVerifier.render().then(function(widgetId) {
      grecaptcha.reset(widgetId);
    });
	
	
}




function ChangeToLogin(){
  $("#LoginMenuButton").click();
}

function ForgotPass(){

    var LoginHTMLmainDiv = document.getElementById("LoginHTMLmainDiv");
	LoginHTMLmainDiv.style.paddingLeft = "110%";

setTimeout(function(){ 

    LoginHTMLmainDiv.innerHTML =  ForgotPassText;
    LoginHTMLmainDiv.style.paddingLeft = "5%";
	
 window.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container', {
  'size': 'normal',
  'callback': function(response) {  VerifyPhoneCodeForgot(window.recaptchaVerifier)
    // reCAPTCHA solved, allow signInWithPhoneNumber.
    // ...
  },
  'expired-callback': function() {
    // Response expired. Ask user to solve reCAPTCHA again.
    // ...
  }
});	 
	window.recaptchaVerifier.render(); 
	
	 
	}, TransitionTime);
 

}


function performSignin(elem){

  
    var Phonenum = document.getElementById("Phonenum");
	var passwordm = document.getElementById("passwordm");
    var successM = document.getElementById("successM");
		successM.style.color = "white";   
	
	if(Phonenum.value.length != 11){
      successM.innerHTML = "Invalid phone number";
	  successM.style.color = "red";
	  return;
	}else if(passwordm.value <= 6){	
	  successM.innerHTML = "password must be at least 6 characters";	
	  successM.style.color = "red"; 
	  return;
	}
	
	 LoaderON();
	 
	    var email = Phonenum.value + "@hirekoro.com";
		var pass = passwordm.value;

			
        firebase.auth().signInWithEmailAndPassword(email, pass).catch(function(error) {
		
		LoaderOFF();
   
         var errorCode = error.code;
         var errorMessage = error.message; 
         successM.innerHTML = errorMessage;
            if(successM.innerHTML != ""){
			 successM.style.color = "red"; 
			
			}
   
        });              


}


function VerifyPhoneCodeForgot(appVerifier){

    LoaderOFF();

    var Phonenum = document.getElementById("Phonenum");
	var newpass = document.getElementById("newpass");
	var againpass = document.getElementById("againpass");
	var successM = document.getElementById("successM");
		successM.style.color = "white";   
	var CodeConfirm = null; 
	
	if(Phonenum.value.length != 11){	
	  successM.innerHTML = "Invalid phone number";	
	  successM.style.color = "red";    ResetRecaptcha(appVerifier);
	  return;
	}else if(newpass.value <= 6){	
	  successM.innerHTML = "password must be at least 6 characters";	
	  successM.style.color = "red";     ResetRecaptcha(appVerifier);
	  return;
	}else if(newpass.value != againpass.value){
      successM.innerHTML = "passwords dont match";	
	  successM.style.color = "red";      ResetRecaptcha(appVerifier);
	  return;
	}  

	LoaderON();
	  
	Phonenum = Phonenum.value;
	newpass = newpass.value;
	
	var Request = new FormData();
	Request.append('Phone_post',Phonenum);
    Request.append('What_to_do_Post','CheckUserByPhone');  
	var xhr = new XMLHttpRequest();
	xhr.open('POST', pslink+'server.php', true);
	xhr.send(Request);
	xhr.onreadystatechange = function() {   LoaderOFF();
    if (this.readyState == 4 && this.status == 200) {  
              //console.log(this.responseText);               
    if(this.responseText.includes("phone alread exists")){	
	
	var LoginHTMLmainDiv = document.getElementById("LoginHTMLmainDiv");
	LoginHTMLmainDiv.style.paddingLeft = "110%";		
    sendverifycode();   
	 
    setTimeout(function(){ 
 
    LoginHTMLmainDiv.innerHTML =  VerifyPhoneText; 
    LoginHTMLmainDiv.style.paddingLeft = "5%";
	
	var vericode = document.getElementById("vericode");
	var verifydone = document.getElementById("verifydone");
	var resendcode = document.getElementById("resendcode");
    successM = document.getElementById("successM"); 
 
    document.getElementById("Phonenum").value = Phonenum;
	document.getElementById("newpass").value = newpass;  
    vericode.focus();	
	
	verifydone.onclick = function(){    LoaderON();
	
       		  CodeConfirm.confirm(vericode.value).then(function (result) {
   
                         successM.innerHTML = "Changing your Password..."; 
 
              }).catch(function (error) {   LoaderOFF();
					 
					     successM.innerHTML = "Something went wrong";
						 successM.style.color = "red";
              });					  	     
	    
	}
	
	    resendcode.onclick = function(){
	       ForgotPass();
	    }
	 
	}, TransitionTime);
	
	
	 
	                                                            
     }else{
							     
	  successM.innerHTML = "Account doesn't exist";
	  successM.style.color = "red";    ResetRecaptcha(appVerifier);
	  return;  
	  
	  
     }
         		  
         }
     };	

    
	function sendverifycode(){
	 
	var phoneNumber = "+88"+Phonenum; //console.log(phoneNumber); //console.log(appVerifier);
	firebase.auth().signInWithPhoneNumber(phoneNumber, appVerifier)
    .then(function (confirmationResult) {
      //console.log(confirmationResult);
      CodeConfirm = confirmationResult;
	
    }).catch(function (error) {
      //console.log(error);      ResetRecaptcha(appVerifier);
    });
	
	
	
	}


}





 firebase.auth().onAuthStateChanged(function(user) {
  if (user){
  
 
  
       LoaderON();
       //console.log(user);
	   
	        var GetLogButton = document.getElementById("LoginMenuButton");
	        GetLogButton.innerHTML = "<div id = 'NaviIcon' class='fa fa-sign-out'></div> <p class = 'NaviText' >Sign out</p>";
	        GetLogButton.onclick = function(){ firebase.auth().signOut(); location.reload();}
	   
	   
            if(!user.displayName && document.getElementById("successM") && document.getElementById("successM").innerHTML.includes("Creating your new")){
			
			      var NewUserIDCREATE = uniqid();
				  UserID = NewUserIDCREATE;
			       
			      user.updateEmail(document.getElementById("Phonenum").value+"@hirekoro.com").then(function() {
                  user.updatePassword(document.getElementById("newpass").value).then(function() {
     
	              user.updateProfile({
                  displayName: NewUserIDCREATE	  
                  }).then(function() {  
                      CreateNewAccount(NewUserIDCREATE,document.getElementById("newname").value,document.getElementById("Phonenum").value); 
				  });
	
	
                       });                  
  
                  });
			  
				 
                return;
			
			}else if(document.getElementById("successM") && document.getElementById("successM").innerHTML.includes("Changing your Password...")){
			
			  user.updatePassword(document.getElementById("newpass").value).then(function() {
                     document.getElementById("successM").innerHTML = "DONE!";
					 setTimeout(function(){ location.replace("index.html"); }, 1000);		
	          });  
			
			
			
			}else if(!user.displayName){
			
			LoaderOFF();
			Container.style.padding = "50px 10px 200px 10px";
			       Container.innerHTML = LoginHTML;
		document.getElementById("LoginHTMLmainDiv").innerHTML = "<h3>Update your name</h3>"+
		"<p id='successM' style='margin:20px 0px 20px 0px;'></p> "+
		"<input id='newname' class='LoginInput' placeholder='Name' style='margin:10px 0px 10px 0px;'>"+  
		"<button id='UpdateButt' class='ButtonMax BGcolorGreen' style='margin:20px 0px 20px 0px;'>SAVE</button>";
  
	    document.getElementById("UpdateButt").onclick = function(){
	
    var newname = document.getElementById("newname");	
	var successM = document.getElementById("successM"); 
	
	successM.style.color = "white";
	
    if(newname.value <= 6){	
	  successM.innerHTML = "Name must be at least 6 characters";
	  successM.style.color = "red"; 
	  return;
	}  
	      
	
	             var NewUserIDCREATE = uniqid();
	              user.updateProfile({
                  displayName: NewUserIDCREATE	  
                  }).then(function() {  
				       document.getElementById("UpdateButt").style.display = "none";
                      CreateNewAccount(NewUserIDCREATE,newname.value,user.email.split("@")[0]); 
				  });
	 
		
		}
	
     
			
			}else{
			
			        
                   UserID = user.displayName; 
			     
		            var GetUser = new FormData();
					GetUser.append('UID_post', UserID);
					GetUser.append('What_to_do_Post', 'UserGetOBJECT');
					var xhr = new XMLHttpRequest();					
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(GetUser);
					  xhr.onreadystatechange = function() {    LoaderOFF(); 
                    if (this.readyState == 4 && this.status == 200) {
					//console.log(this.responseText);
					
					
					if(this.responseText.includes("YOUR ACCOUNT HAS BEEN BLOCKED")){
					
					     document.body.innerHTML = "<img class='Centering' style='width:250px;margin-top:15%;' src='images/bannedphoto.jpg'>";
						return; 
					
					}
					
					
					    if(this.responseText){
						  var data = JSON.parse(this.responseText);  
						   if(data.LoggedUser.uid){				 
				                  PreMainData = data;
								  UserData = data.LoggedUser;  
								  SetPrimageInMenu(UserData.proimg); 
								  DisplayName = UserData.name;
                                  Email = UserData.email;
                                  PhotoURL = UserData.proimg; 
								
								
								
							     AllowLogin();
								 document.body.style.marginTop = "0px";
						
								 
					            
			                }
						
						    } 
					   
					  
                           }
                       };
			
			
			
			}
  
   
  
   }else {  
   
                                 OfflineStateChange(document.getElementById("Home"));
   
                                 JoinButton.innerHTML = "JOIN";
								 JoinButton.className = "JoinButton BGcolor";
								 JoinButton.onclick = function(){								      
									 OfflineStateChange(document.getElementById("LoginMenuButton"));
								 }
    
	 
	
	
   }
  
 
   
   
   
   
       
  
  
});

 
   
var Loader = document.getElementById("Loader");
Loader.style.opacity = "0";
 
function LoaderON(){

  
  Loader.style.display = "block";
  $(Loader).delay(10).animate({"opacity": "1"}, 700);
  Container.style.pointerEvents="none";
  document.body.style.pointerEvents = "none";

}
 
function LoaderOFF(){


 
  $(Loader).delay(10).animate({"opacity": "0"}, 150, function() {
   Loader.style.display = "none";
   Container.style.pointerEvents="auto";
   document.body.style.pointerEvents = "auto";
  }); 

}


function SetPrimageInMenu(Link){

  var url = GetSMALLimg(Link);
  
  var PageTitleBox = document.getElementById("PageTitleBox");
  PageTitleBox.innerHTML = "<div id='MenuProImage' style='width:80px;height:80px;border-radius:50%;z-index:3;overflow:hidden;position:absolute;margin:25px;box-shadow: 3px 2px 2px gray;'>" +
  "<img style='width:80px;height:80px;' src ="+url+"></div>";  
 
	 
}





function AllowLogin(){

   if(UserID){
      	 CreatingAllTheNavigation();
   
     }
 
}

JoinButton.onclick = function(){

     AllowLogin()
}


var TermsEl = document.createElement("DIV");
$(TermsEl).load( "Terms.html #TContainer", function() {
    TermsCon = TermsEl.innerHTML; 
});
var PolicyEl = document.createElement("DIV");
$(PolicyEl).load( "policy.html #TContainer", function() {
    Privacy = PolicyEl.innerHTML; 
});
var FAQEl = document.createElement("DIV");
$(FAQEl).load( "FAQ.html #TContainer", function() {
    FAQ = FAQEl.innerHTML; 
});









var ButtonsArray = [ 
	  {id:"NotificationButton",innerHTML:"<div id='notificationCount' class='notiNumberClass'>"+notificationCount+"</div>",thisclass: "fa fa-bell app-bar-buttons RIGHT TOP"},      
	  {id:"CreateForm", innerHTML:"<div id = 'NaviIcon2' class='fa fa-edit'></div> <p class = 'NaviText2' >Post a Job</p>",thisclass:"MenuNavigation"},
	  {id:"MyAdsButton",innerHTML:"<div id = 'NaviIcon2' class='fa fa-newspaper-o'></div> <p class = 'NaviText2' >My Ads</p>",thisclass:"MenuNavigation"},
	  {id:"SearchToHire",innerHTML:"<div id = 'NaviIcon2' class='fa fa-group'></div> <p class = 'NaviText2' >Hire someone</p>",thisclass:"MenuNavigation"},
	  {id:"SearchJobsButton",innerHTML:"<div id = 'NaviIcon2' class='fa fa-search'></div> <p class = 'NaviText2' >Search Jobs</p> <div id = 'jobCount' class='notiNumberClass'>"+jobCount+"</div>",thisclass:"MenuNavigation"},
	  {id:"AggreementButton",innerHTML:"<div id = 'NaviIcon2' class='fa fa-handshake-o'></div> <p class = 'NaviText2' >Agreements</p> ",thisclass:"MenuNavigation"},
	  {id:"MyProfileButton", innerHTML:"<div id = 'NaviIcon2' class='fa fa-user'></div> <p class = 'NaviText2' >My Profile</p>",thisclass:"MenuNavigation"},
	  {id:"Earnings", innerHTML:"<div id = 'NaviIcon2' class='fa fa-money'></div> <p class = 'NaviText2' >Earnings</p>",thisclass:"MenuNavigation"},
	  {id:"SignoutButton", innerHTML:"<div id = 'NaviIcon2' class='fa fa-sign-out'></div> <p class = 'NaviText2' >Sign out</p>",thisclass:"MenuNavigation"},
	  ]; 


function CreatingAllTheNavigation(){
	 
    CurrentState = "";
	Container.style.background = "white"; 
	if(LeftBar.style.marginLeft == "0px"){
    OpenCloseLeftBar();
	}
	
    OnlineMode();
		GetRealTimeGET();	
	
	MessageBoard = document.createElement("DIV");	
	document.body.appendChild(MessageBoard);
	
	 
	 MyAdOBJECTS = PreMainData.ArrayOfMyAds; 
     SearchAdOBJECTS = PreMainData.ArrayOfAds;
     MyAggOBJECTS = PreMainData.ArrayOfAggrements; 
     NotificationOBJECTS = PreMainData.ArrayofNotifications; 
	 jobCount = PreMainData.RedAlert.SearchAdsCount; 
	 messageCount = PreMainData.RedAlert.MessageCount; 
	 notificationCount = PreMainData.RedAlert.NotificationsCount; 
 
    for(var count = 0; count < ButtonsArray.length;count++){
		
		var NewDiv = document.createElement("DIV");
        NewDiv.id = ButtonsArray[count].id;		
		NewDiv.className = ButtonsArray[count].thisclass;
		NewDiv.innerHTML = ButtonsArray[count].innerHTML;
		NewDiv.onclick = function(){
			
			MainMenuSwitcher(this.id);
			
			
		}
		if(NewDiv.id == "NotificationButton"){
			document.body.appendChild(NewDiv); continue;			
		}
		
		MenuContents.appendChild(NewDiv);
		
		if(NewDiv.id == "Earnings"){
			if(VeriScoreChecker() < 60){
				NewDiv.style.display = "none";
			}		   		
		}
		
		
	}
	


	JobSearchNotification = document.getElementById("jobCount"); 
    if(jobCount>0){JobSearchNotification.style.display = "block"; JobSearchNotification.innerHTML = jobCount;}else{
		JobSearchNotification.style.display = "none";
	}	
  	    
	NotificationCount  = document.getElementById("notificationCount"); 
    if(notificationCount>0){NotificationCount.style.display = "block"; NotificationCount.innerHTML = notificationCount;}else{
		NotificationCount.style.display = "none";
	}
	
	
	 Bottombar.innerHTML = "<div id='bottombarCover' class='ButtonLowerBar'>" +
	"<i id ='WritingTrigger' class='AbPosition TOP RIGHT' style ='margin:-60px 10px 0px 0px;font-size:small'></i>"+
	"<i id ='MessengerOpener' class='fa fa-envelope AbPosition TOP RIGHT BGcolor2 twopxShadow'" + 
	"style ='margin:-90px 15px 0px 0px;padding:10px;border-radius:50%'><div id = 'messageCount'"+
	"class='notiNumberClass AbPosition TOP RIGHT' style ='margin:-22px -7px 0px 0px;'>"+messageCount+" </div></i>" +
	"<div id ='SearchByTitle' class='fa fa-filter' style ='margin: 5px 0px 0px 15px;float:left;color:white'></div>"+  
	"<div id='Messageinputcon' class='inputcon TOP LEFT' style='padding :0px 115px 5px 5px;position:absolute;margin-top:-55px;'>"+
	"<input id='MessageInputFormClass' class='InputFormClass' style='height:30px;'>"+
	"<div id='Messagebuttonsend' class='buttonsend fa fa-send'></div>"+
	"<div id='Messagefileselect' class='fileselect fa fa-upload' ></div>"+
    "<div id='gotoAGG' class='AGGBut fa fa-handshake-o twopxShadow BGcolor'></div>"+		
	"</div>";
	
	  MessagesNotification  = document.getElementById("messageCount");
   if(messageCount>0){MessagesNotification.style.display = "block";MessagesNotification.innerHTML = messageCount;}else{
		MessagesNotification.style.display = "none";
	}
	 
	SearchByTitle = document.getElementById("SearchByTitle");
	MessengerOpener = document.getElementById("MessengerOpener");
	Messageinputcon = document.getElementById("Messageinputcon");
    WritingTrigger = document.getElementById("WritingTrigger"); 
	
	
	SearchByTitle.onclick = function(){
		
		if(CurrentState=="SearchJobsButton"){
			
			MainMenuSwitcher("FilterSearchJobs",null,null);
			
		}else if(CurrentState=="AggreementButton" || CurrentState=="MessengerOpen"){
			
			MainMenuSwitcher("FilterMyagg",null,null);
		}		
		else if(CurrentState=="MyAdsButton"){
			
			MainMenuSwitcher("FilterMyJobs",null,null);
		}
		else if(CurrentState=="SearchToHire"){
			
			var DOMM = document.getElementById("searchPPLhiremeDOM");
			
			if(DOMM.style.height == "90px"){
				
				DOMM.style.height = "0px";
				   setTimeout(function(){  
				   DOMM.style.display = 'none';
				   }, 500);
				
			}else{
				
				DOMM.style.display = 'block';
				setTimeout(function(){  
				   DOMM.style.height = "90px";
				   }, 10);
				
				
			}
			
			//console.log(DOMM.style.paddingTop);
			
		}
		
		
	}
	
	
	 
	
	MessengerOpener.onclick = function(){
		
        MainMenuSwitcher("MessengerOpen",null,null);

	}
	
	
	
    Get_Page_FROM_LINK();
	




        if(UserData.UserCheck == true){
			
			MessengerOpener.style.display = "none";
			document.getElementById("Earnings").style.display = "none";
			document.getElementById("MyProfileButton").style.display = "none";
			document.getElementById("AggreementButton").style.display = "none";
			document.getElementById("MyAdsButton").style.display = "none";
			
			var Reports = document.createElement("DIV");
			Reports.innerHTML = "See Reports"; 
			Reports.className = "padding20 BGColor";
			Reports.style.textAlign = "center";
		    Reports.onclick = function(){     MainMenuSwitcher("GenerateReports",null,null);  }			 
			MenuContents.appendChild(Reports);
			
			var VerificationsP = document.createElement("DIV");
			VerificationsP.innerHTML = "See Verifications";
			VerificationsP.className = "padding20 BGColor";
			VerificationsP.style.textAlign = "center";
			VerificationsP.onclick = function(){     MainMenuSwitcher("GenerateVerifications",null,null);  }	
			MenuContents.appendChild(VerificationsP);
			
			var PaymentRequests = document.createElement("DIV");
			PaymentRequests.innerHTML = "Payment Requests";
			PaymentRequests.className = "padding20 BGColor";
			PaymentRequests.style.textAlign = "center";
			PaymentRequests.onclick = function(){     MainMenuSwitcher("PaymentRequests",null,null);  }	
			MenuContents.appendChild(PaymentRequests);
			
			var RefundReq = document.createElement("DIV");
			RefundReq.innerHTML = "Refund Requests";
			RefundReq.className = "padding20 BGColor";
			RefundReq.style.textAlign = "center";
			RefundReq.onclick = function(){     MainMenuSwitcher("RefundRequests",null,null);  }	
			MenuContents.appendChild(RefundReq);
			
			var SendAdminM = document.createElement("DIV");
			SendAdminM.innerHTML = "Send Admin Message";
			SendAdminM.className = "padding20 BGColor";
			SendAdminM.style.textAlign = "center";
			SendAdminM.onclick = function(){     MainMenuSwitcher("SendAdminMessage",null,null);  }	
			MenuContents.appendChild(SendAdminM);
			
		}
		
		document.body.style.backgroundImage = "url('images/whitebg.jpg')";
		
		setTimeout(function(){	 
    	  document.body.style.backgroundImage = "url('images/whitebg.jpg')";
       }, 200);
 
}


	



function Get_Page_FROM_LINK(){


var Str = getQueryVariable('Page');
var ID = getQueryVariable('ID');



  if(history.state && !Str){ 
      Str = history.state.thisState;
	  ID = history.state.id;	 
  } 
 
MainMenuSwitcher(Str,null,ID);
 

function getQueryVariable(variable)
{
       var query = window.location.search.substring(1);
       var vars = query.split("&");
       for (var i=0;i<vars.length;i++) {
               var pair = vars[i].split("=");
               if(pair[0] == variable){return pair[1];}
       }
       return(false);
}

}

 

function CreateAlertMessage(){
	
	Container.style.pointerEvents="none";
	
	MessageBoard.style.zIndex = "999";
    MessageBoard.className = "MessageBoard BGColor";	
	MessageBoard.innerHTML = "<img style='width:250px;' src='images/BannerLogo/bannerlogo2.png'>";
	MessageBoard.style.width = "100%";
	MessageBoard.style.height = "100%"; 
	  
	
var	message = document.createElement("P");
    message.style.zIndex = "999";
    message.style.margin = "150px 10px 15px 10px";
	message.style.fontSize = "large";
	message.style.textAlign = "center";
	MessageBoard.appendChild(message);
	
var	YES = document.createElement("BUTTON");
    YES.style.zIndex = "999";
    YES.innerHTML = "YES"; 
	YES.style.color = "white";
    YES.className = "YESNO BGcolorGreen";
	MessageBoard.appendChild(YES);
	
var	NO = document.createElement("BUTTON");
    NO.style.zIndex = "999";
    NO.innerHTML = "NO";
	NO.style.background = "white";
    NO.className = "YESNO";
	MessageBoard.appendChild(NO);
	
	var obj = {message:message,YES : YES , NO:NO}
	return obj;
	
}

function CloseAlertMessage(){
	
	 
	Container.style.pointerEvents="auto";
    MessageBoard.style.width = "0px";
	MessageBoard.style.height = "0px";	
	setTimeout(function(){	 
    MessageBoard.innerHTML = "";
	MessageBoard.className = "";	
    }, 200);
	
	
}


function StateDefaulter(id){
	
	var arrxx = ["CreateForm","MyAdsButton","SearchJobsButton","AggreementButton","MyProfileButton","Earnings"];
	
	for(var count = 0; count < arrxx.length; count++){
		
		var el = document.getElementById(arrxx[count]);
		
		  if(el){
		  el.style.fontWeight = "normal";
          el.style.background = "white";
          el.style.color = "black";	      	
		
		    if(arrxx[count] == id){
		   
			   el.style.fontWeight = "bolder";
			   el.style.background = "#0099e6";
			   el.style.color = "white";
			 
		     }
		
		  }	
	}
	
  
}



function MainMenuSwitcher(MenuString,FromHistory,ID){
	
	
   var Scrollpos = 0; 
  
   if(history.state && history.state.thisState == MenuString && history.state.id == ID){
	   Scrollpos = history.state.scrollpos;    
   }else if(!history.state){
	   
      var aaaa = {thisState:MenuString,id:ID,scrollpos:Scrollpos}
      history.replaceState(aaaa,null,null);    
	   
   }else{
	     
	 var XXX = history.state;
	 XXX.scrollpos = Container.scrollTop;
	 history.replaceState(XXX,null,null);   
	 var aaaa = {thisState:MenuString,id:ID,scrollpos:Scrollpos}
     history.pushState(aaaa,null,null);     


	 
   }

    CurrentState = MenuString;  
	if(!Scrollpos){
		Scrollpos = 0;
	}
		 
	 
   if(LeftBar.style.marginLeft == "0px"){
    OpenCloseLeftBar();	
   } 	
 
  
 
   
    
   WritingTrigger.style.display = 'none';
   MessengerOpener.style.display = "block";
   Messageinputcon.style.display = "none";   
  
   LoaderON();
  
  MenuICON.className = "fa fa-2x fa-bars";
  Container.onscroll = function(){}	 
  Bottombar.style.marginBottom = "-55px";	
  StateDefaulter(MenuString);
  Container.style.paddingBottom = "160px";
  Container.style.opacity = '0.5';
  Container.innerHTML = "";
  
  //console.log(MenuString);
   
	switch(MenuString){		

		
	case "NotificationButton"      : 
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Notifications</h3>";
    GenerateNotifications();
	break;
	
	case "MyAdsButton"    :  
	
        GenerateMyAds(); 
    	Bottombar.style.marginBottom = "0px";
        Topbar.innerHTML = "<h3 style='margin-top:10px;'>My Ads</h3>";


	break;
	 
	case "SearchJobsButton"    : 
 
     GenerateSearchAds();	 
     Bottombar.style.marginBottom = "0px";
	 Topbar.innerHTML = "<h3 style='margin-top:10px;'>Job Search</h3>";

	break;
	case "AdFullView"    : 
    AdFullView(ID);	
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Job Search</h3>";

	break;
	
	
	case "CreateApplication"    : 
    CreateApplication(ID);	
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Application Form</h3>";

	break;
	
	
	
	case "AggreementButton"   : 

    GenerateAgreements(); 
	Bottombar.style.marginBottom = "0px";
	Topbar.innerHTML = "<h3 style='margin-top:10px;'>My Aggreements</h3>";

	break;    
   

    case "ApplicationFullView"   :
    ApplicationFullView(ID);	
   

	break;  
	  
	case "FilterSearchJobs"   : 
 
    FilterSearchJobs();	
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Jobs filter</h3>";

	break; 
	
	case "FilterMyJobs"   : 
 
    FilterMyJobs();	
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>My Ads filter</h3>";

	break; 
	
	case "FilterMyagg"   : 
 
    FilterMyagg();	
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>My agreements filter</h3>";

	break; 

   case "MessengerOpen"   : 
 
    MessengerOpen();	
    Bottombar.style.marginBottom = "0px";
	Topbar.innerHTML = "<h3 style='margin-top:10px;'>Messenger</h3>";

	break; 
	
	case "OpenMessage"   : 
		OpenMessage(ID);
		Topbar.innerHTML = "<h3 style='margin-top:10px;'>Conversation</h3>";

	break; 
	
	
	case "MyProfileButton"     :  
 
    ProfileViewer(ID);		
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Profile</h3>";

                                      	break;
										
										
	case "UpdateMyProfile"     :  
    UpdateMyProfile(ID);		
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Update Profile</h3>";
    
                                      	break;
										
	case "Earnings"     :  
 
    Earnings();		
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>My Earnings</h3>";

                                      	break; 
										
	case "ScrollToCommenView"     :  
    AdFullView(ID);		
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Job Search</h3>";

                                      	break;	 
     case "ScrollToFeedback"     :  
    ApplicationFullView(ID);	
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Agreement</h3>";

                                      	break;
    case "ScrollToApplicationView"     :  
    AdFullView(ID);		
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Job Search</h3>";

                                      	break;										
    case "ReportAgreement"     :  
       ReportAgreement(ID);	
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Report Agreement</h3>";

                                      	break;	
    case "ReportComment"     :  
       ReportComment(ID);	
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Report Comment</h3>";

                                      	break;	
    case "ReportMainAd"     :  
       ReportMainAd(ID);	
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Report Ad</h3>";

                                      	break;
    case "FAQ_VIEW"     :  
     FAQ_VIEW();	
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>What?</h3>";

                                      	break; 
    case "ChangeProfilePic"     :  
    ChangeProfilePic();	
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Change profile picture</h3>";

                                      	break;
    case "HiremeForm"     :  
    CreateForm(ID);	
    

                                      	break;	
    case "SearchToHire"     :  
    SearchToHireFunction();	
    Bottombar.style.marginBottom = "0px";	
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Search People</h3>";

                                      	break;	
    case "JobRequestsViewer"     :  
    JobRequestsViewer();	  
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Job Requests</h3>";

                                      	break;	
    case "BankDetails"     :  
    BankDetails(ID);	  
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Withdraw Details</h3>";

                                      	break;
    case "GenerateReports"     :  
    GenerateReports();	  
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Reports</h3>";

                                      	break;	
    case "GenerateVerifications"     :  
    GenerateVerifications();	  
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Pending Verifications</h3>";

                                      	break;
    case "AGGMAINVIEW"     :  
    AGGMAINVIEW(ID);	  
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Agreement View</h3>";

                                      	break;	
    case "PaymentRequests"     :  
    PaymentRequestsGEN();	  
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Payment Requests</h3>";

                                      	break;
	case "RefundRequests"     :  
    RefundRequests();	  
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Refund Requests</h3>";

                                      	break;									
    case "MapView"     :  
	Container.style.paddingBottom = "0px";
    MapView(ID);	  
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Map</h3>";

                                      	break;	
    case "HirekoroNewMessage"     :  
	Container.style.paddingBottom = "0px";
    HirekoroNewMessage(ID);	  
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Hirekoro</h3>";

                                      	break;	
    case "SendAdminMessage"     :  
	Container.style.paddingBottom = "0px";
    SendAdminMessage();	  
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Send Admin Message</h3>";

                                      	break;											
	
	
	case "SignoutButton" :          firebase.auth().signOut();
		                            location.reload();             
									break;
									
 
									
    case "CreateForm"     :  
	if(typeof ID == 'string'){
		 CreateForm(ID);
	}else{
		 CreateForm(null);
	}
   		Topbar.innerHTML = "<h3 style='margin-top:10px;'>Ad Form</h3>";


                                      	break;
	case "PostAJobButton"         :   
	default:     
    Topbar.innerHTML = "<h3 style='margin-top:10px;'>Hirekoro</h3>";
    PostAJobButtonGenerate();		
		
		
	}
	

      
  var checkExist = setInterval(function() {
   if (Container.innerHTML != "") {
	   
   
 
	
   	
   
   if(MenuString == "OpenMessage" || MenuString == "ScrollToCommenView" || MenuString == "ScrollToFeedback"){
	   Scrollpos = Container.scrollHeight;    
    }else if(MenuString == "ScrollToApplicationView"){
	  Scrollpos = $("#OfferContainer2").offset().top;  
    } 
   
   
    $(Container).stop().animate({scrollTop:Scrollpos}, 100, 'swing', function() {
     Container.style.opacity = '1';

	});     
	   
	  
	   
      //console.log("MakeTransition"); 
      clearInterval(checkExist);
      }
   }, 250);

  
	
 }


window.addEventListener('popstate',e =>{	

//console.log(e.state);


 

if(e.state){
var MenuString = e.state.thisState,FromHistory=e.state,ID = e.state.id;	


if(allstatesOFFLINE.toString().includes(MenuString)){
	
   OfflineStateChange(document.getElementById(MenuString),FromHistory);
 
    return;
 
 }


}



MainMenuSwitcher(MenuString,FromHistory,ID);


	
		
});


function MapView(Address){
	
	    LoaderOFF();
	    
	    var newHeight = parseInt(screen.height) - 60;
	
		Container.innerHTML = "<iframe  frameborder='0' style='border:0;width:100%;height:"+newHeight+"px;' src='https://www.google.com/maps/embed/v1/place?q="
		+Address.replace(",", "+")+"&key="+GoogleMapToken+"'></iframe>";
	
	
	
	
	
	
}

function HirekoroNewMessage(typeID){
	
	    LoaderOFF();
	     
	
		Container.innerHTML = "<div  style='text-align:center;width:100%;height:70px;'>"
		+"<a href='index.html'><img style='width:200px;' src='images/BannerLogo/bannerlogo2.png'></a></div>"
		+"<p class='padding10'>"+typeID+"</p>";
		
	 
	
}
 
function SendAdminMessage(){
	
	    LoaderOFF();
	     
	
		Container.innerHTML = "<div class='padding20'><h4>You can sent message to everyone or to any single user by User UID</h4><br><br>"
		+"<input id='getReciveID' class='InputFormClass' style='margin:10px 0px 10px 0px;' placeholder='everyone/User UID'>"
		+"<textarea id='getReciverMess'   class='InputFormClass' style='height:200px;10px 0px 10px 0px;' placeholder='Your message'></textarea>"
		+"<button id='SendMess' onclick=sendmessage() class='ButtonMax BGColorGreen' style='margin-top:50px;'>SEND MESSAGE</button></div>";
		
	  
		 
}
 
 
 
 
 function sendmessage(){
			
			if(document.getElementById("getReciverMess").value.length < 10){
				return;
			}
			
			   var alertObj = CreateAlertMessage();
		                   alertObj.message.innerHTML = "Are you sure you want send the message?";
						   alertObj.YES.onclick = function(){
							   alertObj.message.innerHTML = "Sending message in 3";
							   this.style.display = "none";
							   alertObj.NO.style.display = "none";
							   
							    setTimeout(function(){  
                                   
								   alertObj.message.innerHTML = "Sending message in 2";
								   
								    setTimeout(function(){  
                                   
								   alertObj.message.innerHTML = "Sending message in 1";
								   
								   
								     var NextMessages = new FormData();
	                NextMessages.append('UID_post', UserID);
                    NextMessages.append('reciverid', document.getElementById("getReciveID").value);						
                    NextMessages.append('message', document.getElementById("getReciverMess").value);					
					NextMessages.append('What_to_do_Post', 'SendAdminMessage');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', pslink+'server.php', true);
					xhr2.send(NextMessages);
								   
								   setTimeout(function(){  
                                   
								   CloseAlertMessage();
								   document.getElementById("getReciverMess").value = "";
								   
								   

								}, 1000);	
								   

								}, 1000);	
								   

								}, 1000);	
								     
									 
							  
                 
							    
						   }
						   alertObj.NO.onclick = function(){
							   CloseAlertMessage();
							    }
			
			 
			
		}

function BankDetails(availableFund){
	
	var HSFee = Math.round(availableFund * HirekoroSCharge / 100).toFixed(2);
	var TotalFee = parseInt(HSFee) + WithdrawalFee;
	var Youwillget = Math.round(availableFund - TotalFee).toFixed(2);
	
	if(Youwillget < 0){
		
		Youwillget = 0;
		TotalFee = 0;
		
	}
	
	
	Container.innerHTML = "<div style='padding:10px;text-align:center;'>"+
	"<p>Payouts are given within 1-3 working days after receiving your payment request (minimum 500BDT)"+
	" earning less than 10000BDT are given via Bkash.</p>"+
	"<table class='Centering' style='padding:10px 8px 5px 8px;width:auto;'>"+
	"<tr><th>Estimated earnings</th><td>"+availableFund+" BDT</td></tr>"+
    "<tr><th>Hirekoro S.C</th><td class='textred'>"+HSFee+" BDT ("+HirekoroSCharge+"%)</td></tr>"+
	"<tr><th>Withdrawal Fee </th><td class='textred'>"+WithdrawalFee+" BDT</td></tr>"+ 
	"<tr><th>Total Fees</th><td class='textred'>"+TotalFee+" BDT</td></tr>"+ 
	"<tr><th>You will get</th><td class='textgreen'>"+Youwillget+" BDT</td></tr>"+
    "</table><button id='makereqwi' style='display:none;' ></button>"+ 	
	"<br><br><h4>Your Bkash Number</h4>"+
	"<input id='bkashNum' class='LoginInput' placeholder='Phone Number'>"+
	"<h4>Your Bank Details (coming soon)</h4>"+
	"<input class='LoginInput' placeholder='Bank name' disabled=true>"+
	"<input class='LoginInput' placeholder='Account holder name' disabled=true>"+
	"<input class='LoginInput' placeholder='Account Number' disabled=true>"+
	"<input class='LoginInput' placeholder='Branch name' disabled=true>"+
    "<button id='MyUpdateBut' class='ButtonMax BGcolorGreen' >UPDATE</button>"+  
	"</div>";
	 
	var MyUpdateBut = document.getElementById("MyUpdateBut");
	var makereqwi = document.getElementById("makereqwi");
	
	MyUpdateBut.onclick = function(){
		
		SendBankDetailsInfo(true);
		
	}
	
	PaymentRq(null);
  
	
	SendBankDetailsInfo(null);
	
	function SendBankDetailsInfo(str){
		
		           var Request = new FormData();
	                Request.append('UID_post', UserID);	
					if(str){
					Request.append('bkashNum',document.getElementById("bkashNum").value);
					}                    					
					Request.append('What_to_do_Post', 'UpdateAndGetBankDeails');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', pslink+'server.php', true);
					xhr2.send(Request);
					  xhr2.onreadystatechange = function() {
                     	LoaderOFF();
						
                    if (this.readyState == 4 && this.status == 200) {
						
						//console.log(this.responseText);
						
						    var data = JSON.parse(this.responseText);
							if(data && data.phonenumb && str){
								
								ConfirmAnimation();
								
							}else if(data && data.phonenumb){
								
								bkashNum.value = data.phonenumb;
							}
						
						 
                           }
                       }; 
		
		
	}
	
	
	
	
	function PaymentRq(rqprice){
		 
		            var Request = new FormData();
	                Request.append('UID_post', UserID);
                    if(rqprice){  Request.append('EarningPrice', rqprice); }					
					Request.append('What_to_do_Post', 'PaymentRq');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', pslink+'server.php', true);
					xhr2.send(Request);
					xhr2.onreadystatechange = function() {                     
						
                    if (this.readyState == 4 && this.status == 200) {
						
						//console.log(this.responseText);
						
						makereqwi.style.display = "block";
						
						
						    if(this.responseText.includes("PaymentStillPending")){
								
								makereqwi.innerHTML = "Payment Still pending";
								makereqwi.className = "ButtonMax";
								makereqwi.onclick = function(){}
								makereqwi.disabled = true;
								
								
							}else if(this.responseText.includes("PaymentRequestSubmited")){
								
								makereqwi.innerHTML = "Successfully submitted";
								makereqwi.className = "ButtonMax";
								makereqwi.onclick = function(){}
								makereqwi.disabled = true;
								
								
							}else if(this.responseText.includes("PaymentSlotAvailable") && Youwillget > 500){
								
								makereqwi.innerHTML = "Request Payment";
								makereqwi.className = "ButtonMax BGcolorPurple";
								makereqwi.onclick = function(){
									
									//console.log(Youwillget);
									PaymentRq(Youwillget);
									
								}
								makereqwi.disabled = false;
								
								
							}else{
								
								makereqwi.innerHTML = "Unavailable";
								makereqwi.className = "ButtonMax";
								makereqwi.onclick = function(){}
								makereqwi.disabled = true;
								
								
							}
						  
						 
                           }
                       }; 
		
		
		
		
		
		
	}
	
}
 

function HiremeColum(proOBJ,con){
	
	var uid = proOBJ.uid;
	var name = proOBJ.name;
	var imgurl = proOBJ.proimg;
	var lastActive = proOBJ.lastonline;
	var VerficationScore = proOBJ.VerficationScore;
    var jobsdone = proOBJ.jobsdone;
	var starCONS = "";
	var aboutme = proOBJ.aboutme; 
	
	var Verfied = "";
	
	if(VerficationScore > 90 ){
		Verfied = "<i class='fa fa-certificate textred' style='color:font-size:x-large;padding:0px 0px 0px 5px'></i>";
	}
	
	
	if(!lastActive){
		lastActive = new Date();
	}
	
	
	                           for (var i = 1 ; i <= 5;i++){
		  
		                            if(i <= proOBJ.stars){
			                        var x = document.createElement("I");
			                        x.className = "fa fa-star";
			                        x.style.color = "#FFD700";
			                        starCONS = starCONS + x.outerHTML; 
		                           }else if(i > proOBJ.stars && i <= Math.ceil(proOBJ.stars)){
			                        var x = document.createElement("I");
									x.style.color = "#FFD700";
			                        x.className = "fa fa-star-half-o";
			                        starCONS = starCONS + x.outerHTML; 			  
		                           }								   
								   else{
			                        var x = document.createElement("I");
			                        x.className = "fa fa-star-o";
									x.style.color = "#cccc00";
			                        starCONS = starCONS + x.outerHTML; 			  
		                           }
		  
		  
	                              }  starCONS  = starCONS  + " ("+proOBJ.stars+")";	
	
	
	
	var procoel = document.createElement("DIV");
	procoel.id = uid;
    procoel.style.marginBottom = "10px";	
    procoel.innerHTML = "<div style='padding-bottom:5px;height:auto;width:auto;position:relative;box-shadow: 1px 1px 1px gray;'>"+ 
		"<div style='width:60px;height:60px;border-radius:50%;"+
		"overflow:hidden;position:absolute;margin:10px 0px 0px 10px;box-shadow: 3px 2px 2px gray;'>"+
		"<img class='BGcolorPurple' style='width:60px;height:60px;' src='"+GetSMALLimg(imgurl)+"'></div>"+		
		"<div class='AbPosition TOP RIGHT' style='margin:10px 10px 0px 0px;'>Active : "+DateDiffFunction(lastActive)+" ago</div>"+
		"<div class='AbPosition TOP RIGHT' style='margin:30px 10px 0px 0px;'>verification score : "+VerficationScore+"</div>"+
		"<div class='AbPosition TOP RIGHT' style='margin:50px 10px 0px 0px;'>Agreements : "+jobsdone+"</div>"+
		"<div class='AbPosition TOP RIGHT' style='margin:70px 10px 0px 0px;'>"+starCONS+"</div>"+
		"<div style='font-weight:bolder;font-size:large;padding:75px 0px 0px 10px;'>"+name+Verfied+"</div>"+
		"<div style='width:auto;margin:5px 0px 5px 0px;background:white;padding:5px 10px 5px 10px;color:black;'>"+aboutme+"</div></div>";
	
	procoel.onclick = function(){
		MainMenuSwitcher("MyProfileButton",null,uid);
	}
	con.appendChild(procoel);
	
	return procoel;
	
}

 


function HiremeColum2(proOBJ){
	
	var uid = proOBJ.uid;
	var name = proOBJ.name;
	var imgurl = proOBJ.proimg;
	var lastActive = proOBJ.lastonline;
    var jobsdone = proOBJ.jobsdone;
	var starCONS = "";
	var aboutme = proOBJ.aboutme; 
	
	if(!lastActive){
		lastActive = new Date();
	}
	
	
	                           for (var i = 1 ; i <= 5;i++){
		  
		                            if(i <= proOBJ.stars){
			                        var x = document.createElement("I");
			                        x.className = "fa fa-star";
			                        x.style.color = "#FFD700";
			                        starCONS = starCONS + x.outerHTML; 
		                           }else if(i > proOBJ.stars && i <= Math.ceil(proOBJ.stars)){
			                        var x = document.createElement("I");
									x.style.color = "#FFD700";
			                        x.className = "fa fa-star-half-o";
			                        starCONS = starCONS + x.outerHTML; 			  
		                           }								   
								   else{
			                        var x = document.createElement("I");
			                        x.className = "fa fa-star-o";
									x.style.color = "#cccc00";
			                        starCONS = starCONS + x.outerHTML; 			  
		                           }
		  
		  
	                              }  starCONS  = starCONS  + " ("+proOBJ.stars+")";	
	
	
	
	var procoel = "<div class='BGcolorPurple' style='padding:10px;height:auto;width:auto;position:relative;box-shadow: 1px 1px 1px gray;'>"+ 
		"<div style='width:60px;height:60px;border-radius:50%;"+
		"overflow:hidden;position:absolute;margin:10px 0px 0px 10px;box-shadow: 3px 2px 2px gray;'>"+
		"<img class='BGcolorPurple' style='width:60px;height:60px;' src='"+GetSMALLimg(imgurl)+"'></div>"+		
		"<div class='AbPosition TOP RIGHT' style='margin:10px 10px 0px 0px;'>Active : "+DateDiffFunction(lastActive)+" ago</div>"+ 
		"<div class='AbPosition TOP RIGHT' style='margin:30px 10px 0px 0px;'>Agreements : "+jobsdone+"</div>"+
		"<div class='AbPosition TOP RIGHT' style='margin:50px 10px 0px 0px;'>"+starCONS+"</div>"+
		"<div style='font-weight:bolder;font-size:large;padding:75px 0px 0px 10px;'>"+name+"</div>"+
		"<div style='width:auto;margin:5px 0px 5px 0px;background:white;padding:5px 10px 5px 10px;color:black;'>"+aboutme+"</div></div>";
	
	return procoel;
	
	
}






function SearchToHireFunction(){
	
	//console.log(history.state);
 
    var LastTime = null;
	
	Container.innerHTML = "<div id='searchPPLhiremeDOM' class='TransitionMarginSlow' style='display:none;padding:10px;height:0px;overflow:hidden;'><input id='TitleFilter' class='InputFormClass'>"   
	+ "<button id='SearchAdsButtonFil' class='ButtonMax BGcolor' style='margin-top:10px;'>Search</button></div><div id='FilterCont' style='height:auto;width:auto;padding:0px 5px 0px 5px;'></div>";
	
     var TitleFilter = document.getElementById("TitleFilter");
	 TitleFilter.placeholder = "Search what you need...";	
	
     if(history.state.GetSearchPro){
		 TitleFilter.value = history.state.GetSearchPro;
		 var DOMM = document.getElementById("searchPPLhiremeDOM");
		 DOMM.style.display = 'block';
				setTimeout(function(){  
				   DOMM.style.height = "90px";
				   }, 10);
	 }	
	 
	  var FilterCont = document.getElementById("FilterCont");
	  FilterCont.style.marginTop = "20px";
	 
	 
	  var SearchAdsButtonFil = document.getElementById("SearchAdsButtonFil");
	    
		SearchAdsButtonFil.onclick = function(){
			      FilterCont.innerHTML = "";
				  TempHiremeData = null;
				      LoaderON();		
			       GetSearchPro(TitleFilter.value,null);
	 
		}
		
		GetSearchPro(TitleFilter.value,null,TempHiremeData);
		
		
		
	    var IsLoad = false;
		
	    Container.onscroll = function (){	  
		var OverHeight = this.scrollTop+window.innerHeight; 
		if(OverHeight >= this.scrollHeight && IsLoad == false){	 
		   IsLoad = true; 	     
		    
			if(LastTime){
				GetSearchPro(TitleFilter.value,LastTime);				
			}
		           
            
		}
    } 			


		
	
	function GetSearchPro(title,lastime,data){
		
		
     var XXX = history.state;
	 XXX.GetSearchPro = title;
	 history.replaceState(XXX,null,null);    
	 
	 if(data){
		    LoaderOFF();
		   for(var count=0;count<data.length;count++){
			   
			   HiremeColum(data[count],FilterCont);		
								//console.log(data[count]);
		   }
		 
		 return;
	 }
		
		 			
	                var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('Key_wordpost',title.toUpperCase()); 
                 
				    if(lastime){
					 Request.append('LastTime_post',lastime); 
				    }else{
						FilterCont.innerHTML = "";
					}
            					
					Request.append('What_to_do_Post','SearchPeopleByKey');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					xhr.onreadystatechange = function() {
                    LoaderOFF();
						
                    if (this.readyState == 4 && this.status == 200) {
						
					  //console.log(this.responseText);
					
					 
					   if(!this.responseText){  
					     
						 alert("ERROR");
						
					   }
				       else{
					
						  
				           var data = JSON.parse(this.responseText);
						   TempHiremeData = data;
						   for(var count=0;count<data.length;count++){							   
							    HiremeColum(data[count],FilterCont);
								
								//console.log(data[count]);
						   }
						   
						   if(data.length == 0){
							   IsLoad = true;
						   }else{
							   IsLoad = false;
						   }
				 
   
				       }
					  
			
                       }
                    };  
		
		
		
	}
	
	
	
}



function JobRequestsViewer(){
	
 
    var LastTime = null;
	
	Container.innerHTML = "<div style='padding:10px 5px 0px 5px;'><input id='TitleFilter' class='InputFormClass'>"   
	+ "<button id='SearchAdsButtonFil' class='ButtonMax BGcolor'>Search</button><div id='FilterCont' style='height:auto;width:auto;'></div></div>";
	
     var TitleFilter = document.getElementById("TitleFilter");
	 TitleFilter.placeholder = "Search by job title..";	
		  
	 
	  var FilterCont = document.getElementById("FilterCont");
	  FilterCont.style.marginTop = "20px";
	 
	 
	  var SearchAdsButtonFil = document.getElementById("SearchAdsButtonFil");
	    
		SearchAdsButtonFil.onclick = function(){
			
			       GetSearchPro(TitleFilter.value,null);
	
			  
		}
		
		GetSearchPro(TitleFilter.value,null);
		
		
		
	    var IsLoad = false;
		
	    Container.onscroll = function (){	  
		var OverHeight = this.scrollTop+window.innerHeight; 
		if(OverHeight >= this.scrollHeight && IsLoad == false){	 
		   IsLoad = true; 	     
		    
			if(LastTime){
				GetSearchPro(TitleFilter.value,LastTime);				
			}
		           
            
		}
    } 			


		
	
	function GetSearchPro(title,lastime){		
		
		            LoaderON();				
	                var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('Key_wordpost',title.toUpperCase()); 
                 
				    if(lastime){
					 Request.append('LastTime_post',lastime); 
				    }else{
						FilterCont.innerHTML = "";
					}            					
					Request.append('What_to_do_Post','SearchJobRequests');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					xhr.onreadystatechange = function() {
                    LoaderOFF();
						
                    if (this.readyState == 4 && this.status == 200) {
						
					  //console.log(this.responseText);
					
					 
					   if(!this.responseText){  
					     
						 alert("ERROR");
						
					   }
				       else{
					
						  
				           var data = JSON.parse(this.responseText);
						   for(var count=0;count<data.length;count++){
							   
							    LastTime = data[count].updatedTime;
								AdColumnUI(data[count],FilterCont);
							  
						   }
						   
						   if(data.length == 0){
							   IsLoad = true;
						   }else{
							   IsLoad = false;
						   }
				 
   
				       }
					  
			
                       }
                    };  
		
		
		
	}
	
	
	
}

function  FAQ_VIEW(){
	
	 LoaderOFF();
	 Container.innerHTML = "<div  style='text-align:center;width:100%;height:70px;'>"+
                           "<img style='width:200px;' src='images/BannerLogo/bannerlogo2.png'></a></div>"+FAQ;
	
}

 




function GenerateNotifications(){	                    
			 
	
	  notificationCount = 0;
      NotificationCount.style.display = "none";
	 
	  var Request = new FormData();
	  Request.append('UID_post',UserID); 
	  Request.append('What_to_do_Post','last_notificationo_open_time');
	  var xhr = new XMLHttpRequest();
	  xhr.open('POST', pslink+'server.php', true);
	  xhr.send(Request); 
	 
	          

	if(NotificationOBJECTS.length > 0){	
 
		
		for(var count=0;count<NotificationOBJECTS.length;count++){
			
			NotificationsUI(NotificationOBJECTS[count],Container); 
		}
		
		LoaderOFF();
		
	}else{
		 	
		LoaderON();
		            var Request = new FormData();
					Request.append('UID_post',UserID); 
					Request.append('What_to_do_Post','Notifi_NewUpdate');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);		
					xhr.onreadystatechange = function() {
                    	LoaderOFF();
						
                    if (this.readyState == 4 && this.status == 200) {
						
						
						
						if(!this.responseText){							
							return;
						}else{
						 
		                       var data = JSON.parse(this.responseText); 
						       NotificationOBJECTS = data;
					           if(NotificationOBJECTS.length <= 0){
								   	 Container.innerHTML="<h3 style='padding:30px;text-align:center;'>You have no Notifications</h3>";
							   }else{
								     GenerateNotifications();
								    return;
							   }
			
                           }
						
					     
			
                           }
                       };  
					   
		
	}
	
	    
		var IsLoad = false;
		
	    Container.onscroll = function (){	  
		var OverHeight = this.scrollTop+window.innerHeight; 
		if(OverHeight >= this.scrollHeight && IsLoad == false){	 
		   IsLoad = true; 
		            LoaderON();
                    
					 
		            var NextMessages = new FormData();
	                NextMessages.append('UID_post', UserID);	
                    NextMessages.append('LastTime_Post', NotificationOBJECTS[NotificationOBJECTS.length-1].postedTime);					
					NextMessages.append('What_to_do_Post', 'GetMoreNotification');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', pslink+'server.php', true);
					xhr2.send(NextMessages);
					  xhr2.onreadystatechange = function() {
                     	LoaderOFF();
						
                    if (this.readyState == 4 && this.status == 200) {
						
						
						
						if(!this.responseText){							
							return;
						}else{
		
					       var data = JSON.parse(this.responseText);
					       
						   for(var count=0;count<data.length;count++){
			                    
			                    NotificationOBJECTS.push(data[count]);
			                    NotificationsUI(data[count],Container);
		                     }
							 
							 
					        	if(data.length==0){ //console.log(data.length);
									 IsLoad = true; 
								}else{
									 IsLoad = false; 
								}
			
                           }
						
					     
			
                           }
                       };  
            
		}
    } 
	
	
}







function NotificationsUI(NotiObject,con){
	
	
	var timeago = DateDiffFunction(NotiObject.postedTime)+ " ago";;
	var Name = "<a style='font-weight:bold;'>"+NotiObject.poster.name+"</a>";
	var x = "";
	
	if(NotiObject.type == "newcomment"){
		x = " has commented on the Ad...";
	}else if(NotiObject.type == "newoffer"){
		x = " has sent an application for <b>your job...</b>";
	}
	else if(NotiObject.type == "newaggrement"){
		x = " has accepted your job application. <b>Congradulations!</b> ";
	}
	else if(NotiObject.type == "newaggrement2"){
		x = " has accepted your job offer.";
	} 
	else if(NotiObject.type == "newfeedback1"){
		
		x = " has completed your job and provided a feedback. <b>Please release the payment!</b>";
		
	}else if(NotiObject.type == "newfeedback2"){
		
		x = " has left you a feedback and <b>released the payment. Congratulations!</b>";
	}
	else if(NotiObject.type == "mentionedincomment"){
		x = " has mentioned you in a <b>comment</b>.";
	}
	else if(NotiObject.type == "newaccount"){
		x = " Welcome to Hirekoro! Lets start from here  <i class='textblue fa fa-2x fa-send paddingLeft10px'></i>";
	}
	else if(NotiObject.type == "privatejob"){
		
		x = " wants to hire you for a job.";
		
	}else if(NotiObject.type == "paymentdone"){
		
		x = " has completed the payment please <b>finish the job before due time.</b>";
	} 
    else if(NotiObject.type == "paymentwithdrawn"){
		
		x = " Your payment has been successfully sent to you";
		
	}else if(NotiObject.type == "HirekoroNewMessage"){
		
		x = " new notification! Check here <i class='textblue fa fa-2x fa-send paddingLeft10px'></i>";
	
	}else if(NotiObject.type == "newcommentoffer"){
		
		x = " commented on the application... ";
	}    	
	else{
		return;
		
	}
	//console.log(NotiObject);
	
	if(NotiObject.poster.proimg){
		var ProimgX = "<img src='"+GetSMALLimg(NotiObject.poster.proimg)+"' style='width:50px;height:50px;'>";
	}else{
		if(NotiObject.poster =='Hirekoro'){
			var ProimgX = "<p style='margin-top:5px;'>H</p>";
			Name = "";
		}
	}
	
	var adcolumn = document.createElement("DIV");
	adcolumn.className = "adcolumn notseen";
	adcolumn.id = NotiObject.id;
	
	if(NotiObject.readunread){
		adcolumn.className = "adcolumn seenstate";
	}
	
	adcolumn.style.height = "95px";
	adcolumn.innerHTML = "<i class='AbPosition TOP RIGHT' style='font-size:small;margin:2px'> "+timeago+"</i>"
	+"<div class='BGColor' style='width:50px;text-align:center;font-weight:bolder;font-size:35px;height:50px;border-radius:50%;overflow:hidden;position:absolute;margin:10px;box-shadow: 2px 2px 2px gray;'>"+
	ProimgX+"</div>"
	+ "<div style='margin:25px 5px 5px 70px;position:absolute;'>"+Name + x+"</div>";
  
	 
	con.appendChild(adcolumn);
	 
	adcolumn.onclick = function(){
	
		
	if(NotiObject.type == "newcomment" || NotiObject.type == "mentionedincomment"){
		MainMenuSwitcher('ScrollToCommenView',null,NotiObject.typeID);
	}else if(NotiObject.type == "newoffer"){
		MainMenuSwitcher('ScrollToApplicationView',null,NotiObject.typeID);
	}
	else if(NotiObject.type == "newaggrement" || NotiObject.type == "newaggrement2" || NotiObject.type == "newfeedback1" || NotiObject.type == "newfeedback2" || NotiObject.type == "paymentdone"){
		 
		MyAggOBJECTS = [];	   
		MainMenuSwitcher('ApplicationFullView',null,NotiObject.typeID);
		 
	}else if(NotiObject.type == "newaccount"){
		MainMenuSwitcher('FAQ_VIEW',null,NotiObject.typeID);
	}
	else if(NotiObject.type == "privatejob"){
		MainMenuSwitcher('AdFullView',null,NotiObject.typeID);
		
	}else if(NotiObject.type == "paymentwithdrawn"){
		MainMenuSwitcher('Earnings',null,null);
	}else if(NotiObject.type == "HirekoroNewMessage"){
		MainMenuSwitcher('HirekoroNewMessage',null,NotiObject.typeID);
	}else if(NotiObject.type == "newcommentoffer"){
		MainMenuSwitcher('ScrollToFeedback',null,NotiObject.typeID);
	}
	else{
		return;
		
	}
	
	
	            if(!NotiObject.readunread){
	
	                var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('Notification_ID',this.id);
					Request.append('What_to_do_Post','readunread_notifications');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
                    NotiObject.readunread = "R";
				}
	
	}

	
}


 


function Earnings(){
	

	Container.innerHTML = "<table id='earningstable' class='Centering' style='padding:20px 8px 20px 8px;width:auto;margin-top:5px;'>"
	+"<tr><th>Title</th><th>Received</th><th>State</th></tr></table><div id='numberContainer' >"
	+"<div  '>total earnings : <i id='TotalEarnings'>0৳</i></div>"
	+"<div  >available : <i id='AvailableEarnings'>0৳</i></div>"
	+"<button id='withdrawbut' class='YESNO BGcolorGreen'>withdraw</button>" 
	+"</div>";
	
	var TotalEarnings = document.getElementById("TotalEarnings");
	var AvailableEarnings = document.getElementById("AvailableEarnings");
	var withdrawbut = document.getElementById("withdrawbut");
	var earningstable = document.getElementById("earningstable");
	var LastTime = null;
	
	
	
	                LoaderON();
		            var Request = new FormData();
					Request.append('UID_post',UserID); 
					Request.append('What_to_do_Post','GetUserEarnings');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					 xhr.onreadystatechange = function() {   
					 
					 LoaderOFF();
					 
                    if (this.readyState == 4 && this.status == 200) {
					 
					   if(!this.responseText){  
					      
						   return;
						
					   }
				       else{
						  
						  
						   var data = JSON.parse(this.responseText);   //console.log(data);
						   TotalEarnings.innerHTML = data.total+"৳";
						   AvailableEarnings.innerHTML = data.available+"৳";
						   
						   withdrawbut.onclick = function(){		
		                        MainMenuSwitcher("BankDetails",null,data.available);
	                       }
						   
						   var totalString = "";
						   
						   for(var count=0;count<data.earningsTable.length;count++){
							   
							   LastTime = data.earningsTable[count].postedTime;
							   var OfferID = data.earningsTable[count].OfferID; 
							   var title = data.earningsTable[count].title; 
							   var amount = data.earningsTable[count].amount; 
							   var isWithdrawn = data.earningsTable[count].Withdrawn; 
							   if(!isWithdrawn){
								  isWithdrawn = "<td style='color:green;'>available</td>"; 
							   }else{
								  isWithdrawn = "<td style='color:red;'>withdrawn</td>";
							   }
							   
							   totalString = totalString + "<tr><td onclick=MainMenuSwitcher('ApplicationFullView',null,'"+OfferID+"') style='color:blue;'>"+title+"</td><td>"+amount+"৳</td>"+isWithdrawn+"</tr>";
							    
							   
						   }
						   
						   earningstable.innerHTML = earningstable.innerHTML + totalString;
					 
				     
				       }
					   
					  
					  
			
                       }
                    }; 
					
					
					
	 		
	    var IsLoad = false;
		
	    Container.onscroll = function (){	  
		var OverHeight = this.scrollTop+window.innerHeight; 
		if(OverHeight >= this.scrollHeight && IsLoad == false){	 
		   IsLoad = true;  LoaderON();
		   
		           if(!LastTime){
					   return;
				      }

                    var Request = new FormData();
					Request.append('UID_post',UserID); 
					Request.append('LastTime',LastTime);
					Request.append('What_to_do_Post','GetUserEarnings');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					 xhr.onreadystatechange = function() {   
					 
					 LoaderOFF();
					 
                    if (this.readyState == 4 && this.status == 200) {
					
					  //console.log(this.responseText);
					   if(!this.responseText){  
					      
						   
						
					   }
				       else{
						   var data = JSON.parse(this.responseText);					 
						   
						   var totalString = "";
						   
						   for(var count=0;count<data.earningsTable.length;count++){
							   
							   if(earningstable.innerHTML.includes(data.earningsTable[count].OfferID)){
								   continue;
							   }
							   
							   LastTime = data.earningsTable[count].postedTime;
							   var OfferID = data.earningsTable[count].OfferID; 
							   var title = data.earningsTable[count].title; 
							   var amount = data.earningsTable[count].amount; 
							   var isWithdrawn = data.earningsTable[count].Withdrawn; 
							   if(!isWithdrawn){
								  isWithdrawn = "<td style='color:green;'>available</td>"; 
							   }else{
								  isWithdrawn = "<td style='color:red;'>withdrawn</td>";
							   }
							   
							   totalString = totalString + "<tr><td onclick=MainMenuSwitcher('ApplicationFullView',null,'"+OfferID+"') style='color:blue;'>"+title+"</td><td>"+amount+"৳</td>"+isWithdrawn+"</tr>";
							    
							   
						   }
						   
						   earningstable.innerHTML = earningstable.innerHTML + totalString;
					 
				     
				       }
					  
			
                       }
					   
                    }; 
		   
		
		            
            
		}
    } 	
	
	
	
}   

function VeriScoreChecker(){
	
	var Score = 10;
	
	if(UserData.verifications.NID == "verfied"){
			 Score = Score + 60;
		}
		if(UserData.verifications.Passport == "verfied"){
			Score = Score + 10;
		}
		
		if(UserData.verifications.Drive == "verfied"){
			Score = Score + 10;
		}
		
		if(UserData.verifications.PhotoID == "verfied"){
			Score = Score + 10;
		}
	
	
	return Score;
	
	
}











function ProfileViewer(ID){
	
	
	if(!ID){
		
		ID = UserID;
		
	}
	
	
	if(UserID != ID){
		
		StateDefaulter("");
		
	}
	  
		var LastTime; 
		
		
		if(UserData.UserCheck == true){
			
			var idshow = "<p class='BGcolorRed' style='text-align:center;background:red;padding:5px;'>UserID : "+ID+"</p>";
			
		}else{
			
			var idshow = "";
			
		}
		
	
		Container.innerHTML = idshow+"<div class='BGcolorPurple' style='height:145px;width:auto;position:relative;box-shadow: 1px 1px 1px gray;'>"+
		"<i id='profileEdit' class='fa fa-pencil' style='color:black;height:15px;width:15px;position:absolute;margin:100px 0px 0px 105px;padding:5px;background:white;border-radius:45%;box-shadow: 1px 1px 1px black;'></i>"+
		"<div style='width:80px;height:80px;border-radius:50%;"+
		"overflow:hidden;position:absolute;margin:100px 0px 0px 25px;box-shadow: 3px 2px 2px gray;'>"+
		"<img id='profileuserimg' style='width:80px;height:80px;' src =''></div>"+		
		"<div id='lastActive' class='AbPosition TOP RIGHT' style='margin:10px 10px 0px 0px;'>Inactive</div>"+
		"<div id='VerficationScore' class='AbPosition TOP RIGHT' style='margin:30px 10px 0px 0px;'>Verifications Score</div>"+
		"<div id='JobCompletedICON' class='AbPosition TOP RIGHT' style='margin:50px 10px 0px 0px;'></div>"+
		"<div id='starCONS' class='AbPosition TOP RIGHT' style='margin:70px 10px 0px 0px;'></div>"+
		"<div id='hireme' class='twopxShadow BGColorGreen AbPosition TOP RIGHT' style='display:none;margin:100px 10px 0px 0px;padding:7px 30px 7px 40px;'></div>"+			
		"</div>"+
		"<h3 id= 'profileusername' style='margin:5px 0px 0px 110px;'></h3>"+
		"<p class='BGcolorPurple' style='padding:5px 0px 5px 10px;'>Verifications</p><div style='margin:2px 10px 2px 10px;' id='Verfications'></div>"+
		"<p id='worksampleP' class='BGcolorPurple' style='padding:5px 0px 5px 10px;display:none;'>My work samples</p><div class='ContainerX' style='display:none;' id='worksampleCon'></div>"+
		"<p class='BGcolorPurple' style='padding:5px 0px 5px 10px;'>Bio</p><div style='margin:2px 10px 2px 10px;' id='aboutmeCont'></div>"+
		"<p class='BGcolorPurple' id='totalFeed' style='padding:5px 0px 5px 10px;'></p><div style='margin:2px 10px 2px 10px;' id='ProfileReviewCon'></div>";
	
	    var hireme = document.getElementById("hireme");
	    var profileuserimg = document.getElementById("profileuserimg");
		var JobCompletedICON = document.getElementById("JobCompletedICON");
		var profileusername = document.getElementById("profileusername"); 
	    var aboutmeCont = document.getElementById("aboutmeCont");
		var Verfications = document.getElementById("Verfications");
		var ProfileReviewCon = document.getElementById("ProfileReviewCon");
		var VerficationScore = document.getElementById("VerficationScore");
		var starCONS = document.getElementById("starCONS");
		var lastActive = document.getElementById("lastActive");
		
		var worksampleP = document.getElementById("worksampleP");
		var worksampleCon = document.getElementById("worksampleCon");
		
		if(VeriScoreChecker() < 95){
			var TickMark = "";
		}else{  
			var TickMark = "<i class='fa fa-certificate textred' style='color:font-size:x-large;padding:0px 0px 0px 5px'></i>";
			
		}
		
       
		hireme.onclick = function(){  profileusername.innerHTML
			
			if(hireme.innerHTML == "Hire me"){
				MainMenuSwitcher("HiremeForm",null,UserID+"_"+ID);
				Topbar.innerHTML = "<h3 style='margin-top:10px;'>Hire "+profileusername.innerHTML.split(" ")[0]+"</h3>";  
			}else if(hireme.innerHTML == "Job Requests"){
				MainMenuSwitcher("JobRequestsViewer",null,null);				
			}
			
		}
		
		
		            var Request = new FormData();
					Request.append('UID_post', UserID);
					Request.append('UserProfile_post', ID);
					Request.append('What_to_do_Post', 'ProfileViewer');
					var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					  xhr.onreadystatechange = function() {  LoaderOFF();
                   
						
                    if (this.readyState == 4 && this.status == 200) {
						
						
					       if(this.responseText){
				
					           var data = JSON.parse(this.responseText);
							   
							   //console.log(data); 	
							   var profileEdit = document.getElementById("profileEdit"); if(ID!=UserID){profileEdit.style.display='none';}else{
			                   profileEdit.style.display = 'block';
			                    profileEdit.onclick = function(){   MainMenuSwitcher('UpdateMyProfile',null,{name:UserData.name,aboutme:data.aboutme})       }
		                        }
					    
							  
								
							   if(profileuserimg){ profileuserimg.src = GetSMALLimg(data.proimg);}	
							   
							   JobCompletedICON.innerHTML = "Agreements        : "+data.jobsdone;
							   profileusername.innerHTML  = data.name + TickMark;
					           lastActive.innerHTML       = "Active            : " +DateDiffFunction(data.lastonline)+" ago";
					           aboutmeCont.innerHTML = data.aboutme;
							   VerficationScore.innerHTML = "verfication score : <i >100/"+data.VerficationScore+"</i>";
							   Verfications.innerHTML = "<i class='fa fa-check textgreen' style='margin-right:10px'></i>Phone<br>"+
							   data.NID+"<br>"+
							   data.Passport+"<br>"+
							   data.Drive+"<br>"+
							   data.PhotoID;
							   
							   
							     if(UserID != ID && parseInt(data.VerficationScore) > 50){
			                         hireme.className = "twopxShadow BGColorGreen AbPosition TOP RIGHT";
			                         hireme.innerHTML = "Hire me"; hireme.style.display	= "block";	
		                         }else if(VeriScoreChecker() > 50 && UserID == ID){
                                     hireme.className = "twopxShadow BGColorGreen AbPosition TOP RIGHT";
                                     hireme.innerHTML = "Job Requests";	hireme.style.display	= "block";		
	                             } 
								 
								 
								 if(data.myworksamples.length > 0){
									 
									 worksampleP.style.display = 'block';
									 worksampleCon.style.display = 'block';
									 
									 for(var count=0;count<data.myworksamples.length;count++){
										 
										  var im = document.createElement("IMG");  
	                                      im.style.width = "auto";  
	                                      im.style.height = "100px"; 
	                                      im.style.boxShadow = "1px 1px 1px black";
                                          im.style.margin = "0px 5px 0px 5px"; 	
	                                      im.src = GetSMALLimg(data.myworksamples[count]); 	
										 
										  worksampleCon.innerHTML = worksampleCon.innerHTML + 
	                                      "<a href='"+im.src+"' class='myworksamclass'>"
	                                      +im.outerHTML+"</a>";
									 
									 }
									 
									   var mySmartPhoto = new SmartPhoto(".myworksamclass",{
                                       resizeStyle: 'fit'
                                       }); 
									 
								 }
							   
					           document.getElementById("totalFeed").innerHTML = "Reviews ("+data.totalFeed+")";
							   
							   for(var count=0;count<data.feedbacks.length;count++){
								   
								   LastTime = data.feedbacks[count].postedTime; 
								   
								   var StarCount = data.feedbacks[count].score;   
	                               var Message = data.feedbacks[count].comment; 
								   var CommentDiv = document.createElement("DIV");	
	                                CommentDiv.className = 'commentCol';
	                                CommentDiv.style.padding = "25px 15px 5px 70px";
	                                CommentDiv.innerHTML = "<div class='imagediv' ><img src='"+GetSMALLimg(data.feedbacks[count].poster.proimg)+"'></div>"+
	                                "<div class='postedby'>"+data.feedbacks[count].poster.name+"</div>";
									
									var P = document.createElement("P");
	                                P.style.fontStyle = "italic";
	                                P.innerHTML = "said: "+Message+" <br> ";
	
	                                for (var i = 1 ; i <= 5;i++){
		  
		                            if(i <= Math.ceil(StarCount)){
			                        var x = document.createElement("I");
			                        x.className = "fa fa-star";
			                         x.style.color = "#FFD700";
			                        P.appendChild(x);
		                           }else{
			                        var x = document.createElement("I");
			                        x.className = "fa fa-star-o";
									x.style.color = "gray";
			                        P.appendChild(x);
			  
		                          }
		                              
									
	                              }
									
									CommentDiv.appendChild(P); 
	                                ProfileReviewCon.appendChild(CommentDiv);
							 
	   
	   
								   
							   } // Feedback loop Ending
							   
							   
							   
							   
							   for (var i = 1 ; i <= 5;i++){
		  
		                            if(i <= data.stars){
			                        var x = document.createElement("I");
			                        x.className = "fa fa-star";
			                         x.style.color = "#FFD700";
			                        starCONS.appendChild(x);
		                           }else if(i > data.stars && i <= Math.ceil(data.stars)){
			                        var x = document.createElement("I");
									x.style.color = "#FFD700";
			                        x.className = "fa fa-star-half-o";
			                        starCONS.appendChild(x);
			  
		                           }								   
								   else{
			                        var x = document.createElement("I");
			                        x.className = "fa fa-star-o";
									x.style.color = "#cccc00";
			                        starCONS.appendChild(x);
			  
		                           }
		  
		  
	                              }  starCONS.innerHTML = starCONS.innerHTML + " ("+data.stars+")";	
							   
							   
							   
							   
					  
                           }
						   
						   
						   
						   OBJECT_ID_Checker(ID,Container,"UserID");
						   
						   
						        if(UserData.UserCheck && UserData.UserCheck == true){
									
									//console.log("USER_CHECKER_APPROVED");
			                         var el = document.createElement("BUTTON");
			                         el.className = "ButtonMax BGcolorRed";
									 if(data.email == "BLOCKED"){
                                        el.innerHTML = "Unblock user";  
									 }else{
										 el.innerHTML = "Block user";
									 }	
                  					 el.onclick = function(){
										 getthisuserfuckedup(ID,this);
									 }				 
			                         Container.insertBefore(el,Container.childNodes[0]);
			
			                           
	                            }
						   
						   
					      }
						  
						 
						  
                       };


        var IsLoad = false;
		
	    Container.onscroll = function (){	  
		var OverHeight = this.scrollTop+window.innerHeight; 
		if(OverHeight >= this.scrollHeight && IsLoad == false){	 
		   IsLoad = true; LoaderON();
		   
                    
		            var NextMessages = new FormData();
	                NextMessages.append('UID_post', UserID);
                    NextMessages.append('UserProfile_post', ID);						
                    NextMessages.append('LastTime', LastTime);					
					NextMessages.append('What_to_do_Post', 'GetMoreFeeedBacks');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', pslink+'server.php', true);
					xhr2.send(NextMessages);
					xhr2.onreadystatechange = function() {
                  
						
                    if (this.readyState == 4 && this.status == 200) {
						
						LoaderOFF();
						
						if(!this.responseText){							
							return;
						}else{
		
					       var data = JSON.parse(this.responseText);
			 
					       
						   for(var count=0;count<data.length;count++){
			
			                       LastTime = data[count].postedTime; 
								   
								   var StarCount = data[count].score;   
	                               var Message = data[count].comment; 
								   var CommentDiv = document.createElement("DIV");	
	                                CommentDiv.className = 'commentCol';
	                                CommentDiv.style.padding = "25px 15px 5px 70px";
	                                CommentDiv.innerHTML = "<div class='imagediv' ><img  src='"+GetSMALLimg(data[count].poster.proimg)+" ></div>"+
	                                "<div class='postedby'>"+data[count].poster.name+"</div>";
									 
									
									var P = document.createElement("P");
	                                P.style.fontStyle = "italic";
	                                P.innerHTML = "said: "+Message+" <br> ";
	
	                                for (var i = 1 ; i <= 5;i++){
		  
		                            if(i <= Math.ceil(StarCount)){
			                        var x = document.createElement("I");
			                        x.className = "fa fa-star";
			                         x.style.color = "#FFD700";
			                        P.appendChild(x);
		                           }else{
			                        var x = document.createElement("I");
			                        x.className = "fa fa-star-o";
									x.style.color = "gray";
			                        P.appendChild(x);
			  
		                          }
		                              
									
	                              }
									
									CommentDiv.appendChild(P); 
	                                ProfileReviewCon.appendChild(CommentDiv);
			
			
			
			
		                     }
					        	if(data.length==0){
									 IsLoad = true; 
								}else{
									 IsLoad = false; 
								}
			
                           }
						
					     
			
                           }
                       };  
            
		}
    } 
                     					   
		 
}



 function ChangeProfilePic(){
	 
	 
	 LoaderOFF();
	
    	
		
	Container.innerHTML = "<div style='padding:20px 10px 0px 10px;'>"
	+"<div id='progimconchange' style='width:auto;text-align:center;' ><img id='myimel' style='width:200px;height:200px;border-radius:50%;box-shadow: 2px 2px 2px gray;' src='"+GetSMALLimg(UserData.proimg)+"'></div>"  
    +"<div style='width:auto;text-align:center;' ><i id='profilePicUp' class='fa fa-camera BGColor' style='font-size:xx-large;margin:20px 5% 0px 0px;padding:10px 10px 10px 10px;border-radius:50%;box-shadow: 1px 1px 1px gray;'></i>"
	+"<button id='uploadIm' class='ButtonMax BGcolorGreen'>UPLOAD</button></div>"	
    +"<p id='successM'  style='text-align:center;padding:20px;'>Must always have a profile image to post or apply for a job</p><div>";	
	
	   
	    var $uploadCrop = null;
	    var ProPicNewURL = uniqid() + "pRoFiLe_uSer_iMaGe.jpg";
		var MyFile = null;
		var LocalIM = null;
		var ProPicUpHidden= document.createElement("INPUT");
	    ProPicUpHidden.type = "file";
		ProPicUpHidden.multiple = false;
	    ProPicUpHidden.style.visibility = 'hidden';
		ProPicUpHidden.onchange = function (e){  	

            
       	    document.getElementById('uploadIm').style.display = "block";
            var MyFile = e.target.files[0];
            LocalIM = URL.createObjectURL(MyFile); 
			document.getElementById("progimconchange").innerHTML = "<img id='myimel' style='width:200px;' src='"+LocalIM+"'>"; 
		 
			$uploadCrop = $('#myimel').croppie({
               enableExif: true,
               viewport: {
                 width: 200,
                 height: 200,
                 type: 'circle'
               },
               boundary: {
                 width: 300,
                 height: 300
               }
            });
			
 					
			 	 
		}
		
		 document.getElementById('uploadIm').style.display = "none";
		 document.getElementById('uploadIm').onclick = function(){

       	 
 
			 $uploadCrop.croppie('result', 'blob').then(function(blob) {
               
			   if(blob.type.includes("image/")){
				   
				      LoaderON();
					   
				   
				     var SaveMainAdstoRef = firebase.storage().ref(ProPicNewURL);  			 
                     SaveMainAdstoRef.put(blob).then(function(snapshot) {
				   
				         
                     var ImageNameForm = new FormData();        
                     ImageNameForm.append('UID_post',UserID);
				     ImageNameForm.append('URL_post',ProPicNewURL);
					 ImageNameForm.append('What_to_do_Post','UpdateProPic');
				     var xhr1 = new XMLHttpRequest();
					 xhr1.open('POST', pslink+'server.php', true);
					 xhr1.send(ImageNameForm);
	                 xhr1.onreadystatechange = function() {   
                     if (this.readyState == 4 && this.status == 200) {
						 
						    if(UserData.proimg != "pRoFiLe_uSer_iMaGe_blankuser.png"){
								
						    var NewRef = firebase.storage().ref(UserData.proimg);  	
						    NewRef.delete().then(function() {
								
                             location.replace("index.html?Page=ChangeProfilePic&ID="+UserID);
						   
						   
                            });
								
							}else{
								
								 location.replace("index.html?Page=ChangeProfilePic&ID="+UserID);
								
							}
                           
						  
         		  
                        }
                     };	
				   
				    
				   
				   	 
					 }); 
					 
					 
					 
                                                 
                    
				   
			   }else{
				            LoaderOFF();
				   
				          	document.getElementById("successM").innerHTML = "Invalid image type";
							document.getElementById("successM").style.color = "red";
							
							var ImageNameForm = new FormData();        
                            ImageNameForm.append('UID_post',UserID);
				            ImageNameForm.append('URL_post',null);
					        ImageNameForm.append('What_to_do_Post','UpdateProPic');
				            var xhr1 = new XMLHttpRequest();
					        xhr1.open('POST', pslink+'server.php', true);
					        xhr1.send(ImageNameForm);
							UserData.proimg = "pRoFiLe_uSer_iMaGe_blankuser.png";							
							document.getElementById("myimel").src = GetSMALLimg(UserData.proimg); 
				   
				   
			   }
	 
	 
             });
				 
					
		 }
		
	    document.getElementById('profilePicUp').onclick = function(){			
			  $(ProPicUpHidden).click();		
		}
	 
	  
	 
 }




function UpdateMyProfile(user){
	LoaderOFF();
	
	 //console.log(user);
		
	var Name = user.name;
	var aboutme = user.aboutme;	
		
	Container.innerHTML = "<div style='padding:0px 10px 0px 10px;position:relative;'><br><p onclick=MainMenuSwitcher('ChangeProfilePic',null,'UserData'); class='textblue' style='text-align:center;text-size:xx-large;text-weight:bolder' >Change profile picture</p>"   
	+"<p class='Label'><br>Name <i id='mynameTICK' class='fa fa-2x fa-check'style='color:#29a329;opacity:0;'></i></p><input id='mynameinput' class='InputFormClass'></input>"  
	+ "<p class='Label'>Upload your work samples (<b class='textred'>LIMIT 5 IMAGES ONLY</b>)</p><button id='uploadmysamples' style='margin-top:5px' class='ButtonMax' >UPLOAD IMAGES</button>"
	+ "<p class='Label'><br>Your Bio ( <b class='textred'>keywords from here is going be used to put you on search results</b>) <i id='aboutmeTICK' class='fa fa-2x fa-check'style='color:#29a329;opacity:0;'></i></p><textarea id='aboutmetext' class='InputFormClass' style='height:150px'></textarea><br>"
	+"<h2 id='VerficationScore' style='font-size:x-large;margin:15px;float:right'>Verifications Score</h2>"
	+"<br><div style ='font-size:large;'>"
	+"<div style='padding:10px;'><i class='fa fa-check textgreen' style='color:margin-right:10px'></i>    Mobile Number (10)</div>"
	+"<div style='padding:10px;'><i id='NIDCheckMark' style='margin-right:10px'></i>NID (60) <i id='NIDClicker' class='fa fa-upload' style='color:#0099e6;margin-left:10px'></i></div>"
	+"<div style='padding:10px;'><i id='PassCheckMark' style='margin-right:10px'></i>Passport (10) <i id='PassClicker' class='fa fa-upload' style='color:#0099e6;margin-left:10px'></i></div>"
	+"<div style='padding:10px;'><i id='DriveCheckMark' style='margin-right:10px'></i>Driving License (10) <i id='DriveClicker' class='fa fa-upload' style='color:#0099e6;margin-left:10px'></i></div>"		
	+"<div style='padding:10px;'><i id='PhotoCheckMark' style='margin-right:10px'></i>Photo ID card (10) <i id='PhotoIDClicker' class='fa fa-upload' style='color:#0099e6;margin-left:10px'></i></div>"	
	+ "<label class='switch'><input id = 'cloudNotiButton' onclick=RetrieveCloudMessagingToken() type='checkbox'><span class='sliderNoti round'></span>"
	+"<i id='jobnoti123' class='Label textred' style='margin:0px 0px 0px 75px;float:left;width:200px;'>Always switch on if you want to be visible in search</i></label><br><br><br>"  
	+"<h3 style='margin:20px;text-align:center;'>Submit Your National ID Card and start earning money by working on Hirekoro</h3>"
	+"</div>"
	+ "<button id='SavemyInfo' class='ButtonMax BGColorGreen' style='margin-top:50px;'>Update profile</button><div>";	
	
	 var checker = document.getElementById("cloudNotiButton");
	 
	 if(UserData.token == UserData.jobnotiSUBCRIBE){
		 checker.checked = UserData.token;   
	 }else{
		  checker.checked = false; 
	 }
	 
		         
					
	
	var mynameinput = document.getElementById('mynameinput');
	mynameinput.maxLength = "25";
	mynameinput.value = user.name; 
	
	var DESCRIPTION = document.getElementById('aboutmetext');
	DESCRIPTION.maxLength = "200";
	DESCRIPTION.value = user.aboutme;
	DESCRIPTION.min = "0"; 
	
    var imgFiles = [];
	var FileElement= document.createElement("INPUT");
	FileElement.type = "file";
	FileElement.multiple = true;
	FileElement.style.visibility ='hidden';
	FileElement.onchange = function (e){
	
    imgFiles = [];
	var FileLimit = e.target.files.length;
	
		var FileLimitText = "";
	
	    if( FileLimit > UploadedFileLimit){
	  
	       FileLimit = UploadedFileLimit;
           FileLimitText = "IS THE LIMIT";		   
	    }else{
			FileLimitText = "FILES";
			
		} 
		
	 
	    for(var count = 0; count < FileLimit ; count ++){
		   
			imgFiles.push(e.target.files[count]);
	 
	         }
 
        
	   e = null;
	   uploadmysamples.innerHTML = FileLimit +" "+FileLimitText;
	}
		
	Container.appendChild(FileElement);
	
	
	var uploadmysamples = document.getElementById('uploadmysamples');
	uploadmysamples.onclick = function(){
		
		if(this.className == "ButtonMax BGcolorPurple"){
			
			$(FileElement).click();
		}
	}
	
	
	var SavemyInfo = document.getElementById('SavemyInfo'); 
	SavemyInfo.style.marginBottom = "50px";
	SavemyInfo.onclick = function(){		 
			
			       var Request = new FormData();
				    Request.append('UID_post',UserID);
					Request.append('user_name',mynameinput.value);
					Request.append('user_aboutme',DESCRIPTION.value);
					Request.append('What_to_do_Post','update_userprofile');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					 xhr.onreadystatechange = function() {
                    	LoaderON();
						
                       if (this.readyState == 4 && this.status == 200) {
						
						   LoaderOFF();
					
					       //console.log(this.responseText);   
					     
						  UserData.name = mynameinput.value;
						  UserData.aboutme = DESCRIPTION.value;
						  if(imgFiles.length<=0){
							MainMenuSwitcher("MyProfileButton",null,UserID);   
						  }
						 
			
                       }
                    };  
					
					UploadMySampleImages(imgFiles); 
		 
		 
	}
		 
	
	    var NIDimg= document.createElement("INPUT");
	    NIDimg.type = "file";
		NIDimg.multiple = false;
	    NIDimg.style.visibility = 'hidden';
		NIDimg.onchange = function (e){  LoaderON();
			 var NEWURL = UserID+ "_NID";
			 var SaveMainAdstoRef = firebase.storage().ref(NEWURL);		
                     SaveMainAdstoRef.put(e.target.files[0]).then(function(snapshot) {
						MakeReq(NEWURL);		
						NIDCheckMark.className = 'fa fa-hourglass-half';
			            NIDCheckMark.style.color = 'gray';   
					 }); 
			
		}
	    Container.appendChild(NIDimg);
		
		
		var Passimg= document.createElement("INPUT");
	    Passimg.type = "file";
		Passimg.multiple = false;
	    Passimg.style.visibility ='hidden';
		Passimg.onchange = function (e){  LoaderON();
			 var NEWURL = UserID+ "_Passport";
			 var SaveMainAdstoRef = firebase.storage().ref(NEWURL);		
                     SaveMainAdstoRef.put(e.target.files[0]).then(function(snapshot) {
						MakeReq(NEWURL);		
						PassCheckMark.className = 'fa fa-hourglass-half';
			            PassCheckMark.style.color = 'gray'; 
						 
					 }); 
			
		}
	    Container.appendChild(Passimg);
		
		var Driveimg= document.createElement("INPUT");
	    Driveimg.type = "file";
		Driveimg.multiple = false;
	    Driveimg.style.visibility ='hidden';
			Driveimg.onchange = function (e){  LoaderON();
			var NEWURL = UserID + "_Drive";
			 var SaveMainAdstoRef = firebase.storage().ref(NEWURL);		
                     SaveMainAdstoRef.put(e.target.files[0]).then(function(snapshot) {
						MakeReq(NEWURL);		
					    DriveCheckMark.className = 'fa fa-hourglass-half';
			            DriveCheckMark.style.color = 'gray'; 
						 
					 }); 
			
		}
	    Container.appendChild(Driveimg);
		
		var PhotoIDimg= document.createElement("INPUT");
	    PhotoIDimg.type = "file";
		PhotoIDimg.multiple = false;
	    PhotoIDimg.style.visibility ='hidden';
		PhotoIDimg.onchange = function (e){  LoaderON();
			 var NEWURL = UserID+ "_PhotoID";
			 var SaveMainAdstoRef = firebase.storage().ref(NEWURL);		
                     SaveMainAdstoRef.put(e.target.files[0]).then(function(snapshot) {
						MakeReq(NEWURL);			
						PhotoCheckMark.className = 'fa fa-hourglass-half';
			            PhotoCheckMark.style.color = 'gray'; 
					 }); 
			
		}
	    Container.appendChild(PhotoIDimg);
		
		document.getElementById("NIDClicker").onclick = function(){   $(NIDimg).click(); };
		document.getElementById("PassClicker").onclick = function(){   $(Passimg).click(); };
		document.getElementById("DriveClicker").onclick = function(){   $(Driveimg).click(); };
		document.getElementById("PhotoIDClicker").onclick = function(){   $(PhotoIDimg).click(); };
		
		
		var NIDCheckMark = document.getElementById('NIDCheckMark');
		var PassCheckMark = document.getElementById('PassCheckMark');
		var DriveCheckMark = document.getElementById('DriveCheckMark');
		var PhotoCheckMark = document.getElementById('PhotoCheckMark');
		
		var VeriScore = 10;
		
		if(UserData.verifications.NID == "verfied"){
			uploadmysamples.className = "ButtonMax BGcolorPurple";
			NIDCheckMark.className = 'fa fa-check';
			NIDCheckMark.style.color = '#29a329';  VeriScore = VeriScore + 60;
			document.getElementById("NIDClicker").style.display = "none";
			mynameinput.disabled = true;
		}else if(UserData.verifications.NID == "pending"){
			NIDCheckMark.className = 'fa fa-hourglass-half';
			NIDCheckMark.style.color = 'gray';			
		}else{
			NIDCheckMark.className = 'fa fa-times';
			NIDCheckMark.style.color = 'red';
			
		}
		
		
		if(UserData.verifications.Passport == "verfied"){
			PassCheckMark.className = 'fa fa-check';
			PassCheckMark.style.color = '#29a329';  VeriScore = VeriScore + 10;
			document.getElementById("PassClicker").style.display = "none";
		}else if(UserData.verifications.Passport == "pending"){
			PassCheckMark.className = 'fa fa-hourglass-half';
			PassCheckMark.style.color = 'gray';			
		}else{
			PassCheckMark.className = 'fa fa-times';
			PassCheckMark.style.color = 'red';
			
		}
		
		if(UserData.verifications.Drive == "verfied"){
			DriveCheckMark.className = 'fa fa-check';
			DriveCheckMark.style.color = '#29a329';  VeriScore = VeriScore + 10;
			document.getElementById("DriveClicker").style.display = "none";
		}else if(UserData.verifications.Drive == "pending"){
			DriveCheckMark.className = 'fa fa-hourglass-half';  
			DriveCheckMark.style.color = 'gray';			
		}else{
			DriveCheckMark.className = 'fa fa-times';
			DriveCheckMark.style.color = 'red';			
		}
		
		if(UserData.verifications.PhotoID == "verfied"){
			PhotoCheckMark.className = 'fa fa-check';
			PhotoCheckMark.style.color = '#29a329';  VeriScore = VeriScore + 10;
			document.getElementById("PhotoIDClicker").style.display = "none";
		}else if(UserData.verifications.PhotoID == "pending"){
			PhotoCheckMark.className = 'fa fa-hourglass-half';
			PhotoCheckMark.style.color = 'gray';			
		}else{
			PhotoCheckMark.className = 'fa fa-times';
			PhotoCheckMark.style.color = 'red';
			
		}
		if(VeriScore<70){
			var str = "<i style='color:red'>"+VeriScore+"</i>";
		}else{
			var str = "<i style='color:green'>"+VeriScore+"</i>";
		}
		document.getElementById('VerficationScore').innerHTML = "100/"+str;
		
		
		
		
		function MakeReq(url){
			
			         var ImageNameForm = new FormData();        
                     ImageNameForm.append('UID_post',UserID);
				     ImageNameForm.append('URL_post',url);
					 ImageNameForm.append('What_to_do_Post','Verfify_post');
				     var xhr1 = new XMLHttpRequest();
					 xhr1.open('POST', pslink+'server.php', true);
					 xhr1.send(ImageNameForm); LoaderOFF();
					  
			 
		}
		
		
		function UploadMySampleImages(Filearr){
			
		 	LoaderON();
			        
		     for(var count = 0; count < Filearr.length ; count ++){
		   
		         var xxx = count+1;
			     var NEWURL = UserID + "_worksample"+xxx;
			     var SaveMainAdstoRef = firebase.storage().ref(NEWURL);		
                     SaveMainAdstoRef.put(Filearr[count]).then(function(snapshot) {
						 
						 var newURL = snapshot.metadata.fullPath;
						   
						  if(snapshot.metadata.contentType.includes("image")){
							  
			         var ImageNameForm = new FormData();        
                     ImageNameForm.append('UID_post',UserID);
				     ImageNameForm.append('URL_post',newURL);
					 ImageNameForm.append('What_to_do_Post','SaveWorkSampleIMG');
				     var xhr1 = new XMLHttpRequest();
					 xhr1.open('POST', pslink+'server.php', true);
					 xhr1.send(ImageNameForm);
					 
				 	 if(newURL.includes("worksample"+Filearr.length)){
						 LoaderOFF();
						 MainMenuSwitcher("MyProfileButton",null,UserID); 
					 }
					  
					  
					      }else{
							  
							  
							  SaveMainAdstoRef.delete().then(function() {
								  
								  
			         var ImageNameForm = new FormData();        
                     ImageNameForm.append('UID_post',UserID); 
				     ImageNameForm.append('URL_post',newURL);
					 ImageNameForm.append('What_to_do_Post','DeleteWorkSampleIMG');
				     var xhr1 = new XMLHttpRequest();
					 xhr1.open('POST', pslink+'server.php', true);
					 xhr1.send(ImageNameForm);
				 		  
						  });
							  
							  
						  }
					    
						 
					 }); 
	 
	         }  
			
			
			
		}
		
		 
	
}















function MessengerOpen(){
	
	messageCount = 0;
	MessagesNotification.style.display = "none";
	
	                var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('What_to_do_Post','last_message_open_time');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
	
	if(MyAggOBJECTS.length > 0){
		
		for(var count=0;count<MyAggOBJECTS.length;count++){
			//console.log(MyAggOBJECTS[count]);
			MessangerColumnsUI(MyAggOBJECTS[count],Container);
		}
		
		LoaderOFF();
	}else{
		
		
		            var Request = new FormData();
					Request.append('UID_post',UserID); 
					Request.append('What_to_do_Post','AGG_NewUpdate');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);		
					xhr.onreadystatechange = function() {
                    LoaderOFF();
						
                    if (this.readyState == 4 && this.status == 200) {
						
						
						
						if(!this.responseText){							
							return;
						}else{
						 
		                       var data = JSON.parse(this.responseText); 
						       MyAggOBJECTS = data;
					           if(MyAggOBJECTS.length <= 0){
								   Container.innerHTML="<h3 style='padding:30px;text-align:center;'>It's lonely in here...</h3>";
							   }else{
								   MessengerOpen();
								    return;
							   }
			
                           }
						
					     
			
                           }
                       };  
					   
		
		
		

		
		
	}
	
	
	
	
	
}







function FilterSearchJobs(){	

   LoaderOFF();
   
   if(history.state.FilterSearchJobs){
	  var Filter = history.state.FilterSearchJobs;
   }
	
	//console.log(history.state);
	 
	
	Container.innerHTML = "<div class='padding10'><input id='TitleFilter' class='InputFormClass'>"  
	+ "<input id='LocationFilter' class='InputFormClass'></input>"
	+ "<input id='minPrice' class='InputFormClass'><input id='maxPrice' class='InputFormClass'>"
	+ "<button id='SearchAdsButtonFil' class='ButtonMax BGcolor'>Search</button><div id='FilterCont' style='height:auto;width:auto;'></div></div>";
	
    	 var TitleFilter = document.getElementById("TitleFilter");
		 TitleFilter.placeholder = "Search jobs by title";	
		 
	 var LocationFilter = document.getElementById("LocationFilter");
	 LocationFilter.placeholder = "Dhaka / Gulshan / Banani";
	
		 var minPrice = document.getElementById("minPrice");
	 minPrice.placeholder = "10BDT";
	 minPrice.type = "Number";
	 minPrice.style.width = "48%";
	
			 var maxPrice = document.getElementById("maxPrice");
	 maxPrice.placeholder = "100BDT";
	 maxPrice.style.cssFloat = "right";
	 maxPrice.style.width = "48%";
	  maxPrice.type = "Number";
	 
	  var FilterCont = document.getElementById("FilterCont");
	  FilterCont.style.marginTop = "20px";
	 
	 //console.log("1");
	  var SearchAdsButtonFil = document.getElementById("SearchAdsButtonFil");
	    
		SearchAdsButtonFil.onclick = function(){			        
				
			        			
			        LoaderON();
					FilterCont.innerHTML = "";
	                var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('Title_post',TitleFilter.value.toUpperCase());
					Request.append('Location_post',LocationFilter.value.toUpperCase());
					Request.append('MinPrice_post',minPrice.value);
					Request.append('MaxPrice_post',maxPrice.value);
					Request.append('What_to_do_Post','SearchAdsByFilter');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					 xhr.onreadystatechange = function() {  LoaderOFF();
                    
						
                    if (this.readyState == 4 && this.status == 200) {
						
						LoaderOFF();  //console.log(this.responseText);
					
					 
					   if(!this.responseText){  
					     
						 alert("ERROR");
						
					   }
				       else{
					
						  
				           var data = JSON.parse(this.responseText);
						   ArrangeData(data);
						   TempJobData = data;
						   
				           var RepHistory = history.state; 
						   RepHistory.FilterSearchJobs = {
							  title:TitleFilter.value,
						      local:LocationFilter.value,
						      min:minPrice.value,
						      max:maxPrice.value
							   
						   }
                           history.replaceState(RepHistory,null,null);
  
						
						  
				       }
					  
			
                       }
                    };  
	
			
			
		}
		//console.log("1");
		if(!TempJobData){
		
		   for(var count=0;count<SearchAdOBJECTS.length;count++){
			   AdColumnUI(SearchAdOBJECTS[count],FilterCont);
		   }
		   
		}else{
			
			ArrangeData(TempJobData);
			
		}
		
		   if(Filter){
			   
			 //console.log("1");
					TitleFilter.value = Filter.title;
					LocationFilter.value = Filter.local;
					minPrice.value = Filter.min;
					minPrice.value	= Filter.max;
					//$(SearchAdsButtonFil).click();
			   
			   
		   }
		   
		   function ArrangeData(data){
			    
				 for(var count=0;count<data.length;count++){
					  AdColumnUI(data[count],FilterCont);
				 }
			   
		   }
	 
	 
	
}

function FilterMyJobs(){
	
		   LoaderOFF();
		   
		Container.innerHTML = "<div class='padding10'><input id='TitleFilter' class='InputFormClass'>"  
	+ "<div id='FilterCont' style='height:auto;width:auto;margin-top:20px;'></div></div>";
	
     var TitleFilter = document.getElementById("TitleFilter");
	 TitleFilter.placeholder = "Search by title";	
	 var FilterCont = document.getElementById("FilterCont");	
	 
	 for(var count=0;count<MyAdOBJECTS.length;count++){
		 AdColumnUI(MyAdOBJECTS[count],FilterCont);
	 }
	 
	 TitleFilter.oninput = function(){
		 
		    FilterCont.innerHTML = "";
		 
		    var str = this.value.toLowerCase();
			
			for(var count = 0 ; count < MyAdOBJECTS.length;count++){
				if(MyAdOBJECTS[count].title.toLowerCase().includes(str)){
					
					AdColumnUI(MyAdOBJECTS[count],FilterCont);
					
				}				
				
			}
		 
	 }
	
}


function FilterMyagg(){
	
	   LoaderOFF();
	
		Container.innerHTML = "<div class='padding10'><input id='TitleFilter' class='InputFormClass'>"  
	+ "<div id='FilterCont' style='height:auto;width:auto;margin-top:20px;'></div></div>";
	
     var TitleFilter = document.getElementById("TitleFilter");
	 TitleFilter.placeholder = "Search by title";	
	 var FilterCont = document.getElementById("FilterCont");	
	 
	   var AggS = MyAggOBJECTS;
	   if(CurrentState == "AggreementButton"){
	    AggS = AggS.sort(function(a,b){ a = new Date(a.aggrement.postedTime);  b = new Date(b.aggrement.postedTime); return  b - a ; } ); 
	   }
	   if(CurrentState == "MessengerOpen"){
	    AggS = AggS.sort(function(a,b){ a = new Date(a.aggrement.updatedTime);  b = new Date(b.aggrement.updatedTime); return  b - a ; } ); 
	   }
	   
	   
       if(AggS.length > 0){
		
		for(var count=0;count<AggS.length;count++){	
		
		if(CurrentState == "AggreementButton"){AggrementsColumnUI(AggS[count],FilterCont);}
		if(CurrentState == "MessengerOpen"){ MessangerColumnsUI(AggS[count],FilterCont);}
		
		 }
	   }
	   
	   var allaggcol = FilterCont.getElementsByClassName("messangerName");
	
	 	 TitleFilter.oninput = function(){
		 
		    var str = this.value.toLowerCase();
			
			for(var count = 0 ; count < allaggcol.length;count++){
				var getTitle = allaggcol[count].innerHTML.toLowerCase();
				if(getTitle.includes(str)){
					FilterCont.childNodes[count].style.display = "block";
				}else{
					FilterCont.childNodes[count].style.display = "none";
				}
				
			}
			
		 
	     }
	
}


function GetRealTimeGET(){
	 
	 
	  firebase.firestore().collection("RealTimeUpdates").doc("NewAd").onSnapshot(function(doc) {
		  
	     
		 if(All_FirstRun == true){
			 
			 if(!doc.exists){
				 return;
			 }
			 
			     var nData = doc.data();
				 nData.reciverID = true;
			 
			     if(nData.title && nData.state){ 	
                    
					
                   SearchAdOBJECTS.splice(0,0,nData); 
                  if(CurrentState == "SearchJobsButton"){
					  Container.innerHTML = "";
					  GenerateSearchAds();					  
				  }else{
                    jobCount++;	
                    JobSearchNotification.style.display = "block"; 
					JobSearchNotification.innerHTML = jobCount; 
					
					if(SearchNotiBanner.className.includes("SearchNotiOFF")){
					    SearchNotiBanner.name = "gotojobs";					
						SearchNotiBanner.innerHTML = jobCount+" new jobs available";
						SearchNotiBanner.className = "AbPosition BOTTOM SearchNotiDefault SearchNotiBanner LoadColorAnimation"; 
						setTimeout(function(){ 

                           SearchNotiBanner.className = "AbPosition BOTTOM SearchNotiDefault SearchNotiOFF LoadColorAnimation";   
						}, 10000);
					}
					
                    
                    					
				  }			   
			   } 
			   
		   }

          All_FirstRun = true;		   
	 
	   
	  
    });
	 
	 
	
	 GetReciver = firebase.database().ref().child(UserID);
	 GetReciver.set({reciverID:UserID});
	 
         GetReciver.on('value', function(snapshot) {
		 GetReciver.update({reciverID:UserID});  
			 
	    var nData = snapshot.val();  
	 	if(reciverID_FirstRun == true){
			 
			  if(nData && nData.type){ 
				  	SingleNotification();				   
			   }
			   
			   //console.log(nData);
			 
			   
			   if(nData && nData.newAgg){ 
			       
			       MyAggOBJECTS = [];			   
				   if(CurrentState == "AggreementButton"){
					   Container.innerHTML = "";
					   GenerateAgreements();
				   } 
				   if(nData.reciverID){
					     SingleMessage();					   
				   }
				   
				   
			   }
 
			   if(nData && nData.MessagesCoverID){
				   
				nData.message = AdminPreMessages(nData.message);   

			   //console.log(nData);
                   var MessagesCover = document.getElementById(nData.MessagesCoverID + "MessageCover");				   
				   WritingTrigger.style.display = 'none';
				   if(nData.writerName){
					   if(MessagesCover){						   
					     WritingTrigger.style.display = "block";
						 WritingTrigger.innerHTML = nData.writerName +" is writing...";
                                      		if(nData.writerName == "none"){
												WritingTrigger.style.display = "none";
						                        WritingTrigger.innerHTML = "";
											}				 
						}
					   
				   }else{			   
				 
				   UpdateLastMessage(nData);
				   
				      for(var count = 0;count< AllMessegeCache.length; count++){
						  
						   if(!nData.Images){
                               nData.Images = [];
                            }
		  
		                     if(AllMessegeCache[count].id == nData.MessagesCoverID){    
				              AllMessegeCache[count].messeges.splice(0,0,nData); 
				            }
		  
	                  }
					 
				   if(MessagesCover){
					   
					    if(nData.poster == 'Hirekoro'){
							var Msgel = AdminMessage(nData);
						}else{
							var Msgel = OtherMessageUI(nData);
						}
					    
	                    Msgel.id = nData.id;
                        MessagesCover.appendChild(Msgel);
						
                        if(nData.Images){

                        GetFileFromCloud(nData.Images,nData.id+"MessageImageContainer",nData.id+"MessageFileContainer");
						 
						 }
						
						$(Container).animate({ scrollTop: Container.scrollHeight }, 300);
						
				    var NextMessages = new FormData();
	                NextMessages.append('UID_post', UserID);
					NextMessages.append('aggrementID_Post', nData.MessagesCoverID);	
                    NextMessages.append('SecondUID', "none");				
					NextMessages.append('What_to_do_Post', 'UpdateMessage_SEEN');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', pslink+'server.php', true);
					xhr2.send(NextMessages);
				
				
				   } 
				   
			   }
				   
			   }
			   
			  
			  
		      GetReciver.set({reciverID:UserID});
		   }  

	reciverID_FirstRun = true;	  
    GetReciver.onDisconnect().remove();  }); 
	
	function UpdateLastMessage(UpdateOBJ){
		
		  for(var count=0;count<MyAggOBJECTS.length;count++){
						if(MyAggOBJECTS[count].aggrement.id == UpdateOBJ.MessagesCoverID){
					    var GetOBJECT = MyAggOBJECTS[count];
						MyAggOBJECTS.splice(count,1);						
						GetOBJECT.aggrement.updatedTime = UpdateOBJ.postedTime;
                        GetOBJECT.lastMessage.message = UpdateOBJ.message;	//console.log(GetOBJECT.aggrement.updatedTime);
                        GetOBJECT.lastMessage.senderID = UpdateOBJ.poster.uid;
						GetOBJECT.aggrement.boldmessagefor = UserID;
					var MessagesCover = document.getElementById(UpdateOBJ.MessagesCoverID + "MessageCover");				   
					   if(MessagesCover){
					    GetOBJECT.aggrement.boldmessagefor = "";
						}
						
						MyAggOBJECTS.splice(0,0,GetOBJECT); 
		     }
		  }
		  
		  var MessagesCover = document.getElementById(UpdateOBJ.MessagesCoverID + "MessageCover");
		  if(!MessagesCover){
		        SingleMessage();
		    }
		
	}
	
	
	function SingleNotification(){
		
		           NotificationOBJECTS = [];
		           if(CurrentState == "NotificationButton"){
					   Container.innerHTML = "";
					   GenerateNotifications();
				   }else{
					   notificationCount++;
					   NotificationCount.innerHTML = notificationCount;
					   NotificationCount.style.display = "block";
					   
					   if(SearchNotiBanner.className.includes("SearchNotiOFF")){
					    SearchNotiBanner.name = "gotonoti";					
						SearchNotiBanner.innerHTML = notificationCount+" new notifications";
						SearchNotiBanner.className = "AbPosition BOTTOM SearchNotiDefault SearchNotiBanner LoadColorAnimation"; 
						setTimeout(function(){ 

                           SearchNotiBanner.className = "AbPosition BOTTOM SearchNotiDefault SearchNotiOFF LoadColorAnimation";   
						}, 5000);
					   }
				   }	
		
	}
	
	function SingleMessage(){
		
		                if(CurrentState == "MessengerOpen"){
                            Container.innerHTML = "";
       						MessengerOpen();
							
						}else{
							
							  messageCount++;
                              MessagesNotification.innerHTML = messageCount;
		                      MessagesNotification.style.display = "block";
	                           
						}	
		
	}
	
	function SingleJobNoti(){
		          jobCount++;  JobSearchNotification.innerHTML = jobCount; JobSearchNotification.style.display = "block";
				  SearchAdOBJECTS.unshift(nData);
				  //console.log("New Job Available");
		
	}
	
 
	
}





function FirstUserSecondUser(OfferPoster,AdPoster){
	
	var Users = {FirstUser : null , SecondUser : null}
	
    if(UserID == AdPoster.uid){
	   Users.FirstUser = AdPoster;
	   Users.SecondUser = OfferPoster;
		
	}
	else if(UserID == OfferPoster.uid){
	   Users.FirstUser = OfferPoster;
	   Users.SecondUser = AdPoster;		
		
	}	
	

	return Users;
	
	
}



function ApplicationFullView(ID){
	
	//console.log(ID);  
    var OBJECT = FindAggrementsFromArray(ID);	
 
	 
        		
	
	if(!OBJECT){


		
		            LoaderON();
		            var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('OfferID_POST',ID);
					Request.append('What_to_do_Post','GetAggrement');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					 xhr.onreadystatechange = function() {
                   LoaderOFF();
						
                    if (this.readyState == 4 && this.status == 200) {
						 
						   LoaderOFF();
				           var data = JSON.parse(this.responseText);
						   OBJECT = data;		   
						   CreateUI();
				   
					  
			
                       }
                    };  
		
		
		
	}else{
		
		CreateUI();
		
		
	}
	
	function CreateUI(){
		
	
		
		LoaderOFF(); 
		
		if(OBJECT.aggrement){   	//console.log("EEEEEEEEEEEEEEEeeeeeeeeee");
			
        var paymentstate = "Not paid";
		var BLOCKED = false;
		
		
		if(OBJECT.aggrement.paymentstate){
		   paymentstate = OBJECT.aggrement.paymentstate;
		   if(paymentstate == "BLOCKED" || paymentstate == "REFUNDED"){
			    BLOCKED = true;
		   }
		}
		
		
		        if(!OBJECT.aggrement.readunread && OBJECT.adobject.poster.uid == UserID){
	
	                var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('AggrementID',OBJECT.aggrement.id);
					Request.append('What_to_do_Post','readunread_Aggreement');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
                    OBJECT.aggrement.readunread = "R";
				}
	  
		var ThisUsers  = FirstUserSecondUser(OBJECT.offer.poster,OBJECT.adobject.poster);
		
		//console.log(ThisUsers.SecondUser.phone);
	 
		   Container.innerHTML = "<div class='AdFullView'><p id='adeditbutton' class='AbPosition TOP RIGHT' style='font-size:small;margin:10px;'>Report</p>"+
		 "<i id='AGGMessageOPEN' class ='twopxShadow AbPosition TOP LEFT BGcolor2 fa fa-envelope' style ='font-size:x-large;height:25px;width:25px;padding:10px;margin:10px 0px 0px 100px;border-radius:50%;'></i>"+
		 "<div class='postedby' style=' margin : 70px 0px 0px 20px;'><div id='"+ThisUsers.SecondUser.uid+"' onclick=MainMenuSwitcher('MyProfileButton',null,this.id) >"+ThisUsers.SecondUser.name+"</div>"
		 +"<p class='AbPosition TOP LEFT' style='font-size:medium;margin:40px 0px 0px 0px;'><a href='tel:"+ThisUsers.SecondUser.phone+"'>"+ThisUsers.SecondUser.phone+"</a></p></div>"+
		  "<div class='postedby' style=' margin : 70px 0px 0px 20px;'><div id='"+ThisUsers.SecondUser.uid+"' onclick=MainMenuSwitcher('MyProfileButton',null,this.id) >"+ThisUsers.SecondUser.name+"</div></div>"+
		 "<div id='"+ThisUsers.SecondUser.uid+"' onclick=MainMenuSwitcher('MyProfileButton',null,this.id) style='width:70px;height:70px;border-radius:50%;overflow:hidden;margin:15px;box-shadow: 2px 2px 2px gray;'><img style='width:70px;height:70px;' src='"+GetSMALLimg(ThisUsers.SecondUser.proimg)+"'></div>"+
		 "<br><div id='AggInnerUIContainer' style='width:auto;height:auto;padding:50px 45px 30px 30px;'></div>"+
		 "<table class='Centering' style='padding:20px 8px 20px 8px;width:auto;'><tr><td>Job tile</td> <td> <a id='AggAdTitle'><u>"+OBJECT.adobject.title+"</u></a></td></tr>"+
		 "<tr><td>Price</td> <td> <a style='color:gray;font-style: normal;font-weight: bold;'>" + OBJECT.offer.price + "৳  <span id='pricepaid'></span></a></td></tr>"+
		 "<tr><td>Payment state</td> <td> " +  paymentstate + "</td></tr>"+
		 "<tr><td>Time left</td> <td style='color:red;font-weight: bold;'> " + DateDiffFunctionInDAYS(OBJECT.adobject.duedate) +" days</td></tr>"+ 
		 "</table><div id='aggStatus' style='text-align:center;font-weight: bold;padding:25px 25px 0px 25px;'></div>"+
	     "<form id='payNowButton'  action='"+SuccessPayLink+"aamarpay.php' method='post' name='form1'>"+
		 "<input type='hidden' name='pay_status' value='Successful'>"+
		 "<input type='hidden' name='amount' value='"+OBJECT.offer.price+"'>"+ 
		 "<input type='hidden' name='opt_a' value='"+OBJECT.adobject.poster.uid+"'>"+
		 "<input type='hidden' name='opt_b' value='"+OBJECT.offer.id+"'>"+
		 "<input type='hidden' name='mer_txnid' value='"+uniqid()+"'>"+	 
		 "<input type='hidden' name='store_amount' value='"+OBJECT.offer.price+"'>"+
         "<div style='padding:0px 20px 0px 20px;width:auto;'><button type='submit' name='pay' class='ButtonMax BGcolor' >PAY NOW</button></form></div>"+		 
		 "<div style='padding:0px 20px 0px 20px;width:auto;'><button id='aggAction' class='ButtonMax BGcolor' >PAY NOW</button></div>"+
		 "<div id='feedbackContainer' style='padding: 40px 5px 40px 5px;'></div>";
		 
		 
		    /*    "<form id='payNowButton'  action='https://secure.aamarpay.com/index.php' method='post' name='form1'>"+
		 "<input type='hidden' name='store_id' value='hirekoro'>"+
		 "<input type='hidden' name='signature_key' value='6dcaaacd74b02163654b5d4f227a66f6'>"+ 
		 "<input type='hidden' name='desc' value='Agreement between "+OBJECT.adobject.poster.name+" as customer and "+OBJECT.offer.poster.name+" as worker'>"+
		 "<input type='hidden' name='currency' value='BDT'>"+
		 "<input type='hidden' name='tran_id' value='"+uniqid()+"'>"+
		 "<input type='hidden' name='amount' value='"+OBJECT.offer.price+"'>"+
		 "<input type='hidden' name='cus_name' value='"+ OBJECT.adobject.poster.name +"'>"+
		 "<input type='hidden' name='cus_phone' value='"+ OBJECT.adobject.poster.phone +"'>"+
	     "<input type='hidden' name='cus_email' value='"+ OBJECT.adobject.poster.email +"'>"+  
		 "<input type='hidden' name='opt_a' value='"+ OBJECT.adobject.poster.uid +"'>"+
		 "<input type='hidden' name='opt_b' value='"+ OBJECT.offer.id+"'>"+
		 "<input type='hidden' name='success_url' value='"+SuccessPayLink+"aamarpay.php'>"+
		 "<input type='hidden' name='fail_url' value='"+SuccessPayLink+"aamarpay.php'>"+
		 "<input type='hidden' name='cancel_url' value='"+SuccessPayLink+"aamarpay.php'>"+  
		 "<div style='padding:0px 20px 0px 20px;width:auto;'><button type='submit' name='pay' class='ButtonMax BGcolor' >PAY NOW</button></form></div>"+		 
		 "<div style='padding:0px 20px 0px 20px;width:auto;'><button id='aggAction' class='ButtonMax BGcolor' >PAY NOW</button></div>"+
		 "<div id='feedbackContainer' style='padding: 40px 5px 40px 5px;'></div>";

		  */ 
	 
	     	
		 var AggInnerUIContainer = document.getElementById("AggInnerUIContainer");
		 var AggUI = prepAggInnerUIContainer(AggInnerUIContainer,OBJECT); 
		  
		  	if(UserID == OBJECT.adobject.poster.uid){
			   AggUI.fafaedit_fafaoffer.className = "textBolder twopxShadow AbPosition TOP LEFT BGcolorXCX fa fa-edit";
			   document.getElementById("aggStatus").innerHTML = "Please complete the payment";
			   document.getElementById("aggStatus").style.color = "red";
               document.getElementById("aggAction").style.display = "none"; 		   
			    
			 }
		    else{
			   document.getElementById("aggStatus").innerHTML = "Payment still pending";
			   document.getElementById("aggStatus").style.color = "red";
			   document.getElementById("aggAction").style.display = "none";
               document.getElementById("payNowButton").style.display = "none";				   
               		   
			   AggUI.fafaedit_fafaoffer.className = "textBolder twopxShadow AbPosition TOP LEFT BGcolorXCX fa fa-address-card";
               AggUI.fafaedit_fafaoffer.style.fontSize = 'x-large';
			   AggUI.fafaedit_fafaoffer.style.textAlign = 'center';
			   AggUI.fafaedit_fafaoffer.style.paddingTop = '12px';
			   AggUI.fafaedit_fafaoffer.style.height = '27px';
			 } 
		 
		      
			     PaymentNotPaid(AggUI);
				 FirstFeedbackNotDone(AggUI);			 
			     SecondFeedbackNotDone(AggUI);			 
			     JobNotCompleted(AggUI);
 
			 
			 var pricepaid = document.getElementById("pricepaid");
			 pricepaid.style.color = "red";
			 pricepaid.innerHTML = "(paid: 0৳)"; 			 
			 
			 if(OBJECT.aggrement.payments){				 
				
				  pricepaid.innerHTML = "(paid: "+OBJECT.aggrement.payments.paid+"৳)"; 
				 
				  if(OBJECT.aggrement.payments.paid >= OBJECT.offer.price){
				   pricepaid.style.color = "#29a329";
				   PaymentPaid(AggUI);
			      }		 
				   
			 } 
			  
			 Topbar.innerHTML = "<h3 style='margin-top:10px;'>Agreement</h3>";
		
		    var adeditbutton = document.getElementById("adeditbutton");
		    adeditbutton.onclick = function(){ 
			  MainMenuSwitcher("ReportAgreement",null,OBJECT);
		    }
			
			
			if(BLOCKED == true){
				
				 PaymentNotPaid(AggUI);
				 FirstFeedbackNotDone(AggUI);			 
			     SecondFeedbackNotDone(AggUI);			 
			     JobNotCompleted(AggUI);
				 
			   document.getElementById("aggStatus").innerHTML = "Refunded or may have been requested";
			   document.getElementById("aggStatus").style.color = "red";
			   document.getElementById("aggAction").style.display = "none";
               document.getElementById("payNowButton").style.display = "none";	
               document.getElementById("regularAnimatedtrack").className = "trackBlank";

               OBJECT.offer.feedbacks = [];			   
				
			}
			
			OBJECT_ID_Checker(OBJECT.aggrement.id,Container,"Agreement ID");
			OBJECT_ID_Checker(OBJECT.offer.id,Container,"Offer ID");
			
			
			 if(OBJECT.aggrement.Done){
	        
			    for(var count=0;count<OBJECT.offer.feedbacks.length;count++){
				  
				   FeedbackCommentUI(OBJECT.offer.feedbacks[count],OBJECT);
				  
			    }
			  
		     }
			
		 
			
		}else{   	//console.log("TTTTTTTTTTTTTTTTTTTTTTT");
		
		
		if(!OBJECT.offer.readunread && OBJECT.adobject.poster.uid == UserID){
			
			        var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('offerID',OBJECT.offer.id);
					Request.append('What_to_do_Post','readunread_offer');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					
			
			OBJECT.offer.readunread = 'R';
			
		}
		
			
	         Topbar.innerHTML = "<h3 style='margin-top:10px;'>Application</h3>";
			 
			 
				Container.innerHTML = "<div style='padding:5px;'><div class='AdFullView'>" + 
		"<div class='postedby'>Application by <br><div id='"+OBJECT.offer.poster.uid+"' onclick=MainMenuSwitcher('MyProfileButton',null,this.id) >"+OBJECT.offer.poster.name+"</div></div>"+
		"<div id='"+OBJECT.offer.poster.uid+"' onclick=MainMenuSwitcher('MyProfileButton',null,this.id) style='width:70px;height:70px;border-radius:50%;overflow:hidden;margin:15px;box-shadow: 2px 2px 2px gray;'><img style='width:70px;height:70px;' src='"+GetSMALLimg(OBJECT.offer.poster.proimg)+"'></div>"+
	    "<table class='Centering' style='padding:20px 8px 20px 8px;width:95%;margin-top:20px;'>"+
		"<tr><th>APPLICATION</th></tr><tr><td class='textcenter'>"+OBJECT.offer.description+"</td></tr>"+
		"<th>FILES</th></tr><tr><td  id='OfferFileContainer'></td></tr>"+
		"<th>IMAGES</th></tr><tr><td><div id='OfferImageContainer'></div></td></tr>"+
		"<tr><th class='FullViewTitle BGcolorPurple' style='text-align:center'>Price : "+OBJECT.offer.price+"৳</th></tr>"+ 
		"<tr id='aggCheck' style='display:none;'><td><input id='aggreetoterms' type='checkbox'> I Agree to Hirekoro <strong>Terms and Conditions and Privacy Policy</div><strong></td></tr>"+ 
		"</table>"+		
		"<div style='padding:10px 5% 0px 5%;'><button id='AcceptButton' style='background:gray;display:none;' class='ButtonMax'>ACCEPT</button></div>"+
		"<div style='margin-top:50px;' id='OfferCommentContainer'></div><div style='width:auto;height:auto;margin-top:20px;marginBottom:20px'></div>"+
		"<div id='"+OBJECT.offer.id+"inputcon' class='inputcon'><div class='inputImgdiv'><img src='"+GetSMALLimg(UserData.proimg)+"'></div><input <input id='"+OBJECT.offer.id+"InputFormClass' class='InputFormClass'>"+
		"<div id='mentionbox' style='width:100%;height:auto;padding:5px;'></div><div id='"+OBJECT.offer.id+"buttonsend' class='Commentsend fa fa-send'></div>"+
		"<div id='"+OBJECT.offer.id+"fileselect' class='CommentFile fa fa-upload'></div></div></div>";
		 
		 	    
	 
         GetFileFromCloud(OBJECT.offer.Images,"OfferImageContainer","OfferFileContainer");	 
 
		 
         var AcceptButton = document.getElementById("AcceptButton");
		 if(UserID != OBJECT.offer.poster.uid){
			 AcceptButton.style.display = "block";
			 document.getElementById("aggCheck").style.display = "block";
		 }
         AcceptButton.onclick = function(){
			 
			   if(aggreetoterms.checked == true){

                       SaveAgreement(OBJECT,AcceptButton);						   
			  
			   }
			 
		 }	

	 var aggreetoterms = document.getElementById("aggreetoterms");
		 aggreetoterms.oninput = function(){
			 
			  if(aggreetoterms.checked == true){ 
			  
			          AcceptButton.style.background = "#29a329";
			  }else{
				      AcceptButton.style.background = "gray";
			  }
			 
		 }		
 
	var CommentTemp = {comment:"",imgFiles:[],OfferID : OBJECT.offer.id}    
	var InputFormClass = document.getElementById(OBJECT.offer.id+"InputFormClass");
	InputFormClass.onfocus = function(){
		document.getElementById(OBJECT.offer.id+"inputcon").style.width = '50%';   
	}

    var SenderButton = document.getElementById(OBJECT.offer.id+"buttonsend");
	SenderButton.disabled = false;
	SenderButton.onclick = function(){
		
		    if(InputFormClass.value.length > 5 && SenderButton.disabled == false){					  
					       
		                  CommentTemp.comment = InputFormClass.value;
		                  SaveCommentOffer(CommentTemp,OBJECT);  
                    
		    }
		
	}
	
   
	InputFormClass.addEventListener("keyup", function(event) {
    event.preventDefault();
	         if (event.keyCode === 13) {
				  $(SenderButton).click();
              }
    });
	
	
	var hiddenput= document.createElement("INPUT");
	hiddenput.type = "file";
	hiddenput.multiple = true;
	hiddenput.style.visibility ='hidden';
	hiddenput.onchange = function (e){
		
	CommentTemp.imgFiles = [];
	var FileLimit = e.target.files.length;
	
	    if( FileLimit > UploadedFileLimit){
	  
	     FileLimit = UploadedFileLimit;
	  
	    }
		
	    var count = 0;
	    for(count; count < FileLimit ; count ++){
		   
			CommentTemp.imgFiles.push(e.target.files[count]);
		  
		  
	     }
 
       document.getElementById(OBJECT.offer.id+"fileselect").innerHTML = FileLimit;
	   document.getElementById(OBJECT.offer.id+"fileselect").style.marginRight = "50px";
	   InputFormClass.focus();
	    
	   
	}
		
	Container.appendChild(hiddenput);
	
	var fileselect = document.getElementById(OBJECT.offer.id+"fileselect");
	fileselect.onclick = function(){
		$(hiddenput).click();
	}	


    var OfferCommentContainer = document.getElementById("OfferCommentContainer");  
	OBJECT.offer.TagableUsers = [];
	
                    var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('Offer_post',OBJECT.offer.id);   
					Request.append('What_to_do_Post','OfferCommentsViewer');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					xhr.onreadystatechange = function() {
                    if (this.readyState == 4 && this.status == 200) {				
					 
					   var data = JSON.parse(this.responseText);
					   
					   for(var i =0;i< data.length;i++){
						   
		  var Comment = document.createElement("DIV");
		  Comment.id = data[i].id;
	      Comment.style.margin = "5px 0px 5px 0px";	
		  CreateCommentUI(Comment,data[i],OBJECT.offer);
		  OfferCommentContainer.insertBefore(Comment, OfferCommentContainer.firstChild);
						   
					   }
					  
			
                       }
                    };  
      	
	   	 
			
		}   // Agreement Less Ending
		
		     var AGGMessageOPEN = document.getElementById("AGGMessageOPEN");
			 if(AGGMessageOPEN){ 		 
		     AGGMessageOPEN.onclick = function(){			
			  MainMenuSwitcher("OpenMessage",null,OBJECT);
			  
		      }
			 } 
			 var AggAdTitle = document.getElementById("AggAdTitle");
			 if(AggAdTitle){
				 
				 AggAdTitle.style.color = "blue"; 
			     AggAdTitle.onclick = function(){
			     MainMenuSwitcher("AdFullView",null,OBJECT.adobject.id);
		         }
			 }
		     
		
		
	}
	
	  
	      function PaymentPaid(AggUI){

            AggUI.trackToPayment.className = "LoadColorAnimation";
		    AggUI.Payment.className = "twopxShadow AbPosition TOP LEFT GreenTrackIcon"; 
			document.getElementById("payNowButton").style.display = "none";;

            var FirstFeedBool = false;
			var SecondFeedBool = false;
			 
			  for(var count=0;count<OBJECT.offer.feedbacks.length;count++){				  
				  if(OBJECT.offer.feedbacks[count].writerID == OBJECT.offer.poster.uid){
					  FirstFeedBool = true; 			  
				  }				  
			  }
			
			  if(FirstFeedBool==true){
				  for(var count=0;count<OBJECT.offer.feedbacks.length;count++){				  
				  if(OBJECT.offer.feedbacks[count].writerID == OBJECT.adobject.poster.uid){
					  SecondFeedBool = true;	 				  
				  }				  
			    }
			  }
			 
			  
		    if(UserID == OBJECT.adobject.poster.uid){	 
            
			     if(OBJECT.offer.feedbacks.length == 0){
					 
				    document.getElementById("aggStatus").innerHTML = "Thank you for the payment. Please wait until "+OBJECT.offer.poster.name+"'s finishes your job."; 
					document.getElementById("aggStatus").style.color = "#29a329";
					document.getElementById("aggAction").style.display = 'none';
					
				 }else if(OBJECT.offer.feedbacks.length == 1 && FirstFeedBool == true){
					 
					FirstFeedbackDone(AggUI); 
				    document.getElementById("aggStatus").innerHTML = OBJECT.offer.poster.name+" has finished your job please <b style='color:red;'>Release the payment</b>.";
			        document.getElementById("aggStatus").style.color = "gray";
					document.getElementById("aggAction").style.display = 'block';
					document.getElementById("aggAction").innerHTML = "Release the payment";
					document.getElementById("aggAction").onclick = function(){
						
						   var alertObj = CreateAlertMessage();
		                   alertObj.message.innerHTML = "Are you satisfied with "+OBJECT.offer.poster.name+"'s work? If 'NO' you can renegotiate or you can request for a refund.";
						   alertObj.YES.onclick = function(){
							   CloseAlertMessage();
							   FeedbackFormFunction(OBJECT);
                 
							    
						   }
						   alertObj.NO.onclick = function(){
							   CloseAlertMessage();
							    }
						
					} 
					 
				 }else if(OBJECT.offer.feedbacks.length == 2 && SecondFeedBool == true){
					 
					FirstFeedbackDone(AggUI); 
					SecondFeedbackDone(AggUI);
					
					if(!OBJECT.aggrement.Done){
						  
                    document.getElementById("aggStatus").innerHTML = "Assessing both parties... Please have patience"; 
					document.getElementById("aggStatus").style.color = "gray";
					document.getElementById("aggAction").style.display = "none";						  
				 
				 
			        }else{
							
						 JobCompleted(AggUI);
							
							
				    }
						
						
					 
				 }else{
					 
					 return;
					 
					 
				 }
			 
			}
		    else if(UserID == OBJECT.offer.poster.uid){
				
				  
				  if(OBJECT.offer.feedbacks.length == 0){
					 
				    document.getElementById("aggStatus").innerHTML = "Please finish "+OBJECT.adobject.poster.name+"'s (client) job before due time and request for feedback.";
			        document.getElementById("aggStatus").style.color = "gray";
					document.getElementById("aggAction").style.display = 'block';
					document.getElementById("aggAction").innerHTML = "Request for feedback";
					document.getElementById("aggAction").onclick = function(){
						
						   var alertObj = CreateAlertMessage();
		                   alertObj.message.innerHTML = "Have you finished the clients job? If 'YES' client will be notified and will be requested to provide a feedback based on the quality of your work.";
						   alertObj.YES.onclick = function(){
							   CloseAlertMessage();
							   FeedbackFormFunction(OBJECT);
							    
						   }
						   alertObj.NO.onclick = function(){
							   CloseAlertMessage();
						   }
						
					} 
					
				 }else if(OBJECT.offer.feedbacks.length == 1 && FirstFeedBool == true){
					 
					FirstFeedbackDone(AggUI); 
				    document.getElementById("aggStatus").innerHTML = "Wait until "+OBJECT.adobject.poster.name+"(client) review your work and provide a feedback.";
			        document.getElementById("aggStatus").style.color = "gray";
					document.getElementById("aggAction").style.display = 'none';
				 
					 
				 }else if(OBJECT.offer.feedbacks.length == 2 && SecondFeedBool == true){
					 
					FirstFeedbackDone(AggUI); 
					SecondFeedbackDone(AggUI);
					
					if(!OBJECT.aggrement.Done){
						  
                    document.getElementById("aggStatus").innerHTML = "Assessing both parties... Please have patience"; 
					document.getElementById("aggStatus").style.color = "gray";
					document.getElementById("aggAction").style.display = "none";						  
				 
				 
			        }else{
							
						 JobCompleted(AggUI);
							
							
				    }
						
						
					 
				 }else{
					 
					 return;
					 
					 
				 }
				 
				 
				 
				 
				 
				 
				 
				 
				 

			} 
		 
			
			 
			   
		  }
		  
		  function PaymentNotPaid(AggUI){
			  AggUI.trackToPayment.className = "trackBlank";
			  AggUI.Payment.className = "twopxShadow AbPosition TOP LEFT GrayTrackIcon";
 
		  }
		  
		   function FirstFeedbackDone(AggUI){	   
		    
		 
			  AggUI.track1Feed.className = "LoadColorAnimation";
			  AggUI.feedback1.className = "twopxShadow AbPosition TOP LEFT BGcolorXCX fa fa-star";
			  
		  }
		  
		  function FirstFeedbackNotDone(AggUI){
		 
			  AggUI.track1Feed.className = "trackBlank";
			  AggUI.feedback1.className = "twopxShadow AbPosition TOP LEFT GrayTrackIcon fa fa-star";
			  
			  
		  }
		  
		  
		  function SecondFeedbackDone(AggUI){		  
		 
			  AggUI.track2Feed.className = "LoadColorAnimation";
			  AggUI.feedback2.className = "twopxShadow AbPosition TOP LEFT BGcolorXCX fa fa-star";
			    if(OBJECT.aggrement.Done){
				 JobCompleted(AggUI);
			  }
			  
		  }
		  
		  function SecondFeedbackNotDone(AggUI){
			 
			  AggUI.track2Feed.className = "trackBlank";
			  AggUI.feedback2.className = "twopxShadow AbPosition TOP LEFT GrayTrackIcon fa fa-star";
		   
		  }
		  
		  function JobCompleted(AggUI){  
		  
		      document.getElementById("aggStatus").style.color = "#29a329";
			  document.getElementById("aggAction").style.display = "block";
			  document.getElementById("aggAction").innerHTML = "see your earnings";
			  document.getElementById("aggAction").onclick = function(){
				  MainMenuSwitcher("Earnings",null,null);
			  }
			  
			  if(UserID == OBJECT.adobject.poster.uid){
				  document.getElementById("aggAction").style.display = "none";
				 document.getElementById("aggStatus").innerHTML = "Thank you for staying with Hirekoro";   
				 
			  }else if(UserID == OBJECT.offer.poster.uid){
				  
				 document.getElementById("aggStatus").innerHTML = "Job successfully completed! your money is available."; 
			  }
 		  
		      var feedbackContainer = document.getElementById("feedbackContainer");
			  AggUI.DoneTrack.className = "LoadColorAnimation";
			  AggUI.DoneUI.className = "twopxShadow AbPosition TOP LEFT GreenTrackIcon";	
			  
			
			  
			  
		  }
		  
		  function JobNotCompleted(AggUI){
	 
			  AggUI.DoneTrack.className = "trackBlank";
			  AggUI.DoneUI.className = "twopxShadow AbPosition TOP LEFT GrayTrackIcon";		  
		      
			  
			  
    	  }
		  
		  
		   
	
	
}



function FeedbackCommentUI(FeedObj){
	
	var StarCount = FeedObj.score;   
	var Message = FeedObj.comment; 
	
 
	var CommentDiv = document.createElement("DIV");
	
	CommentDiv.className = 'commentCol';
	CommentDiv.style.padding = "25px 15px 5px 70px";
	CommentDiv.innerHTML = "<div class='imagediv'><img src='"+GetSMALLimg(FeedObj.poster.proimg)+"'></div>"+
	"<div class='postedby'>"+FeedObj.poster.name+"</div>";
	
	var P = document.createElement("P");
	P.style.fontStyle = "italic";
	P.innerHTML = "said: "+Message+" <br> ";
	
	  for (var count = 1 ; count <= 5;count++){
		  
		  if(count <= StarCount){
			   var x = document.createElement("I");
			   x.className = "fa fa-star";
			   x.style.color = "#FFD700";
			   P.appendChild(x);
		  }else{
			   var x = document.createElement("I");
			   x.className = "fa fa-star-o";
			   x.style.color = "gray";
			   P.appendChild(x);
			  
		  }
		  
		  
	  }
	   	 
	  CommentDiv.appendChild(P); 
	  document.getElementById("feedbackContainer").appendChild(CommentDiv);  
	
}

 function prepAggInnerUIContainer(AggInnerUIContainer,OBJECT){
	 
	 
	 var Offerpname = OBJECT.offer.poster.name.split(" ")[0];
	 var Adpname = OBJECT.adobject.poster.name.split(" ")[0];
	 
	 if(UserID == OBJECT.adobject.poster.uid){
		 Adpname = "YOU";
	 }else{
		 Offerpname = "YOU";
	 }
	 
	 AggInnerUIContainer.style.margin = "40px 20px 40px 20px";
	 
	 AggInnerUIContainer.innerHTML = "<div id='regularAnimatedtrack' class='LoadColorAnimation' style='width:50%;height:6px;position:relative;'>"+
	 "<i id='fafaedit_fafaoffer' style ='font-size:xx-large;height:30px;width:30px;padding:10px;margin:-20px 0px 0px -10px;'></i>"+
	 "<div id='aggtoPaymentAnimatedtrack'   style='margin:0px 0px 0px 100%;width:100%;height:6px;position:relative;'>"+
	 "<i class ='twopxShadow AbPosition TOP LEFT BGcolorXCX fa fa-handshake-o' style ='font-size:28px;height:30px;width:30px;padding:10px 10px 10px 8px;margin:-20px 0px 0px -15px'></i>"+
	 "<div id='paymentFirstFeedbackAnimatedtrack' class='LoadColorAnimation'   style='margin:0px 0px 0px 100%;  width:6px;height:110px;position:relative;'>"+
	 "<p id='AggPaymentxx' class ='twopxShadow AbPosition TOP LEFT GreenTrackIcon' style ='font-size:16px;text-align:center;height:37px;width:52px;padding:25px 10px 10px 10px;margin:-32px 0px 0px -32px;'>Payment <i class='fa fa-check'></i></p>"+
	 "</div> </div> </div><div id='DoneTrack'    style='margin:80px 0px 0px 0px;width:50%;height:6px;position:relative;'> "+
	 "<p id='AggDoneUI' class ='twopxShadow AbPosition TOP LEFT GreenTrackIcon' style ='font-size:16px;height:37px;width:52px;padding:25px 10px 10px 10px;margin:-32px 0px 0px -15px;text-align:center;'>Done <i class='fa fa-check'></i></p>"+
	 "<div id='feedback2Animatedtrack'   style='margin:0px 0px 0px 100%; width:100%;height:6px;position:relative;'>"+
	 "<i id='feedback2UIStar' class ='twopxShadow AbPosition TOP LEFT BGcolorXCX fa fa-star' style ='font-size:x-large;height:25px;width:25px;padding:10px;text-align:center;margin:-20px 0px 0px -13px'></i>"+
	 "<p class ='AbPosition TOP LEFT' style ='color:gray;text-align:center;width:70px;font-size:medium;margin:30px 0px 0px -25px; ' '>"+Adpname+"</p>"+
	 "<div id='feedback2Animatedtrack'   style='margin:0px 0px 0px 100%;  height:8px;position:relative;'>"+
	 "<p class ='AbPosition TOP LEFT' style ='color:gray;text-align:center;width:70px;font-size:medium;margin:30px 0px 0px -30px; '>"+Offerpname+"</p>"+
	 "<i id='feedback1UIStar' class ='twopxShadow AbPosition TOP LEFT BGcolorXCX fa fa-star' style ='font-size:x-large;height:25px;width:25px;padding:10px;text-align:center;margin:-20px 0px 0px -18px'></i>"+
	 "</div></div> </div> ";
	 
	 
	 
	 var x = { fafaedit_fafaoffer : document.getElementById("fafaedit_fafaoffer"),
	           trackToPayment : document.getElementById("aggtoPaymentAnimatedtrack"),
	           Payment : document.getElementById("AggPaymentxx"),
			   track1Feed : document.getElementById("paymentFirstFeedbackAnimatedtrack"),
			   feedback1 : document.getElementById("feedback1UIStar"),
			   track2Feed : document.getElementById("feedback2Animatedtrack"),
			   feedback2 : document.getElementById("feedback2UIStar"),
			   DoneTrack : document.getElementById("DoneTrack"),
			   DoneUI : document.getElementById("AggDoneUI")
	          }
	 
	 return x;
	 
 }

function FeedbackFormFunction(OBJECT){
	
 
   var aaaa = {thisState:CurrentState,id:OBJECT.offer.id,scrollpos:Container.screenTop}
   history.pushState(aaaa,null,null);
 
   
	     $(Container).stop().animate({scrollTop:0}, 100, 'swing', function() { 
         });
	
  
   
        var ID = OBJECT.offer.id;		
		var ThisUsers  = FirstUserSecondUser(OBJECT.offer.poster,OBJECT.adobject.poster);	
		var Feedback = {comment:"",Score:0,reciverID:ThisUsers.SecondUser.uid} 
		var str_1 = "";
		
		if(OBJECT.adobject.poster.uid == UserID){
			
			str_1 = "Provide a feedback for ";
			
		}else if(OBJECT.offer.poster.uid == UserID){
			str_1 = "To request for feedback you need to provide feedback for the client first.";
		}
		
			
		   Container.innerHTML = "<div style='text-align:center;padding:5%;'>"+str_1+ 
		"<div id='JobposterimageDiv' style='width:100px;height:100px;border-radius:50%;overflow:hidden;margin:20px auto 20px auto;box-shadow: 2px 2px 2px gray;'><img style='width:100px;height:100px;' src='"+GetSMALLimg(ThisUsers.SecondUser.proimg)+"'></div>"+
		"<div style='font-size:large;font-weight:bolder;width:100%;text-align:center'>"+ThisUsers.SecondUser.name+"</div>"+
		"<div style='font-size:40px;width:100%;text-align:center;margin:20px 0px 20px 0px;'><i id='Star1' class='fa fa-star-o'></i>"
		+"<i id='Star2' class='fa fa-star-o'></i><i id='Star3' class='fa fa-star-o'></i><i id='Star4' class='fa fa-star-o'></i>"
		+"<i id='Star5' class='fa fa-star-o'></i></div></div>"
		+"<textarea id='"+ID+"InputFormClass' class='InputFormClass' style='height:150px;width:80%;margin:0px 10% 5px 10%'></textarea>"
		+"<br><p id='"+ID+"buttonsend' class='fa fa-send' style='font-size:xx-large;color:#0099e6;width:100%;text-align:center;'></p></div>";
		
	  			
	   
	
	    var Start1 = document.getElementById("Star1");
		 var Start2 = document.getElementById("Star2");
		  var Start3 = document.getElementById("Star3");
		   var Start4 = document.getElementById("Star4");
		    var Start5 = document.getElementById("Star5");
	
		var starArray = [Start1,Start2,Start3,Start4,Start5];
		
		for(var count=0;count<starArray.length;count++){
			starArray[count].onclick = function(){
				Feedback.Score = parseInt(this.id.split("r")[1]);       	
				  for(var count=0;count<starArray.length;count++){
				      if(count<Feedback.Score){
						  starArray[count].style.color = "#FFD700";
						  starArray[count].className = "fa fa-star";	
                      					  
					  }else{
						  starArray[count].style.color = "black";
						  starArray[count].className = "fa fa-star-o";	
					  }
				
				  }
			}
		} // Star loop ending
		
		
		
	var InputFormClass = document.getElementById(ID+"InputFormClass");
	 
		
	var buttonsend = document.getElementById(ID+"buttonsend"); 
	buttonsend.onclick = function(){
		
		    
		    if(InputFormClass.value.length < 5 && Feedback.score > 0){return;}
			Feedback.comment = InputFormClass.value;
			Feedback.sendbutton = this;
		    SaveFeedback(OBJECT,Feedback);		
		
	}	
	
	  InputFormClass.addEventListener("keyup", function(event) {
             event.preventDefault();
	         if (event.keyCode === 13) {
				  $(buttonsend).click();
              }
          });	
		
		
		

	
	
	
	
}


function SaveFeedback(OBJECT,Feedback){	  
		
		     Feedback.sendbutton.disabled = true;
             LoaderON();  
		
					var Request = new FormData();
					Request.append('UID_post', UserID);	
					Request.append('offerID_post',OBJECT.offer.id);
					Request.append('Comment_post',Feedback.comment);
					Request.append('score_post',Feedback.Score);
					Request.append('reciverID_post',Feedback.reciverID);
					Request.append('What_to_do_Post', 'ProvideFeedback_Offer');
			        var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
				    xhr.onreadystatechange = function() {
						
                    Feedback.sendbutton.disabled = false;					
					
                    LoaderON();
						
                    if (this.readyState == 4 && this.status == 200) {
						
						LoaderOFF();    
						
						  if(this.responseText){  //console.log(this.responseText);
							   var data = JSON.parse(this.responseText);
							    OBJECT.offer.feedbacks = data;
								    FeedConfirm();
						  }
				      
			
                       }
					   
					   
                    };  
	
	
	
	function FeedConfirm(){
		
		                  
		                  ConfirmAnimation();	
						  Container.scrollTop = 0;
                          MainMenuSwitcher('ApplicationFullView',null,OBJECT.offer.id); 
		                  Feedback.sendbutton.disabled = true;
                          
	
						
		
		
		
	}
	
	
	
}



function CallUser(a){
	
	window.location= "tel:"+ a;
	
	
}
 	
	 
function SaveAgreement(OBJECT,AcceptButton){
	
	    AcceptButton.onclick = function(){}
	    BackColorAnimator(AcceptButton);
	       LoaderON();
	
		            var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('OfferID_Post',OBJECT.offer.id);
					Request.append('What_to_do_Post','CreateAggrement');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					 xhr.onreadystatechange = function() {
                     LoaderOFF();
						
						
						
                    if (this.readyState == 4 && this.status == 200) {
						 
					   var data = JSON.parse(this.responseText);
						 
					     if(data && data.id){  
					     
						   ConfirmAnimation(); 
						   MyAggOBJECTS = [];
						   Container.scrollTop = 0;
						   MainMenuSwitcher("ApplicationFullView","Donsave",data.id);
						 
					      }
				     
					   
                       }
                    };  
	
	
	
}


function FindAggrementsFromArray(ID){
	
   var OBJECT = null;
	

		
		for(var Count = 0; Count < MyAggOBJECTS.length ; Count++){
			
			
			
				if(MyAggOBJECTS[Count].offer.id == ID){
				OBJECT = MyAggOBJECTS[Count];
				return OBJECT;
				}
			
			
		}
		
		
	
		
			
	
	
	return OBJECT;
	
	
}


function FindProfileFromArray(ID){
	
   var OBJECT = null;
	

		
		for(var Count = 0; Count < ProfileOBJECTS.length ; Count++){
						
				if(ProfileOBJECTS[Count].uid == ID){
				OBJECT = ProfileOBJECTS[Count];
				return OBJECT;
				}
			
			
		}
		
		
	
		
			
	
	
	return OBJECT;
	
	
}



function GenerateMyAds(){

	
	if(MyAdOBJECTS.length > 0){
		
		for(var count=0;count<MyAdOBJECTS.length;count++){
			
			AdColumnUI(MyAdOBJECTS[count],Container);
			//console.log(MyAdOBJECTS[count]);
			
		}
		
		
	}else{
		
		 
		 Container.innerHTML="<h3 style='padding:30px;text-align:center;'>You have no ads</h3>";
		 
	}
	 
	
	LoaderOFF();
	
	
}


function GenerateSearchAds(){
	
	 var Request = new FormData();
	 Request.append('UID_post',UserID);
	 Request.append('What_to_do_Post','last_SearchAds_open_time');
	 var xhr = new XMLHttpRequest();
	 xhr.open('POST', pslink+'server.php', true);
	 xhr.send(Request);
	
	 jobCount = 0;
     JobSearchNotification.style.display = "none";

     	LoaderOFF();
	
	if(SearchAdOBJECTS.length > 0){
		
		for(var count=0;count<SearchAdOBJECTS.length;count++){
			
			AdColumnUI(SearchAdOBJECTS[count],Container);
			
		}
		
	
		
		
	}else{
		
			Container.innerHTML="<h3 style='padding:30px;text-align:center;'>No available Ads</h3>";
		
		
	}
	
	 	var IsLoad = false;
		
	    Container.onscroll = function (){	  
		var OverHeight = this.scrollTop+window.innerHeight; 
		if(OverHeight >= this.scrollHeight && IsLoad == false){	 
		   IsLoad = true; 
		   
		            LoaderON();
                    var LastTime = SearchAdOBJECTS[SearchAdOBJECTS.length-1].updatedTime;
		
		            var NextMessages = new FormData();
	                NextMessages.append('UID_post', UserID);	
                    NextMessages.append('LastTime_Post', LastTime);					
					NextMessages.append('What_to_do_Post', 'GetMoreSearchAds');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', pslink+'server.php', true);
					xhr2.send(NextMessages);
					  xhr2.onreadystatechange = function() {   LoaderOFF();
                    if (this.readyState == 4 && this.status == 200) {
						
						if(!this.responseText){							
							return;
						}else{
		
					       var data = JSON.parse(this.responseText);
					       
						   for(var count=0;count<data.length;count++){
			
			                   SearchAdOBJECTS.push(data[count]);
			                    AdColumnUI(data[count],Container);
		                     }
					        	if(data.length==0){
									 IsLoad = true; 
								}else{
									 IsLoad = false; 
								}
			
                           }
						
					     
			
                           }
                       };  
            
		}
    } 
	
	
}


function GenerateAgreements(){
	 		   

    var AggS = MyAggOBJECTS;
	    AggS = AggS.sort(function(a,b){ a = new Date(a.aggrement.postedTime);  b = new Date(b.aggrement.postedTime); return  b - a ; } ); 
	
	if(AggS.length > 0){
		
		for(var count=0;count<AggS.length;count++){
			
			AggrementsColumnUI(AggS[count],Container);
		}
		
		LoaderOFF();
		
		
	}else{
		
		            LoaderON();
		            var Request = new FormData();
					Request.append('UID_post',UserID); 
					Request.append('What_to_do_Post','AGG_NewUpdate');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);		
					xhr.onreadystatechange = function() {   LoaderOFF();
                    if (this.readyState == 4 && this.status == 200) {
						
						if(!this.responseText){							
							return;
						}else{
						 
		                       var data = JSON.parse(this.responseText); 
						       MyAggOBJECTS = data;
					           if(MyAggOBJECTS.length <= 0){
								   	Container.innerHTML="<h3 style='padding:30px;text-align:center;'>You have no Agreements</h3>";
							   }else{
								   GenerateAgreements();
								    return;
							   }
			
                           }
						
					     
			
                           }
                       };  
					   
		
	
		
		
	}
	
 
	
	
}

 




function AggrementsColumnUI(OBJECT,con){
	
	
	var adcolumn = document.createElement("DIV");
	var ThisUsers = FirstUserSecondUser(OBJECT.offer.poster,OBJECT.adobject.poster);
	var x = "";
	var Duedate = DateDiffFunctionInDAYS(OBJECT.adobject.duedate)+ " days remaining"; //console.log(OBJECT.adobject.duedate);
	var TITLE = OBJECT.adobject.title;
	var Name = "Agreement between you and <br> "+ ThisUsers.SecondUser.name;
	
	if(UserID == OBJECT.offer.poster.uid){
		x =  "<p class='AbPosition BOTTOM RIGHT' style='font-size:large;margin:5px'>JOB</p> ";
	}
	
	if(OBJECT.offer.state == "DONE" && OBJECT.offer.feedbacks.length <= 2){
		x =  "<p class='AbPosition BOTTOM RIGHT BGcolorRed' style='border-radius:5px;"+
		"font-size:large;padding:5px;margin:5px;font-weight:bolder;'>Pending</p> ";
	}
	
	if(OBJECT.offer.state == "DONE" && OBJECT.offer.feedbacks.length > 1 && OBJECT.adobject.state != 'online'){
		x =  "<p class='AbPosition BOTTOM RIGHT BGcolor' style='border-radius:5px;"+
		"padding:5px;margin:5px;font-weight:bolder;'>Completed</p> ";
	}
	
	
	if(OBJECT.expired){Duedate = "0 days remaining"}
	
	adcolumn.className = "adcolumn notseen";
	adcolumn.id = OBJECT.offer.id;
	adcolumn.name = OBJECT.aggrement.id;
	adcolumn.style.height = "100px";
	adcolumn.style.paddingTop = "5px";
	adcolumn.style.borderRadius = "5px";
	adcolumn.innerHTML = "<p class='AbPosition TOP RIGHT' style='font-size:small;margin:5px'> "+Duedate+"</p> <i class='AbPosition BOTTOM LEFT fa fa-handshake-o BGcolor' style='margin:0px 0px 8px 17px;font-size:large;padding:5px;border-radius:50%;box-shadow: 1px 1px 1px gray;'></i>" + x 
	+"<div style='width:50px;height:50px;border-radius:50%;overflow:hidden;position:absolute;margin:10px;box-shadow: 2px 2px 2px gray;'><img  src='"+GetSMALLimg(ThisUsers.SecondUser.proimg)+"' style='width:50px;height:50px;' ></div>"
		+ "<div class='messangerName' style='font-weight:bolder'>"+TITLE+"</div> <div class='messangerText'>"+Name+"</div> ";
	
	if(OBJECT.reciverID){
	   con.insertBefore(adcolumn, con.childNodes[0]); 
        adcolumn.style.fontWeight = "900";
	   OBJECT.reciverID = null;
	}else{
	   con.appendChild(adcolumn);
	}
	
	adcolumn.onclick = function(){
		MainMenuSwitcher('ApplicationFullView',null,OBJECT.offer.id); 
	}
	
	  
	if(OBJECT.aggrement.readunread){
	   adcolumn.className = "adcolumn seenstate";		
	}
	
	//console.log(OBJECT.aggrement);
	
}


function MessangerColumnsUI(OBJECT,con){
	
	if(!OBJECT.lastMessage){
		
		return;
	}
	
	OBJECT.lastMessage = AdminPreMessages(OBJECT.lastMessage);  
	
	var adcolumn = document.createElement("DIV"); adcolumn.className = "adcolumn notseen";
	var ThisUsers = FirstUserSecondUser(OBJECT.offer.poster,OBJECT.adobject.poster);
	var x = "";
	var Duedate = DateDiffFunctionInDAYS(OBJECT.adobject.duedate)+ " days remaining";;
	var Name = ThisUsers.SecondUser.name;
	var LastMessage = "";
	
	var LastMessage_send_by = "";
	
	if(OBJECT.lastMessage.senderID){
	if(UserID == OBJECT.lastMessage.senderID){  LastMessage_send_by ="You";  }else{ LastMessage_send_by = ThisUsers.SecondUser.name.split(" ")[0]; }
	if(OBJECT.lastMessage.senderID.includes('Hirekoro')){ LastMessage_send_by = 'Hirekoro'; }
	
	}else{
		LastMessage_send_by = 'Hirekoro';
	}
	
	if(OBJECT.aggrement.boldmessagefor == "both"){
		adcolumn.style.fontWeight = "900";
		LastMessage = "New Agreement !";
	}else if (UserID == OBJECT.aggrement.boldmessagefor){
		
		LastMessage = LastMessage_send_by+": "+ AdminPreMessages(OBJECT.lastMessage.message);
		adcolumn.style.fontWeight = "900";
	}else{
		LastMessage = LastMessage_send_by+": "+ AdminPreMessages(OBJECT.lastMessage.message);
		adcolumn.className = "adcolumn seenstate";
	}
	
	if(UserID == OBJECT.offer.poster.uid){
		x =  "<p class='AbPosition BOTTOM RIGHT' style='font-size:large;margin:2px'>JOB</p> ";
	}
	
	
	
	adcolumn.id = OBJECT.offer.id;
	adcolumn.name = OBJECT.aggrement.id;
	adcolumn.style.height = "90px";
	adcolumn.innerHTML = "<p class='AbPosition TOP RIGHT' style='font-size:small;margin:2px'> "+Duedate+"</p>" + x 
	+"<div style='width:50px;height:50px;border-radius:50%;overflow:hidden;position:absolute;margin:10px;box-shadow: 2px 2px 2px gray;'><img style='width:50px;height:50px;' src='"+GetSMALLimg(ThisUsers.SecondUser.proimg)+"'></div>"
		+ "<div class='messangerName'>"+Name+"</div> <div class='messangerText'>"+LastMessage+"</div>";
	
	con.appendChild(adcolumn);
	
	adcolumn.onclick = function(){
		MainMenuSwitcher('OpenMessage',null,OBJECT);
	
	} 
	
}




  
  
  
 function OpenMessage(OBJECT){
	 
	 var ThisUsers  = FirstUserSecondUser(OBJECT.offer.poster,OBJECT.adobject.poster);
	 
	 //console.log(OBJECT.aggrement.boldmessagefor);
	 
	if(OBJECT.aggrement.boldmessagefor.includes("both")){
		            var NextMessages = new FormData();
	                NextMessages.append('UID_post', UserID);
					NextMessages.append('aggrementID_Post', OBJECT.aggrement.id);	
                    NextMessages.append('SecondUID', ThisUsers.SecondUser.uid);					
					NextMessages.append('What_to_do_Post', 'UpdateMessage_SEEN');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', pslink+'server.php', true);
					xhr2.send(NextMessages);
		
	}else if(OBJECT.aggrement.boldmessagefor == UserID){
		            var NextMessages = new FormData();
	                NextMessages.append('UID_post', UserID);
					NextMessages.append('aggrementID_Post', OBJECT.aggrement.id);	
                    NextMessages.append('SecondUID', "none");				
					NextMessages.append('What_to_do_Post', 'UpdateMessage_SEEN');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', pslink+'server.php', true);
					xhr2.send(NextMessages);
		
	}
	
	OBJECT.aggrement.boldmessagefor = "";
	 
	document.body.style.overflow = "hidden";
	Container.innerHTML = "";
	
	var NewMessage = {id:"",message:"",img:[],postedTime:""}
	
	var id = OBJECT.offer.id;
	Messageinputcon.style.display = "block";
	MessengerOpener.style.display = "none";

	MessageInputFormClass = document.getElementById("MessageInputFormClass");
	Messagebuttonsend = document.getElementById("Messagebuttonsend"); 
	Messagefileselect = document.getElementById("Messagefileselect");
	 
	MessageInputFormClass.onfocus = function(){
		Messageinputcon.style.width = '45%';
	}
    
	
	Messagebuttonsend.onclick = function(){
		if(MessageInputFormClass.value.length > 0){
			NewMessage.id = uniqid();
			NewMessage.message = MessageInputFormClass.value;
			NewMessage.postedTime = new Date();		
			FunctionSaveMessage(OBJECT,NewMessage);
		}
	}	
	
	  MessageInputFormClass.addEventListener("keyup", function(event) {
          event.preventDefault();
	         if (event.keyCode === 13) {
				  $(Messagebuttonsend).click();
              }
          });
	
    var GetUserNot = firebase.database().ref().child(ThisUsers.SecondUser.uid);
	var timeout = null;
	MessageInputFormClass.oninput = function(){
		
		  
		  GetUserNot.set({writerName:UserData.name.split(" ")[0],
		  MessagesCoverID:OBJECT.aggrement.id});		  
		    clearTimeout(timeout); 
            timeout = setTimeout(function () {
            GetUserNot.set({writerName:"none",
		     MessagesCoverID:OBJECT.aggrement.id});
            }, 200);
		
	}	
		  
    var hiddenput= document.createElement("INPUT");
	hiddenput.type = "file";
	hiddenput.multiple = true;
	hiddenput.style.visibility ='hidden';
	hiddenput.onchange = function (e){
	NewMessage.img = [];	
	var FileLimit = e.target.files.length;
	
	    if( FileLimit > UploadedFileLimit){
	  
	     FileLimit = UploadedFileLimit;
	  
	    }
		
	    var count = 0;
	    for(count; count < FileLimit ; count ++){
		   
			NewMessage.img.push(e.target.files[count]);
		  
		  
	     }
 
   
	   e = null;
	   MessageInputFormClass.focus(); 
	   Messagefileselect.innerHTML = FileLimit;
	   Messagefileselect.style.marginRight = "-5px";
	}
		
	Container.appendChild(hiddenput);
	
	Messagefileselect.onclick = function(){
		$(hiddenput).click();
	}	
	   
	   
       document.getElementById("gotoAGG").onclick = function(){
		   MainMenuSwitcher("ApplicationFullView",null,OBJECT.offer.id);
	   }
	   LoadMessages(OBJECT);
	 
 }
 

 
 
  
function FunctionSaveMessage(OBJECT,MsgOBJ){
	 
	 
	var ThisUsers  = FirstUserSecondUser(OBJECT.offer.poster,OBJECT.adobject.poster);	 
	var	InputField = document.getElementById("MessageInputFormClass"); 
	var MessagesCover = document.getElementById(OBJECT.aggrement.id + "MessageCover"); 
	
	var Msgel = MyMessageUI(MsgOBJ);
	MsgOBJ.messageUI = true;
	Msgel.id = MsgOBJ.id;	
	MessagesCover.appendChild(Msgel); 
	Messageinputcon.style.width = '20%';
    InputField.value = "";	
	
	 $(Container).animate({ scrollTop: Container.scrollHeight }, 300);
	 
	 
	  var ImageSavedCount = 0;
	  var imgaraay = [];
	 
	 	for(var count = 0 ; count < MsgOBJ.img.length ; count++){
					
					
					 MsgOBJ.img[count].NEWURL = Msgel.id + uniqid() + MsgOBJ.img[count].name;
					 
					  var imgOBJ = FileMetaConCreate(MsgOBJ.img[count].NEWURL ,MsgOBJ.img[count].name,"",MsgOBJ.img[count]);
					 imgaraay.push(imgOBJ);
					  
					 var SaveMainAdstoRef = firebase.storage().ref(MsgOBJ.img[count].NEWURL);		
                     SaveMainAdstoRef.put(MsgOBJ.img[count]).then(function(snapshot) {
						 
						 MetaUrlFinder(imgaraay,snapshot);
					       
						 ImageSavedCount++;	 
						 if(ImageSavedCount == MsgOBJ.img.length){
							 LoaderOFF(); 
                             MsgOBJ.img = []; 					
							 
                            							 
							 
                             setTimeout(function(){	 
                     SaveMessageData(); 
					 GetFileFromCloud(imgaraay,Msgel.id+"MessageImageContainer",Msgel.id+"MessageFileContainer"); 	
                             }, ImageSavedCount*500);
							 
							 
						 }
						
						 
					 }); 
					
				  			
				   
		    }
	 
	 
	  if(MsgOBJ.img.length == 0){
		  
		 SaveMessageData();  
	  }
		 
		  
	         function SaveMessageData(){
	 
	 
	            
                    var MessageForm = new FormData();
					MessageForm.append('UID_post', UserID);
					MessageForm.append('MsgID_Post', MsgOBJ.id);
					MessageForm.append('aggrementID_Post', OBJECT.aggrement.id);
					MessageForm.append('reciverID_Post', ThisUsers.SecondUser.uid);	
                    MessageForm.append('message_Post', MsgOBJ.message);					
					MessageForm.append('What_to_do_Post', 'SendaMessage');
					var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(MessageForm);
					xhr.onreadystatechange = function() {
                    if (this.readyState == 4 && this.status == 200) {					
					 
					  
					          if(!this.responseText){
				                					   
                              }
				             else{
								 
						document.getElementById("Messagefileselect").innerHTML = "0";		 
								 var data = JSON.parse(this.responseText);
								 if(data.id){
		                for(var count=0;count<MyAggOBJECTS.length;count++){
						if(MyAggOBJECTS[count].aggrement.id == OBJECT.aggrement.id){
					    var GetOBJECT = MyAggOBJECTS[count];
						MyAggOBJECTS.splice(count,1);						
						GetOBJECT.aggrement.updatedTime = data.postedTime;
                        GetOBJECT.lastMessage.message = data.message;	 
                        GetOBJECT.lastMessage.senderID = data.poster.uid;
						GetOBJECT.aggrement.boldmessagefor = "";
						MyAggOBJECTS.splice(0,0,GetOBJECT);
						return GetOBJECT;
		                                           }
		                                   }
									 return;
									 
								 }
								 var newel = document.getElementById(Msgel.id+"MessageImageContainer"); 
									 newel.style.background = "red"; 
								     InputField.value = MsgOBJ.message;	
									 Messageinputcon.style.width = '45%';
				             }
					   
			
                           }
                     };
            }
	 

	 
	 
 } 
 
 

 
 
 
function MyMessageUI(MsgObj){  
	
   var el = document.createElement("DIV");
   el.style.width = "auto"; 
   el.id = MsgObj.id;
   el.innerHTML = "<div class='mymsgUI' >"+MsgObj.message
   +"<div id='"+MsgObj.id+"MessageFileContainer'></div><div id='"+MsgObj.id+"MessageImageContainer' ></div></div>";
   
   return el;
   	
} 


function AdminMessage(MsgObj){  
	
   var el = document.createElement("DIV");
   el.style.width = "auto"; 
    el.id = MsgObj.id;
   el.innerHTML = "<div class='AdminMessage'>"+
   "<div class='BGcolor' style='font-weight:bolder;margin:-25px -15px 0px 0px;height:20px;width:20px;position:relative;float:right;border-radius:50%'"+ 
   "class='inputImgdiv'>H</div> Hirekoro: "+AdminPreMessages(MsgObj.message)+" <div id='"+MsgObj.id+"MessageFileContainer'></div><div id='"+MsgObj.id+"MessageImageContainer' ></div></div>";
   
   return el;
   	
} 


function AdminPreMessages(str){
	
		var messege = str;
		
		switch(messege){		

		
	case "AdminM1"      : 
        messege = "<i class='textjustified'>Both parties need to exchange feedbacks to complete the agreement. We give and always will give priority to client satisfaction above all , if the client is not satisfied with the work he/she can always request for refund (If payment is not released by the client)</i>";
	break;
	case "AdminM2"      : 
        messege = "<i class='textjustified'>New aggrement created! Both of you are now Connected. You can now check your agreement progress , call using phone number provided on agreement progress page , send messages in realtime , share file and images</i>";
	break;
	case "AdminM3"      : 
        messege = "This is the 3rd messege";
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


 
 function OtherMessageUI(MsgObj){

   
	
   var el = document.createElement("DIV");
   el.style.width = "auto"; 
   el.id = MsgObj.id;
   el.innerHTML = "<div  class='OthermsgUI' ><div style='margin:-20px -10px 0px 0px;height:15px;width:15px;position:relative;float:right'"+ 
   "class='inputImgdiv'><img style='height:15px;width:15px;' src='"+GetSMALLimg(MsgObj.poster.proimg)+"'></div>"+MsgObj.message+" <div id='"+MsgObj.id+"MessageFileContainer'></div><div id='"+MsgObj.id+"MessageImageContainer' ></div></div>";
        
     
   
   return el;
   	
} 
 
 function LoadMessages(OBJECT){
	 
	    LoaderON();   //console.log(AllMessegeCache);
		
	  var MessagesCover = document.createElement("DIV");
	  MessagesCover.id = OBJECT.aggrement.id + "MessageCover";
      Container.appendChild(MessagesCover);  
	  
	  for(var count = 0;count< AllMessegeCache.length; count++){
		  
		     if(AllMessegeCache[count].id == OBJECT.aggrement.id){   //console.log("FromCache");
				 RearrangeMessagesByDate(AllMessegeCache[count].messeges);
				 LoaderOFF(); return;
			 }
		  
	  }
     
	 //console.log("Downloading");
	                var MessageForm = new FormData();
					MessageForm.append('UID_post', UserID);
					MessageForm.append('aggrementID_Post', OBJECT.aggrement.id);					
					MessageForm.append('What_to_do_Post', 'Get10Messages');
					var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(MessageForm);
					xhr.onreadystatechange = function() {
                     
					 LoaderOFF();
						
                    if (this.readyState == 4 && this.status == 200) {
						
						
						
						if(!this.responseText){
							
							return;
						}else{
						 
						   
					       var data = JSON.parse(this.responseText);
					       RearrangeMessagesByDate(data);
						   
						   var Exists = false;
						   
						    for(var count = 0;count< AllMessegeCache.length; count++){
		  
		                        if(AllMessegeCache[count].id == OBJECT.aggrement.id){
				                    Exists = true;
			                    }
		  
	                        }
							
							if(Exists == false){
								
								 var GG = {id:OBJECT.aggrement.id , messeges:data}
						         AllMessegeCache.push(GG);
								
							}
					       
						  
			
                           }
						   
					    }
                     };
	 
	 
	 
	  
	
	function PushImagesToMessages(MessageOBJ){
 
	   GetFileFromCloud(MessageOBJ.Images,MessageOBJ.id+"MessageImageContainer",MessageOBJ.id+"MessageFileContainer");
   	
	  }
	  
	function RearrangeMessagesByDate(data){
		
	 		 
				 for(var count = 0 ; count < data.length ; count ++){
								   
		            if(data[count].poster == 'Hirekoro'){
									   
					      var Msgel = AdminMessage(data[count]);
	                      Msgel.id = data[count].id;	
									
	             }else{
				            
						  if(UserID == data[count].poster.uid){
						  var Msgel = MyMessageUI(data[count]);
	                      Msgel.id = data[count].id;	
	                                
									 
					  }else{
									 
						  var Msgel = OtherMessageUI(data[count]);
	                      Msgel.id = data[count].id;	
	                              
									 
						   }
	    		   }
                              		
				
                            MessagesCover.insertBefore(Msgel, MessagesCover.childNodes[0]);
                             			
                            PushImagesToMessages(data[count]);
                   							 
								
					}
							   
							    setTimeout(function(){ 
                                $(Container).animate({ scrollTop: Container.scrollHeight }, 300);
								}, 1000);
							  
			 
		
	}  
	 
	
 }

function AdColumnUI(AdObject,con){
	
 
	var title = AdObject.title;
	var address = toTitleCase(AdObject.address); 
	var price = AdObject.budget;
	var timeleft = DateDiffFunctionInDAYS(AdObject.duedate)+ " days remaining";
	var applications = AdObject.ApplicationNumber;
	var comments = AdObject.commentNumber;   
	var postedTime = DateDiffFunction(AdObject.updatedTime)+" ago";
	
	
	if(AdObject.state == "online"){ 			
		var ApplyButtonHIML = "<button class ='adcolumnRightButton'>APPLY NOW</button>";
	}else{
		var ApplyButtonHIML = "<button class ='adcolumnRightButton'>ACCEPT</button>";		
	}
	 
	if(UserID == AdObject.poster.uid){ApplyButtonHIML = "";}
	
	var adcolumn = document.createElement("DIV");
	adcolumn.className = "adcolumn";
	adcolumn.id = AdObject.id;
	adcolumn.innerHTML = "<div style='width:55px;height:55px;border-radius:50%;overflow:hidden;position:absolute;margin:15px 5px 5px 5px;box-shadow: 2px 2px 2px gray;'><img src='"+GetSMALLimg(AdObject.poster.proimg)+"' style='width:55px;height:55px;' ></div>"
	
	+ "<button class ='adcolumnLeftButton'>"+price+"৳</button><div class='adcolumninfo'><div class='adcolumnTitle'>"+title+"</div><div class='adcolumnDes'><i class='fa fa-map-marker adColCons' style='color:red'></i>"
	
	+ address +"</div><div class='adcolumnDes' ><i class='fa fa-clock-o adColCons' ></i>"+timeleft+"</div><div id='"+AdObject.id+"applica' class='adcolumnDes' style='width:65%;font-size:medium'><i class='fa fa-drivers-license adColCons' ></i>"
	
	+ applications + " Applications</div><div id='"+AdObject.id+"comme' class='adcolumnDes' style='width:65%;font-size:medium'><i class='fa fa-comments adColCons' ></i>"+comments+" Comments</div>"+ApplyButtonHIML
	
	+ "<p class ='adcolumnpostedTime'>"+postedTime+"</p></div></div>"
	
	if(AdObject.reciverID){
		adcolumn.style.background = "#f2f2f2";
		con.insertBefore(adcolumn, con.childNodes[0]);
		AdObject.reciverID = null;
	}else{
	   con.appendChild(adcolumn);
	}
	
	if(AdObject.state != "online"){
		document.getElementById(AdObject.id+"applica").style.visibility = "hidden";
        document.getElementById(AdObject.id+"comme").innerHTML = "PRIVATE";	
        document.getElementById(AdObject.id+"comme").style.color = "red";			
		
	}
	
	
	adcolumn.onclick = function(){ 
		MainMenuSwitcher('AdFullView',null,this.id);
		
	}
	
}

function FindAdObjectFromArrays(AdID){
	
	var OBJECT = null;
	
	for(var count=0;count<SearchAdOBJECTS.length;count++){
		if(SearchAdOBJECTS[count].id == AdID){
			OBJECT = SearchAdOBJECTS[count];
		}	
	}
	
	if(!OBJECT){
		for(var count=0;count<MyAdOBJECTS.length;count++){
		if(MyAdOBJECTS[count].id == AdID){
			OBJECT = MyAdOBJECTS[count];
		}	
	  }
		
	}
	
	return OBJECT;
	
}

  

function AdFullView(AdID){
	
	var OBJECT = FindAdObjectFromArrays(AdID); 
	if(!OBJECT){		
		
		           
		            var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('AdID_post',AdID);
					Request.append('What_to_do_Post','GetSingleAd');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					 xhr.onreadystatechange = function() {    LoaderOFF();
                    if (this.readyState == 4 && this.status == 200) {
					
					   
					   if(!this.responseText){  
					     
						 alert("ERROR");
						
					   }
				       else{
						    
				           var data = JSON.parse(this.responseText);
						   OBJECT = data;
				           CreateUI();
				     
				       }
					  
			
                       }
                    };  
		
		
		
	}else{
		
		CreateUI();
		
	}
	
	 
	
	function CreateUI(){
		LoaderOFF();
		var Title = OBJECT.title;
		var Description = OBJECT.description;
		var Timeleft = DateDiffFunctionInDAYS(OBJECT.duedate);
		var Address =  toTitleCase(OBJECT.address) ;
		var appCount = OBJECT.ApplicationNumber;
		var comCount = OBJECT.commentNumber;
		var Budget = OBJECT.budget;
		var id = OBJECT.id;
		var tagableUsers = OBJECT.TagableUsers;
		
		if(UserData.UserCheck == true){
			
			var idshow = "<p class='BGcolorRed' style='text-align:center;background:red;padding:5px;'>AdID: "+id+"</p>";
			
		}else{
			
			var idshow = "";
			
		}
		
		Container.innerHTML = idshow+"<div class='AdFullView'><p id='adeditbutton' class='AbPosition TOP RIGHT' style='font-size:small;margin-top : 80px;margin-right : 10px'></p>" +
		"<div class='FullViewTitle textcenter'>"+Title+"</div>"+
		"<div class='postedby'>posted by <br><div id='JobposternameDiv'>"+OBJECT.poster.name+"</div></div>"+
		"<div id='JobposterimageDiv' style='width:70px;height:70px;border-radius:50%;overflow:hidden;margin:15px;box-shadow: 2px 2px 2px gray;'><img src='"+GetSMALLimg(OBJECT.poster.proimg)+"' style='width:70px;height:70px;'></div>"+
		"<div class='BudgetView'>" +
		"<div class='icon'>BUDGET</div>"+
		"<div class='budgettext'>"+Budget+"৳</div></div><br>"+
		"<table class='Centering' style='padding:0px 8px 0px 8px;width:95%;'>"+
		"<tr><td class='textcenter'><i class='fa fa-clock-o adColCons' ></i></td><td class='textred'>"+Timeleft+" days remaining</td></tr>"+
		"<tr><td class='textcenter'><i class='fa fa-drivers-license adColCons' ></i></td><td>"+appCount+" Applications</td></tr>"+
		"<tr><td class='textcenter'><i class='fa fa-comments adColCons' ></i></td><td>"+comCount+" Comments</td></tr>"+
		"<tr><td class='textcenter'><i class='fa fa-map-marker adColCons' style='color:red'></i></td><td class='textblue' onclick=MainMenuSwitcher('MapView',null,this.innerHTML)>"+Address+"</td></tr>"+ 
		"</table><table class='Centering' style='padding:0px 8px 0px 8px;width:95%;'>"+
		"<tr><th >JOB DETAILS</th></tr><tr><td class='textcenter'>"+Description+"</td></tr>"+ 
		"<th >FILES</th></tr><tr><td id='FileContainer'></td></tr>"+
		"<th >IMAGES</th></tr><tr><td><div id='ImageContainer'></div></td></tr>"+ 
		"</table><br>"+ 
		"<div id='OfferContainer2' class = 'AdViewBanner'>Applications</div><div id='OfferContainer'></div>"+
		"<button id='ApplyButton' class='ButtonMax BGcolorGreen'>Apply</button>"+
		"<div id='AdViewBannerComText' class = 'AdViewBanner'>Comments</div><div id='viewmorecomments' style='display:none;margin:20px 10px 5px 10px;text-align:center;width:auto;color:blue;'>View more comments</div>"+
		"<div id='CommentContainer'></div><div style='width:auto;height:auto;margin-top:20px;marginBottom:20px'>"+
		"<div id='"+id+"inputcon' class='inputcon'><div class='inputImgdiv'><img src='"+GetSMALLimg(UserData.proimg)+"'></div><input id='"+
		id+"InputFormClass' class='InputFormClass'><div id='mentionbox' style='width:100%;height:auto;padding:5px;'></div>"+
        "<div id='"+id+"buttonsend' class='Commentsend fa fa-send'></div><div id='"+id+"fileselect' class='CommentFile fa fa-upload'></div><div id='tagableDisplay'></div></div></div>";
		
	 	
	var JobposterimageDiv = document.getElementById("JobposterimageDiv");
	JobposterimageDiv.onclick = function(){
		MainMenuSwitcher("MyProfileButton",null,OBJECT.poster.uid);
	}	
	var JobposternameDiv = document.getElementById("JobposternameDiv");
	JobposternameDiv.onclick = function(){
		MainMenuSwitcher("MyProfileButton",null,OBJECT.poster.uid);
	}
 
	var adeditbutton = document.getElementById("adeditbutton");
	adeditbutton.onclick = function(){
		if(this.innerHTML=='Edit'){
			MainMenuSwitcher('CreateForm',null,OBJECT.id);
		}else{
			MainMenuSwitcher("ReportMainAd",null,OBJECT);
		}
	}
	
	
	var ImageContainer = document.getElementById("ImageContainer");
	
	var OfferContainer = document.getElementById("OfferContainer");
	OfferContainer.className = "ContainerX";
	
	var CommentContainer = document.getElementById("CommentContainer");
	
	var ApplyButton = document.getElementById("ApplyButton");
		
	ApplyButton.onclick = function(){
		    
		          
					   if(VeriScoreChecker() < 70){  
					     
						   var alertObj = CreateAlertMessage();
		                   alertObj.message.innerHTML = "You are not Verfied!";
		                   alertObj.YES.innerHTML = "Verify me";
						   alertObj.YES.onclick = function(){  
						       CloseAlertMessage();
							    MainMenuSwitcher("UpdateMyProfile",null,UserData);
						   }
						   alertObj.NO.innerHTML = "Exit";
						   alertObj.NO.onclick = function(){
							   CloseAlertMessage();
						   }
						
					   }
				       else{
						   
					        MainMenuSwitcher("CreateApplication",null,AdID);
						  
				     
				       }
					  
					   
                  
		   
		   
		   
	   }
	   
	   
	var CommentTemp = {comment:"",imgFiles:[],AdID : id}  
	   
	var InputFormClass = document.getElementById(id+"InputFormClass");
	InputFormClass.onfocus = function(){
		document.getElementById(id+"inputcon").style.width = '50%';  
	}
	
	 
	
	var tagableDisplay = document.getElementById("tagableDisplay");
	InputFormClass.oninput = function(){
		
		if(tagableUsers){
		var splitetTotalstring = InputFormClass.value.split(" ");
        var lastString = splitetTotalstring[splitetTotalstring.length-1];
        if(lastString){
			  tagableDisplay.innerHTML = "";
              for(var count=0;count<tagableUsers.length;count++){
				  
				  if(tagableUsers[count].name.includes(lastString)){
					  var x = document.createElement("DIV");
					  x.className = "paraBorder";
					  x.innerHTML = tagableUsers[count].name;
					  tagableDisplay.appendChild(x);
					  x.onclick = function(){
                          splitetTotalstring[splitetTotalstring.length-1] = this.innerHTML; 	
                          var res = splitetTotalstring.join(' '); 
                          InputFormClass.value = res;						  
						  InputFormClass.focus();						  	
						  tagableDisplay.innerHTML = "";
						  
					  }
				  }
				  
			  }		

             			  
			
		}		
		}
		
		
	}
	
	var SenderButton = document.getElementById(id+"buttonsend");
	SenderButton.disabled = false;
	SenderButton.onclick = function(){
		
		if(InputFormClass.value.length > 5 && SenderButton.disabled == false){					  
					      
                         				  
						  CommentTemp.comment = InputFormClass.value;
		                  SaveComment(CommentTemp,OBJECT);  
                   
					  
			       	
		           }
		
	}
	
   
	InputFormClass.addEventListener("keyup", function(event) {
    event.preventDefault();
	         if (event.keyCode === 13) {
				  $(SenderButton).click();
              }
    });
	
	
	var hiddenput= document.createElement("INPUT");
	hiddenput.type = "file";
	hiddenput.multiple = true;
	hiddenput.style.visibility ='hidden';
	hiddenput.onchange = function (e){
		
		CommentTemp.imgFiles = [];
	var FileLimit = e.target.files.length;
	
	    if( FileLimit > UploadedFileLimit){
	  
	     FileLimit = UploadedFileLimit;
	  
	    }
		
	    var count = 0;
	    for(count; count < FileLimit ; count ++){
		   
			CommentTemp.imgFiles.push(e.target.files[count]);
		  
		  
	     }
 
       document.getElementById(id+"fileselect").innerHTML = FileLimit;
	   document.getElementById(id+"fileselect").style.marginRight = "50px";
	   InputFormClass.focus();
	    
	   
	}
		
	Container.appendChild(hiddenput);
	
	var fileselect = document.getElementById(id+"fileselect");
	fileselect.onclick = function(){
		$(hiddenput).click();
	}		   
	   
        OBJECT_ID_Checker(OBJECT.id,Container,"AdID");  	
		ImageOfferCommentsLoader(ImageContainer,OfferContainer,CommentContainer,OBJECT)
		
	   if(OBJECT.state != "online" && OBJECT.state.includes(UserID)){
		   
		   
		            var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('GetUser_ID',OBJECT.state.split("_")[1]);
					Request.append('What_to_do_Post','GetHiremeUser');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					xhr.onreadystatechange = function() {
                    LoaderOFF();
						
                    if (this.readyState == 4 && this.status == 200) {
						
					   var data = JSON.parse(this.responseText);
					   OfferContainer.style.className = ""; 
					   OfferContainer.innerHTML = HiremeColum2(data);
					  
			
                       }
                    };  
					
		  
		  document.getElementById("OfferContainer2").innerHTML = "Private Job for";  
		  ApplyButton.innerHTML = "ACCEPT";
		  ApplyButton.onclick = function(){
			  
			   
			  var alertObj = CreateAlertMessage();
		alertObj.message.innerHTML = "Are you sure you want to accept this job?";
		alertObj.YES.onclick = function(){
			CloseAlertMessage();
			       
				 this.disabled = true;
			     LoaderON();
				 
			        var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('AdID_Post',OBJECT.id); 
					Request.append('AdPosterID_Post',OBJECT.poster.uid);
					Request.append('AdPrice_Post',Budget);
					Request.append('What_to_do_Post','CreateAggOffer');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					 xhr.onreadystatechange = function() {    LoaderOFF();
                    if (this.readyState == 4 && this.status == 200) {	
					 
					   if(!this.responseText){  
					     
						 alert("ERROR");
						 ApplyButton.disabled = false;
					   }
				       else{  
						   ConfirmAnimation();
				           var data = JSON.parse(this.responseText);
						   MyAggOBJECTS.unshift(data); 
						   MainMenuSwitcher("ApplicationFullView",null,data.offer.id);
						   
				     
				       }					   
				          
				     
				       }
					        
			 
                    };  
				   
				   
				   
				   
				   
			
		}
		alertObj.NO.onclick = function(){
			
			CloseAlertMessage();
			
		}
			  
	   
	   
	  
	   }
		  
		  
	  }	
		
		
	  if(UserID == OBJECT.poster.uid){
	  ApplyButton.className = "ButtonMax BGcolorRed";
	  ApplyButton.innerHTML = "DELETE";
	  ApplyButton.onclick =function(){
		var alertObj = CreateAlertMessage();
		alertObj.message.innerHTML = "Are you sure you want DELETE this Ad?";
		alertObj.YES.onclick = function(){
			CloseAlertMessage();
			        var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('AdID_post',OBJECT.id);
					Request.append('What_to_do_Post','DeleteAdByID');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					xhr.onreadystatechange = function() {
                    if (this.readyState == 4 && this.status == 200) {
					 
					        if(this.responseText.includes(OBJECT.id+"DELETED")){
								 location.reload(); 
							}
					   
			            }
					 };
			
		}
		alertObj.NO.onclick = function(){
			
			CloseAlertMessage();
			
		}
		  
	  }
	  adeditbutton.innerHTML = 'Edit';
	}else{	   
	
	             
	 
	                var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('AdID_post',OBJECT.id);
					Request.append('What_to_do_Post','allreadyoffered');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					xhr.onreadystatechange = function() {
                    if (this.readyState == 4 && this.status == 200) {
					 
					   if(this.responseText == UserID){ document.getElementById("ApplyButton").style.display = "none"; }
				     
			            }
					 };  
	   
	
	   
	   adeditbutton.innerHTML = 'Report';
	   
	  
	   
	}
	
	 
		
		
	}
	
}


function TagUserNames(comment,users){
	
	var arra = comment.split(" ");
	 
	for(var count=0;count<arra.length;count++){
		
		for(var count2=0;count2<users.length;count2++){
		if(arra[count] == users[count2].name){
			arra[count] = "<mark style='color:#0088cc;background:white;border-radius:2px;' onclick=MainMenuSwitcher('MyProfileButton',null,'"+users[count2].uid+"')>"+users[count2].name+"</mark>";
		}
		
		}
		 
	}
	
	comment = arra.join(' ');
 
	return comment;
	
}



function ReportMainAd(OBJECT){
	
	LoaderOFF();
	
	Container.innerHTML = "<div class='padding10'><p class='Label'>Why do you want to report?" 
	+ "<textarea id='ReportDes' class='InputFormClass' style='height:150px'></textarea>"
	+ "<button id='ReportSubmitButton' class='ButtonMax BGcolor' style='margin-top:50px;'>Submit Report</button></div>";
	
	var ReportSubmitButton = document.getElementById("ReportSubmitButton");
	var ReportDes = document.getElementById("ReportDes");
	
	
	ReportSubmitButton.onclick = function(){
		
		if(ReportDes.value.length>10){
			
			              var alertObj = CreateAlertMessage();
		                   alertObj.message.innerHTML = "Are you sure you want to report?";
		                   alertObj.YES.innerHTML = "Yes";
						   alertObj.YES.onclick = function(){  CloseAlertMessage();
							    window.history.back();
								SendAReport(ReportDes.value,"MainAdReported",OBJECT.id);
						   }
						   alertObj.NO.innerHTML = "No";
						   alertObj.NO.onclick = function(){
							   CloseAlertMessage();
							   window.history.back();
						   }
			
			
			
		}
		
	}
	
	
	
	
}


function ReportComment(CommentID){
	
	LoaderOFF();
	
	Container.innerHTML = "<div class='padding10'><p class='Label'>Why do you want to report?" 
	+ "<textarea id='ReportDes' class='InputFormClass' style='height:150px'></textarea>"
	+ "<button id='ReportSubmitButton' class='ButtonMax BGcolor' style='margin-top:50px;'>Submit Report</button>></div>";
	
	var ReportSubmitButton = document.getElementById("ReportSubmitButton");
	var ReportDes = document.getElementById("ReportDes");
	
	
	ReportSubmitButton.onclick = function(){
		
		if(ReportDes.value.length>10){
			
			              var alertObj = CreateAlertMessage();
		                   alertObj.message.innerHTML = "Are you sure you want to report?";
		                   alertObj.YES.innerHTML = "Yes";
						   alertObj.YES.onclick = function(){  CloseAlertMessage();
						        window.history.back();
								SendAReport(ReportDes.value,"commentReported",CommentID);
						   }
						   alertObj.NO.innerHTML = "No";
						   alertObj.NO.onclick = function(){
							   window.history.back();
							   CloseAlertMessage();
						   }
			
			
			
		}
		
	}
	
	
	
	
}


function ReportAgreement(OBJECT){
	
	LoaderOFF();
	
	Container.innerHTML = "<div class='padding10'><p class='Label'>Why do you want to report?" 
	+ "<textarea id='ReportDes' class='InputFormClass' style='height:150px'></textarea>"
	+ "<button id='ReportSubmitButton' class='ButtonMax BGcolor' style='margin-top:50px;'>Submit Report</button></div>";
	
	var ReportSubmitButton = document.getElementById("ReportSubmitButton");
	var ReportDes = document.getElementById("ReportDes");
	
	
	ReportSubmitButton.onclick = function(){
		
		if(ReportDes.value.length>10){
			
			              var alertObj = CreateAlertMessage();
		                   alertObj.message.innerHTML = "Are you sure you want to report?";
		                   alertObj.YES.innerHTML = "Yes";
						   alertObj.YES.onclick = function(){  CloseAlertMessage();
							    window.history.back();
								SendAReport(ReportDes.value,"aggrementReported",OBJECT.offer.id);
						   }
						   alertObj.NO.innerHTML = "No";
						   alertObj.NO.onclick = function(){
							   window.history.back();
							   CloseAlertMessage();
						   }
			
			
			
		}
		
	}
	
	
	
	
}


function SaveComment(CommentTemp,OBJECT){
	
	var SenderButton = document.getElementById(OBJECT.id+"buttonsend"); SenderButton.disabled = true;
    document.getElementById(CommentTemp.AdID+"fileselect").innerHTML = "0";
	var data;
	var InputFormClass = document.getElementById(CommentTemp.AdID+"InputFormClass");
	var x = InputFormClass.value;
	InputFormClass.value = '';
	
	var CommentContainer = document.getElementById("CommentContainer");
	if(CommentContainer.style.display=='none'){CommentContainer.style.display='block'}
	var AdViewBanner = document.getElementsByClassName("AdViewBanner");
	AdViewBanner[1].innerHTML = "Comments";
	
	
	
	var CommentDiv = document.createElement("DIV");
	CommentDiv.id = uniqid();	
	var CommentObj = {id : CommentDiv.id,postedTime:new Date(),comment:x,poster:{uid:UserID,proimg:UserData.proimg,name:UserData.name}}
	CreateCommentUI(CommentDiv,CommentObj,OBJECT)
	CommentContainer.appendChild(CommentDiv);
	
	 
	
	
	                var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('AdID_post',CommentTemp.AdID);
					Request.append('Comment_post',CommentTemp.comment);
					Request.append('What_to_do_Post','SaveComment');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					xhr.onreadystatechange = function() {
                   if (this.readyState == 4 && this.status == 200) {

                        data = JSON.parse(this.responseText); 						
					  
					   if(data.id){  
					     
						  if(CommentTemp.imgFiles.length <= 0){
							   return;
						   }
						   SaveImages();
						 
					   }else{
						   
						 InputFormClass.value = x;
						 CommentDiv.style.color = 'red';
						  
				     
				       }
					      
                       }      SenderButton.disabled = false;
                    };  
					
					
					
					
						function SaveImages(){
		
		   
	
	            var ImageSavedCount = 0;
				var imgaraay = [];
				
				
				
				for(var count = 0 ; count < CommentTemp.imgFiles.length ; count++){
					
					
					 CommentTemp.imgFiles[count].NEWURL = data.id + uniqid() + CommentTemp.imgFiles[count].name;
					  var imgOBJ = FileMetaConCreate(CommentTemp.imgFiles[count].NEWURL,CommentTemp.imgFiles[count].name,"",CommentTemp.imgFiles[count]);
					 imgaraay.push(imgOBJ);
					
					  
					 var SaveMainAdstoRef = firebase.storage().ref(CommentTemp.imgFiles[count].NEWURL);	
	
                     SaveMainAdstoRef.put(CommentTemp.imgFiles[count]).then(function(snapshot) {
						  
						  MetaUrlFinder(imgaraay,snapshot);
					       
						 ImageSavedCount++;	 
						 if(ImageSavedCount==CommentTemp.imgFiles.length){ 				 
							 CommentTemp.imgFiles = []; 
							  setTimeout(function(){	 
							 GetFileFromCloud(imgaraay,CommentObj.id+"CommentIMG",CommentObj.id+"CommentFile");
							  }, ImageSavedCount*500);
						 }
						
						 
					 });
					 
				 					
				   
				}
			
	
	
	}
	
	
}


function SaveCommentOffer(CommentTemp,OBJECT){
	
	var SenderButton = document.getElementById(OBJECT.offer.id+"buttonsend"); SenderButton.disabled = true;
    document.getElementById(CommentTemp.OfferID+"fileselect").innerHTML = "0";
	var data;
	var InputFormClass = document.getElementById(CommentTemp.OfferID+"InputFormClass");
	var x = InputFormClass.value;
	InputFormClass.value = '';
	
	
	var OfferCommentContainer = document.getElementById("OfferCommentContainer");  
	 
	var CommentDiv = document.createElement("DIV");
	CommentDiv.id = uniqid();	
	var CommentObj = {id : CommentDiv.id,postedTime:new Date(),comment:x,poster:{uid:UserID,proimg:UserData.proimg,name:UserData.name}}
	CreateCommentUI(CommentDiv,CommentObj,OBJECT.offer)
	OfferCommentContainer.appendChild(CommentDiv);
	
	var ThisUsers  = FirstUserSecondUser(OBJECT.offer.poster,OBJECT.adobject.poster);
	
	 
	 
	                var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('ReciverID',ThisUsers.SecondUser.uid);
					Request.append('OfferID_post',CommentTemp.OfferID);
					Request.append('Comment_post',CommentTemp.comment);
					Request.append('What_to_do_Post','SaveCommentOffer');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					xhr.onreadystatechange = function() {
                    if (this.readyState == 4 && this.status == 200) {

                        data = JSON.parse(this.responseText); 						
					  
					   if(data.id){  
					     
						  if(CommentTemp.imgFiles.length <= 0){
							   return;
						   }
						   SaveImages();
						 
					   }else{
						   
						 InputFormClass.value = x;
						 CommentDiv.style.color = 'red';
						  
				     
				       }
					      
                       }    
					   
					   SenderButton.disabled = false;
                    };  
					
					
					
					
						function SaveImages(){
		
		   
	
	            var ImageSavedCount = 0;
				var imgaraay = [];
				
				
				
				for(var count = 0 ; count < CommentTemp.imgFiles.length ; count++){
					
					
					 CommentTemp.imgFiles[count].NEWURL = data.id + uniqid() + CommentTemp.imgFiles[count].name;
					  var imgOBJ = FileMetaConCreate(CommentTemp.imgFiles[count].NEWURL,CommentTemp.imgFiles[count].name,"",CommentTemp.imgFiles[count]);
					 imgaraay.push(imgOBJ);
					
					  
					 var SaveMainAdstoRef = firebase.storage().ref(CommentTemp.imgFiles[count].NEWURL);	
	
                     SaveMainAdstoRef.put(CommentTemp.imgFiles[count]).then(function(snapshot) {
						  
						  MetaUrlFinder(imgaraay,snapshot);
					       
						 ImageSavedCount++;	 
						 if(ImageSavedCount==CommentTemp.imgFiles.length){ 				 
							 CommentTemp.imgFiles = []; 
							  setTimeout(function(){	 
							 GetFileFromCloud(imgaraay,CommentObj.id+"CommentIMG",CommentObj.id+"CommentFile");
							  }, ImageSavedCount*500);
						 }
						
						 
					 });
					 
				 					
				   
				}
			
	
	
	}
	
	
}


function ImageOfferCommentsLoader(ImageContainer,OfferContainer,CommentContainer,OBJECT){
	
	var data;
	
	var viewmorecomments = document.getElementById("viewmorecomments");
		
		            var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('AdID_post',OBJECT.id); 
					Request.append('state_post',OBJECT.state);	 
					Request.append('What_to_do_Post','External');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					 xhr.onreadystatechange = function() {
                    if (this.readyState == 4 && this.status == 200) {				
					 
					   if(!this.responseText){  
					     
						 alert("ERROR");
						
					   }
				       else{
						   
						 
				           data = JSON.parse(this.responseText);
						   OBJECT.External = data;  
				           CreateUI(); 
					       //console.log(data);
	                       GetFileFromCloud(data.Images, "ImageContainer", "FileContainer");
	    
				     
				       }
					  
			
                       }
                    };  
		

	
	
	function CreateUI(){
		
		 
	
		//console.log(data);
	
  
		
		var x = document.getElementsByClassName("AdViewBanner");
		
		
	  if(!OBJECT.state.includes(UserID)){		
		
		for(var count =0;count< data.Offers.length;count++){
			    
			CreateApplicationsUI(data.Offers[count],OfferContainer);
		}
		
		if(data.Offers.length<=0){
			OfferContainer.style.display = 'none';
			x[0].innerHTML = 'No Applications yet';
		}else{
			
			if(OBJECT.poster.uid == UserID){
				document.getElementById("ApplyButton").style.display = "none";
			}
			
			 var IsLoad = false; 
			 var LastTime = data.Offers[data.Offers.length-1].postedTime;
		
			 OfferContainer.onscroll = function (){	
			 var Overwidth = this.scrollLeft + window.innerWidth; 
		     if(Overwidth >= this.scrollWidth && IsLoad == false){	
			 IsLoad = true; 
			 
			                                var AllCommentsForm = new FormData();
					                         AllCommentsForm.append('UID_post', UserID);
					                         AllCommentsForm.append('LastReply_post_Time', LastTime);
					                         AllCommentsForm.append('What_to_do_Post', 'GetAllOffers');					
					                         AllCommentsForm.append('AdID_Post',OBJECT.id);
					                         var xhr = new XMLHttpRequest();
				                            	xhr.open('POST', pslink+'server.php', true);
					                           xhr.send(AllCommentsForm);
					                          xhr.onreadystatechange = function() {
                                               if (this.readyState == 4 && this.status == 200) {
					                            
												   
												   if(!this.responseText){
													   
													   
												   }else{  
													   var NewOffers = JSON.parse(this.responseText);
													   
													   	for(var count =0;count< NewOffers.length;count++){
			                                                CreateApplicationsUI(NewOffers[count],OfferContainer);
		 
		                                                }  //console.log(NewOffers.length);
													   if(NewOffers.length>0){
														    LastTime = NewOffers[NewOffers.length-1].postedTime;
														    IsLoad = false; 
														   
													   }else{
														   IsLoad = true; 
													   }
													   
													   
												   }
												   
											        }
											   
											     };
			    }
			 
			 }
			
		}
		
	}
		
	 
		
		for(var i =0;i< data.Comments.length;i++){
			    
			    
			        if(i > 5){	
					 
						var LastTime2 = data.Comments[data.Comments.length-2].postedTime; 
					
	                viewmorecomments.style.display = "block";
					viewmorecomments.onclick = function(){
					
						this.style.display = "none";
					
                           					var AllCommentsForm = new FormData();
					                         AllCommentsForm.append('UID_post', UserID);
					                         AllCommentsForm.append('LastReply_post_Time', LastTime2);
					                         AllCommentsForm.append('What_to_do_Post', 'GetAllComments');					
					                         AllCommentsForm.append('AdID_Post',OBJECT.id);
					                         var xhr = new XMLHttpRequest();
				                            	xhr.open('POST', pslink+'server.php', true);
					                           xhr.send(AllCommentsForm);
					                          xhr.onreadystatechange = function() {
                                               if (this.readyState == 4 && this.status == 200) {
					                            
												   
												   if(!this.responseText){
													   
													   
												   }else{
													   
									var dataViewAllComments = JSON.parse(this.responseText);
							
							   
							    for(var f = 0 ; f <dataViewAllComments.length ; f++){
									
									var Comment4 = document.createElement("DIV");
									 Comment4.id = dataViewAllComments[f].id;
									 CreateCommentUI(Comment4,dataViewAllComments[f],OBJECT);
	                                Comment4.style.margin = "5px 0px 5px 0px";
		                            CommentContainer.insertBefore(Comment4, CommentContainer.firstChild);						
									
							                         	}
							   
													   
												   }
												   
												   
								
					   
					                           
					                             }
                                             };
						   
						
						
					}
					
				
					
					break;
					
				}
			  
			  
			
		  var Comment = document.createElement("DIV");
		  Comment.id = data.Comments[i].id;
	      Comment.style.margin = "5px 0px 5px 0px";	
		  CreateCommentUI(Comment,data.Comments[i],OBJECT);
		  CommentContainer.insertBefore(Comment, CommentContainer.firstChild);
	     	   
					
			  
		         } // Ending of comment loop
		
		if(data.Comments.length<=0){
			CommentContainer.style.display = 'none';
			x[1].innerHTML = 'No Comments yet';
		}
		
	}
	
	
}

 

function CreateCommentUI(CommentDiv,CommentObj,OBJECT){
	
	
	if(UserData.UserCheck == true){
			
			var idshow = "<p class='BGcolorRed' style='text-align:center;background:red;padding:5px;'>CommentID : "+CommentObj.id+"</p>";
			
		}else{
			
			var idshow = "";
			
		}
	
	
    var TimeAgo = DateDiffFunction(CommentObj.postedTime)+" ago";
	CommentObj.comment = TagUserNames(CommentObj.comment,OBJECT.TagableUsers); 
	CommentDiv.name = "Comment";
	CommentDiv.className = 'commentCol';
	CommentDiv.innerHTML = idshow+"<div class='imagediv'><img id='"+CommentObj.id+"USER_proimg' src='"+GetSMALLimg(CommentObj.poster.proimg)+"'></div>"+
	"<i id='"+CommentObj.id+"Report' class='Report'>Report</i><i class='commentago'>"+TimeAgo+"</i><div id='"+CommentObj.id+"USER_name' class='postedby'>"+CommentObj.poster.name+"</div>"+
	"<p>"+CommentObj.comment+"</p><div id='"+CommentObj.id+"CommentIMG'></div><div id='"+CommentObj.id+"CommentFile'></div>";
	
	 setTimeout(function(){
		 
		    OBJECT_ID_Checker(CommentObj.id,CommentDiv,"Comment ID");
		 
		    document.getElementById(CommentObj.id+"USER_proimg").onclick = function(){
		    MainMenuSwitcher("MyProfileButton",null,CommentObj.poster.uid); 
	        }	
			
			
			document.getElementById(CommentObj.id+"USER_name").onclick = function(){ 
		    MainMenuSwitcher("MyProfileButton",null,CommentObj.poster.uid); 
	        }
			
            document.getElementById(CommentObj.id+"Report").onclick = function(){
			var id = this.id.split("Report")[0];
		     MainMenuSwitcher("ReportComment",null,CommentObj.id);
	        }	
	 
       if(!CommentObj.Images){return;}   // Always at the end
 
	  
	    GetFileFromCloud(CommentObj.Images,CommentObj.id+"CommentIMG",CommentObj.id+"CommentFile");	
	 
		
    }, 50);
	
	
	
}

 

function GoProF(ID){
		//console.log(ID);
		MainMenuSwitcher("MyProfileButton",null,ID);
	}

 

function CreateApplicationsUI(OfferObj,OfferContainer){	
	
	
	var OfferUI_X = document.createElement("DIV");
	OfferUI_X.id = OfferObj.id;
	OfferUI_X.className = 'OfferUI_X notseen';
	OfferUI_X.innerHTML = "<div class='imagediv1'><img src='"+GetSMALLimg(OfferObj.poster.proimg)+"'></div>" +
	"<div class='Offerername'>"+OfferObj.poster.name+"</div><div>";
	
	if(OfferObj.readunread){
		OfferUI_X.className = 'OfferUI_X seenstate';
	}
	        
	
	  for (var count = 1 ; count <= 5;count++){
		  
		  if(count <= OfferObj.poster.stars){
			   var x = document.createElement("I");
			   x.className = "fa fa-star";
			   x.style.color = "#FFD700";
			   OfferUI_X.appendChild(x);
			   
		  }else if(count > OfferObj.poster.stars && count <= Math.ceil(OfferObj.poster.stars)){
		      var x = document.createElement("I");
			   x.className = "fa fa-star-half-o";
			   x.style.color = "#FFD700";
			   OfferUI_X.appendChild(x);
		  
	      }else{
			   var x = document.createElement("I");
			   x.className = "fa fa-star-o";
			   x.style.color = "#cccc00";
			   OfferUI_X.appendChild(x);
			  
		  }
		  
		      
		  
	  }      var x = document.createElement("I");
			   x.innerHTML = " ("+OfferObj.poster.stars+")";
			   OfferUI_X.appendChild(x);
	  
	  var y = OfferUI_X.innerHTML;
	  OfferUI_X.innerHTML = y + "</div><div class='offerscore'>"+OfferObj.poster.jobsdone+" Agremeents</div>" +
	 "<div class='price BGcolorPurple'>"+OfferObj.price+"৳</div></div>";
	

var OBJECT = FindAdObjectFromArrays(OfferObj.AdID);	 //console.log();
	
if(UserID == OfferObj.adposter || UserID == OfferObj.poster.uid){	
	OfferUI_X.onclick = function(){
	  
		 MainMenuSwitcher("ApplicationFullView",null,this.id);
	}
}
	OfferContainer.appendChild(OfferUI_X);
	
	
}









function CreateApplication(AdID){
	
	var OBJECT = FindAdObjectFromArrays(AdID);
	
             if(!OBJECT){		
		
		            LoaderON();
		            var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('AdID_post',AdID);
					Request.append('What_to_do_Post','GetSingleAd');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					 xhr.onreadystatechange = function() {   LoaderOFF();
                    if (this.readyState == 4 && this.status == 200) {				
					 
					   if(!this.responseText){  
					     
						 alert("ERROR");
						
					   }
				       else{
						   
						  
				           var data = JSON.parse(this.responseText);
						   OBJECT = data;
				           CreateUI();
				     
				       }
					  
			
                       }
                    };  
		
		
		
	}else{
		
		CreateUI();
		
	}
	
	
	function CreateUI(){
		
	 LoaderOFF();
	AdTemplate = {description:"",imgFiles:"",budget:OBJECT.budget}
	
	
	var DesTag = "DESCRIPTION";
	var UploadTag = "UPLOAD FILES";
	var BudgetTag = "What is your price?";
	var PostTag = "SUBMIT";
	
	var Labels = [DesTag,UploadTag,BudgetTag,PostTag];
	
	Container.innerHTML = "<div style='padding:15px;'><input class='InputFormClass' disabled='disabled' value='"+OBJECT.title+"'></input>"  
	+ "<p class='Label'>"+DesTag+"<i id='"+DesTag+"TICK' class='fa fa-2x fa-close paddingLeft10px textred'></i></p>"
	+ "<textarea id='"+DesTag+"' class='InputFormClass' style='height:150px'></textarea><button id='"+UploadTag
	+"' class='ButtonMax BGcolor'>Upload</button>"
	+ "<p class='Label'>"+BudgetTag+"<i id='"+BudgetTag
	+"TICK' class='fa fa-2x fa-close paddingLeft10px textred'></i>"
	+ "</p> <div style='width:auto;text-align:right;'><i id='minusPRICE' class='minusicon fa fa-minus-circle textred'></i><i id='plusPRICE' class='plusicon fa fa-plus-circle textgreen'></i></div> <p id='"+BudgetTag
	+"SHOW' style='text-align:center;margin:20px;color:#29a329;' class='fa-3x'>"+OBJECT.budget+"৳</p>"
	+ "<input id='"+BudgetTag+"' class='slider' type='range'>"
	+ "<button id='"+PostTag+"' class='ButtonMax' style='margin-top:50px;'>"+PostTag+"</button></div>";	
	

	
	var DESCRIPTION = document.getElementById(DesTag); 
	DESCRIPTION.maxLength = "500";
	if(TempoOFFERDescription != ""){
		DESCRIPTION.value = TempoOFFERDescription;
	}
	DESCRIPTION.oninput = function(){         		
		DESCRIPValidator(this);
	    AdTemplate.description = this.value; OfferVildate();
		TempoOFFERDescription = this.value;
	}
	var Upload = document.getElementById(UploadTag);
	Upload.style.background = "linear-gradient(to right, #33bbff, #0099e6)";	
	
	var FileElement= document.createElement("INPUT");
	FileElement.type = "file";
	FileElement.style.visibility = 'hidden';
	FileElement.multiple = true;
	FileElement.onchange = function (e){
	
    AdTemplate.imgFiles = [];
	var FileLimit = e.target.files.length;
		
		var FileLimitText = "";
	
	    if( FileLimit > UploadedFileLimit){
	  
	       FileLimit = UploadedFileLimit;
           FileLimitText = "IS THE LIMIT";		   
	    }else{
			FileLimitText = "FILES";
			
		} 
		
	    var count = 0;
	    for(count; count < FileLimit ; count ++){
		   
			AdTemplate.imgFiles.push(e.target.files[count]);
		  
		  
	     }
 
     
       Upload.innerHTML = FileLimit +" "+FileLimitText;
	   e = null;
	}
		
	Container.appendChild(FileElement);
	
	
	Upload.onclick = function(){
	
	   $(FileElement).click();
		
		
	}

	
	var Budget = document.getElementById(BudgetTag);
	Budget.max = MaxBudgetAd;
	Budget.min = MinBudgetAd;
	Budget.value = OBJECT.budget;
	Budget.oninput = function(){ 
       var mynum = parseInt(this.value);
		mynum = mynum - (mynum % 50);		 
		this.value = mynum;	
		document.getElementById(BudgetTag+"SHOW").innerHTML = this.value + "৳";
		BudgetValidator(this);
		AdTemplate.budget = this.value;  OfferVildate();
	
	} 
	
	
		document.getElementById("minusPRICE").onclick = function(){
			
			  var x = parseInt(Budget.value);
			  x = x - 50;
			  Budget.value = x;
			  AdTemplate.budget = Budget.value;
			  document.getElementById(BudgetTag+"SHOW").innerHTML = Budget.value + "৳";
			  BudgetValidator(Budget);  OfferVildate();
			   
			  
		}
		
		document.getElementById("plusPRICE").onclick = function(){
			
			 var x = parseInt(Budget.value);
			  x = x + 50;
			  x = x - (x % 50);
			  Budget.value = x;
			  AdTemplate.budget = Budget.value;
			  document.getElementById(BudgetTag+"SHOW").innerHTML = Budget.value + "৳";
			  BudgetValidator(Budget);  OfferVildate();
			   
			
		}
	
	var Post = document.getElementById(PostTag);
	Post.style.background = "gray";
	Post.style.marginBottom = "50px";
	
	
		
		if(UserData.proimg.includes("pRoFiLe_uSer_iMaGe_blankuser")){
			
			Post.style.display = "none";
			
	        setTimeout(function(){
			
			var alertObj = CreateAlertMessage();
		    alertObj.message.innerHTML = "Change your profile pic first"; 
			alertObj.YES.innerHTML = "Change";
		    alertObj.YES.onclick = function(){
				 CloseAlertMessage();
			     MainMenuSwitcher("ChangeProfilePic",null,UserData);
			 
			
		    }
		    alertObj.NO.innerHTML = "No";
			alertObj.NO.onclick = function(){
			      CloseAlertMessage();
			 
			
		    }
		
		
		    }, 1000);
			
			
		}
	
	
	

  function OfferVildate(){
	  
	    var Validity = 0;
		
	            	for(var count = 0; count < Labels.length;count++){
						var GetTick = document.getElementById(Labels[count]+"TICK");						
						if(GetTick && GetTick.className.includes("textgreen")){ 
							Validity++;		 							
						}
						
					}
					
					if(Validity>=2){
						Post.style.background = "linear-gradient(to right,#5cd65c, #29a329)";
						Post.onclick = function(){
							
						   var alertObj = CreateAlertMessage();
		                   alertObj.message.innerHTML = "Are you sure you want to submit Application?";
						   alertObj.YES.onclick = function(){
							    CloseAlertMessage();
							    SaveOffer(AdTemplate,OBJECT,Post);
						   }
						   alertObj.NO.onclick = function(){
							   CloseAlertMessage();
						   }
							
						}
						
					}else{
						Post.style.background = "gray";
						Post.onclick = function(){
							alert("Invalidated");
						}
						
					}
		
		
	}

    }
	
}


function SaveOffer(OfferForm,OBJECT,Postit){
	
	
	var ImageFiles = OfferForm.imgFiles;
	var Description = OfferForm.description;
	var Budget =  OfferForm.budget;
		
    Postit.onclick = function(){}
	BackColorAnimator(Postit);

	var data;
	
	LoaderON();
			        var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('AdID_post',OBJECT.id);
					Request.append('AdID_posterID',OBJECT.poster.uid);
					Request.append('DESCRIPTION_post',Description);
					Request.append('PRICE_post',Budget);
					Request.append('What_to_do_Post','SaveOffer');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					 xhr.onreadystatechange = function() {    LoaderOFF();
                    if (this.readyState == 4 && this.status == 200) {	
					 
					   if(!this.responseText){  
					     
						 alert("ERROR");
						
					   }
				       else{
						   
				           data = JSON.parse(this.responseText);
                           if(ImageFiles.length<=0){
							   OfferPostConfirmation();
						   }else{
							    SaveImages();							   
						   }						   
				          
				     
				       }
					        
			
                       }
                    };  
	
	
	
	function SaveImages(){
		
		LoaderON();
		 var imgaraay = [];
	            var ImageSavedCount = 0;
				
				
				
				for(var count = 0 ; count < ImageFiles.length ; count++){
					
					
					 var NEWURL = data.id + uniqid() + ImageFiles[count].name;
					 
					 var imgOBJ = FileMetaConCreate(NEWURL,ImageFiles[count].name,"",ImageFiles[count]);
					 imgaraay.push(imgOBJ);

					 var SaveMainAdstoRef = firebase.storage().ref(NEWURL);		
                     SaveMainAdstoRef.put(ImageFiles[count]).then(function(snapshot) {						  
		  MetaUrlFinder(imgaraay,snapshot);
						 ImageSavedCount++;
						 if(ImageSavedCount==ImageFiles.length-1){
							 ImageFiles = []; 
							 OfferPostConfirmation();
						 }
						
						 
					 });
					
				    				
				   
				}
			
	
	
	}
	
	
	function OfferPostConfirmation(){
		
		                   LoaderOFF();
		                   ConfirmAnimation();	
						   OBJECT.ApplicationNumber++;
						   MainMenuSwitcher("ScrollToApplicationView",null,OBJECT.id);
		
		
		
	}
	
	
	
	
}

	
function SaveMainAds(AdTemplate, Postit){
	
	LoaderON();
	
	var ImageFiles = AdTemplate.imgFiles;
	var Title = AdTemplate.title;
	var Description = AdTemplate.description;
	var localAdress =  AdTemplate.address.toLowerCase();
	
	var Duration = AdTemplate.duration;
	var Budget =  AdTemplate.budget;
		
    Postit.onclick = function(){}
	BackColorAnimator(Postit);

	var data;
	
	LoaderON();
			        var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('TITLE_post',Title);
					Request.append('DESCRIPTION_post',Description);
                    if(localAdress != "Verified..."){Request.append('ADDRESS_post',localAdress);}
					Request.append('Duration_post',Duration);
					Request.append('BUDGET_post',Budget); 
					Request.append('What_to_do_Post','CreateNewAd');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					 xhr.onreadystatechange = function() {    LoaderOFF();
                    if (this.readyState == 4 && this.status == 200) {
					
					 
					   if(!this.responseText){  
					     
						 alert("ERROR");
						
					   }
				       else{
						   
						   //console.log(this.responseText);
				           data = JSON.parse(this.responseText);
                           if(ImageFiles.length<=0){
							   JopPostConfirmation();
						   }else{
							    SaveImages();							   
						   }						   
				          
				     
				       }
					  
			
                       }
                    };  
	
	
	
	function SaveImages(){
		
		LoaderON();
	 
	 
			  var ImageSavedCount = 0;
				
				for(var count = 0 ; count < ImageFiles.length ; count++){
					
					
				     ImageFiles[count].newURL = "mainads/" + data.id + "*" + count + "*" + ImageFiles[count].name;
					 var SaveMainAdstoRef = firebase.storage().ref(ImageFiles[count].newURL);		
                     SaveMainAdstoRef.put(ImageFiles[count]).then(function(snapshot) {
						 
						 SaveImagesAd(snapshot.downloadURL,ImageFiles[ImageSavedCount].name);
						 ImageSavedCount++;
						 if(ImageSavedCount>=ImageFiles.length){
							 JopPostConfirmation();
						 }
						 
					  });   
					 
					 
					
					
				   
				}   
			
	           
			   function SaveImagesAd(NEWURL,Name){
				   
				   var ImageNameForm = new FormData();        
                     ImageNameForm.append('UID_post',UserID);
				     ImageNameForm.append('URL_post',NEWURL);
					 ImageNameForm.append('NameFile_post',name);
					 ImageNameForm.append('What_to_do_Post','InsertImageOnDatabase');
				     var xhr1 = new XMLHttpRequest();
					 xhr1.open('POST', pslink+'server.php', true);
					 xhr1.send(ImageNameForm);
					 data.AdFiles.push(NEWURL);
				   
				   
			   }
	
	}
	
	
	function JopPostConfirmation(){ 
		                   LoaderOFF();
		                   ConfirmAnimation();
						   MyAdOBJECTS.unshift(data,MyAdOBJECTS[0]);
						   MainMenuSwitcher("MyAdsButton");
		
		
		
	}
	
		
		
}



function SendAReport(message,type,typeID){
	
	     var ImageNameForm = new FormData();        
        ImageNameForm.append('UID_post',UserID);
        ImageNameForm.append('message_post',message);
		ImageNameForm.append('type_post',type);
		ImageNameForm.append('typeID_post',typeID);
		ImageNameForm.append('What_to_do_Post','SendAReport');
		var xhr1 = new XMLHttpRequest();
		xhr1.open('POST', pslink+'server.php', true);
		xhr1.send(ImageNameForm); 
	
}

	


function PostAJobButtonGenerate(){
	
	
	Container.innerHTML = "<p class='EditIconText'>Post an ad and get your job done!</p><div class = 'fa fa-edit EditIconCenter Centering' onclick=MainMenuSwitcher('CreateForm')></div>";
    LoaderOFF();
	

	
}




function CreateForm(AdObject){

    LoaderOFF();	
	
    var AdTemplate = { title:"", description:"", address:"" ,geopoints:"", duration:"" ,budget:"" , imgFiles : [] ,state : null };
	if(typeof AdObject == 'string' && AdObject.includes(UserID)){
		AdTemplate.state = AdObject; 		
	}
	
	//console.log(AdObject);
	
	Bottombar.style.marginBottom = "-55px";

	var ValidityDone = 5;
	
	var TitleTag = "TITLE";
	var DesTag = "JOB DETAILS";
	var UploadTag = "UPLOAD FILES";
	var LocationTag = "LOCATION";
	var DueTimeTag = "TIME TO FINISH";
	var BudgetTag = "BUDGET";
	var PostTag = "POST JOB";
	
	var Labels = [TitleTag,DesTag,UploadTag,LocationTag,DueTimeTag,BudgetTag,PostTag];
	
	Container.innerHTML = "<div style='padding:10px;'><p class='textblue' style='text-align:center;'>Want to work on Hirekoro ? Update Your profile now!</p>"
	+"<p style='text-align:center;font-size:small;' class='textred'>[ If you are not planning to Hire , please do not post ad it will be deleted ]</p>"
	+"<p class='Label'>"+TitleTag+"<i id='"+TitleTag+"TICK' class='fa fa-2x fa-close paddingLeft10px textred'></i>" 
	+ "</p><input id='"+TitleTag+"' class='InputFormClass'></input>"  
	+ "<p class='Label'>"+DesTag+"<i id='"+DesTag+"TICK' class='fa fa-2x fa-close paddingLeft10px textred' ></i></p>"
	+ "<textarea id='"+DesTag+"' class='InputFormClass' style='height:150px'></textarea><button id='"+UploadTag+"' class='ButtonMax BGcolor'>Upload</button>"
	+ "<p class='Label'>"+LocationTag+"<i id='"+LocationTag+"TICK' class='fa fa-2x fa-close paddingLeft10px textred' ></i></p>" 
	+ "<input id='"+LocationTag+"' class='InputFormClass'></input><div id='MyPrevLocations'></div><p class='Label'>"+DueTimeTag+"<i id='"+DueTimeTag+"TICK' class='fa fa-2x fa-close paddingLeft10px textred'></i>"
	+ " </p><div style='width:auto;text-align:right;'><i id='minusTIME' class='minusicon fa fa-minus-circle textred'></i><i id='plusTIME' class='plusicon fa fa-plus-circle textgreen'></i></div>"
	+ "<p id='"+DueTimeTag+"SHOW' style='text-align:center;margin:20px;' class='fa-3x'>10 Days</p>"
	+ "<input id='"+DueTimeTag+"' class='slider' type='range'><p class='Label'>"+BudgetTag+"<i id='"+BudgetTag+"TICK' class='fa fa-2x fa-close paddingLeft10px textred'></i>"
	+ "</p> <div style='width:auto;text-align:right;'><i id='minusPRICE' class='minusicon fa fa-minus-circle textred'></i><i id='plusPRICE' class='plusicon fa fa-plus-circle textgreen'></i></div>"
	+ "<p id='"+BudgetTag+"SHOW' style='text-align:center;margin:20px;color:#29a329;' class='fa-3x'>1000৳</p>"
	+ "<input id='"+BudgetTag+"' class='slider' type='range'>"
	+ "<div id='tokenDiv'><label class='switch'><input id = 'cloudNotiButton' onclick=RetrieveCloudMessagingToken() type='checkbox'><span class='sliderNoti round'></span>"
	+"<i class='Label' style='margin:10px 0px 0px 75px;float:left;width:200px;'>Turn on notifications</i></label></div>"
	+ "<button id='"+PostTag+"' class='ButtonMax' style='margin-top:100px;'>SUBMIT</button></div>";
	 
	
	if(UserData.token == true){
	   document.getElementById("tokenDiv").style.display = "none";
	}
    	
	 
	 
	 
	var Title = document.getElementById(TitleTag);
	Title.maxLength = "50";
	Title.placeholder = "Need a Logo Designer";
	if(TempoJOBTitle != ""){
		Title.value = TempoJOBTitle;
	}
	Title.onkeyup = function(){
		     event.preventDefault();
	         if (event.keyCode === 13) {
				  document.getElementById(DesTag).focus();
              }
		
	}
	Title.oninput = function(){              
		
		TitleValidator(this);
	    AdTemplate.title = this.value;  AllValidate();
		TempoJOBTitle = this.value;
	}
	 
	var DESCRIPTION = document.getElementById(DesTag);
	DESCRIPTION.maxLength = "500";
	DESCRIPTION.placeholder = "I will only accept experience workers";
	if(TempoJOBDescription != ""){
		DESCRIPTION.value = TempoJOBDescription;
	}
	DESCRIPTION.oninput = function(){         		
		DESCRIPValidator(this);
	    AdTemplate.description = this.value;  AllValidate();
		TempoJOBDescription = this.value;
	}
	
	var Upload = document.getElementById(UploadTag);
	Upload.style.background = "linear-gradient(to right, #33bbff, #0099e6)";
	
	var FileElement= document.createElement("INPUT");
	FileElement.type = "file";
	FileElement.multiple = true;
	FileElement.style.visibility ='hidden';
	FileElement.onchange = function (e){
	
    AdTemplate.imgFiles = [];
	var FileLimit = e.target.files.length;
	
		var FileLimitText = "";
	
	    if( FileLimit > UploadedFileLimit){
	  
	       FileLimit = UploadedFileLimit;
           FileLimitText = "IS THE LIMIT";		   
	    }else{
			FileLimitText = "FILES";
			
		} 
		
	
	    var count = 0;
	    for(count; count < FileLimit ; count ++){
		   
			AdTemplate.imgFiles.push(e.target.files[count]);
	 
	         }
 
        
	   e = null;
	   Upload.innerHTML = FileLimit +" "+FileLimitText;
	}
		
	Container.appendChild(FileElement);
	
	Upload.onclick = function(){
	
		$(FileElement).click();
		
	}
	

	var Location = document.getElementById(LocationTag);
	Location.placeholder = "Address...";
	Location.oninput = function(){                 // Title Validation
		
		 var GetTick = document.getElementById(LocationTag+"TICK"); 
		 GetTick.className = "fa fa-2x fa-close paddingLeft10px textred";
		 
		if(this.value.length <=5){return;}
	
		initAutocomplete(this.id);
        AllValidate();
	}
	var x = false;
	Location.onfocus = function(){
		
		if(x==false){
			Location.blur();
			GetGeoLocationFromPoster(); x = true;
		}
		AllValidate();
	}
    
	if(MyAdOBJECTS.length>0){	
	        var MyPrevLocations = document.getElementById("MyPrevLocations");   
			getMypreviousAddresses(MyPrevLocations);	 
	   }
	
	
	var Duration = document.getElementById(DueTimeTag);
	Duration.max = MAX_DAYS;
	Duration.min = MIN_DAYS;
	Duration.value = MAX_DAYS/2;   document.getElementById(DueTimeTag+"SHOW").innerHTML = MAX_DAYS/2 + " Days";
	Duration.oninput = function(){                 // Title Validation
		
		 document.getElementById(DueTimeTag+"SHOW").innerHTML = this.value + " Days";
		 BudgetValidator(this);
	     AdTemplate.duration = this.value; AllValidate();
	}
	var Budget = document.getElementById(BudgetTag);
	Budget.max = MaxBudgetAd;
	Budget.min = MinBudgetAd;
	Budget.value = MaxBudgetAd/2;  document.getElementById(BudgetTag+"SHOW").innerHTML = MaxBudgetAd/2 + "৳"; 
	Budget.oninput = function(){                 // Title Validation
	    
		var mynum = parseInt(this.value);
		mynum = mynum - (mynum % 50);
		 
		this.value = mynum;
		document.getElementById(BudgetTag+"SHOW").innerHTML = this.value + "৳";
		BudgetValidator(this);
		AdTemplate.budget = this.value; AllValidate();
		
		 
	
	}
	
	var Post = document.getElementById(PostTag);
	Post.style.background = "gray";
	Post.style.marginBottom = "50px";
	
	var geoCodeEl = document.createElement("INPUT");
	geoCodeEl.id = "geocodepoint";
	geoCodeEl.type = "hidden";	
	Container.appendChild(geoCodeEl);
	
	

	function AllValidate(){
	   var Validity = 0;
	 

	
	            	for(var count = 0; count < Labels.length;count++){
						var GetTick = document.getElementById(Labels[count]+"TICK");						
						if(GetTick && GetTick.className.includes("textgreen")){ 
							Validity++;		 						
						}
						
					}
					
					if(Validity>= ValidityDone){
						Post.style.background = "linear-gradient(to right,#5cd65c, #29a329)";
						Post.onclick = function(){
		                   if(!AdTemplate.id){ 
		                    AdTemplate.geopoints = geoCodeEl.value;
		                    AdTemplate.address = Location.value;  }
							
							
							SaveMainAds(AdTemplate, Post);
						}
						
					}else{
						Post.style.background = "gray";
						Post.onclick = function(){
							alert("Invalidated");
						}
						
					}
		  
		
		
		  
	}
	
	
   
   
	function GetGeoLocationFromPoster(){
		
	 
		var elem = document.getElementById("MyPrevLocations"); 
      	
		var alertObj = CreateAlertMessage();
		alertObj.message.innerHTML = "Would you like to use current location?";
		alertObj.YES.onclick = function(){
			
			if (navigator.geolocation) {
               navigator.geolocation.getCurrentPosition(function(pos){
				    var userpos = pos.coords.latitude +","+ pos.coords.longitude;
					geoCodeEl.value = userpos;
					UserData.mylocation = userpos;
					 CloseAlertMessage();
					 
					 
					 
					 
				    var Request = new FormData();
					Request.append("UID_post", UserID);
                    Request.append("myPosition", userpos); 					
					Request.append("What_to_do_Post", "GetGeoCode");
					var xhr = new XMLHttpRequest();
					xhr.open("POST", pslink+"server.php", true);
					xhr.send(Request);
				    xhr.onreadystatechange = function() {
                    if (this.readyState == 4 && this.status == 200) {
                             
                         var data = JSON.parse(this.responseText);
						 
						// //console.log(data);
						 
						      elem.innerHTML = "";	
						      for(var count=0;count<data.results.length;count++){
							   
						 
							   var i = document.createElement("DIV");
							   i.id = data.results[count].formatted_address;
                               i.className = "demoLocation";  							   
							   i.innerHTML = "<i class='fa fa-map-marker' style='color:red'></i> "+data.results[count].formatted_address;
							   i.onclick = function (){
								       Location.value = toTitleCase(this.id);
								   	   var GetTick = document.getElementById(Location.id+"TICK");
	                                    GetTick.className = "fa fa-2x fa-check paddingLeft10px textgreen";
								       elem.innerHTML = "";
							   }
							   elem.appendChild(i);
							   
						   }
							 
         		  
                        }
                    };	
					 
					 
				           
                           
				   });  
			   }
          
			
		}
		alertObj.NO.onclick = function(){
			
			CloseAlertMessage();
			
		}
		
		

		
	}
	
	function getMypreviousAddresses(elem){
		 
		           elem.innerHTML = "";
			       var Request = new FormData();
					Request.append('UID_post',UserID);					
					Request.append('What_to_do_Post','previousLocations');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					 xhr.onreadystatechange = function() {
                    if (this.readyState == 4 && this.status == 200) {				
					 
					   if(!this.responseText){  
					     
						 alert("ERROR");
						
					   }
				       else{
						  
						var data = JSON.parse(this.responseText);
                        
						   for(var count=0;count<data.length;count++){
							   
						   
							   var i = document.createElement("DIV");
							   i.id = data[count];
                               i.className = "demoLocation";  							   
							   i.innerHTML = "<tr><i class='fa fa-map-marker' style='color:red'></i> "+toTitleCase(data[count])+"</tr>";
							   i.onclick = function (){
								       Location.value = toTitleCase(this.id);
								   	   var GetTick = document.getElementById(Location.id+"TICK");
	                                   GetTick.className = "fa fa-2x fa-check paddingLeft10px textgreen";
                                       elem.innerHTML = "";									   
								  
							   }
							   elem.appendChild(i);						   
							   
						   }  
				       
				     
				       }
					  
			
                       } 
					   
                    };  
			 
		
	}

	
	if(typeof AdObject == 'string' && AdObject.includes(UserID) == false){
		var OBJECT = FindAdObjectFromArrays(AdObject);
		AdTemplate.id = OBJECT.id;
		Title.value = AdTemplate.title = OBJECT.title;
		DESCRIPTION.value = AdTemplate.description = OBJECT.description;
		Location.value = AdTemplate.address = OBJECT.address;		
		Budget.value = AdTemplate.budget = OBJECT.budget;
		
		var RemainingDays = DateDiffFunctionInDAYS(OBJECT.duedate) + ' remaining';
		
		
		Upload.disabled = true;
		Upload.style.background = 'gray';
		Location.disabled = true;
		var x = document.getElementById(BudgetTag+'SHOW');
		x.innerHTML = Budget.value+'৳';
		var y = document.getElementById(DueTimeTag+'SHOW');
		y.innerHTML = RemainingDays;
		
		Duration.min = RemainingDays.split(" ")[0];
		AdTemplate.duration = Duration.value = RemainingDays.split(" ")[0];
		ValidityDone = 4;
		
		for(var count = 0; count < Labels.length;count++){
						var GetTick = document.getElementById(Labels[count]+"TICK");						
						if(GetTick){
						GetTick.style.opacity = "1";
						}
						
					}
		
		Post.innerHTML = "UPDATE";
		
	}   

	 
	 
		var checker = document.getElementById("cloudNotiButton");
		checker.checked = UserData.token;   
		
		
		
		
		
		if(UserData.proimg.includes("pRoFiLe_uSer_iMaGe_blankuser")){
			
			Post.style.display = "none";
			
	        setTimeout(function(){
			
			var alertObj = CreateAlertMessage();
		    alertObj.message.innerHTML = "Change your profile pic first"; 
			alertObj.YES.innerHTML = "Change";
		    alertObj.YES.onclick = function(){
				 CloseAlertMessage();
			     MainMenuSwitcher("ChangeProfilePic",null,UserData);
			 
			
		    }
		    alertObj.NO.innerHTML = "No";
			alertObj.NO.onclick = function(){
			      CloseAlertMessage();
			 
			
		    }
		
		
		    }, 1000);
			
			
		}
		
		
		
		document.getElementById("minusTIME").onclick = function(){
			
			    var x = parseInt(Duration.value);
				x--;
				Duration.value = x;
				AdTemplate.duration = Duration.value;
				document.getElementById(DueTimeTag+"SHOW").innerHTML = Duration.value + " Days";
		        BudgetValidator(Duration);
				 AllValidate();
				 
				  //console.log(AdTemplate.duration + " MINUS TIME");
		}
		
		document.getElementById("plusTIME").onclick = function(){
			
			    var x = parseInt(Duration.value);
				x++;
				Duration.value = x;
				AdTemplate.duration = Duration.value;
				document.getElementById(DueTimeTag+"SHOW").innerHTML = Duration.value + " Days";
				BudgetValidator(Duration);
				 AllValidate();
				  
		}
		
		document.getElementById("minusPRICE").onclick = function(){
			
			  var x = parseInt(Budget.value);
			  x = x - 50;
			  x = x - (x % 50);
			  Budget.value = x;
			  document.getElementById(BudgetTag+"SHOW").innerHTML = Budget.value + "৳";
			  BudgetValidator(Budget);
			  AllValidate();
			  AdTemplate.budget = Budget.value;
			   
			  
		}
		
		document.getElementById("plusPRICE").onclick = function(){
			
			 var x = parseInt(Budget.value);
			  x = x + 50;
			  x = x - (x % 50);
			  Budget.value = x;
			  document.getElementById(BudgetTag+"SHOW").innerHTML = Budget.value + "৳";
			  BudgetValidator(Budget);
			  AllValidate();
			  AdTemplate.budget = Budget.value;
			
		}
	 
 
}




	
function SaveMainAds(AdTemplate, Postit){
	
	var ImageFiles = AdTemplate.imgFiles;
	var Title = AdTemplate.title;
	var Description = AdTemplate.description;
	var localAdress =  AdTemplate.address.toLowerCase();
	var state =  AdTemplate.state;
	
	var Duration = AdTemplate.duration;
	var Budget =  AdTemplate.budget;
		
    Postit.onclick = function(){}
	BackColorAnimator(Postit);

	var data;
	
	              LoaderON();
				  
			        var Request = new FormData();
					Request.append('UID_post',UserID);
                    if(AdTemplate.id){Request.append('AdID_post',AdTemplate.id);
                     Request.append('What_to_do_Post','UpdateAd');

                    }else{ 
					Request.append('What_to_do_Post','CreateNewAd');
					  Request.append('ADDRESS_post',localAdress);
	   
                    }
					Request.append('TITLE_post',Title);
					Request.append('DESCRIPTION_post',Description);                  
					Request.append('Duration_post',Duration);
					Request.append('BUDGET_post',Budget);
					if(state){
					  Request.append('state_post',state);
					}
					
                 
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(Request);
					 xhr.onreadystatechange = function() {
                    if (this.readyState == 4 && this.status == 200) {
					
					 
					   if(!this.responseText){  
					     
						 alert("ERROR");
						
					   }
				       else{
						   
				
				           data = JSON.parse(this.responseText);
                           if(ImageFiles.length<=0){
							  ConfirmJOBPost();
						   }else{
							    SaveImages();							   
						   }						   
				          
				     
				       }
					  
			
                       }
                    };  
	
	
	
	function SaveImages(){
	
	            var ImageSavedCount = 0; 
				 var imgaraay = [];
				
				for(var count = 0 ; count < ImageFiles.length ; count++){
					
					 
				     var NEWURL = data.id + uniqid() + ImageFiles[count].name;
					 
					 var imgOBJ = FileMetaConCreate(NEWURL,ImageFiles[count].name,"",ImageFiles[count]);
					 imgaraay.push(imgOBJ);
					 
			         
					 var SaveMainAdstoRef = firebase.storage().ref(NEWURL);		
                     SaveMainAdstoRef.put(ImageFiles[count]).then(function(snapshot) {
						 
						   MetaUrlFinder(imgaraay,snapshot);
						 ImageSavedCount++;
						 if(ImageSavedCount==ImageFiles.length-1){
							 ImageFiles = []; 
							 ConfirmJOBPost();
						 }
						
						 
					 });   
					
					
					
				   
				}
			
	
	       
	
	}
	
	          
	function ConfirmJOBPost(){
		   LoaderOFF(); 
		   
           if(data.state == "online"){		   
		      firebase.firestore().collection("RealTimeUpdates").doc("NewAd").set(data).then(function(){
				  
				   setTimeout(function(){ 				   
				   firebase.firestore().collection("RealTimeUpdates").doc("NewAd").delete().then(function(){ 
				      //console.log("Succesfully Deleted");
                   });


				   }, 2000);
    
 
            });
 
		   for(var count=0;count<MyAdOBJECTS.length;count++){
			   if(data.id == MyAdOBJECTS[count].id){
				MyAdOBJECTS.splice(count, 1);
			   }
		   }	
           
		   for(var count=0;count<SearchAdOBJECTS.length;count++){
			   if(data.id == SearchAdOBJECTS[count].id){
				SearchAdOBJECTS.splice(count, 1);
			   }
		   }
		    MyAdOBJECTS.splice(0, 0, data);
	       MainMenuSwitcher("MyAdsButton",null,null);   ConfirmAnimation();
		  
		
		
	}
	
		
		
}


}

function TitleValidator(titleValue){
	
    var GetTick = document.getElementById(titleValue.id+"TICK");
	
	if(titleValue.value.length > 4 && titleValue.value.length < titleValue.maxLength){
		 
			GetTick.className = "fa fa-2x fa-check paddingLeft10px textgreen";	
	
	}
	else{
		
		GetTick.className = "fa fa-2x fa-close paddingLeft10px textred";
		
	}
	
}


function DESCRIPValidator(titleValue){
	
	var GetTick = document.getElementById(titleValue.id+"TICK");
	
	if (titleValue.value.length > 4 && titleValue.value.length < titleValue.maxLength){
		
			GetTick.style.opacity = "1";
			GetTick.className = "fa fa-2x fa-check paddingLeft10px textgreen";
	}	
	else{
		
	        GetTick.className = "fa fa-2x fa-close paddingLeft10px textred";
		
	}
	
	

	
}


function BudgetValidator(titleValue){
	
var GetTick = document.getElementById(titleValue.id+"TICK");
var min = Number(titleValue.min)
var max = Number(titleValue.max)

	
if(Number(titleValue.value) >= min && Number(titleValue.value) <= max){
		
			GetTick.style.opacity = "1";
			GetTick.className = "fa fa-2x fa-check paddingLeft10px textgreen";
			
			

	}		
	else{
		
	
		 GetTick.className = "fa fa-2x fa-close paddingLeft10px textred";
	}
	
	


	
}




function FadeInAnimationByID(id){
	
	 var GetElement = document.getElementById(id);
	 GetElement.style.opacity = "0";	
	 $(GetElement).delay(300).animate({"opacity": "1"}, 700);
	
}

function FadeOutAnimationByID(id){
	
	 var GetElement = document.getElementById(id);	
	 $(GetElement).delay(300).animate({"opacity": "0"}, 700);
	
}

function AnimationTopToBottom(el){
	
    var PreMarginTop = el.style.paddingTop;
	el.style.paddingTop = "5000px";
	
	
	setTimeout(function(){ 
	el.style.paddingTop = PreMarginTop;	
	}, TransitionTime);
	
}


function BackColorAnimator(el){
	
	el.innerHTML = "";
	if(el.className.includes("LoadColorAnimation")){ return;}
	el.style.background = "";
	el.style.borderRadius = "20px";
	el.style.height="10px";
	 var PreClass = el.className;
	 el.className = PreClass+" "+"LoadColorAnimation";
}



	



function initAutocomplete(ID) {
 
 

 var input = document.getElementById(ID);
var options = {
  componentRestrictions: {country: 'bd'},
  types: ['geocode']
};

var autocomplete = new google.maps.places.Autocomplete(input, options);

 autocomplete.addListener('place_changed', function(){
	  
	   var GetTick = document.getElementById(ID+"TICK");
	   GetTick.className = "fa fa-2x fa-check paddingLeft10px textgreen";
	 
	document.getElementById("geocodepoint").value =  autocomplete.getPlace().geometry.location.lat() + "," + autocomplete.getPlace().geometry.location.lng();
	
  });

  
  
}


function toTitleCase(str) {
    return str.replace(/\w\S*/g, function(txt){
        return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    });
}





function DateDiffFunctionInDAYS(DueDate){

	var oneDay = 24*60*60*1000; // hours*minutes*seconds*milliseconds
var firstDate = new Date(DueDate);
var secondDate = new Date();

var diffDays = Math.round(Math.abs((firstDate.getTime() - secondDate.getTime())/(oneDay)));

  
   return diffDays;
   

	 
}





function DateDiffFunction(StartDate){
    

	var  DateDifference  = new Date() - new Date(StartDate);
	
	var StringExtention;
	

  
  if(DateDifference/1000 <= 60){
  
     return "few seconds";
   }   
  else if(DateDifference/1000/60 <= 60){
	  
	    
    var x = Math.floor(DateDifference/1000/60); 
	
	if(x <= 1){	StringExtention = "minute";}
	else { StringExtention = "minutes"; }
	x = x + " " + StringExtention;
    
    return x;
   
   }
   else if(DateDifference/1000/60/60 <= 24){
    
 var x =  Math.floor(DateDifference/1000/60/60); 
 
 	if(x <= 1){	StringExtention = "hr";}
	else { StringExtention = "hrs"; }
	x = x + " " + StringExtention;
 
  return x;
   
   }
    else if(DateDifference/1000/60/60/24 <= 30){
     
  var x =   Math.floor(DateDifference/1000/60/60/24); 
  	if(x <= 1){	StringExtention = "dy";}
	else { StringExtention = "dys"; }
	x = x + " " + StringExtention;
  
   return x;
   
   }
    else if(DateDifference/1000/60/60/24/30 <= 12){
     
  var x =   Math.floor(DateDifference/1000/60/60/24/30); 
  	if(x <= 1){	StringExtention = "mnth";}
	else { StringExtention = "mnths"; }
	x = x + " " + StringExtention;
   return x;
   
   }
   else if(DateDifference/1000/60/60/24/30/12 >= 1){
     
  var x =   Math.floor(DateDifference/1000/60/60/24/30/12); 
  	if(x <= 1){	StringExtention = "yr";}
	else { StringExtention = "yrs"; }
	x = x + " " + StringExtention;
   return x;
   
   }
	
    
	
	 
}


function uniqid(a) {
	
  var textz = "";
  var possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  var LIMIT = 30;
  if(a){
	 LIMIT = a; 
  }
  
  for (var i = 0; i <= LIMIT; i++)
    textz += possible.charAt(Math.floor(Math.random() * possible.length));

//console.log(textz);

  return textz;
}

 
    
function scrollTo(element, to, duration) {
    var start = element.scrollTop,
        change = to - start,
        currentTime = 0,
        increment = 20;
        
    var animateScroll = function(){        
        currentTime += increment;
        var val = Math.easeInOutQuad(currentTime, start, change, duration);
        element.scrollTop = val;
        if(currentTime < duration) {
            setTimeout(animateScroll, increment);
        }
    };
    animateScroll();
}

//t = current time
//b = start value
//c = change in value
//d = duration
Math.easeInOutQuad = function (t, b, c, d) {
  t /= d/2;
	if (t < 1) return c/2*t*t + b;
	t--;
	return -c/2 * (t*(t-2) - 1) + b;
};


function pad(d) {
	d = parseInt(d);
    return (d < 10) ? '0' + d.toString() : d.toString();
}	
	
 function formatDate() {
	 
  var date = new Date();	 
  date.setHours(date.getHours() + 6);
	 
  var monthNames = [
    "01", "02", "03",
    "04", "05", "06", "07",
    "08", "09", "10",
    "11", "12"
  ];

  var day = pad(date.getDate()); 
  var monthIndex = date.getMonth()
  var year = date.getFullYear(); 
  var hour = pad(date.getHours()); 
  var minute =  pad(date.getMinutes()); 
  var sec = pad(date.getSeconds()); 

  return year+"/"+monthNames[monthIndex]+"/"+day+" "+hour+":"+minute+":"+sec;
}

function OBJECT_ID_Checker(ID,Con,title){
	
	if(UserData.USER_CHECKER_APPROVED && UserData.USER_CHECKER_APPROVED == true){
			var el = document.createElement("P");
			el.style.background = "red";
			el.innerHTML = title+" : "+ID;
			el.style.padding = "10px";
			Con.insertBefore(el,Con.childNodes[0]);
			
			
	}	
	
}


 
  function FileMetaConCreate(urlz,namez,typee,thisFilez){
	 
	 var imgOBJ = {	url:urlz,
					name:namez,
					type:typee,
					FileLink: URL.createObjectURL(thisFilez) 
			      };
	 
	 return imgOBJ;
 }
 
 
 
function MetaUrlFinder(MetaArr,Snapshot){
	
	//console.log(Snapshot);
	var contType = Snapshot.metadata.contentType;
	var Path = Snapshot.metadata.fullPath;
	 
	for(var count=0;count<MetaArr.length;count++){
		
		 if(Path == MetaArr[count].url){
		 	MetaArr[count].type = contType;
			SaveImageAd(MetaArr[count].url,MetaArr[count].name,MetaArr[count].type);
		 }
	     
		
	} 	 
	
 
	 
	 
} 
 

     function SaveImageAd(url,name,type){
  
					 var ImageNameForm = new FormData();        
                     ImageNameForm.append('UID_post',UserID);
				     ImageNameForm.append('URL_post',url); 
					 ImageNameForm.append('NameFile_post',name); 
					 ImageNameForm.append('Type_post',type); 
					 ImageNameForm.append('What_to_do_Post','InsertImageOnDatabase');
				     var xhr1 = new XMLHttpRequest();
					 xhr1.open('POST', pslink+'server.php', true);
					 xhr1.send(ImageNameForm);	                					 
					
				}
 
function GetFileFromCloud(FilesArray,ImageContainerTag,FileContainerTag){
	
	ImageContainerTag = document.getElementById(ImageContainerTag);
	FileContainerTag = document.getElementById(FileContainerTag);	
	ImageContainerTag.innerHTML = "";
	FileContainerTag.innerHTML = "";
	
    
	 
	var newclassthis = uniqid();
	
  
   for(var count = 0 ; count < FilesArray.length ; count++){	   
				
     var url = FilesArray[count].url;
	 var name = FilesArray[count].name;
     var type = FilesArray[count].type; 	 
	 
	  if(type.includes("image/")){
		  
    var im = document.createElement("IMG");  
	im.style.width = "65px";  
	im.style.height = "65px"; 
	im.style.boxShadow = "1px 1px 1px black";
    im.style.margin = "5px"; 	
	im.src = GetSMALLimg(url); 	
	
	if(FilesArray[count].FileLink){
		im.src = FilesArray[count].FileLink;	
	}
	
	
	ImageContainerTag.innerHTML = ImageContainerTag.innerHTML + ""+
	"<a href='"+im.src+"' class='"+newclassthis+"'>"
	+im.outerHTML+"</a>";

	
	im.onload = function () {
      if(CurrentState == "OpenMessage"){
		    $(Container).stop().animate({scrollTop:Container.scrollHeight}, 500, 'swing', function() {}); 
	  }
   
    }	  
		  
	  }else{
		  
		  
    var alinkURL = GetBIGimg(url);
	   
	if(FilesArray[count].FileLink){
		 alinkURL = FilesArray[count].FileLink;  
	   }   

	var alink = document.createElement("I");  
	alink.innerHTML = "<a href="+alinkURL+">"+name+"<br>";
	alink.style.color = "blue";
	alink.style.fontSize = "large"; 
	 
	 FileContainerTag.appendChild(alink);
 
		  
	  }
			


			
				
   }
   
   var GetClassOBJ = document.getElementsByClassName(newclassthis);
   
   if(GetClassOBJ){
	   
    var mySmartPhoto = new SmartPhoto("."+newclassthis,{
    resizeStyle: 'fit'
    }); 
	
	   
   }
   
  if(ImageContainerTag.id == "ImageContainer" && FileContainerTag.id == "FileContainer" || ImageContainerTag.id == "OfferImageContainer" && FileContainerTag.id == "OfferFileContainer"){
	if(ImageContainerTag.innerHTML == ""){
		ImageContainerTag.innerHTML = "No Images";
	}
	if(FileContainerTag.innerHTML == ""){
		FileContainerTag.innerHTML = "No Files";
	}

  }
}	











 
 
  
 
 
 
 ////////////// Admin Pages ////////////////
 
 
 
 
 
 function PaymentRequestsGEN(){
	
	 
	 
	                var NextMessages = new FormData();
	                NextMessages.append('UID_post', UserID);	 				
					NextMessages.append('What_to_do_Post', 'GeneratePaymentReq');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', pslink+'server.php', true);
					xhr2.send(NextMessages);
					  xhr2.onreadystatechange = function() {   LoaderOFF();
                    if (this.readyState == 4 && this.status == 200) {  
						
						if(!this.responseText){							
							return;
						}else{
		 
					       var data = JSON.parse(this.responseText);
					       
						    for(var count=0;count<data.length;count++){
			
			                     PaymentReqUI(data[count],Container);
								
		                     }
					        
			
                           }
						
					     
			
                           }
                       };  
	
	
}


function PaymentReqUI(OBJECT ,con){
	 
   var uid = OBJECT.uid;
   var EstEarn1 = OBJECT.earningEST;
   var EstEarn2 = OBJECT.earningEST2 - Math.round(parseInt(OBJECT.earningEST2) * HirekoroSCharge / 100 + WithdrawalFee).toFixed(2) ;  
    
	//console.log(OBJECT);
	
	
   var col = document.createElement("DIV");
   col.style.padding = "5px";
   col.style.marginBottom = "100px";
   col.innerHTML = "<table style='padding:5px;margin-bottom:10px;color:black;'>"+
   "<tr><th>User who requested is <a class='BGcolorRed' target='_blank' href='index.html?Page=MyProfileButton&ID="+uid+"' >"+uid+"</a></th></tr>"+
   "<tr><td>Estimated earning 1 : "+EstEarn1+"</td></tr>"+ 
   "<tr><td>Estimated earning 2 : "+EstEarn2+"</td></tr>"+ 
   "<tr><td>To complete the Request <br> <input id='"+uid+"reciptID1' class='LoginInput' placeholder='Receipt ID' type='password' style='margin:10px 0px 10px 0px;'>"+ 
   "<input id='"+uid+"reciptID2' class='LoginInput' placeholder='Receipt ID Repeat' type='password' style='margin:10px 0px 10px 0px;'>"+
   "</td></tr></table>";  


   var Done = document.createElement("BUTTON");
   Done.className = "BGcolorGreen ButtonMax"
   Done.innerHTML = "DONE";
    
   col.appendChild(Done);   
   con.appendChild(col);
   
   var ReceiptEl = document.getElementById(uid+"reciptID1");
   var ReceiptE2 = document.getElementById(uid+"reciptID2");
   
   
    Done.onclick = function(){
		
		
		
		if(document.getElementById(uid+"reciptID1").value == document.getElementById(uid+"reciptID2").value){
		  
	        var alertObj = CreateAlertMessage();
		    alertObj.message.innerHTML = "Are you sure you want complete this payment request?"; 
			alertObj.YES.innerHTML = "OK";
		    alertObj.YES.onclick = function(){	
                    CloseAlertMessage();			
				    var NextMessages = new FormData();
	                NextMessages.append('UID_post', UserID);	
                    NextMessages.append('requesterID', uid);	
                    NextMessages.append('ReceiptID', document.getElementById(uid+"reciptID1").value); 				
					NextMessages.append('What_to_do_Post', 'CompletePaymentReq');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', pslink+'server.php', true);
					xhr2.send(NextMessages);
					xhr2.onreadystatechange = function() { 						
                    if (this.readyState == 4 && this.status == 200) {		
						    
						//console.log(this.responseText);
					          col.style.display = 'none';
			
                           }
                       };  
			     
			 
			
		    }
		    alertObj.NO.innerHTML = "NO";
			alertObj.NO.onclick = function(){
			      CloseAlertMessage();
			 
			
		    }
	   
	   }
   }
   
    
 }


 
 
 
 function GenerateReports(){
	 
	
	 
	                var NextMessages = new FormData();
	                NextMessages.append('UID_post', UserID);	 				
					NextMessages.append('What_to_do_Post', 'GenReports');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', pslink+'server.php', true);
					xhr2.send(NextMessages);
					  xhr2.onreadystatechange = function() {   LoaderOFF();
                    if (this.readyState == 4 && this.status == 200) {  
						
						if(!this.responseText){							
							return;
						}else{
		 
					       var data = JSON.parse(this.responseText);
					       
						    for(var count=0;count<data.length;count++){
			
			                     ReportsUI(data[count],Container);
								
		                     }
					        
			
                           }
						
					     
			
                           }
                       };  
	 
	 
	 
	 
	 
	 
	 
	 
	 
	 
 }
 
  function RefundRequests(){
	 
	
	 
	                var NextMessages = new FormData();
	                NextMessages.append('UID_post', UserID);	 				
					NextMessages.append('What_to_do_Post', 'RefundRequests');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', pslink+'server.php', true);
					xhr2.send(NextMessages);
				    xhr2.onreadystatechange = function() {   LoaderOFF();
                    if (this.readyState == 4 && this.status == 200) {  
						
						if(!this.responseText){							
							return;
						}else{
		 
					       var data = JSON.parse(this.responseText);
					       
						    for(var count=0;count<data.length;count++){
			
			                     ReportsUI(data[count],Container);
								
		                     }
					        
			
                           }
						
					     
			
                           }
                       };  
	 
	 
	  
	 
	 
 }
 
 function ReportsUI(OBJECT ,con){
	 
   var id = OBJECT.id;
   var reporterID = OBJECT.reporterID;
   var message = OBJECT.message;
   var type = OBJECT.type;
   var typeID = OBJECT.typeID;
   
   if(type == "aggrementReported"){	   
   
        var title = "Reported Agreement";
		var ContentView = "<a class='BGcolorRed' target='_blank' href='index.html?Page=AGGMAINVIEW&ID="+typeID+"' >"+typeID+"</a>";
	   
   }else if(type == "commentReported"){
	   
	    var title = "Reported Comment";
		var ContentView = "<a class='BGcolorRed' target='_blank' href='index.html?Page=AdFullView&ID="+OBJECT.ReportedComentAdID+"' >"+OBJECT.ReportedComentAdID
		                  +"</a><p class='padding10 BGcolorRed'>CommentID : "+typeID+"</p>";
	   
   }else if(type == "MainAdReported"){
	   
	    var title = "Reported Ad";
		var ContentView = "<a class='BGcolorRed' target='_blank' href='index.html?Page=AdFullView&ID="+typeID+"' >"+typeID+"</a>";
	   
   }
   
   var col = document.createElement("DIV");
   col.style.padding = "5px";
   col.style.marginBottom = "50px";
   col.innerHTML = "<table style='padding:5px;margin-bottom:10px;color:black;'><tr><th>"+title+"</th></tr>"+
   "<tr><td>User who reported is <a class='BGcolorRed' target='_blank' href='index.html?Page=MyProfileButton&ID="+reporterID+"' >"+reporterID+"</a></td></tr>"+
   "<tr><td>Comment : "+message+"</td></tr>"+
   "<tr><td>Reported Content ID : "+ContentView+"</td></tr>"+ 
   "</table>";  


   var Done = document.createElement("BUTTON");
   Done.className = "BGcolorGreen ButtonMax"
   Done.innerHTML = "DONE";
   Done.onclick = function(){
	   
	   
	        var alertObj = CreateAlertMessage();
		    alertObj.message.innerHTML = "You might not be able to view this again!"; 
			alertObj.YES.innerHTML = "OK";
		    alertObj.YES.onclick = function(){	
                    CloseAlertMessage();			
				    var NextMessages = new FormData();
	                NextMessages.append('UID_post', UserID);	
                    NextMessages.append('ReportID_Post', id);					
					NextMessages.append('What_to_do_Post', 'MarkReportAsRead');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', pslink+'server.php', true);
					xhr2.send(NextMessages);
					xhr2.onreadystatechange = function() { 						
                    if (this.readyState == 4 && this.status == 200) {		
						    
					          col.style.display = 'none';
			
                           }
                       };  
			     
			 
			
		    }
		    alertObj.NO.innerHTML = "NO";
			alertObj.NO.onclick = function(){
			      CloseAlertMessage();
			 
			
		    }
	   
	   
   }




   col.appendChild(Done);   
   con.appendChild(col);
   
    
 }
 
  function GenerateVerifications(){
	 
	  
	 
	                var NextMessages = new FormData();
	                NextMessages.append('UID_post', UserID);	 				
					NextMessages.append('What_to_do_Post', 'GenVerifications');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', pslink+'server.php', true);
					xhr2.send(NextMessages);
					  xhr2.onreadystatechange = function() {   LoaderOFF();
                    if (this.readyState == 4 && this.status == 200) {  
						
						if(!this.responseText){							
							return;
						}else{
		 
					       var data = JSON.parse(this.responseText);
					       
						    for(var count=0;count<data.length;count++){
			
			                     VerificationsUI(data[count],Container);
								
		                     }
					        
			
                           }
						
					     
			
                           }
                       };  
	 
	  
	 
	 
 }
 
 
 
 function VerificationsUI(OBJECT , con){
	 
	 
	 //console.log(OBJECT);
	 
   var uid = OBJECT.uid;
   var name = OBJECT.name;
   var NIDLink = OBJECT.NIDLink;
   var PassportLink = OBJECT.PassportLink;
   var DriveLink = OBJECT.DriveLink;
   var PhotoIDLink = OBJECT.PhotoIDLink;
   var NID = OBJECT.NID;
   var Passport = OBJECT.Passport;
   var Drive = OBJECT.Drive;
   var PhotoID = OBJECT.PhotoID;
    
   var col = document.createElement("DIV");
   col.style.padding = "5px";
   col.style.marginBottom = "50px";
   col.innerHTML = "<table style='padding:5px;margin-bottom:10px;color:black;'>"+
   "<tr><th style='font-size:x-large;text-align:center;'>"+name+"</th></tr>"+
   "<tr><td>UserID : <a class='BGcolorRed' target='_blank' href='index.html?Page=MyProfileButton&ID="+uid+"'>"+uid+"</a></td></tr>"+  
   "<tr id='NationalIDView'><td>NationalID : <a class='BGcolorPurple' target='_blank' href='"+GetSMALLimg(NIDLink)+"'>Link</a> <br> Verificationa State : "+NID
   +"<p id='"+uid+"' onclick=usergetsVeri(this) class='BGcolor pxtextcent'>Verify NID</p><p id='"+uid+"' onclick=usergetsVeri(this) class='BGcolorRed pxtextcent'>Reject NID</p></td></tr>"+ 
   "<tr id='PassportView'><td>Passport : <a class='BGcolorPurple' target='_blank' href='"+GetSMALLimg(PassportLink)+"'>Link</a> <br> Verificationa State : "+Passport
   +"<p id='"+uid+"' onclick=usergetsVeri(this) class='BGcolor pxtextcent'>Verify Passport</p><p id='"+uid+"' onclick=usergetsVeri(this) class='BGcolorRed pxtextcent'>Reject Passport</p></td></tr>"+ 
   "<tr id='DriveView'><td>Drive : <a class='BGcolorPurple' target='_blank' href='"+GetSMALLimg(DriveLink)+"'>Link</a> <br> Verificationa State : "+Drive
   +"<p id='"+uid+"' onclick=usergetsVeri(this) class='BGcolor pxtextcent'>Verify Drive</p><p id='"+uid+"' onclick=usergetsVeri(this) class='BGcolorRed pxtextcent'>Reject Drive</p></td></tr>"+ 
   "<tr id='PhotoIDView'><td>PhotoID : <a class='BGcolorPurple' target='_blank' href='"+GetSMALLimg(PhotoIDLink)+"'>Link</a> <br> Verificationa State : "+PhotoID
   +"<p id='"+uid+"' onclick=usergetsVeri(this) class='BGcolor pxtextcent'>Verify PhotoID</p><p id='"+uid+"' onclick=usergetsVeri(this) class='BGcolorRed pxtextcent'>Reject PhotoID</p></td></tr>"+  
   "</table>";

   var Done = document.createElement("BUTTON");
   Done.className = "BGcolorGreen ButtonMax"
   Done.innerHTML = "DONE";
   Done.onclick = function(){
	   
	   
	        var alertObj = CreateAlertMessage();
		    alertObj.message.innerHTML = "You might not be able to view this again!"; 
			alertObj.YES.innerHTML = "OK";
		    alertObj.YES.onclick = function(){
				 CloseAlertMessage(); 
			     col.style.display = 'none';
			
		    }
		    alertObj.NO.innerHTML = "NO";
			alertObj.NO.onclick = function(){
			      CloseAlertMessage();
			 
			
		    }
	   
	   
   }




   col.appendChild(Done);
   con.appendChild(col);
   
   if(NID != "pending"){
	   document.getElementById("NationalIDView").style.display = "none";
   } 
   if(Passport != "pending"){
	   document.getElementById("PassportView").style.display = "none";
   }
   if(Drive != "pending"){
	   document.getElementById("DriveView").style.display = "none";
   }
   if(PhotoID != "pending"){
	   document.getElementById("PhotoIDView").style.display = "none";
   }
	 
	 
 }
 
 
 
 function usergetsVeri(el){
	 
	 
	 if(el.innerHTML.includes("Verify")){
		 
		 MakeReqVer("Verfify_post_YES",el.id,el.innerHTML);
		 
	 }else{
		 
		 MakeReqVer("Verfify_post_NO",el.id,el.innerHTML);
		 
	 }
	 
	 
	 
	 
	 function MakeReqVer(commandt,userids,type){
		 
		             if(type.includes("NID")){
						var vvvv = "NID"; 
					 }else if(type.includes("Passport")){
						 var vvvv = "Passport";
					 }else if(type.includes("Drive")){
						 var vvvv = "Drive";
					 }else if(type.includes("PhotoID")){
						 var vvvv = "PhotoID";
					 }
		            
					
					 //console.log(commandt);
					 //console.log(userids);
					 //console.log(vvvv);
		 
		             var ImageNameForm = new FormData();        
                     ImageNameForm.append('UserID_post',userids);
				     ImageNameForm.append('Type_post',vvvv);
					 ImageNameForm.append('What_to_do_Post',commandt);
				     var xhr1 = new XMLHttpRequest();
					 xhr1.open('POST', pslink+'server.php', true);
					 xhr1.send(ImageNameForm);
                     el.style.background = "gray";
                     	 xhr1.onreadystatechange = function() {   
				     if (this.readyState == 4 && this.status == 200) {
					 
					  
					  //console.log(this.responseText);
			
                       }
                    }; 					 
					 alert(commandt);
		 
		 
	 }
	 
	 
	 
 }
 
 
 
 
 
 
 
function AGGMAINVIEW(ID){
	 
		 var OBJECT = null;
		 
		            var Request = new FormData();
					Request.append('UID_post',UserID);
					Request.append('OfferID_POST',ID);
					Request.append('What_to_do_Post','GetAggrement');
				 	var xhr = new XMLHttpRequest();
					xhr.open('POST', 'server.php', true);
					xhr.send(Request);
					 xhr.onreadystatechange = function() {
                    if (this.readyState == 4 && this.status == 200) {
					       LoaderOFF();
				           var data = JSON.parse(this.responseText);
						   
						   OBJECT = data;		   
						   CreateUI();
				       
                       }
                    };  
		
	 
	
	function CreateUI(){
		
		if(OBJECT.aggrement){
			
		 Container.innerHTML = "<table class='Centering' style='padding:20px 8px 20px 8px;width:90%;margin-top:5px;margin-bottom:50px;'>"+
		"<tr><th style='text-align:center'>Advirtiser</th></tr>"+
		"<tr><td>UserID : <a class='BGcolorRed' target='_blank' href='index.html?Page=MyProfileButton&ID="+OBJECT.adobject.poster.uid+"' >"+OBJECT.adobject.poster.uid+"</a></td></tr>"+
		"<tr><td>Name : "+OBJECT.adobject.poster.name+"</td></tr>"+
		"<tr><td>Phone : "+OBJECT.adobject.poster.phone+"</td></tr>"+
		"<tr><td>AdID : <a class='BGcolorRed' target='_blank' href='index.html?Page=AdFullView&ID="+OBJECT.adobject.id+"' >"+OBJECT.adobject.id+"</a></td></tr>"+
		"<tr><td>Ad state : "+OBJECT.adobject.state+"</td></tr><br>"+
		"<tr><th style='text-align:center'>Applicant</th></tr>"+
		"<tr><td>UserID : <a class='BGcolorRed' target='_blank' href='index.html?Page=MyProfileButton&ID="+OBJECT.offer.poster.uid+"' >"+OBJECT.offer.poster.uid+"</a></td></tr>"+
		"<tr><td>Name : "+OBJECT.offer.poster.name+"</td></tr>"+
		"<tr><td>Phone : "+OBJECT.offer.poster.phone+"</td></tr>"+
		"<tr><td>Applicant Price : "+OBJECT.offer.price+" BDT</td></tr>"+ 
		"<tr><td>Applicant Description : "+OBJECT.offer.description+"</td></tr><br>"+
		"<tr><th style='text-align:center'>Agreement Info</th></tr>"+
		"<tr><td>Current Feedbacks : "+OBJECT.offer.feedbacks.length+"</td></tr>"+
		"<tr><td>Agreement ID : "+OBJECT.aggrement.id+"</td></tr>"+
		"<tr><td id='PaymentsInfoIDs'></td></tr>"+
		"<tr id='rfField'><td><input id='ReciptID' class='LoginInput' placeholder='Refund Recipt ID'></td></tr>"+
		"<tr><td id ='refundReport'></td></tr></table>";
		
		//console.log(OBJECT.offer);
		var PaymentsInfoIDs = document.getElementById("PaymentsInfoIDs");  
		
		for(var count = 0;count<OBJECT.offer.PaymentIDS.length;count++){
			
			PaymentsInfoIDs.innerHTML = "Total paid : <b class='textred'>"+OBJECT.offer.PaymentIDS[count].total+"</b> taka  Payment ID is : <b class='textred'>"+OBJECT.offer.PaymentIDS[count].id + "<b><br>" + PaymentsInfoIDs.innerHTML;
			
		}
		
		var refundReport = document.getElementById("refundReport");   
		
		if(OBJECT.aggrement.paymentstate == "BLOCKED"){
			refundReport.innerHTML = "Complete Refund";
			refundReport.className = "BGcolorRed textcenter";
			document.getElementById("rfField").style.display = 'block';
		}else{
			refundReport.innerHTML = "Request Refund";
			refundReport.className = "BGcolorRed textcenter";
			document.getElementById("rfField").style.display = 'none';
		}
		
		refundReport.onclick = function(){
			
			SendRefundReqestByAdmin(this,OBJECT);
			
		}
		
		
		
		
		     var MessageBOX = document.createElement("DIV");
			 MessageBOX.className = "ContainerY";
			 MessageBOX.style.background = "gray";
			 MessageBOX.style.padding = "10px";
			 MessageBOX.style.width = "auto";
			 MessageBOX.style.height = "350px";
			 Container.appendChild(MessageBOX);
			 
	var NewMessage = {id:"",message:"",img:[],postedTime:""}
	
	Messageinputcon.style.display = "block";
	MessengerOpener.style.display = "none";

	MessageInputFormClass = document.getElementById("MessageInputFormClass");
	Messagebuttonsend = document.getElementById("Messagebuttonsend");
	Messagefileselect = document.getElementById("Messagefileselect");
	 
	MessageInputFormClass.onfocus = function(){
		Messageinputcon.style.width = '45%';
	}
    
	
	Messagebuttonsend.onclick = function(){
		if(MessageInputFormClass.value.length > 0){
			NewMessage.id = uniqid();
			NewMessage.message = MessageInputFormClass.value; 
			SendHiMessage(OBJECT,NewMessage,MessageBOX,MessageInputFormClass);
		}
	}	
	
	  MessageInputFormClass.addEventListener("keyup", function(event) {
          event.preventDefault();
	         if (event.keyCode === 13) {
				  $(Messagebuttonsend).click();
              }
          });

		  
    var hiddenput= document.createElement("INPUT");
	hiddenput.type = "file";
	hiddenput.multiple = true;
	hiddenput.style.visibility ='hidden';
	hiddenput.onchange = function (e){
	NewMessage.img = [];	
	var FileLimit = e.target.files.length;
	
	    if( FileLimit > UploadedFileLimit){
	  
	     FileLimit = UploadedFileLimit;
	  
	    }
		
	    var count = 0;
	    for(count; count < FileLimit ; count ++){
		   
			NewMessage.img.push(e.target.files[count]);
		  
		  
	     }
 
   
	   e = null;
	}
		
	Container.appendChild(hiddenput);
	
	Messagefileselect.onclick = function(){
		$(hiddenput).click();
	}	
	   
			  
			  

		}
		
		LoadMessages222(OBJECT,MessageBOX);
	}
	
	
}



function SendRefundReqestByAdmin(ButtonEl,OBJECT){
	
	                ButtonEl.style.display = "none";
	
	                var MessageForm = new FormData();
					MessageForm.append('UID_post', UserID);
					if(ButtonEl.innerHTML == "Complete Refund"){
		
		            MessageForm.append('ReciptID',document.getElementById("ReciptID").value); 
		
	                } 
					MessageForm.append('AggrementID',  OBJECT.aggrement.id);  
                    MessageForm.append('RefundCommand',  ButtonEl.innerHTML); 					
					MessageForm.append('What_to_do_Post', 'RefundProcess');
					var xhr = new XMLHttpRequest();
					xhr.open('POST',pslink+'server.php', true);
					xhr.send(MessageForm);
					 xhr.onreadystatechange = function() {
						 
						 //console.log(this.responseText);
						 
                    if (this.readyState == 4 && this.status == 200) {
						
						 ButtonEl.style.display = "block";
						
					 if(this.responseText.includes("Request Refund")){
		
		                  ButtonEl.innerHTML = "Refund Has been requested";
		
		
	                     }else if(this.responseText.includes("Complete Refund")){
		
		                  ButtonEl.innerHTML = "Refund Has been completed";
		
		
	                     } 
					  
					     
					}
                       };  
	
	
	
}

 
  function SendHiMessage(OBJECT,MsgOBJ,MessagesCover,InputField){
	 
	 
	
	var Msgel = AdminMessage(MsgOBJ);
	Msgel.id = MsgOBJ.id;	
	MessagesCover.appendChild(Msgel); 
	Messageinputcon.style.width = '20%';
    InputField.value = "";	
	
	 $(MessagesCover).animate({ scrollTop: MessagesCover.scrollHeight }, 300);
	 
	 
	 var ImageSavedCount = 0;
	  var imgaraay = [];
	 
	 	for(var count = 0 ; count < MsgOBJ.img.length ; count++){
					
					
					 MsgOBJ.img[count].NEWURL = MsgOBJ.id + uniqid() + MsgOBJ.img[count].name; 
					 var imgOBJ = FileMetaConCreate(MsgOBJ.img[count].NEWURL ,MsgOBJ.img[count].name,"",MsgOBJ.img[count]);
					 imgaraay.push(imgOBJ);
					 
					 
					 var SaveMainAdstoRef = firebase.storage().ref(MsgOBJ.img[count].NEWURL);		
                     SaveMainAdstoRef.put(MsgOBJ.img[count]).then(function(snapshot) {
						 
						  MetaUrlFinder(imgaraay,snapshot);
						  ImageSavedCount++;
                          if(ImageSavedCount == MsgOBJ.img.length){
							 LoaderOFF(); 
                             MsgOBJ.img = []; 					
							 
                            							 
							 
                             setTimeout(function(){	 
                     SaveMessageData(); 
					 GetFileFromCloud(imgaraay,Msgel.id+"MessageImageContainer",Msgel.id+"MessageFileContainer"); 	
                             }, ImageSavedCount*500);
							 
							 
						 }
						
					 }); 
					 			
				   
			}
	 
	 
	 if(MsgOBJ.img.length == 0){
		 
		SaveMessageData(); 

		}
	 	 
	         function SaveMessageData(){
				 
				 //console.log(MsgOBJ);
	 
                    var MessageForm = new FormData();
					MessageForm.append('UID_post', UserID);
					MessageForm.append('MsgID_Post', MsgOBJ.id);
					MessageForm.append('aggrementID_Post', OBJECT.aggrement.id);
                    MessageForm.append('message_Post', MsgOBJ.message);					
					MessageForm.append('What_to_do_Post', 'SendaMessage222');
					var xhr = new XMLHttpRequest();
					xhr.open('POST',pslink+'server.php', true);
					xhr.send(MessageForm);
					
						  xhr.onreadystatechange = function() {
                    if (this.readyState == 4 && this.status == 200) {
						
					 
					           //console.log(this.responseText);
						
					     
					}
                       };  
					
					
					
            }
	 

	 
	 
 }





 function LoadMessages222(OBJECT,MessagesCover){
	   
	 var LastTime;
 
	                var MessageForm = new FormData();
					MessageForm.append('UID_post', UserID);
					MessageForm.append('aggrementID_Post', OBJECT.aggrement.id);					
					MessageForm.append('What_to_do_Post', 'Get10Messages');
					var xhr = new XMLHttpRequest();
					xhr.open('POST','server.php', true);
					xhr.send(MessageForm);
					xhr.onreadystatechange = function() {
                    if (this.readyState == 4 && this.status == 200) {
						
						if(!this.responseText){
							
							return;
						}else{
						 
					       var data = JSON.parse(this.responseText);
					        if(data.length > 0){
							LastTime = data[data.length-1].postedTime;   //ASC for updating scroll up message (previous messages)
							
				               for(var count = 0 ; count < data.length ; count ++){
								   
							   if(data[count].poster == 'Hirekoro'){
									   
									   var Msgel = AdminMessage(data[count]);
	                                   Msgel.id = data[count].id;	
									
								   }else{
				            
							     
									  var Msgel = OtherMessageUI(data[count]);
	                                 Msgel.id = data[count].id;	
	                              
								   
								   }
				
                                 MessagesCover.insertBefore(Msgel, MessagesCover.childNodes[0]);
                             			
                                 PushImagesToMessages(data[count]);
                   							 
								
							   }
							   
							    setTimeout(function(){ 
                                $(MessagesCover).animate({ scrollTop: MessagesCover.scrollHeight }, 300);
								}, 1000);
							  
			
						}
					   
			
                           }
						   
					    }
                     };
	 
	 
	 
	      
	 	var IsLoad = false
   
		
	    MessagesCover.onscroll = function (){	
		if(this.scrollTop <= 0 && IsLoad == false){	 
		   IsLoad = true;   	
		
		            var NextMessages = new FormData();
	                NextMessages.append('UID_post', UserID);
					NextMessages.append('aggrementID_Post', OBJECT.aggrement.id);	
                    NextMessages.append('LastMessageTime_Post', LastTime);					
					NextMessages.append('What_to_do_Post', 'Get10Messages');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', 'server.php', true);
					xhr2.send(NextMessages);
					  xhr2.onreadystatechange = function() {
                    if (this.readyState == 4 && this.status == 200) {
						
						if(!this.responseText){
							
							return;
						}else{
		
					       var data = JSON.parse(this.responseText);
					        if(data.length > 0){
							LastTime = data[data.length-1].postedTime;   //ASC for updating scroll up message (previous messages)
						
				               for(var count = 0 ; count < data.length ; count ++){
								   //console.log(data[count].poster);
								   
								  if(data[count].poster == 'Hirekoro'){
									   
									   var Msgel = AdminMessage(data[count]);
	                                   Msgel.id = data[count].id;	
									
								   }else{
				            
							     
									  var Msgel = OtherMessageUI(data[count]);
	                                  Msgel.id = data[count].id;	
	                              
								   
								   }
				
                                 MessagesCover.insertBefore(Msgel, MessagesCover.childNodes[0]);
								 
								 PushImagesToMessages(data[count]);
								 
								 
							   }
							   
							    $(MessagesCover).animate({ scrollTop: 20 }, 300);
							 
			                   IsLoad = false;
							   return;
							}else{
								IsLoad = true;
							}
					        	
			
                           }
						
					     
			
                           }
                       };  
            
		}
    } 
	
	function PushImagesToMessages(MessageOBJ){
 
	   GetFileFromCloud(MessageOBJ.Images,MessageOBJ.id+"MessageImageContainer",MessageOBJ.id+"MessageFileContainer");
   	
	  }
	
	
	
	
 }

  
 
 
 
 function getthisuserfuckedup(userid,buttonel){
	 
	 
	 
	                var NextMessages = new FormData();
	                NextMessages.append('UID_post', UserID);
					NextMessages.append('userid_post', userid);	
                    NextMessages.append('Command', buttonel.innerHTML);					
					NextMessages.append('What_to_do_Post', 'Blockuserthis');
					var xhr2 = new XMLHttpRequest();
					xhr2.open('POST', 'server.php', true);
					xhr2.send(NextMessages);
					  xhr2.onreadystatechange = function() {
                    if (this.readyState == 4 && this.status == 200) {
						
					          if(this.responseText.includes("UNBLOCKED")){
								  
								  buttonel.innerHTML = "Block user";
								  
								  
							  }else if(this.responseText.includes("BUSTED")){
								  
								  buttonel.innerHTML = "Unblock user";
							  }
					 
					 
					     
			
                           }
                       };  
	 
	 
	 
 }
 
 
  


