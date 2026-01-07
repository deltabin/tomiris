export const getInitials = (fullName?: string | null): string => {
	if (!fullName) return ''

	const [lastName, firstName] = fullName.trim().split(/\s+/)

	return `${lastName?.[0] ?? ''}${firstName?.[0] ?? ''}`.toUpperCase()
}
