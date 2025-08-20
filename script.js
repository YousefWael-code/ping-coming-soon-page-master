document.getElementsByClassName("emailsender")[0].onsubmit = function (result) {
    let emailinput = document.getElementsByClassName("emailaddress")[0].value;
    let emailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    /*
    ^[^\s@]+ → Starts with one or more characters that are not whitespace or @
    @ → The @ symbol must be present
    [^\s@]+ → One or more valid characters after @
    \. → A dot must follow
    [^\s@]+$ → Ends with one or more valid characters (domain) 
    */
    let validationresult = emailregex.test(emailinput);

    if (validationresult) {
        return true;
    } else {
        result.preventDefault();
        document.getElementsByClassName("errormessage")[0].style.cssText = "color: hsl(354, 100%, 66%);";
        document.getElementsByClassName("emailaddress")[0].style.cssText = "border: 0.01rem solid hsl(354, 100%, 66%);"
    }
}