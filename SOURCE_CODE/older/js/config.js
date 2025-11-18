
var CountryCode = "+88";
var pslink = "";  
 // Initialize Firebase

  var config = {
    apiKey: "AIzaSyBeislc6Zx_wz0wMg8aramUVQ4xuKOUBxo",
    authDomain: "login.hirekoro.com",
    databaseURL: "https://hirekoro-beta.firebaseio.com",
    projectId: "hirekoro-beta",
    storageBucket: "hirekoro-beta-asisx",
    messagingSenderId: "335506274853"
  };
  firebase.initializeApp(config);
  
 const messaging = firebase.messaging(); 
 
 var temporarybucket = firebase.app().storage("gs://hirekoro-beta-temporarybucket");
 
 
 
  
  
  function CreateNewAccount(uid,name,Phone){
	  
	                var Email = Phone+"@hirekoro.com";
	    
	                var Request = new FormData();
					Request.append("UID_post", uid);
					Request.append("NAME_post", name);
					Request.append("EMAIL_post", Email);
					Request.append("PHONE_post", Phone); 
					Request.append("What_to_do_Post", "newuserCreate");
					var xhr = new XMLHttpRequest();
					xhr.open("POST", pslink+"server.php", true);
					xhr.send(Request);
				    xhr.onreadystatechange = function() {
                    if (this.readyState == 4 && this.status == 200) {
                             
                           if(this.responseText == "" || this.responseText == null){
							   return;                                                            
                           }else{
							     var data = JSON.parse(this.responseText);
								 //console.log(this.responseText);
								 if(data.uid == uid){   //console.log("Account Created");
								    
                                      fbq('track', 'CompleteRegistration');
 

									  ConfirmAnimation(); 
                                      setTimeout(function(){ location.reload(); }, 1000);									  
								 }
                                
                           }
         		  
                        }
                    };	
	  
	  
  }
  
  

  
function RetrieveCloudMessagingToken(){
	
	var checker = document.getElementById("cloudNotiButton");
	
	if(checker.checked == true){
		checker.checked = false; 
		
		 messaging.requestPermission().then(function() {
messaging.getToken().then(function(currentToken){
  if (currentToken) {	

    var jobnoti123 = document.getElementById("jobnoti123");
  
                    var UpdateToken = new FormData();
					UpdateToken.append('UID_post', UserID);	
					if(jobnoti123){
					  UpdateToken.append('jobnoti123', "TRUE");	
					  UserData.jobnotiSUBCRIBE = true;
					}
					UpdateToken.append('TOKEN_post', currentToken);
					UpdateToken.append('What_to_do_Post', 'UpdateUserToken');
					var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(UpdateToken);
					
                    UserData.token = true;
					checker.checked = true;
	
				
					
  }

});
    
	
	

});
		
	}else{
		 
		
		var jobnoti123 = document.getElementById("jobnoti123");
	                UserData.token = false; 
                    var UpdateToken = new FormData();
					UpdateToken.append('UID_post', UserID);	
					if(jobnoti123){
					  UpdateToken.append('jobnoti123', "FALSE");
                      UserData.jobnotiSUBCRIBE = false;					  
					}
					UpdateToken.append('TOKEN_post', "");
					UpdateToken.append('What_to_do_Post', 'UpdateUserToken');
					var xhr = new XMLHttpRequest();
					xhr.open('POST', pslink+'server.php', true);
					xhr.send(UpdateToken);
	}
	
	
	 

}




function ConfirmAnimation(){
	
 var GreenTickMarkDiv = document.getElementById("GreenTickMarkDiv");
 GreenTickMarkDiv.style.display = "block";
	 
	 $(".sa-success").addClass("hide");
  setTimeout(function() {
    $(".sa-success").removeClass("hide");
  }, 10); 
	 
	 
	 
	 setTimeout(function(){	 
       GreenTickMarkDiv.style.display = "none"; 		
    }, 3000);
	
	
	
}



function uniqid() {
    var ts=String(new Date().getTime()), i = 0, out = '';
    for(i=0;i<ts.length;i+=2) {        
       out+=Number(ts.substr(i, 2)).toString(36);    
    }
    return ('d'+out);
}






 