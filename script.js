// Storage key for seen movies
const STORAGE_KEY = 'clooney-movies-seen';

// Get seen movies from localStorage
function getSeenMovies() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (e) {
        return [];
    }
}

// Save seen movies to localStorage
function saveSeenMovies(seenList) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seenList));
    } catch (e) {
        console.error('Failed to save seen movies:', e);
    }
}

// Toggle seen status for a movie
function toggleSeenStatus(movieTitle) {
    const seen = getSeenMovies();
    const index = seen.indexOf(movieTitle);
    if (index > -1) {
        seen.splice(index, 1);
    } else {
        seen.push(movieTitle);
    }
    saveSeenMovies(seen);
    updateSeenStats();
    renderMovies();
}

// Check if a movie is seen
function isMovieSeen(movieTitle) {
    return getSeenMovies().includes(movieTitle);
}

// Update seen statistics
function updateSeenStats() {
    const seen = getSeenMovies();
    const seenCount = seen.length;
    const totalCount = movies.length;
    const seenStatsEl = document.getElementById('seen-count');
    if (seenStatsEl) {
        seenStatsEl.textContent = `${seenCount} of ${totalCount} seen`;
    }
}

// Movie data with genres and additional metadata
const movies = [
    {
        title: "Grizzly II: Revenge",
        year: 1983,
        runtime: 91,
        description: "A massive bear escapes into a chaotic outdoor rock concert, leaving destruction in its wake.",
        director: "André Szöts",
        rtScore: 0,
        rtLink: "https://www.rottentomatoes.com/m/grizzly_ii_revenge",
        genres: ["Horror", "Thriller"]
    },
    {
        title: "Return of the Killer Tomatoes!",
        year: 1988,
        runtime: 95,
        description: "A knowingly absurd sequel where sentient tomatoes return, spoofing Hollywood itself.",
        director: "John De Bello",
        rtScore: 60,
        rtLink: "https://www.rottentomatoes.com/m/return_of_the_killer_tomatoes",
        genres: ["Comedy", "Horror", "Sci-Fi"]
    },
    {
        title: "Red Surf",
        year: 1989,
        runtime: 90,
        description: "An undercover cop infiltrates a violent Southern California surf gang.",
        director: "H.G. Lewis",
        rtScore: null,
        rtLink: "https://www.rottentomatoes.com/m/red_surf",
        genres: ["Action", "Crime", "Drama"]
    },
    {
        title: "The Harvest",
        year: 1992,
        runtime: 97,
        description: "A drifter is taken in by a farming family hiding a dark and brutal secret.",
        director: "David Marconi",
        rtScore: null,
        rtLink: "https://www.rottentomatoes.com/m/harvest",
        genres: ["Horror", "Thriller"]
    },
    {
        title: "From Dusk Till Dawn",
        year: 1996,
        runtime: 108,
        description: "Two outlaw brothers take refuge in a desert bar that turns out to be run by vampires.",
        director: "Robert Rodriguez",
        rtScore: 63,
        rtLink: "https://www.rottentomatoes.com/m/from_dusk_till_dawn",
        genres: ["Action", "Horror", "Thriller"]
    },
    {
        title: "One Fine Day",
        year: 1996,
        runtime: 108,
        description: "Two overworked single parents form an unexpected bond over one hectic day in NYC.",
        director: "Michael Hoffman",
        rtScore: 52,
        rtLink: "https://www.rottentomatoes.com/m/one_fine_day",
        genres: ["Romance", "Comedy", "Drama"]
    },
    {
        title: "The Peacemaker",
        year: 1997,
        runtime: 124,
        description: "An American scientist and a special forces officer race to stop nuclear catastrophe.",
        director: "Mimi Leder",
        rtScore: 47,
        rtLink: "https://www.rottentomatoes.com/m/peacemaker",
        genres: ["Action", "Thriller"]
    },
    {
        title: "Batman & Robin",
        year: 1997,
        runtime: 125,
        description: "Batman faces Mr. Freeze and Poison Ivy in a neon-soaked, camp-heavy sequel.",
        director: "Joel Schumacher",
        rtScore: 12,
        rtLink: "https://www.rottentomatoes.com/m/batman_and_robin",
        genres: ["Action", "Adventure", "Fantasy"]
    },
    {
        title: "Out of Sight",
        year: 1998,
        runtime: 123,
        description: "A charming bank robber and a determined U.S. marshal fall for each other while on the run.",
        director: "Steven Soderbergh",
        rtScore: 94,
        rtLink: "https://www.rottentomatoes.com/m/out_of_sight",
        genres: ["Crime", "Comedy", "Romance"]
    },
    {
        title: "The Thin Red Line",
        year: 1998,
        runtime: 170,
        description: "An ensemble WWII meditation on violence, nature, and humanity during the Battle of Guadalcanal.",
        director: "Terrence Malick",
        rtScore: 80,
        rtLink: "https://www.rottentomatoes.com/m/thin_red_line",
        genres: ["War", "Drama"]
    },
    {
        title: "Three Kings",
        year: 1999,
        runtime: 114,
        description: "American soldiers search for stolen gold in Iraq after the Gulf War ceasefire.",
        director: "David O. Russell",
        rtScore: 94,
        rtLink: "https://www.rottentomatoes.com/m/three_kings",
        genres: ["War", "Action", "Comedy", "Drama"]
    },
    {
        title: "O Brother, Where Art Thou?",
        year: 2000,
        runtime: 107,
        description: "Escaped convicts journey through Depression-era Mississippi in a loose retelling of The Odyssey.",
        director: "Coen Brothers",
        rtScore: 78,
        rtLink: "https://www.rottentomatoes.com/m/o_brother_where_art_thou",
        genres: ["Comedy", "Adventure", "Crime"]
    },
    {
        title: "The Perfect Storm",
        year: 2000,
        runtime: 130,
        description: "A commercial fishing crew faces impossible odds against a historic Atlantic storm.",
        director: "Wolfgang Petersen",
        rtScore: 47,
        rtLink: "https://www.rottentomatoes.com/m/perfect_storm",
        genres: ["Drama", "Adventure", "Thriller"]
    },
    {
        title: "Ocean's Eleven",
        year: 2001,
        runtime: 116,
        description: "A master thief assembles a stylish crew to rob three Las Vegas casinos at once.",
        director: "Steven Soderbergh",
        rtScore: 83,
        rtLink: "https://www.rottentomatoes.com/m/oceans_eleven",
        genres: ["Crime", "Thriller", "Comedy"]
    },
    {
        title: "Solaris",
        year: 2002,
        runtime: 99,
        description: "A grieving psychologist confronts reality and memory aboard a mysterious space station.",
        director: "Steven Soderbergh",
        rtScore: 66,
        rtLink: "https://www.rottentomatoes.com/m/solaris",
        genres: ["Sci-Fi", "Drama", "Mystery"]
    },
    {
        title: "Confessions of a Dangerous Mind",
        year: 2002,
        runtime: 113,
        description: "Game-show host Chuck Barris claims he secretly worked as a CIA assassin.",
        director: "George Clooney",
        rtScore: 79,
        rtLink: "https://www.rottentomatoes.com/m/confessions_of_a_dangerous_mind",
        genres: ["Biography", "Comedy", "Crime", "Drama"]
    },
    {
        title: "Intolerable Cruelty",
        year: 2003,
        runtime: 100,
        description: "A high-powered divorce attorney becomes romantically entangled with a con artist.",
        director: "Coen Brothers",
        rtScore: 75,
        rtLink: "https://www.rottentomatoes.com/m/intolerable_cruelty",
        genres: ["Comedy", "Romance"]
    },
    {
        title: "Ocean's Twelve",
        year: 2004,
        runtime: 125,
        description: "Danny Ocean's crew is forced into another job after a rival thief exposes them.",
        director: "Steven Soderbergh",
        rtScore: 55,
        rtLink: "https://www.rottentomatoes.com/m/oceans_twelve",
        genres: ["Crime", "Thriller", "Comedy"]
    },
    {
        title: "Syriana",
        year: 2005,
        runtime: 128,
        description: "Interwoven stories expose corruption and power struggles in the global oil industry.",
        director: "Stephen Gaghan",
        rtScore: 76,
        rtLink: "https://www.rottentomatoes.com/m/syriana",
        genres: ["Drama", "Thriller"]
    },
    {
        title: "Good Night, and Good Luck",
        year: 2005,
        runtime: 93,
        description: "Journalist Edward R. Murrow challenges McCarthy-era fear and government intimidation.",
        director: "George Clooney",
        rtScore: 93,
        rtLink: "https://www.rottentomatoes.com/m/good_night_and_good_luck",
        genres: ["Biography", "Drama", "History"]
    },
    {
        title: "The Good German",
        year: 2006,
        runtime: 108,
        description: "A journalist investigates murder and moral compromise in post-war Berlin.",
        director: "Steven Soderbergh",
        rtScore: 54,
        rtLink: "https://www.rottentomatoes.com/m/good_german",
        genres: ["Drama", "Mystery", "Thriller"]
    },
    {
        title: "Ocean's Thirteen",
        year: 2007,
        runtime: 122,
        description: "The crew reunites to sabotage a ruthless casino owner who wronged one of their own.",
        director: "Steven Soderbergh",
        rtScore: 70,
        rtLink: "https://www.rottentomatoes.com/m/oceans_thirteen",
        genres: ["Crime", "Thriller", "Comedy"]
    },
    {
        title: "Michael Clayton",
        year: 2007,
        runtime: 119,
        description: "A corporate fixer faces a life-altering ethical crisis while covering up corruption.",
        director: "Tony Gilroy",
        rtScore: 90,
        rtLink: "https://www.rottentomatoes.com/m/michael_clayton",
        genres: ["Drama", "Thriller"]
    },
    {
        title: "Burn After Reading",
        year: 2008,
        runtime: 96,
        description: "A chain of idiotic misunderstandings spirals into deadly chaos.",
        director: "Coen Brothers",
        rtScore: 78,
        rtLink: "https://www.rottentomatoes.com/m/burn_after_reading",
        genres: ["Comedy", "Crime", "Drama"]
    },
    {
        title: "Up in the Air",
        year: 2009,
        runtime: 109,
        description: "A frequent-flyer downsizing executive reconsiders his lonely lifestyle.",
        director: "Jason Reitman",
        rtScore: 90,
        rtLink: "https://www.rottentomatoes.com/m/up_in_the_air",
        genres: ["Drama", "Comedy", "Romance"]
    },
    {
        title: "The Men Who Stare at Goats",
        year: 2009,
        runtime: 94,
        description: "A journalist uncovers a secret military unit experimenting with psychic warfare.",
        director: "Grant Heslov",
        rtScore: 54,
        rtLink: "https://www.rottentomatoes.com/m/men_who_stare_at_goats",
        genres: ["Comedy", "War"]
    },
    {
        title: "The American",
        year: 2010,
        runtime: 105,
        description: "An assassin hides in rural Italy while preparing for one final assignment.",
        director: "Anton Corbijn",
        rtScore: 64,
        rtLink: "https://www.rottentomatoes.com/m/american",
        genres: ["Thriller", "Drama", "Crime"]
    },
    {
        title: "The Descendants",
        year: 2011,
        runtime: 115,
        description: "A father reconnects with his daughters after his wife falls into a coma.",
        director: "Alexander Payne",
        rtScore: 89,
        rtLink: "https://www.rottentomatoes.com/m/the_descendants",
        genres: ["Drama", "Comedy"]
    },
    {
        title: "Gravity",
        year: 2013,
        runtime: 91,
        description: "Astronauts fight to survive after a catastrophic accident leaves them adrift in space.",
        director: "Alfonso Cuarón",
        rtScore: 96,
        rtLink: "https://www.rottentomatoes.com/m/gravity_2013",
        genres: ["Sci-Fi", "Drama", "Thriller"]
    },
    {
        title: "The Monuments Men",
        year: 2014,
        runtime: 118,
        description: "Allied soldiers race to save priceless art stolen by the Nazis.",
        director: "George Clooney",
        rtScore: 31,
        rtLink: "https://www.rottentomatoes.com/m/the_monuments_men",
        genres: ["War", "Drama", "History"]
    },
    {
        title: "Tomorrowland",
        year: 2015,
        runtime: 130,
        description: "A former boy genius helps a teen uncover a hidden futuristic dimension.",
        director: "Brad Bird",
        rtScore: 50,
        rtLink: "https://www.rottentomatoes.com/m/tomorrowland_2015",
        genres: ["Adventure", "Family", "Sci-Fi"]
    },
    {
        title: "Hail, Caesar!",
        year: 2016,
        runtime: 106,
        description: "A studio fixer navigates chaos during Hollywood's Golden Age.",
        director: "Coen Brothers",
        rtScore: 86,
        rtLink: "https://www.rottentomatoes.com/m/hail_caesar",
        genres: ["Comedy", "Drama", "Mystery"]
    },
    {
        title: "Money Monster",
        year: 2016,
        runtime: 98,
        description: "A live TV broadcast turns dangerous when an angry investor takes hostages.",
        director: "Jodie Foster",
        rtScore: 59,
        rtLink: "https://www.rottentomatoes.com/m/money_monster",
        genres: ["Thriller", "Drama", "Crime"]
    },
    {
        title: "Suburbicon",
        year: 2017,
        runtime: 105,
        description: "Murder and racism fester beneath the surface of a seemingly perfect suburb.",
        director: "George Clooney",
        rtScore: 27,
        rtLink: "https://www.rottentomatoes.com/m/suburbicon",
        genres: ["Crime", "Drama", "Comedy"]
    },
    {
        title: "The Midnight Sky",
        year: 2020,
        runtime: 118,
        description: "A lone scientist in the Arctic tries to warn astronauts of global catastrophe.",
        director: "George Clooney",
        rtScore: 50,
        rtLink: "https://www.rottentomatoes.com/m/the_midnight_sky",
        genres: ["Sci-Fi", "Drama", "Adventure"]
    },
    {
        title: "Ticket to Paradise",
        year: 2022,
        runtime: 104,
        description: "Divorced parents reunite to stop their daughter from rushing into marriage.",
        director: "Ol Parker",
        rtScore: 53,
        rtLink: "https://www.rottentomatoes.com/m/ticket_to_paradise_2022",
        genres: ["Romance", "Comedy"]
    },
    {
        title: "The Boys in the Boat",
        year: 2023,
        runtime: 124,
        description: "Underdog American rowers fight their way to Olympic gold.",
        director: "George Clooney",
        rtScore: 58,
        rtLink: "https://www.rottentomatoes.com/m/the_boys_in_the_boat",
        genres: ["Drama", "Sport", "History"]
    },
    {
        title: "Wolfs",
        year: 2024,
        runtime: 108,
        description: "Two rival fixers are forced to work together on a job gone sideways.",
        director: "Jon Watts",
        rtScore: 67,
        rtLink: "https://www.rottentomatoes.com/m/wolfs_2024",
        genres: ["Thriller", "Comedy", "Crime"]
    }
];

// Get all unique genres
function getAllGenres() {
    const genresSet = new Set();
    movies.forEach(movie => {
        movie.genres.forEach(genre => genresSet.add(genre));
    });
    return Array.from(genresSet).sort();
}

// Get all decades
function getAllDecades() {
    const decadesSet = new Set();
    movies.forEach(movie => {
        const decade = Math.floor(movie.year / 10) * 10;
        decadesSet.add(decade);
    });
    return Array.from(decadesSet).sort((a, b) => b - a);
}

// Initialize filter options
function initializeFilters() {
    const genreFilter = document.getElementById('genre-filter');
    const yearFilter = document.getElementById('year-filter');
    
    // Populate genre filter
    getAllGenres().forEach(genre => {
        const option = document.createElement('option');
        option.value = genre;
        option.textContent = genre;
        genreFilter.appendChild(option);
    });
    
    // Populate decade filter
    getAllDecades().forEach(decade => {
        const option = document.createElement('option');
        option.value = decade.toString();
        option.textContent = `${decade}s`;
        yearFilter.appendChild(option);
    });
}

// Filter movies based on selected filters
function filterMovies() {
    const genreFilter = document.getElementById('genre-filter').value;
    const runtimeFilter = document.getElementById('runtime-filter').value;
    const rtFilter = document.getElementById('rt-filter').value;
    const yearFilter = document.getElementById('year-filter').value;
    const seenFilter = document.getElementById('seen-filter').value;
    
    return movies.filter(movie => {
        // Seen filter
        if (seenFilter) {
            const isSeen = isMovieSeen(movie.title);
            if (seenFilter === 'seen' && !isSeen) return false;
            if (seenFilter === 'unseen' && isSeen) return false;
        }
        
        // Genre filter
        if (genreFilter && !movie.genres.includes(genreFilter)) {
            return false;
        }
        
        // Runtime filter
        if (runtimeFilter) {
            const [min, max] = runtimeFilter.split('-').map(v => v === '' ? null : parseInt(v));
            if (max === undefined) {
                // 125+ case
                if (movie.runtime < 125) return false;
            } else {
                if (min !== null && movie.runtime < min) return false;
                if (max !== null && movie.runtime > max) return false;
            }
        }
        
        // RT score filter
        if (rtFilter) {
            if (rtFilter === 'N/A' && movie.rtScore !== null) return false;
            if (rtFilter === 'N/A' && movie.rtScore === null) return true;
            if (movie.rtScore === null) return false;
            
            const [min, max] = rtFilter.split('-').map(v => v.replace('+', '').replace('%', '') || null);
            if (max === undefined) {
                // 80+ case
                if (movie.rtScore < parseInt(min)) return false;
            } else {
                const minVal = min ? parseInt(min) : 0;
                const maxVal = max ? parseInt(max) : 100;
                if (movie.rtScore < minVal || movie.rtScore > maxVal) return false;
            }
        }
        
        // Year/Decade filter
        if (yearFilter) {
            const decade = parseInt(yearFilter);
            if (movie.year < decade || movie.year >= decade + 10) {
                return false;
            }
        }
        
        return true;
    });
}

// Sort movies
function sortMovies(filteredMovies) {
    const sortSelect = document.getElementById('sort-select').value;
    const [sortBy, order] = sortSelect.split('-');
    
    const sorted = [...filteredMovies].sort((a, b) => {
        let comparison = 0;
        
        switch(sortBy) {
            case 'year':
                comparison = a.year - b.year;
                break;
            case 'runtime':
                comparison = a.runtime - b.runtime;
                break;
            case 'rt':
                // Handle null RT scores (put them at the end)
                if (a.rtScore === null && b.rtScore === null) return 0;
                if (a.rtScore === null) return 1;
                if (b.rtScore === null) return -1;
                comparison = a.rtScore - b.rtScore;
                break;
            case 'title':
                comparison = a.title.localeCompare(b.title);
                break;
        }
        
        return order === 'desc' ? -comparison : comparison;
    });
    
    return sorted;
}

// Get RT score class
function getRTClass(score) {
    if (score === null) return 'na';
    return score >= 60 ? 'fresh' : 'rotten';
}

// Format RT score display
function formatRTScore(score) {
    if (score === null) return 'N/A';
    return `${score}%`;
}

// Render movies
function renderMovies() {
    const container = document.getElementById('movies-container');
    const filtered = filterMovies();
    const sorted = sortMovies(filtered);
    
    // Update count
    document.getElementById('movie-count').textContent = `${sorted.length} movie${sorted.length !== 1 ? 's' : ''}`;
    
    container.innerHTML = sorted.map(movie => {
        const rtClass = getRTClass(movie.rtScore);
        const rtDisplay = formatRTScore(movie.rtScore);
        const isSeen = isMovieSeen(movie.title);
        const seenClass = isSeen ? 'seen' : '';
        
        const safeId = movie.title.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
        
        return `
            <div class="movie-card ${seenClass}" data-title="${movie.title.replace(/"/g, '&quot;')}">
                <div class="movie-header">
                    <div class="movie-header-content">
                        <div class="movie-title">${movie.title}</div>
                        <div class="movie-year">${movie.year}</div>
                    </div>
                </div>
                <div class="movie-body">
                    <label class="seen-checkbox-container" for="seen-${safeId}">
                        <div class="seen-checkbox-wrapper">
                            <input 
                                type="checkbox" 
                                id="seen-${safeId}" 
                                class="seen-checkbox" 
                                data-movie-title="${movie.title.replace(/"/g, '&quot;')}"
                                ${isSeen ? 'checked' : ''}
                            >
                        </div>
                        <span class="seen-checkbox-label">I've seen this movie</span>
                    </label>
                    <div class="movie-meta">
                        <div class="meta-item">
                            <strong>Runtime:</strong> ${movie.runtime} min
                        </div>
                        <div class="meta-item">
                            <strong>Director:</strong> ${movie.director}
                        </div>
                        <div class="meta-item">
                            <span class="rt-score ${rtClass}">RT: ${rtDisplay}</span>
                        </div>
                    </div>
                    <div class="movie-description">${movie.description}</div>
                    <div class="movie-genres">
                        ${movie.genres.map(genre => `<span class="genre-tag">${genre}</span>`).join('')}
                    </div>
                    <a href="${movie.rtLink}" target="_blank" rel="noopener noreferrer" class="movie-link">
                        View on Rotten Tomatoes
                    </a>
                </div>
            </div>
        `;
    }).join('');
}

// Toggle filters visibility on mobile
function toggleFilters() {
    const filterSection = document.getElementById('filter-section');
    const toggleBtn = document.getElementById('toggle-filters');
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    
    if (isExpanded) {
        filterSection.classList.remove('expanded');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.querySelector('.toggle-text').textContent = 'Show Filters';
    } else {
        filterSection.classList.add('expanded');
        toggleBtn.setAttribute('aria-expanded', 'true');
        toggleBtn.querySelector('.toggle-text').textContent = 'Hide Filters';
    }
}

// Event listeners
function setupEventListeners() {
    // Toggle filters button
    const toggleBtn = document.getElementById('toggle-filters');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', toggleFilters);
    }
    
    document.getElementById('genre-filter').addEventListener('change', renderMovies);
    document.getElementById('runtime-filter').addEventListener('change', renderMovies);
    document.getElementById('rt-filter').addEventListener('change', renderMovies);
    document.getElementById('year-filter').addEventListener('change', renderMovies);
    document.getElementById('seen-filter').addEventListener('change', renderMovies);
    document.getElementById('sort-select').addEventListener('change', renderMovies);
    
    document.getElementById('reset-filters').addEventListener('click', () => {
        document.getElementById('genre-filter').value = '';
        document.getElementById('runtime-filter').value = '';
        document.getElementById('rt-filter').value = '';
        document.getElementById('year-filter').value = '';
        document.getElementById('seen-filter').value = '';
        document.getElementById('sort-select').value = 'year-desc';
        renderMovies();
    });
}

// Setup event delegation for checkboxes
function setupCheckboxListeners() {
    const container = document.getElementById('movies-container');
    container.addEventListener('change', (e) => {
        if (e.target.classList.contains('seen-checkbox')) {
            const movieTitle = e.target.getAttribute('data-movie-title');
            toggleSeenStatus(movieTitle);
        }
    });
}

// Initialize app
function init() {
    initializeFilters();
    setupEventListeners();
    setupCheckboxListeners();
    updateSeenStats();
    renderMovies();
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

