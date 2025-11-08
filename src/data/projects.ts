export type ProjectCategory = 'Weddings' | 'Portraits' | 'Commercial' | 'Lifestyle' | 'Nature'

export type Project = {
	id: string
	title: string
	category: ProjectCategory
	image: string
	description?: string
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
	'Weddings',
	'Portraits',
	'Commercial',
	'Lifestyle',
	'Nature',
]

export const projects: Project[] = [
	{
		id: 'nova-noir',
		title: 'Nova Noir Campaign',
		category: 'Commercial',
		image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1800&auto=format&fit=crop',
		description: 'High fashion silhouettes captured in obsidian lighting for Nova Atelier.',
	},
	{
		id: 'crimson-muse',
		title: 'Crimson Muse Editorial',
		category: 'Portraits',
		image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1800&auto=format&fit=crop',
	},
	{
		id: 'afterglow',
		title: 'Afterglow Lifestyle',
		category: 'Lifestyle',
		image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1800&auto=format&fit=crop',
	},
	{
		id: 'infinite-promise',
		title: 'Infinite Promise',
		category: 'Weddings',
		image: 'https://images.unsplash.com/photo-1511288590170-3e94b08b7bbf?q=80&w=1800&auto=format&fit=crop',
	},
	{
		id: 'sable-chronicle',
		title: 'Sable Chronicle',
		category: 'Commercial',
		image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1800&auto=format&fit=crop',
	},
	{
		id: 'ember-lens',
		title: 'Ember Lens Series',
		category: 'Portraits',
		image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1800&auto=format&fit=crop',
	},
	{
		id: 'dawn-ridge',
		title: 'Dawn Ridge Elopement',
		category: 'Weddings',
		image: 'https://images.unsplash.com/photo-1520854221050-0f4caff449fb?q=80&w=1800&auto=format&fit=crop',
	},
	{
		id: 'velvet-stride',
		title: 'Velvet Stride',
		category: 'Lifestyle',
		image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1800&auto=format&fit=crop',
	},
]


