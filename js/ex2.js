window.addEventListener('load', () => {
    const clickContainer = document.getElementById('clickContainer');
    const clickBox1 = document.getElementById('clickBox1');
    const clickBox2 = document.getElementById('clickBox2');
    const clickBox3 = document.getElementById('clickBox3');
    const infoText = document.getElementById('infoText');

    function onEnter(enterEvent) {
        const boxElement = enterEvent.target;
        boxElement.classList.add('highlighted');
    }

    function onLeave(enterEvent) {
        const boxElement = enterEvent.target;
        boxElement.classList.remove('highlighted');
    }

    clickBox1.addEventListener('mouseenter', onEnter);
    clickBox2.addEventListener('mouseenter', onEnter);
    clickBox3.addEventListener('mouseenter', onEnter);

    clickBox1.addEventListener('mouseleave', onLeave);
    clickBox2.addEventListener('mouseleave', onLeave);
    clickBox3.addEventListener('mouseleave', onLeave);

    clickContainer.addEventListener('click', (clickEvent) => {
        const boxId = clickEvent.target.id;
        infoText.innerText = `Zuletzt angeklickt: ${boxId}`;
    });
});
