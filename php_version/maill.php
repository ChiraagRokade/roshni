<?php
    //get data from form
    $name = $_POST['name'];
    $email = $_POST['email'];
    $mob = $_POST['mob'];
    $programme = $_POST['programme'];
    $state = $_POST['state'];
    $to = "admission@roshniparamedical.com";
    $subject = "Mail From website";
    $txt ="Name = ". $name . "\r\n  Email = " . $email ."\r\n Mobile = " . $mob ."\r\n Programme = " . $programme . "\r\n State = " . $state;
    $headers = "From: noreply@roshniparamedical.com" . "\r\n" . "CC: somebodyelse@example.com";
    if($email!=NULL){
        mail($to,$subject,$txt,$headers);
    }
    //redirect
    header("Location:index.php");
?> 