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
const spaces = ['All', ...new Set(systems.map(item => item[0]))];
const countFor = name => name === 'All' ? systems.length : systems.filter(item => item[0] === name).length;

function Catalog() {
  const [space, setSpace] = React.useState('All');
  const [changed, setChanged] = React.useState(false);
  const shown = systems.filter(item => space === 'All' || item[0] === space);

  const choose = name => {
    setSpace(name);
    setChanged(true);
  };

  return el(React.Fragment, null,
    el('div', {className: 'filters', role: 'group', 'aria-label': 'Filter by space'},
      spaces.map(name => el('button', {
        type: 'button',
        key: name,
        'aria-pressed': space === name,
        onClick: () => choose(name)
      }, name, el('span', {className: 'count', 'aria-hidden': 'true'}, countFor(name))))),
    el('p', {className: 'visually-hidden', role: 'status'},
      changed ? `Showing ${shown.length} ${shown.length === 1 ? 'system' : 'systems'}${space === 'All' ? '' : ' for ' + space.toLowerCase()}` : ''),
    el('div', {className: 'equipment' + (changed ? ' is-changing' : ''), key: space},
      shown.map(([where, title, description]) =>
        el('details', {key: title},
          el('summary', null,
            el('span', {className: 'eq-title'}, title),
            space === 'All' ? el('span', {className: 'eq-space'}, where) : null,
            el('span', {className: 'eq-icon', 'aria-hidden': 'true'})),
          el('p', null, description))))
  );
}

ReactDOM.createRoot(document.getElementById('catalog')).render(el(Catalog));
