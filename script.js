/**
 * JavaScript to handle the background editing feature.
 */

function applyBackground() {
    const colorPicker = document.getElementById('color-picker');
    const imageUrlInput = document.getElementById('image-url');
    const body = document.body;

    const selectedColor = colorPicker.value;
    const selectedImageUrl = imageUrlInput.value.trim();

    // Reset previous background settings
    body.style.backgroundImage = 'none';
    body.style.backgroundColor = 'transparent';
    body.style.backgroundSize = 'auto';
    body.style.backgroundRepeat = 'repeat';
    body.style.backgroundPosition = 'top left';

    if (selectedImageUrl) {
        // If an image URL is provided, set it as the background
        body.style.backgroundImage = `url('${selectedImageUrl}')`;
        body.style.backgroundSize = 'cover';
        body.style.backgroundRepeat = 'no-repeat';
        body.style.backgroundPosition = 'center center';
        body.style.backgroundAttachment = 'fixed'; // Optional: makes background static when scrolling
    } else {
        // If no image URL, apply the selected color
        body.style.backgroundColor = selectedColor;
    }

    // Optional: Clear the image input after applying
    imageUrlInput.value = '';
    alert('Background updated successfully!');
}

// Optional: Apply color change instantly when color picker is used
document.addEventListener('DOMContentLoaded', () => {
    const colorPicker = document.getElementById('color-picker');
    colorPicker.addEventListener('input', (event) => {
        document.body.style.backgroundColor = event.target.value;
        document.body.style.backgroundImage = 'none'; // Clear image if color is selected
    });