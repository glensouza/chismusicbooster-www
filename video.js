// Shows the video once it has a YouTube ID. YouTube loads only after someone presses play.
const box = document.querySelector('#video');
const id = box.dataset.youtube;
if (/^[\w-]{11}$/.test(id)) {
  box.hidden = false;
  box.querySelector('button').addEventListener('click', (event) => {
    const player = document.createElement('iframe');
    player.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    player.title = 'How to share your concert photos';
    player.allow = 'autoplay; fullscreen; picture-in-picture';
    event.currentTarget.replaceWith(player);
    player.focus();
  });
}
