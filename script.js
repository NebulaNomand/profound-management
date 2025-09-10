document.addEventListener('DOMContentLoaded', () => {
    // Initialize profiles
    for (let i = 1; i <= 3; i++) {
        loadProfile(i);
    }
});

function uploadImage(input, imgId) {
    const file = input.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const img = document.getElementById(imgId);
            img.src = e.target.result;
            // Save image to localStorage
            localStorage.setItem(`profile${imgId.charAt(imgId.length - 1)}_image`, e.target.result);
        };
        reader.readAsDataURL(file);
    } else {
        alert('Please select an image file');
    }
}

function saveProfile(profileNum) {
    const hobbies = document.getElementById(`hobbies${profileNum}`).value;
    const quote = document.getElementById(`quote${profileNum}`).value;
    const food = document.getElementById(`food${profileNum}`).value;

    // Save to localStorage
    localStorage.setItem(`profile${profileNum}_hobbies`, hobbies);
    localStorage.setItem(`profile${profileNum}_quote`, quote);
    localStorage.setItem(`profile${profileNum}_food`, food);

    alert('Profile saved successfully!');
}

function loadProfile(profileNum) {
    // Load image
    const savedImage = localStorage.getItem(`profile${profileNum}_image`);
    if (savedImage) {
        document.getElementById(`profile${profileNum}-img`).src = savedImage;
    }

    // Load text data
    const hobbies = localStorage.getItem(`profile${profileNum}_hobbies`);
    const quote = localStorage.getItem(`profile${profileNum}_quote`);
    const food = localStorage.getItem(`profile${profileNum}_food`);

    if (hobbies) document.getElementById(`hobbies${profileNum}`).value = hobbies;
    if (quote) document.getElementById(`quote${profileNum}`).value = quote;
    if (food) document.getElementById(`food${profileNum}`).value = food;
}