function validateUsername() {
    let username = document.forms["checkout-calc"]["username"].value;
    document.forms["checkout-calc"]["username"].value = username.trim();

     if (username.trim() === "") {
        alert("username is empty!")
        return false;
    }

    return true;
}