# mypocketmod-browser

Leichtgewichtige In-Browser-Variante von mypocketmod.

## Ziel

Die Anwendung nimmt 8 Markdown-Texte entgegen und erzeugt daraus ein PDF im Pocketmod-Layout.

## Funktionen

- 8 Eingabefelder für Seiteninhalte
- Markdown-Vorschau im Browser
- Speicherung im LocalStorage
- PDF-Erzeugung im Browser
- statisch deploybar über GitHub Pages

## Technischer Stand

Aktuell wird Markdown im PDF zunächst als vereinfachter Text ausgegeben. Die Layoutlogik für die Rotation und Pocketmod-Anordnung ist bereits modular vorbereitet.

## Nächste Schritte

1. Echtes Markdown-Layout im PDF verbessern
2. Kopf-/Fußbereiche sauber innerhalb der gedrehten Boxen platzieren
3. Falzlinien und optionale Schnittmarkierung optimieren
4. Druckvorschau ergänzen
5. Import/Export von Pocketmod-JSON ergänzen