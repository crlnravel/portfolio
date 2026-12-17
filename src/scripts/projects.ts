// Projects page: search + type filter + tool filter. All cards are in the HTML; this only shows or hides them.
const form = document.querySelector<HTMLFormElement>('[data-finder]');

if (form) {
	const search = form.querySelector<HTMLInputElement>('[data-finder-search]');
	const typeButtons = Array.from(form.querySelectorAll<HTMLButtonElement>('[data-type]'));
	const toolButtons = Array.from(form.querySelectorAll<HTMLButtonElement>('[data-tool]'));
	const count = form.querySelector<HTMLElement>('[data-finder-count]');
	const clear = form.querySelector<HTMLButtonElement>('[data-finder-clear]');
	const cards = Array.from(document.querySelectorAll<HTMLElement>('.finder-card'));
	const empty = document.querySelector<HTMLElement>('[data-finder-empty]');

	const state = { q: '', type: 'all', tools: new Set<string>() };

	// restore a shared link such as /projects?type=Web&tools=go,postgresql
	const params = new URLSearchParams(window.location.search);
	state.q = params.get('q') ?? '';
	state.type = typeButtons.some((button) => button.dataset.type === params.get('type')) ? (params.get('type') as string) : 'all';
	(params.get('tools') ?? '')
		.split(',')
		.filter((id) => toolButtons.some((button) => button.dataset.tool === id))
		.forEach((id) => state.tools.add(id));
	if (search) search.value = state.q;

	function syncUrl() {
		const next = new URLSearchParams();
		if (state.q) next.set('q', state.q);
		if (state.type !== 'all') next.set('type', state.type);
		if (state.tools.size) next.set('tools', Array.from(state.tools).join(','));
		const query = next.toString();
		window.history.replaceState(null, '', query ? `?${query}` : window.location.pathname);
	}

	function apply() {
		const query = state.q.trim().toLowerCase();
		let shown = 0;
		cards.forEach((card) => {
			const types = (card.dataset.types ?? '').split('|');
			const tools = (card.dataset.tools ?? '').split('|');
			const match =
				(state.type === 'all' || types.includes(state.type)) &&
				Array.from(state.tools).every((id) => tools.includes(id)) &&
				(!query || (card.dataset.text ?? '').includes(query));
			card.hidden = !match;
			if (match) shown += 1;
		});

		typeButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.type === state.type)));
		toolButtons.forEach((button) => button.setAttribute('aria-pressed', String(state.tools.has(button.dataset.tool ?? ''))));

		const filtering = state.type !== 'all' || state.tools.size > 0 || query.length > 0;
		if (count) {
			count.textContent = filtering ? `${shown} of ${cards.length} projects` : `${cards.length} projects`;
		}
		if (clear) clear.hidden = !filtering;
		if (empty) empty.hidden = shown !== 0;
		syncUrl();
	}

	form.addEventListener('submit', (event) => event.preventDefault());
	search?.addEventListener('input', () => {
		state.q = search.value;
		apply();
	});
	typeButtons.forEach((button) =>
		button.addEventListener('click', () => {
			state.type = button.dataset.type ?? 'all';
			apply();
		}),
	);
	toolButtons.forEach((button) =>
		button.addEventListener('click', () => {
			const id = button.dataset.tool ?? '';
			if (state.tools.has(id)) state.tools.delete(id);
			else state.tools.add(id);
			apply();
		}),
	);
	clear?.addEventListener('click', () => {
		state.q = '';
		state.type = 'all';
		state.tools.clear();
		if (search) search.value = '';
		apply();
	});

	apply();
}
