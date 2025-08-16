
// loader  



  

//   login part

function handleLogin(event) {
    event.preventDefault(); 

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (username === "") {
        Swal.fire({
            icon: 'warning',
            title: 'Oops!',
            text: 'Please enter your name!',
        });
        return;
    }

    if (password === "") {
        Swal.fire({
            icon: 'warning',
            title: 'Oops!',
            text: 'wrong password.get your login code!',
        });
        return;
    }

    if (password === "123456") {
        Swal.fire({
            icon: 'success',
            title: 'Welcome!',
            text: `Hello ${username}, you have successfully logged in!`,
            showConfirmButton: false,
            timer: 2000
        });

        document.getElementById('navbar').style.display = 'flex';
        document.getElementById('main-section').style.display = 'block';
        document.getElementById('hero-section').style.display = 'none';



    } else {
        Swal.fire({
            icon: 'error',
            title: 'Invalid password!',
            text: 'Please try again.',
        });
    }




}



