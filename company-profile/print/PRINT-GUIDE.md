# Printing the Solar Proposal for Petrol Station Owners (8 pages, A4)

Give the shop two files:

| File | Pages | Print as |
|---|---|---|
| `proposal-petrol-station_COLOUR_pages.pdf` | 2 (page 1 cover, page 2 BHP Seri Alam) | Colour |
| `proposal-petrol-station_BW_pages.pdf` | 6 (pages 3–8) | Black and white |

**Put together:** the 2 colour pages on top, then the 6 B&W pages.
Double-sided: pages 1 and 2 are one sheet, so no sheet is half colour.

`proposal-petrol-station_PRINT_PREVIEW.pdf` shows all 8 pages in order, as they will look on paper.

**Cost per copy:** 2 × RM0.80 + 6 × RM0.30 = **RM3.40** (all colour: RM6.40).

The B&W file is pure grey (no tinted pixels), so a copier that detects colour on its own still counts it as black and white.

To change which pages are colour: `python print-split.py proposal-petrol-station.html 1,2` with the page numbers you want.
