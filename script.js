const buttons = document.querySelectorAll('.filter-bar button');
const albums = document.querySelectorAll('.album');

buttons.forEach(function(button) {
  button.addEventListener('click', function() {
    const selected = button.getAttribute('data-decade');

    albums.forEach(function(album) {
      if (selected === 'all' || album.getAttribute('data-decade') === selected) {
        album.style.display = '';
      } else {
        album.style.display = 'none';
      }
    });
  });
});
