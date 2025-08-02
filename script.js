let movieList = [];

function addMovie() {
  const input = document.getElementById('movieInput');
  const title = input.value.trim();

  if (title) {
    movieList.push(title);
    input.value = '';
  } else {
    alert("Please enter a movie title.");
  }
}

function displayMovies() {
  const display = document.getElementById('movieDisplay');
  display.value = movieList.join('\n');
}

function resetList() {
  movieList = [];
  document.getElementById('movieDisplay').value = '';
  document.getElementById('movieInput').value = '';
}
