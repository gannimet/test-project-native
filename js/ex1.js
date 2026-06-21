window.addEventListener('load', () => {
    const addButton = document.getElementById('addButton');
    const targetDiv = document.getElementById('targetDiv');
    let counter = 0;

    addButton.addEventListener('click', () => {
        counter += 1;
        const p = document.createElement('p');
        p.innerText = `Klick Nr. ${counter}`;
        targetDiv.appendChild(p);
    });
});
