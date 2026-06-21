window.addEventListener('load', () => {
    const saveBtn = document.getElementById('saveBtn');
    const deleteBtn = document.getElementById('deleteBtn');
    const textInput = document.getElementById('textInput');

    const savedText = localStorage.getItem('text');

    if (savedText) {
        textInput.value = savedText;
    }

    saveBtn.addEventListener('click', () => {
        const text = textInput.value;
        localStorage.setItem('text', text);
    });

    deleteBtn.addEventListener('click', () => {
        localStorage.removeItem('text');
    });
});
