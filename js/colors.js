window.addEventListener('load', () => {
    const preview = document.getElementById('colorPickerPreview');
    const redInput = document.getElementById('redInput');
    const greenInput = document.getElementById('greenInput');
    const blueInput = document.getElementById('blueInput');

    let redValue = 255;
    let greenValue = 255;
    let blueValue = 255;

    redInput.addEventListener('change', (event) => {
        redValue = parseInt(event.target.value, 10);

        setPreviewColor(redValue, greenValue, blueValue);
    });

    greenInput.addEventListener('change', (event) => {
        greenValue = parseInt(event.target.value, 10);

        setPreviewColor(redValue, greenValue, blueValue);
    });

    blueInput.addEventListener('change', (event) => {
        blueValue = parseInt(event.target.value, 10);

        setPreviewColor(redValue, greenValue, blueValue);
    });

    function setPreviewColor(red, green, blue) {
        preview.style = `background-color: rgb(${red}, ${green}, ${blue})`;
    }
});
