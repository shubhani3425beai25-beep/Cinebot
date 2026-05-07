// function to open movie details
function openMovieDetails(poster) {
    const modal = document.getElementById('movieDetails');
    
    // getting data from html attributes by id
    document.getElementById('movieTitle').innerText = poster.getAttribute('data-title');
    document.getElementById('movieImg').src = poster.getAttribute('data-img');
    document.getElementById('movieDescription').innerText = poster.getAttribute('data-desc');
    document.getElementById('movieYear').innerText = poster.getAttribute('data-year');
    document.getElementById('movieDuration').innerText = poster.getAttribute('data-duration');
    document.getElementById('Cast').innerText = poster.getAttribute('data-cast');
    document.getElementById('Genres').innerText = poster.getAttribute('data-genres');
    document.getElementById('rating').innerText = poster.getAttribute('data-rating');
    document.getElementById('Advisory').innerText = poster.getAttribute('data-advisory');
    document.getElementById('trailerLink').href = poster.getAttribute('data-trailer');

    const linksContainer = document.getElementById('movieLinks');
    linksContainer.innerHTML = ""; //deletes previous content(links)

  
    const rawLinks = poster.getAttribute('data-availability');
    
    if (rawLinks) {
        const platformPairs = rawLinks.split(','); 
        
        platformPairs.forEach(pair => {
            const [logoUrl, siteUrl] = pair.split('|');
            
            // links
            const ele = document.createElement('a');
            ele.href = siteUrl.trim();
            ele.target = "_blank";
            ele.className = "platform-icon-link";
            
            // logo image
            const img = document.createElement('img');
            img.src = logoUrl.trim();
            img.className = "platform-logo-img";
            img.alt = "Platform Logo";
            
            ele.appendChild(img);
            linksContainer.appendChild(ele);
        });
    }
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // disables background scrolling 
}
document.querySelector('.close-details').onclick = () => {
    document.getElementById('movieDetails').style.display = 'none';
    document.body.style.overflow = 'auto';
};





// JS for searchBar
const searchInput = document.getElementById('Search');

searchInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {

        const query = searchInput.value.toLowerCase().trim();
        const posters = document.querySelectorAll('.item');
        posters.forEach(poster => {
            const title = poster.getAttribute('data-title').toLowerCase();

            if (title.includes(query)) {

                openMovieDetails(poster);
                searchInput.value = ""
                return;
            }
        });
        
    }
});



// JS for sign-in/login
const loginModal = document.getElementById('loginModal');
const signInLink = document.querySelector('.sign-in a');
const closeLogin = document.querySelector('.close-login');
const loginForm = document.getElementById('loginForm');


signInLink.onclick = (e) => {
    e.preventDefault();
    loginModal.style.display = 'block';
};


closeLogin.onclick = () => {
    loginModal.style.display = 'none';
};

loginForm.onsubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    
    const email = document.getElementById('userEmail').value;

    const username = email.split('@')[0]; // extracts username from email

    document.querySelector('.sign-in').innerHTML = `<a href="#">Hi, ${username}</a>`;
    
    loginModal.style.display = 'none';
    alert("Logged in successfully as " + username);
};




// JS for My List
let myList = JSON.parse(localStorage.getItem('myList')) || [];

document.getElementById('addToListBtn').onclick = function() {
    const title = document.getElementById('movieTitle').innerText;
    const img = document.getElementById('movieImg').src;

    // Check for duplicates
    const alreadyExists = myList.some(item => item.title === title);

    if (!alreadyExists) {
        myList.push({ title, img });
        localStorage.setItem('myList', JSON.stringify(myList));
        alert(`${title} added to My List!`);
    } else {
        alert("This movie is already in your list!");
    }
};


const myListNavLink = document.querySelector('.my-list a');
const listModal = document.getElementById('listModal');
const closeList = document.querySelector('.close-list');

myListNavLink.onclick = (e) => {
    e.preventDefault(); 
    ListModal(); 
    listModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
};

closeList.onclick = () => {
    listModal.style.display = 'none';
};


function ListModal() {
    const container = document.getElementById('listModalContainer');
    container.innerHTML = ""; // Clear old content

    if (myList.length === 0) {
        container.innerHTML = "<p style='color:gray; text-align:center;'>Your list is empty.</p>";
        return;
    }

    myList.forEach((movie, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'list-item';
        itemDiv.innerHTML = `
            <img src="${movie.img}">
            <div class="list-item-title">${movie.title}</div>
            <button class="btn-remove" onclick="removeFromList(${index})">&times;</button>
        `;
        container.appendChild(itemDiv);
    });
}


window.removeFromList = function(index) {
    myList.splice(index, 1);
    localStorage.setItem('myList', JSON.stringify(myList));
    ListModal();
};

document.getElementById('clearAllBtn').onclick = () => {
    if (confirm("Empty your whole list?")) {
        myList = [];
        localStorage.removeItem('myList');
        ListModal();
    }
};






//review
document.getElementById('submitReviewBtn').onclick = function() {
    const reviewText = document.getElementById('userReview').value.trim();
    const movieTitle = document.getElementById('movieTitle').innerText;

    if (reviewText === "") {
        alert("Please write something before submitting!");
        return;
    }


    let allReviews = JSON.parse(localStorage.getItem('cinebotReviews')) || {};
    
    if (!allReviews[movieTitle]) {
        allReviews[movieTitle] = [];
    }

    const newReview = {
        text: reviewText,
        date: new Date().toLocaleDateString()
    };

    allReviews[movieTitle].push(newReview);
    localStorage.setItem('cinebotReviews', JSON.stringify(allReviews));


    document.getElementById('userReview').value = "";
    displayReviews(movieTitle);
};

 
function displayReviews(movieTitle) {
    const container = document.getElementById('reviewsContainer');
    const allReviews = JSON.parse(localStorage.getItem('cinebotReviews')) || {};
    const movieReviews = allReviews[movieTitle] || [];

    container.innerHTML = ""; 


   
    movieReviews.reverse().forEach(review => {
        const reviewDiv = document.createElement('div');
        reviewDiv.className = 'user-review-item';
        reviewDiv.innerHTML = `
            <p>"${review.text}"</p>
            <small>${review.date} • Verified User</small>
        `;
        container.appendChild(reviewDiv);
    });
}




