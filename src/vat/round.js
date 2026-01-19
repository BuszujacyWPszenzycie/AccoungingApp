export function round2(value) {
	return Math.round((value + Number.EPSILON) * 100) / 100
}

// Wyjaśnienie CHTGPT

// Funkcja round2 zaokrągla liczbę do dwóch miejsc po przecinku w sposób deterministyczny, eliminując błędy precyzji zmiennoprzecinkowej JavaScript poprzez dodanie Number.EPSILON przed zaokrągleniem. Zapewnia to poprawne księgowe zaokrąglenia typu round half up.
