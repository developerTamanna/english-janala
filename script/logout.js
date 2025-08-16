function handleLogout() {
    
    document.getElementById('navbar').style.display = 'none';
    document.getElementById('main-section').style.display = 'none';
    document.getElementById('hero-section').style.display = 'flex';

    document.getElementById('username').value = '';  
    document.getElementById('password').value = '';
}