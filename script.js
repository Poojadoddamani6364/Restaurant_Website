document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        alert('This is a demo! Add your link here.');
    });
});
