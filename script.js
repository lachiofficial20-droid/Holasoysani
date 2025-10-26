const speederButton = document.getElementById('speeder-button');

speederButton.addEventListener('click', () => {
    const newX = Math.random() * (window.innerWidth - speederButton.offsetWidth);
    const newY = Math.random() * (window.innerHeight - speederButton.offsetHeight);

    speederButton.style.left = `${newX}px`;
    speederButton.style.top = `${newY}px`;
});
