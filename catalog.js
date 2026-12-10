const systems = [
  ['Meeting rooms', 'Video conferencing', 'A camera, microphone array, speakers, and display let remote participants see the room, hear discussion, and share presentations.'],
  ['Meeting rooms', 'Wireless presentations', 'A presentation receiver lets participants share slides from a laptop to a common screen without passing a display cable around the table.'],
  ['Classrooms', 'Interactive displays', 'Touch-enabled panels let teachers annotate diagrams, write over slides, and save lesson notes.'],
  ['Classrooms', 'Projection systems', 'A projector and screen enlarge teaching material for a lecture hall. Room brightness and viewing distance help determine the screen size and projector brightness.'],
  ['Public spaces', 'Public address', 'Paging microphones, amplifiers, and zoned loudspeakers carry announcements to selected areas of a campus or building.'],
  ['Public spaces', 'Digital signage & video walls', 'Media players feed schedules, directions, or live information to individual displays or a large tiled screen in a reception area.'],
  ['Events', 'Stage sound & lighting', 'Microphones feed a mixing console, audience speakers, and stage monitors. Lighting fixtures illuminate presenters and performers.'],
  ['Events', 'Recording & live streaming', 'Cameras, a video switcher, and an encoder combine stage video, presentation slides, and mixed audio for online viewers or later playback.'],
  ['Public spaces', 'Assistive listening', 'A hearing loop or wireless receiver carries programme audio directly to compatible hearing aids or headphones in halls and auditoriums.']
];
const el = React.createElement;
function Catalog() {
  const [room, setRoom] = React.useState('All');
  const rooms = ['All', ...new Set(systems.map(item => item[0]))];
  return el(React.Fragment, null,
    el('div', {className:'filters', 'aria-label':'Filter by space', role:'group'}, rooms.map(name =>
      el('button', {key:name, 'aria-pressed':room === name, onClick:() => setRoom(name)}, name))),
    el('div', {className:'equipment-results', key:room}, systems.filter(item => room === 'All' || item[0] === room).map(([space, title, description]) =>
      el('details', {key:title}, el('summary', null, title), el('p', null, description))))
  );
}
ReactDOM.createRoot(document.getElementById('catalog')).render(el(Catalog));

if ('IntersectionObserver' in window) {
  const arrival = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('arrived');
        arrival.unobserve(entry.target);
      }
    }
  }, {threshold: 0.12});
  document.querySelectorAll('.cards article').forEach(card => arrival.observe(card));
}
