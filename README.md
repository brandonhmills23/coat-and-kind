# Coat & Tail

One wardrobe. Every breed.

Coming-soon site. Product pictures are digital mockups and nothing is for sale yet. It is plain HTML, CSS and JavaScript with no build step.

- `config.js`: email list settings
- `dogs.js`, `cats.js`: breeds and coat colors
- `shop.js`: pages, products and the design tool
- `LAUNCH.md`: how to connect the domain and the email list
- `collections/`, `sitemap.xml`: one page per breed for search engines, written by `tools/build-breed-pages.js`. After changing breeds, coats or pieces, run it again. The wording is in `tools/breed-copy.txt`
- `tools/build-share-pictures.js`: the picture shown when a breed page is shared
